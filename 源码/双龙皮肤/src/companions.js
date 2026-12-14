// Original 24 × 22 pixel characters, painted in logical pixels at integer coordinates.
export function dragonPair({root,on,active,open,talk}){
 const colors={w:'#fff8ea',s:'#dacdf7',d:'#a18cd4',v:'#8563ca',b:'#554080',e:'#302449',p:'#fa96a9',g:'#ffe599',a:'#e79657',i:'#624198',l:'#b6a0f8',f:'#ffe0c3',m:'#74e1d2',u:'#3b919e',r:'#fb7064'}
 let together=null,scene=0,nextPair=performance.now()+36000,working=false
 const clamp=(x,l,h)=>Math.min(h,Math.max(l,x))
 let rail=null,raf=0,alarm=0,prev=0,dead=false,side=null,enabled=true
 function paint(p,now){
   const {c,k,mode}=p
   const t=now-p.start,beat=Math.floor(t/158)%2
   const closed=['blink','nap','hum','sneeze'].includes(mode)
   const held=mode==='lift'||mode==='fly',walk=mode==='walk'&&beat
   const happy=mode==='joy'||mode==='hum'||mode==='wave'||mode==='love'
   const key=[mode,mode==='rest'?0:beat,p.face].join()
   if(p.frame===key)return
   p.frame=key;p.el.dataset.pose=mode
   c.clearRect(0,0,24,22)
   c.save()
   if(p.face<0){c.translate(24,0);c.scale(-1,1)}
   function rect(x,y,w,h,color){c.fillStyle=colors[color];c.fillRect(x,y,w,h)}
   function stamp(x,y,lines){lines.forEach((row,j)=>{for(let i=0;i<row.length;i++)if(colors[row[i]])rect(x+i,y+j,1,1,row[i])})}
   const eye=(x,y)=>{
     if(happy)stamp(x-1,y,['.e.','e.e'])
     else if(closed)rect(x-1,y+1,3,1,'e')
     else if(held)stamp(x,y,['ee','ew','ee'])
     else if(k)rect(x,y,2,2,'e')
     else stamp(x,y,['ee','ew','ii'])
   }
   const fold=mode==='nap'?2:walk?-1:mode==='type'&&beat?1:0
   if(!k){
     // Dark outline, swept honey horns, ivory fringe and a violet bell dress.
     stamp(7,18,walk?['.ee...ee..','.ww...ww..','.ee...eee.','......ee..']:['.ee...ee..','.ww...ww..','.ee...ee..','eee...eee.'])
     c.translate(0,fold)
     for(let mirror=0;mirror<2;mirror++){
       c.save();if(mirror){c.translate(24,0);c.scale(-1,1)}
       stamp(0,held||mode==='flap'&&beat?10:13,['..ee....','.elvee..','elvviee.','eveeivee','ee..eeee'])
       c.restore()
     }
     stamp(5,12,['..edwfwwfwde..','..esvgmmgvse..','..eevvggvvee..','...eivvvvie...','..evvlvvlvve..','.eivvlvvlvvie.','eiswwwwwwwwsie','.eeeeeeeeeeee.'])
     stamp(3,0,['.ee..........ee...','.ege...ee...ege...','.eag.eewwe.agae...','..egewsswweegae...','..eswwwwwwwwse....','.eswwwwwwwwwwse...','.ewwwwwwwwwwwwe...','eswwwswwswwswwse..','eswwsfswsfffswse..','edwsfffsfffffwde..','edwsfffffffffsde..','edswfffffffffsde..','edssffffffffssde..','esseesssssseesse..','ese..eeeeee..ese..','.e............e...'])
     rect(7,9,10,4,'f');rect(11,8,1,2,'s')
     eye(8,9);eye(14,9)
     rect(7,12,2,1,'p');rect(15,12,2,1,'p');rect(11,12,2,1,'a')
     stamp(16,6,['.g.','gmg','.g.'])
     stamp(5,15,['eww','esf','.ee'])
     stamp(16,mode==='wave'&&beat?11:15,['wwe','fse','ee.'])
     if(mode==='type'){
       stamp(6,17,['eeeeeeeeeeeee','ebbbbbbbbbbbe','edwdwdwdwdwde','eeeeeeeeeeeee'])
       rect(8,16+beat,3,2,'f');rect(14,17-beat,3,2,'f')
       rect(10+beat*5,19,1,1,'m')
     }
   }else{
     // White hatchling in profile, curved tail, wing, stubby muzzle and two tiny paws.
     c.translate(0,fold)
     stamp(0,mode==='wag'&&beat?10:12,['.ee.....','ege.....','ewwe....','eswe..ee','.esweews','..eswwws','...eeess'])
     stamp(4,4,['.....ee....ee......','.....ege..ege......','.....eaeeegae......','...eeewwwwwwee.....','..eswwwwwwwwwwe....','..ewwwwwwwwwwwwe...','.eswwwwwwwwwwwwe...','.eswwwwwwwwwwwwee..','eswwwwwwwwwwwwwwwe.','eswwwwwwwwwwwwwwwe.','eswwwwwwwwwsssssse.','eswwwwwsswwweeeee..','edswwwwwwwwe.......','.edswwwwwwwe.......','..edsswwssse.......','..eeeeeeeeee.......'])
     stamp(3,(held||mode==='flap'&&beat)?9:12,['.ee.....','.ewwee..','.esewwe.','esswswe.','edsssse.','.eedde..','...ee...'])
     eye(14,11);rect(13,13,2,1,'p');rect(20,12,1,1,'b')
     rect(18,14,4,1,'b')
     stamp(7,walk?18:19,['ewwe','eswe','eeee'])
     stamp(13,19,['ewwe','eswe','eeee'])
     if(mode==='sneeze')stamp(21,9,['.g.','ggg','.g.'])
     if(mode==='ember'){
       rect(21,14,2,1,'a')
       stamp(18,beat?5:7,['...g..','..ag..','.rag..','.aggra','rawgar','..rr..'])
     }
   }
   c.restore()
   p.note.textContent=({nap:'z',hum:'♪',joy:'♥',love:'♥',sneeze:'✧',wave:'✦',lift:'!',fly:'!'})[mode]||''
 }
 function pose(p,mode,ms=0){
   p.mode=mode;p.start=performance.now();p.end=p.start+ms
   if(mode==='rest')p.next=p.start+4500+Math.random()*6600
   paint(p,p.start)
 }
 const pets=['小龙娘','小白龙'].map((name,k)=>{
   const wrap=document.createElement('div')
   wrap.id=k?'hatchling':'buddy';wrap.className='floating companion';wrap.hidden=true
   wrap.innerHTML='<button class="'+(k?'baby':'pet')+' pal" aria-label="'+name+'，拖动或点击互动" type="button"><canvas width="24" height="22"></canvas></button><span class="note"></span><span class="bubble" hidden></span>'
   root.append(wrap)
   const el=wrap.querySelector('button')
   const p={k,el,wrap,note:wrap.querySelector('.note'),bubble:wrap.querySelector('.bubble'),c:el.firstChild.getContext('2d'),face:k?-1:1,mode:'rest',start:0,next:performance.now()+5500+k*3300,walkAt:performance.now()+20000+k*12000,turn:0,x:0,y:0,vx:0,vy:0,slot:null}
   on(el,'pointerdown',e=>{
     if(e.button!==0||p.hold||!rail)return
     e.preventDefault();e.stopPropagation()
     cancelPair()
     el.setPointerCapture(e.pointerId)
     p.hold={id:e.pointerId,x:e.clientX,y:e.clientY,left:p.x,top:p.y,t:performance.now(),moved:false}
     p.vx=p.vy=0;p.bubble.hidden=true
     pose(p,'lift');wake()
   })
   on(el,'pointermove',e=>{
     const h=p.hold;if(!h||h.id!==e.pointerId)return
     const dx=e.clientX-h.x,dy=e.clientY-h.y,now=performance.now()
     if(!h.moved&&Math.hypot(dx,dy)<4)return
     h.moved=true
     const x=clamp(h.left+dx,rail.l,rail.r-p.w),y=clamp(h.top+dy,p.h-rail.floor,0)
     const dt=Math.max(9,now-h.t)
     p.vx=.35*p.vx+.65*clamp((x-p.x)*1000/dt,-890,890)
     p.vy=.35*p.vy+.65*clamp((y-p.y)*1000/dt,-620,620)
     h.t=now;p.x=x;p.y=y;render(p)
   })
   function release(e,cancel=false){
     const h=p.hold;if(!h||h.id!==e.pointerId)return
     p.hold=null
     if(el.hasPointerCapture(h.id))el.releasePointerCapture(h.id)
     if(!h.moved&&!cancel){settle(p,true);interact(k);return}
     if(cancel||performance.now()-h.t>100)p.vx=p.vy=0
     if(!active()||cancel){p.y=0;settle(p,true)}
     else{if(p.y>-3&&Math.abs(p.vx)>125)p.vy=Math.min(-190,p.vy);pose(p,'fly')}
     wake()
   }
   on(el,'pointerup',e=>release(e))
   for(const event of ['pointercancel','lostpointercapture'])on(el,event,e=>release(e,true))
   on(el,'click',e=>{e.stopPropagation();if(e.detail===0)interact(k)})
   on(el,'contextmenu',e=>{e.preventDefault();open()})
   on(el,'keydown',e=>{
     if(!['ArrowLeft','ArrowRight'].includes(e.key))return
     e.preventDefault();e.stopPropagation();cancelPair();p.x+=e.key==='ArrowLeft'?-16:16;settle(p,true);render(p)
   })
   return p
 })
 function place(p,x){
   const q=pets[1-p.k],lo=rail.l,hi=rail.r-p.w
   x=clamp(x,lo,hi)
   if(!q.wrap.hidden&&x+p.w+4>q.x&&x<q.x+q.w+4){
     const a=q.x-p.w-4,b=q.x+q.w+4
     if(a>=lo&&(b>hi||Math.abs(x-a)<Math.abs(b-x)))x=a
     else if(b<=hi)x=b
     else{q.x=x>(lo+hi)/2?lo:rail.r-q.w;render(q);x=x>(lo+hi)/2?hi:lo}
   }
   return x
 }
 function settle(p,manual=false){
   p.x=place(p,p.x);p.slot=(p.x-rail.l)/Math.max(1,rail.r-rail.l-p.w)
   if(manual||p.home==null)p.home=p.slot
   p.y=p.vx=p.vy=0;p.walkAt=performance.now()+22000+Math.random()*26000
   pose(p,'rest')
 }
 function render(p){
   const x=Math.round(p.x),y=Math.round(rail.floor-p.h+p.y)
   p.wrap.style.transform='translate('+x+'px,'+y+'px)'
   p.wrap.style.zIndex=p.hold?'80':'54'
   p.bubble.style.left=x<innerWidth/2?'95%':'auto';p.bubble.style.right=x<innerWidth/2?'auto':'95%'
 }
 function cancelPair(){
   nextPair=performance.now()+45000+Math.random()*30000
   if(!together)return
   together=null
   for(const p of pets){p.y=0;settle(p)}
 }
 function playTogether(which=scene++%3){
   if(!rail||!enabled||!active()||pets.some(p=>p.hold||p.wrap.hidden||p.mode==='fly'))return
   const [a,b]=[...pets].sort((a,b)=>a.x-b.x)
   const gap=a.w+4
   const start=clamp((a.x+b.x-gap)*.5,rail.l,rail.r-gap-b.w)
   const shift=which===0?(start-rail.l>rail.r-start-gap-b.w?-1:1)*Math.min(58,(rail.r-rail.l-gap-b.w)*.42):0
   together={a,b,from:[a.x,b.x],start,gap,shift,which,at:performance.now(),join:Math.max(500,Math.abs(start-a.x)*5,Math.abs(start+gap-b.x)*5)}
   for(const p of pets){p.y=0;p.bubble.hidden=true;pose(p,'walk',5000)}
   wake()
 }
 function duo(now){
   const {a,b,from,start,gap,shift,which,at,join}=together
   const time=now-at,run=which===0?1380:0,hold=which===2?3000:1600
   const ease=t=>.5-.5*Math.cos(Math.PI*clamp(t,0,1))
   if(time>join+run+hold+join){cancelPair();return}
   const delta=clamp(start+shift,rail.l,rail.r-gap-b.w)-start
   for(const [j,p] of [a,b].entries()){
     const dest=start+j*gap,runT=time-join,returnT=runT-run-hold
     let mode='walk',x=from[j]+(dest-from[j])*ease(time/join)
     if(time>=join){
       x=dest
       if(run&&runT<run){
         const lead=(delta>0)===(j===1)
         const lag=lead?0:110
         const phase=(runT-lag)/575
         x=dest+delta*(phase<1?ease(phase):1-ease(phase-1))
         if(lead&&phase>1&&phase<2)p.y=-Math.sin((phase-1)*Math.PI)*21
         else p.y=0
       }else if(returnT<0){mode=which===2?'nap':'love';p.y=0}
       else x=dest+(from[j]-dest)*ease(returnT/join)
     }
     p.face=mode==='walk'&&Math.abs(x-p.x)>.01?Math.sign(x-p.x):(j===0?1:-1)
     p.x=clamp(x,rail.l,rail.r-p.w)
     if(p.mode!==mode)pose(p,mode,5000)
     paint(p,now);render(p)
   }
 }
 function interact(k,row,message){
   cancelPair()
   const p=pets[k]
   const list=k?['sneeze','joy','flap','nap']:['wave','joy','hum','flap']
   const anim=({3:'wave',4:'joy',8:'flap',7:'hum',6:'nap'})[row]||list[p.turn++%list.length]
   talk(p,message)
   p.y=0;pose(p,active()?anim:'rest',1300);wake()
 }
 function step(now){
   raf=0
   if(dead||!rail||document.hidden||!enabled)return
   const dt=Math.min(.033,(now-prev)/1000);prev=now
   if(together){duo(now);raf=requestAnimationFrame(step);return}
   if(active()&&rail.roam&&!working&&now>nextPair&&!pets[1].wrap.hidden&&pets.every(p=>p.mode==='rest')){playTogether();return}
   let busy=false
   for(const p of pets){
     if(p.wrap.hidden)continue
     if(!p.hold){
       if(!active()&&p.mode!=='rest'){settle(p)}
       else if(active()&&working&&p.mode==='rest'){
         pose(p,p.k?'ember':'type',1900)
       }else if(active()&&working&&(p.mode==='type'||p.mode==='ember')){
         // Keep a steady beat during a long reply.
       }else if(p.mode==='fly'){
         p.vy+=1760*dt;p.y+=p.vy*dt;p.x+=p.vx*dt
         if(p.y<p.h-rail.floor){p.y=p.h-rail.floor;p.vy=Math.abs(p.vy)*.3}
         if(p.x<rail.l||p.x>rail.r-p.w){p.x=clamp(p.x,rail.l,rail.r-p.w);p.vx*=-.53}
         if(p.y>=0){p.y=0;p.vy*=-.3;p.vx*=.54;if(Math.abs(p.vy)<83)settle(p,true)}
       }else if(p.mode==='walk'){
         p.dest=clamp(p.dest,rail.l,rail.r-p.w)
         const dx=p.dest-p.x
         if(Math.abs(dx)<1.2||now>p.end)settle(p)
         else p.x+=Math.sign(dx)*Math.min(Math.abs(dx),dt*25)
       }else if(p.mode!=='rest'){
         if(p.mode==='joy')p.y=-Math.sin(Math.min(1,(now-p.start)/570)*Math.PI)*27
         if(now>=p.end){p.y=0;pose(p,'rest')}
       }else if(active()&&rail.roam&&now>p.walkAt){
         // Bias short strolls toward the user's drop position without a hard stop there.
         const home=rail.l+(p.home??p.slot)*(rail.r-rail.l-p.w)
         const rightChance=.5+.35*Math.tanh((home-p.x)/65)
         const hop=(Math.random()<rightChance?1:-1)*(18+Math.random()*25)
         const other=pets[1-p.k]
         let lo=rail.l,hi=rail.r-p.w
         if(!other.wrap.hidden&&!other.hold&&other.mode!=='fly'){
           const target=other.mode==='walk'?other.dest:other.x
           if(other.x>p.x)hi=Math.min(hi,Math.min(other.x,target)-4-p.w)
           else lo=Math.max(lo,Math.max(other.x,target)+other.w+4)
         }
         p.dest=clamp(p.x+hop,lo,hi)
         if(Math.abs(p.dest-p.x)<12)p.dest=clamp(p.x-hop,lo,hi)
         if(lo>hi||Math.abs(p.dest-p.x)<3)p.walkAt=now+12000
         else{p.face=p.dest>p.x?1:-1;pose(p,'walk',2650)}
       }else if(active()&&now>p.next){
         const states=p.k?['blink','wag','flap','nap','sneeze']:['blink','hum','blink','wave','nap']
         const m=states[Math.floor(Math.random()*states.length)]
         pose(p,m,m==='blink'?150:m==='nap'?1800:1050)
       }
     }
     if(p.mode!=='rest'){paint(p,now);busy=true}
     render(p)
   }
   if(busy)raf=requestAnimationFrame(step)
   else if(active())alarm=setTimeout(wake,500)
 }
 function wake(){clearTimeout(alarm);if(!dead&&!raf){prev=performance.now();raf=requestAnimationFrame(step)}}
 function hide(){if(together)cancelPair();enabled=false;clearTimeout(alarm);for(const p of pets){p.wrap.hidden=true;if(p.hold){p.hold=null;p.y=0;pose(p,'rest')}}}
 function layout(l,r,floor,cfg,busy=false){
   if(!cfg.pet||r-l<42){hide();return}
   const moved=side!==cfg.side
   busy=busy&&cfg.work
   if(together&&(!active()||moved||busy!==working||!cfg.baby||Math.abs(rail.r-r)>1||Math.abs(rail.l-l)>1))cancelPair()
   working=busy
   if(!working)for(const p of pets)if(['type','ember'].includes(p.mode))pose(p,'rest')
   side=cfg.side;enabled=true;rail={l,r,floor,roam:cfg.roam}
   const size=Math.min(cfg.size,Math.floor((r-l-7)/2))
   for(const p of pets){
     p.wrap.hidden=p.k===1&&(!cfg.baby||size<28)
     p.w=p.k?Math.round(size*.91):Math.max(28,size)
     p.h=Math.round(p.w*22/24)
     p.el.style.width=p.w+'px';p.el.style.height=p.h+'px'
     if(moved){p.slot=p.home=null;p.hold=null;p.y=0;pose(p,'rest')}
   }
   for(const p of pets){
     if(p.wrap.hidden)continue
     if(!together&&!p.hold&&p.mode!=='fly'&&p.mode!=='walk'){
       if(p.slot==null){
         const gap=8+(p.k||pets[1].wrap.hidden?0:pets[1].w+7)
         p.x=side?l+gap:r-p.w-gap;p.slot=p.home=(p.x-l)/Math.max(1,r-l-p.w)
       }else p.x=l+p.slot*(r-l-p.w)
     }
     p.x=clamp(p.x,l,r-p.w);paint(p,performance.now());render(p)
   }
   if(!together&&!pets[1].wrap.hidden&&!pets.some(p=>p.hold||p.mode==='fly'||p.mode==='walk')){
     const [a,b]=pets
     if(a.x+a.w+4>b.x&&b.x+b.w+4>a.x){
       settle(a)
       render(a)
     }
   }
   wake()
 }
 return {layout,hide,interact,playTogether,stop(){dead=true;clearTimeout(alarm);cancelAnimationFrame(raf);pets.forEach(p=>clearTimeout(p.timer))}}
}
