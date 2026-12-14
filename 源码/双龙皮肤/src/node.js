import fs from 'node:fs/promises'
import path from 'node:path'
import os from 'node:os'
const idPattern=/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i
const num=x=>typeof x==='number'&&Number.isFinite(x)&&x>=0?x:null
const pct=(a,b)=>a!=null&&b>0?Math.min(100,100*a/b):null
function rate(r){
 if(num(r?.used_percent)==null)return null
 return {left:Math.max(0,100-r.used_percent),minutes:num(r.window_minutes),reset:num(r.resets_at)}
}
// Only parse usage events. Message text, tool calls, credentials and IDs are never returned.
export function measure(lines){
 let last=null,prev=null,rates=null
 for(let i=lines.length-1;i>=0;i--){
   const line=lines[i]
   if(line.length>65536||!/"payload"\s*:\s*\{\s*"type"\s*:\s*"token_count"/.test(line.slice(0,240)))continue
   let e
   try{e=JSON.parse(line)}catch{continue}
   const p=e.payload
   if(e.type!=='event_msg'||p?.type!=='token_count')continue
   if(!rates&&p.rate_limits?.primary)rates=p.rate_limits
   const total=p.info?.total_token_usage
   if(num(total?.output_tokens)==null)continue
   const t=Date.parse(e.timestamp)
   if(!Number.isFinite(t))continue
   if(!last)last={t,total,info:p.info}
   else if(total.output_tokens<last.total.output_tokens&&t<last.t){prev={t,total};break}
 }
 if(!last)return null
 const {t,total,info}=last, used=num(info.last_token_usage?.total_tokens),max=num(info.model_context_window)
 const gap=prev?(t-prev.t)/1000:0
 return {at:t,used,max,input:num(total.input_tokens),cached:num(total.cached_input_tokens),output:num(total.output_tokens),ctx:pct(used,max),cache:pct(num(total.cached_input_tokens),num(total.input_tokens)),
   tokens:num(total.total_tokens),speed:gap>=0.5&&gap<=90?(total.output_tokens-prev.total.output_tokens)/gap:null,
   primary:rate(rates?.primary),secondary:rate(rates?.secondary)}
}
const iso=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('/')
export function monitor(base=path.join(process.env.CODEX_HOME||path.join(os.homedir(),'.codex'),'sessions')){
 let saved=null,match=null,checked=0
 async function locate(id){
   if(match&&id===match.id&&Date.now()-checked<(id&&match.path.length?30000:5000))return match.path
   const days=new Set()
   // UUIDv7 threads may have been created well before today.
   if(id&&id[14]==='7'){
    const t=parseInt(id.replaceAll('-','').slice(0,12),16)
    if(t>1.6e12&&t<Date.now()+86400000)for(const n of [0,-1,1])days.add(iso(new Date(t+n*86400000)))
   }
   for(let i=0;i<(id?15:3);i++)days.add(iso(new Date(Date.now()-86400000*i)))
   const opts=[]
   for(const day of days){
     const dir=path.join(base,day)
     const entries=await fs.readdir(dir,{withFileTypes:true}).catch(()=>[])
     for(const e of entries){
       if(!e.isFile()||!/^rollout-[0-9T-]+-[\da-f-]{36}\.jsonl$/i.test(e.name)||id&&!e.name.endsWith('-'+id+'.jsonl'))continue
       const file=path.join(dir,e.name)
       const stat=await fs.lstat(file).catch(()=>null)
       if(stat?.isFile()&&!stat.isSymbolicLink())opts.push({file,mtime:stat.mtimeMs})
     }
     if(id&&opts.length)break
   }
   checked=Date.now()
   const real=await fs.realpath(base).catch(()=>null)
   const files=[]
   for(const o of opts.sort((a,b)=>b.mtime-a.mtime).slice(0,6)){
     const f=await fs.realpath(o.file).catch(()=>null)
     if(real&&f&&f.startsWith(real+path.sep))files.push(f)
   }
   match={id,path:files}
   return files
 }
 return async function read(id=''){
   if(typeof id!=='string'||(id&&!idPattern.test(id)))return null
   const files=await locate(id)
   for(const file of files){
     const st=await fs.lstat(file).catch(()=>null)
     if(!st?.isFile()||st.isSymbolicLink())continue
     if(saved&&saved.file===file&&saved.time===st.mtimeMs&&saved.size===st.size)return {...saved.value,exact:!!id}
     const handle=await fs.open(file,'r')
     try{
       let result
       for(const bytes of [98304,1048576,4194304]){
         const n=Math.min(st.size,bytes),buf=Buffer.alloc(n)
         const {bytesRead}=await handle.read(buf,0,n,st.size-n)
         const rows=buf.toString('utf8',0,bytesRead).split('\n')
         if(n<st.size)rows.shift()
         result=measure(rows)
         if(result?.speed!=null||n===st.size||result&&bytes>=1048576)break
       }
       if(result){
         saved={file,time:st.mtimeMs,size:st.size,value:result}
         return {...result,exact:!!id}
       }
     }finally{await handle.close()}
   }
   return null
 }
}

// Group cumulative usage by each local session's start date. No messages, file names or IDs cross RPC.
export function history(base=path.join(process.env.CODEX_HOME||path.join(os.homedir(),'.codex'),'sessions')){
 let memo,until=0,loading
 async function collect(){
   const now=new Date(),real=await fs.realpath(base).catch(()=>null)
   if(!real)return null
   const cells=[],files=[]
   let missed=0
   for(let age=0;age<182;age++){
     const when=new Date(now.getFullYear(),now.getMonth(),now.getDate()-age,12)
     const day=iso(when),dir=path.join(base,day)
     const cell={day,count:0,input:0,output:0,tokens:0,cached:0,eligible:0}
     cells.push(cell)
     const list=await fs.readdir(dir,{withFileTypes:true}).catch(()=>[])
     for(const f of list){
       if(!f.isFile()||!/^rollout-[0-9T-]+-[\da-f-]{36}\.jsonl$/i.test(f.name))continue
       if(files.length>=300){missed++;continue}
       files.push([cell,path.join(dir,f.name)])
     }
   }
   let left=64*1024*1024
   for(const [cell,file] of files){
     if(left<=0){missed++;continue}
     let h
     try{
       const src=await fs.realpath(file)
       if(!src.startsWith(real+path.sep))continue
       h=await fs.open(src,'r')
       const {size}=await h.stat()
       let sample
       for(const chunk of [65536,524288,2097152]){
         const n=Math.min(size,chunk,left)
         if(!n)break
         const buf=Buffer.alloc(n)
         const {bytesRead}=await h.read(buf,0,n,size-n)
         left-=n
         const rows=buf.toString('utf8',0,bytesRead).split('\n')
         if(size>n)rows.shift()
         sample=measure(rows)
         if(sample||n>=size)break
       }
       if(!sample||sample.tokens==null){missed++;continue}
       cell.count++
       cell.tokens+=sample.tokens
       cell.input+=sample.input||0
       cell.output+=sample.output||0
       if(sample.cached!=null&&sample.input!=null){
          cell.eligible+=sample.input
          cell.cached+=sample.cached
       }
     }catch{missed++}finally{await h?.close().catch(()=>{})}
   }
   return {days:cells.reverse(),missed}
 }
 return async()=>{
   if(memo&&Date.now()<until&&memo.days.at(-1).day===iso(new Date()))return memo
   if(!loading)loading=collect().then(v=>{memo=v;until=Date.now()+180000;return v}).finally(()=>{loading=null})
   return loading
 }
}

export function activate({rpc,dataDirectory}){
 const file=path.join(dataDirectory,'iris-preferences.json')
 const read=monitor(),overview=history()
 rpc.handle('overview',async()=>{try{return await overview()}catch{return null}})
 rpc.handle('usage',async({thread}={})=>{try{return await read(thread)}catch{return null}})
 rpc.handle('prefs',async()=>{try{return JSON.parse(await fs.readFile(file,'utf8'))}catch{return {}}})
 rpc.handle('save',async(p)=>{
   const out={}
   for(const k of ['mode','motion','opacity','pet','baby','roam','work','wallpaper','overview','size','hud','ripple','side','glow','meter','offset'])
    if(['number','boolean'].includes(typeof p?.[k]))out[k]=p[k]
   await fs.mkdir(dataDirectory,{recursive:true})
   await fs.writeFile(file,JSON.stringify(out))
   return true
 })
}

