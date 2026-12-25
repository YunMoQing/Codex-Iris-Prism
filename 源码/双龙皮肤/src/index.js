import {dragonPair} from './companions.js'
import {themes} from './assets.js'
import {sheet,local} from './style.js'
const labels=['深空黑曜','暖白画册','暖炭玄岩','白昼冷晶']
const defaults={mode:0,opacity:98,glow:22,motion:true,pet:true,baby:true,roam:true,work:true,wallpaper:true,overview:true,hud:true,ripple:true,size:48,side:false,meter:true,offset:0}
const range={mode:[0,4],opacity:[65,100],glow:[0,36],size:[32,92],offset:[0,80]}
// Only presentation choices can move between machines. Leave the local meter
// and overview switches untouched, even if a preset contains additional keys.
const portableKeys=Object.keys(defaults).filter(k=>!['meter','overview'].includes(k))
function presetText(prefs){
 const appearance=Object.fromEntries(portableKeys.map(k=>[k,prefs[k]]))
 return JSON.stringify({format:'iris-prism/1',appearance})
}
function readPreset(text){
 if(!text||text.length>4096)throw Error('size')
 const data=JSON.parse(text),obj=data?.appearance
 if(data?.format!=='iris-prism/1'||!obj||typeof obj!=='object'||Array.isArray(obj))throw Error('format')
 const keys=Object.keys(obj)
 if(!keys.length||keys.some(k=>!portableKeys.includes(k)||typeof obj[k]!==typeof defaults[k]||
  range[k]&&(!Number.isInteger(obj[k])||obj[k]<range[k][0]||obj[k]>range[k][1])))throw Error('value')
 return obj
}
function parsePrefs(obj){
 const out={...defaults}
 for(const [k,x] of Object.entries(defaults)){
  const v=obj?.[k]
  if(typeof x==='boolean'&&typeof v==='boolean')out[k]=v
  if(range[k]&&Number.isFinite(v))out[k]=Math.max(range[k][0],Math.min(range[k][1],Math.round(v)))
 }
 return out
}
const cssTokens=(cfg,bright)=>{
 const i=cfg.mode===4?Number(bright):cfg.mode
 const t=themes[i].theme
 return {'bg':t.surface,ink:t.ink,accent:t.accent,sidebar:['#0b0b0e','#EBE6DC','#10100F','#E8EEF6'][i],
  mint:i%2?'#10675f':'#80e4cd',gold:i%2?'#8c4915':'#ffce91','nav-duration':cfg.motion?'1.35s':'0s',scheme:i%2?'light':'dark',link:['#c3afff','#6533be','#cfb6ff','#6132bd'][i],
  panel:['#14151b','#fffefa','#1c1b19','#fff'][i],raised:['#22232c','#eee9df','#292620','#e5ebf7'][i],
  haze:cfg.glow/(i%2?58:36),peak:['#d49dfc','#de92b5','#e39c97','#72afe7'][i],
  muted:['#a09fac','#61594e','#b5aea3','#506078'][i],glass:cfg.opacity+'%',glow:cfg.glow+'%',time:cfg.motion?'.32s':'0s'}
}
const pc=x=>x==null?'—':Math.round(x)+'%'
const fmt=x=>x==null?'—':x>=1e6?(x/1e6).toFixed(1)+'M':x>=1000?(x/1000).toFixed(1)+'k':String(x)
const anchorSelector='.iris-editor,[class*="ComposerSurface-"]:not([class*="AnimateComposerSurface-"]),.composer-surface-chrome,[data-composer-floating-surface]'
const editorSelector='[data-composer-input],.ProseMirror[contenteditable="true"],[data-chatgpt-composer] textarea'
const mounted=Symbol.for('ct-iris-prism/active')
export function activate({onCleanup,node,ui,preview}){
 const doc=document,html=doc.documentElement
 if(!doc.body||window.self!==window.top)return
 window[mounted]?.()
 const css=doc.createElement('style'),vars=doc.createElement('style')
 css.textContent=sheet
 const shell=doc.createElement('div')
 shell.id='iris-prism-root'
 const root=shell.attachShadow({mode:'open'})
 const style=doc.createElement('style');style.textContent=local
 const para=(k,name)=>'<label class="line">'+name+'<input type="checkbox" data-k="'+k+'"></label>'
 const slider=(k,name)=>'<label class="line">'+name+'<span><input type="range" min="'+range[k][0]+'" max="'+range[k][1]+'" data-k="'+k+'"><output></output></span></label>'
 root.innerHTML='<div id="caption" hidden></div><canvas id="sky" hidden></canvas><div class="floating" id="aura" aria-hidden="true" hidden><i class="bloom"></i><i class="shine"></i><i class="dust"></i></div>'+
  '<div class="floating" id="bar"><button type="button" class="meter" aria-label="上下文与外观设置"><span id="more"></span><span class="dial"></span><b id="ct">—</b><span id="scopeNote" hidden></span></button><button type="button" class="gem" title="黑曜棱镜 · Alt + Shift + I" aria-label="黑曜棱镜设置"><i class="jewel"></i></button>'+
  '<div class="readout" hidden><div class="tube"><div class="vial" aria-hidden="true"><span><b class="foam"></b></span></div></div><div class="rs"><strong>上下文窗口</strong><div id="usageText"></div><div class="track"><i></i></div><div id="modelText"></div><small id="source"></small><div id="rates"><div><small></small><strong><span></span> <em>tok/s</em></strong></div><div><small>缓存命中</small><strong></strong></div></div><div id="quotaLine"></div></div></div></div>'+
  '<div id="dawn" aria-hidden="true" hidden><i></i></div>'+ 
  '<div class="box" role="dialog" aria-label="黑曜棱镜" hidden><div class="head"><div><span>✦</span>黑曜棱镜</div><button aria-label="关闭" id="close">×</button></div>'+
  '<div class="small">鸢尾紫　/　1.4.5　/　Alt + Shift + I</div><div class="stats"></div>'+
  '<div class="choices">'+labels.map((s,i)=>'<button data-m="'+i+'"><i class="dot" style="background:'+themes[i].theme.surface+'"></i>'+s+'</button>').join('')+'</div>'+
  '<label class="line">跟随系统深浅色<input type="checkbox" id="auto"></label>'+
  slider('opacity','面板不透明度')+slider('glow','输入框光晕')+para('motion','弹簧动效')+para('ripple','首页涟漪')+para('wallpaper','首页字符星尘')+((node||preview?.overview)?para('overview','首页本机用量概览'):'')+
  '<div class="sep"></div>'+para('pet','像素伙伴')+para('baby','小白龙')+para('roam','偶尔散步与结伴')+para('work','回复时的动作')+slider('size','伙伴大小')+para('side','伙伴放在左侧')+slider('offset','上移距离')+
  para('hud','输入框用量条')+(node?para('meter','读取本地用量'):'')+
  '<div class="line"><button class="soft" id="reset">还原预设</button><button class="soft" id="duo">双龙互动</button><button class="soft" id="jump">打个招呼</button></div>'+
  '<details id="transfer"><summary>分享外观与兼容性检查</summary>'+
  '<p class="small" id="compat"></p><textarea id="themeCode" maxlength="4096" spellcheck="false" aria-label="外观分享码" placeholder="在这里粘贴外观分享码"></textarea>'+
  '<div class="line"><button class="soft" id="exportLook">生成分享码</button><button class="soft" id="importLook">应用外观</button><button class="soft" disabled id="undoLook">撤销导入</button></div>'+
  '<div class="small" role="status" id="notice">仅分享配色、界面和伙伴设置，保留本机统计选项。</div></details></div>'
 root.append(style)
 const $=s=>root.querySelector(s)
 const box=$('.box'),bar=$('#bar'),dawn=$('#dawn'),aura=$('#aura'),readout=$('.readout')

 // Distribute the bubbles across the filled volume. CSS handles all motion, including pause while hidden.
 for(let n=0;n<15;n++){
   const bubble=doc.createElement('i')
   bubble.style.cssText='--x:'+(7+n*37%77)+'%;--size:'+(1.35+n*7%5*.48)+'px;--start:'+(5+n*43%89)+'%;--period:'+(2.6+n*7%11*.24)+'s;--delay:-'+(.16+n*.57)+'s'
   $('.foam').append(bubble)
 }
 const mq=matchMedia('(prefers-color-scheme: light)'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const controller=new AbortController()
 function on(el,ev,fn,capture=false){el.addEventListener(ev,fn,{capture,signal:controller.signal})}
 let cfg={...defaults},alive=true,latest=null,anchor,raf=0,saveTimer,req=0,scope='',locateAt=0,lightFrame=0,changed=false,prefsReady=!node
 // Native Windows caption buttons are drawn above the transparent overlay by Electron.
 const caption=$('#caption'),sky=$('#sky'),brush=sky.getContext('2d')
 let skyTimer=0,skyX=-9999,skyY=-9999,ink='',repairAt=0
 const fixed=new Set(),marked=new Set()
 const rgb=s=>{
   if(!/^(?:rgba?\(|color\(srgb )/.test(s))return []
   const c=(s.match(/-?[\d.]+/g)||[]).map(Number)
   return s.startsWith('color(')?c.map((x,i)=>i<3?Math.max(0,Math.min(255,x*255)):x):c
 }
 const luminance=arr=>arr.slice(0,3).map(x=>x/255).map(x=>x<.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((t,v,i)=>t+v*[.2126,.7152,.0722][i],0)
 function measureCaption(){
   const hostWin=navigator.platform.includes('Win')&&html.dataset.codexWindowType==='electron'
   const overlay=navigator.windowControlsOverlay
   const area=overlay?.visible&&overlay.getTitlebarAreaRect()
   caption.hidden=!hostWin||!!document.fullscreenElement||overlay?.visible===false||!!(area&&area.width>=innerWidth-1)
   if(!caption.hidden){
     caption.style.width=area?Math.min(240,Math.max(0,innerWidth-area.width-area.x))+'px':'clamp(0px,calc(100vw - env(titlebar-area-width,calc(100vw - 138px)) - env(titlebar-area-x,0px)),240px)'
     caption.style.height=area?area.height+'px':'env(titlebar-area-height,36px)'
   }
 }
 function repair(){
   measureCaption()
   // Only repair low-contrast text on solid controls. Never inspect button contents.
   for(const el of fixed)if(!el.isConnected){fixed.delete(el);el.removeAttribute('data-ir-contrast')}
   const controls=doc.querySelectorAll('button,[role=button][class*="bg-"],[role=dialog] button,[data-codex-approval-surface] button,[class*="Button-"],[data-ir-contrast]')
   for(const el of controls){
     if(el.closest('[data-sidebar-navigation-root],.monaco-editor,pre,[contenteditable=true]'))continue
     const style=getComputedStyle(el)
     const bg=rgb(style.backgroundColor)
     if(bg.length<3||bg[3]<.92||style.backgroundImage!=='none'){
       if(fixed.delete(el))el.removeAttribute('data-ir-contrast')
       continue
     }
     const l=luminance(bg),fix=l>.19?'dark':'light'
     const low=color=>{
       const fg=rgb(color)
       if(fg.length<3||fg[3]===0)return false
       const f=luminance(fg)
       return (Math.max(l,f)+.05)/(Math.min(l,f)+.05)<4.5
     }
     const child=el.querySelector('span,svg')
     if((fixed.has(el)||low(style.color)||child&&low(getComputedStyle(child).color))&&el.dataset.irContrast!==fix){
       el.dataset.irContrast=fix;fixed.add(el)
     }
   }
 }
 const powerState=new WeakMap(),flashes=new Set()
 const chipSel='[data-composer-model-picker] button,button[data-composer-model-picker],button[data-composer-navigation-target="reasoning"],button:has([class*="ModelPickerTriggerContent-"]),.iris-editor #theme'
 let lastEffort='',lastButton,shine,chipTimer
 function clearChip(){
   clearTimeout(chipTimer)
   shine?.cancel()
   for(const key of ['chip','burst','relative'])lastButton?.removeAttribute('data-ir-'+key)
   lastButton=null;lastEffort=''
 }
 function pulseChip(){
   if(!lastButton||!active()||doc.hidden)return
   const btn=lastButton
   clearTimeout(chipTimer)
   btn.setAttribute('data-ir-burst','')
   chipTimer=setTimeout(()=>btn.removeAttribute('data-ir-burst'),850)
   shine?.cancel()
   shine=gleam(btn,[{filter:'brightness(1)'},{filter:'brightness(1.23) drop-shadow(0 0 5px #ad88ff80)',offset:.22},{filter:'brightness(1)'}],600)
 }
 function syncChip(){
   const btn=anchor?.querySelector(chipSel)
   if(lastButton&&(!active()||btn!==lastButton||!btn.isConnected))clearChip()
   if(!btn||!active()||!btn.isConnected)return
   const chosen=btn.dataset.selectedReasoningEffort||btn.querySelector('[data-selected-reasoning-effort]')?.dataset.selectedReasoningEffort||btn.querySelector('[data-reasoning-effort]')?.dataset.reasoningEffort
   const open=btn.matches('[aria-expanded=true],[data-state=open]')||!!doc.querySelector('[data-model-picker-power-slider][data-ir-motion]')
   const mode=open?'open':'ready'
   if(!lastButton){
     lastButton=btn
     if(getComputedStyle(btn).position==='static')btn.setAttribute('data-ir-relative','')
   }
   if(!btn.hasAttribute('data-ir-burst')&&((open&&btn.dataset.irChip!=='open')||(chosen&&lastEffort&&chosen!==lastEffort)))pulseChip()
   if(btn.dataset.irChip!==mode)btn.dataset.irChip=mode
   lastEffort=chosen
 }
 function gleam(el,frames,ms){
   const a=el.animate(frames,{duration:ms,easing:'cubic-bezier(.17,.72,.21,1)'})
   flashes.add(a)
   a.onfinish=a.oncancel=()=>flashes.delete(a)
   return a
 }
 function clearLevel(el){
   el.removeAttribute('data-ir-level');el.removeAttribute('data-ir-motion')
   powerState.delete(el);marked.delete(el)
 }
 function effort(){
   if(!active())for(const a of flashes)a.cancel()
   for(const el of marked)if(!el.isConnected)clearLevel(el)
   for(const el of doc.querySelectorAll('[data-model-picker-power-slider]')){
     if(!el.getClientRects().length){if(marked.has(el))clearLevel(el);continue}
     const slider=el.querySelector('[role=slider][aria-valuenow],input[type=range]')
     const ticks=[...el.querySelectorAll('[class*="TickRail-"] > [data-selected],[data-single-tick] > [data-selected]')]
     let pos=Number(slider?.getAttribute('aria-valuenow')??slider?.value),max=Number(slider?.getAttribute('aria-valuemax')??slider?.max)
     if(ticks.length>=2){
       max=ticks.length-1;pos=ticks.findLastIndex(t=>t.dataset.selected==='true'||t.closest('[data-passed=true]'))
       if(pos<0)pos=0
     }
     const rank=el.querySelector('[data-selected=true][data-reasoning-effort]')?.dataset.reasoningEffort||anchor?.querySelector('[data-selected-reasoning-effort]')?.dataset.selectedReasoningEffort
     const level=el.querySelector('[data-highlighted=true][data-fast-mode]')?'crystal':max>0&&Number.isFinite(pos)?(pos>=max?'crystal':pos>=max*.65?'matrix':'stars'):
       ['xhigh','max','ultra'].includes(rank)?'crystal':rank==='high'?'matrix':'stars'
     const motion=active()&&!el.querySelector('[data-reduced-motion=true],[data-dragging][data-locked=true],[data-dragging][data-disabled]')
     const fast=!!el.querySelector('[data-fast-mode=true]')||!!el.closest('[data-model-picker-view]')?.querySelector('[data-fast-mode-enabled=true]')
     const old=powerState.get(el),id=[pos,max,rank,level,fast].join('/')
     if(el.dataset.irLevel!==level)el.dataset.irLevel=level
     el.toggleAttribute('data-ir-motion',motion)
     marked.add(el)
     if(old?.id===id)continue
     if(old)for(const a of old.fx)a.cancel()
     const fx=[]
     powerState.set(el,{id,fx})
     if(!motion||!old)continue
     pulseChip()
     const thumb=el.querySelector('[class^="Thumb-"],[class*=" Thumb-"]')
     const range=el.querySelector('[class^="Range-"],[class*=" Range-"],[class^="Fill-"]')
     const hue=level==='crystal'?'#c9eeff':level==='matrix'?'#e2acff':'#bea1ff'
     if(thumb)fx.push(gleam(thumb,[{scale:'.8'},{scale:'1.16',offset:.43},{scale:'1'}],360))
     if(range)fx.push(gleam(range,[{filter:'brightness(1)'},{filter:'brightness(1.55) saturate(1.22)',offset:.18},{filter:'brightness(1)'}],520))
     fx.push(gleam(el,[{boxShadow:'0 0 3px transparent'},{boxShadow:'0 0 19px '+hue+'66,inset 0 0 0 1px '+hue,offset:.2},{boxShadow:'0 0 14px var(--ir-sheen),inset 0 0 0 1px var(--ir-line)'}],600))
   }
   syncChip()
 }
 // Only reserve space for an actual menu. Tooltips share portal hosts and
 // data-state attributes with menus, so neither is evidence of an open menu.
 const popupSel='[role=menu],[role=listbox],[role=dialog],[data-model-picker-view],[data-radix-menu-content],[data-floating-ui-portal] [role=menuitem],[data-composer-overlay-floating-ui] [role=option],dialog[open],:popover-open'
 const tipSel='[role=tooltip],[data-radix-tooltip-content],[data-state=delayed-open],[data-state=instant-open]'
 const tipView='[role=tooltip],[data-radix-tooltip-content],[class^="Tooltip-"][data-side],[class*=" Tooltip-"][data-side],[data-radix-popper-content-wrapper] > :is([data-state=instant-open],[data-state=delayed-open])'
 const portalWatch=popupSel+','+tipView
 const shiftedTips=new Map()
 function clearTip(el){
   el.style.removeProperty('--ir-tip-shift')
   el.removeAttribute('data-ir-tip-shift')
   shiftedTips.delete(el)
 }
 function alignTips(){
   // Electron's caption glyphs also paint over the top layer. Offset only the
   // colliding popper, keeping its positioning transform and trigger intact.
   const zone=caption.getBoundingClientRect(),keep=new Set()
   if(zone.width&&zone.height)for(const tip of doc.querySelectorAll(tipView)){
     if(tip.closest('[hidden],[inert],[aria-hidden=true]'))continue
     // Top-layer and fixed children can have an empty, viewport-sized or
     // unrelated wrapper. Never translate that wrapper or its other children.
     const wrap=tip.closest('[data-radix-popper-content-wrapper]')
     const host=wrap?.getBoundingClientRect(),rect=tip.getBoundingClientRect()
     if(rect.width<5||rect.height<5)continue
     const el=wrap&&!tip.matches(':popover-open')&&wrap.childElementCount===1&&
       host.width>=5&&host.height>=5&&host.width<=rect.width+36&&host.height<=rect.height+20?wrap:tip
     if(keep.has(el))continue
     const b=el===wrap?host:rect,prev=shiftedTips.get(el)||0
     if(b.width<5||b.height<5||b.width>innerWidth*.8||b.height>innerHeight*.5||
       b.right<=zone.left-2||b.left>=zone.right||b.top-prev>=zone.bottom+2||b.bottom-prev<=zone.top)continue
     const id=tip.querySelector('[role=tooltip]')?.id||tip.id
     const trigger=id&&doc.querySelector('[aria-describedby~="'+CSS.escape(id)+'"]')
     const below=trigger&&trigger.getBoundingClientRect().bottom
     const y=below>zone.bottom&&below<zone.bottom+80?below+6:zone.bottom+42
     const shift=Math.ceil(Math.min(y,innerHeight-b.height-6)-(b.top-prev))
     if(shift<=0)continue
     keep.add(el)
     if(shift===prev)continue
     shiftedTips.set(el,shift)
     el.style.setProperty('--ir-tip-shift',shift+'px')
     el.setAttribute('data-ir-tip-shift','')
   }
   for(const el of shiftedTips.keys())if(!keep.has(el))clearTip(el)
 }
 let panels=[],frame=0,follow=0,lastClip=''
 function intersect(a,b,g=0){
   return a.right+g>b.left&&a.left-g<b.right&&a.bottom+g>b.top&&a.top-g<b.bottom
 }
 // Only the painted pixels of menus and pills occlude the pets. Never feed
 // the size or position of transient UI into their movement coordinates.
 function cutouts(regions){
   function hole({left:x,top:y,right:r,bottom:b,radius}){
     const d=Math.min(radius,(r-x)/2,(b-y)/2)
     const corner=(x,y)=>d?'A'+d+' '+d+' 0 0 1 '+x+' '+y:'L'+x+' '+y
     return 'M'+(x+d)+' '+y+'H'+(r-d)+corner(r,y+d)+'V'+(b-d)+corner(r-d,b)+'H'+(x+d)+corner(x,b-d)+'V'+(y+d)+corner(x+d,y)+'Z'
   }
   return regions.length?'path(evenodd,"M0 0H'+innerWidth+'V'+innerHeight+'H0Z '+regions.map(hole).join(' ')+'")':''
 }
 const utilitySel=':is([data-composer-utility-rail],[data-composer-utility-bar-scroll-area],[data-responsive-home-utility-bar]) :is(button,[role=button])'
 function maskPills(left,right,y){
   const pills=[]
   if(cfg.pet)for(const el of doc.querySelectorAll(utilitySel)){
     if(el.closest('[hidden],[role=menu],[role=dialog]')||el.parentElement?.closest(utilitySel))continue
     const rect=el.getBoundingClientRect()
     if(rect.width<4||rect.height<4||rect.bottom<y-cfg.offset-cfg.size-36||rect.top>=y||rect.right<=left||rect.left>=right)continue
     const style=getComputedStyle(el)
     if(style.visibility==='hidden'||style.opacity==='0')continue
     const scroll=el.closest('[data-composer-utility-bar-scroll-area]')?.getBoundingClientRect()
     const x0=Math.max(rect.left,scroll?.left??0),x1=Math.min(rect.right,scroll?.right??innerWidth)
     if(x1<=x0)continue
     pills.push({left:x0,right:x1,top:rect.top,bottom:rect.bottom,radius:rect.height/2})
   }
   const mask=cutouts(pills)
   if(lastPills!==mask){walkway.style.clipPath=mask;lastPills=mask}
 }
 function portals(){
   alignTips()
   const regions=[]
   for(const el of doc.querySelectorAll(popupSel)){
     // A native popover can be a viewport-sized host for a smaller panel.
     if(el.matches(':popover-open')&&el.querySelector('[role=menu],[role=listbox],[role=dialog],[data-model-picker-view]'))continue
     if(el.closest(tipSel)||el.closest('[hidden],[inert],[aria-hidden=true]')||anchor&&el.contains(anchor))continue
     if(el.matches(':popover-open')&&!el.matches('[role=menu],[role=listbox],[role=dialog],[data-model-picker-view]')&&
       (!el.querySelector('[role=menuitem],button,[role=option],[data-model-picker-view]')||el.querySelector(tipSel)))continue
     const b=el.getBoundingClientRect()
     if(b.width<4||b.height<4||b.left>=innerWidth||b.top>=innerHeight||b.right<0||b.bottom<0||getComputedStyle(el).visibility==='hidden')continue
     const r={left:Math.floor(b.left),right:Math.ceil(b.right),top:Math.floor(b.top),bottom:Math.ceil(b.bottom),radius:parseFloat(getComputedStyle(el).borderTopLeftRadius)||0}
     // Nested menu content must not punch a second hole through an even-odd clip.
     for(let i=regions.length-1;i>=0;i--){
       const q=regions[i]
       if(!intersect(r,q))continue
       regions.splice(i,1)
       if(q.left<=r.left&&q.right>=r.right&&q.top<=r.top&&q.bottom>=r.bottom)r.radius=q.radius
       r.left=Math.min(r.left,q.left);r.right=Math.max(r.right,q.right)
       r.top=Math.min(r.top,q.top);r.bottom=Math.max(r.bottom,q.bottom)
       i=regions.length
     }
     regions.push(r)
   }
   panels=regions
   const mask=cutouts(regions)
   if(mask===lastClip)return false
   lastClip=mask;decor.style.clipPath=mask
   if(!readout.hidden&&regions.some(r=>intersect(r,readout.getBoundingClientRect(),6)))readout.hidden=true
   return true
 }
 // Pick a clear horizontal span without modifying the native menu or its target.
 function freeSpan(left,right,top,bottom){
   let best=[left,left],x=left
   const cuts=panels.slice()
   for(const r of cuts.sort((a,b)=>a.left-b.left)){
     if(r.bottom<=top||r.top>=bottom||r.right<left-6||r.left>right+6)continue
     const edge=Math.min(right,r.left-6)
     if(edge-x>best[1]-best[0])best=[x,edge]
     x=Math.max(x,r.right+6)
   }
   return right-x>best[1]-best[0]?[x,right]:best
 }
 function positionMeter(left,right,y,bx,by,bw){
   if(bar.hidden||!panels.some(r=>intersect(r,{left:bx,right:bx+bw,top:by,bottom:by+26},4)))return {bx,by}
   const rows=[y-34,y-cfg.offset-cfg.size-32,...panels.filter(r=>r.right>left&&r.left<right).map(r=>r.top-34).sort((a,b)=>b-a)]
   for(const row of rows){
     if(row<42||row>y-30)continue
     const [a,b]=freeSpan(left+4,right-4,row-4,row+30)
     if(b-a>=bw)return {bx:cfg.side?b-bw:a,by:row}
   }
   return {bx,by}
 }
 function uiSync(track=false){
   if(track===true)follow=performance.now()+275
   if(!frame)frame=requestAnimationFrame(()=>{
     frame=0
     if(!alive||doc.hidden)return
     if(portals())layout()
     else effort()
     if(performance.now()<follow)uiSync()
   })
 }
 const changes=new MutationObserver(list=>{
   let sync=false
   for(const m of list){
     if(m.type==='childList'){
       if([...m.addedNodes,...m.removedNodes].some(n=>n.nodeType===1&&(n.matches(portalWatch)||n.querySelector(portalWatch)))){uiSync(true);return}
     }else if(['aria-expanded','hidden','aria-hidden','inert','popover','role'].includes(m.attributeName)||m.attributeName==='data-state'&&m.target.matches(portalWatch)){
       uiSync(true);return
     }
     if(m.target.closest?.('[data-model-picker-view],[data-model-picker-power-slider],[data-selected-reasoning-effort]'))sync=true
   }
   if(sync)uiSync()
 })
 changes.observe(doc.body,{childList:true,subtree:true,attributes:true,attributeFilter:['data-state','data-selected','data-highlighted','aria-valuenow','aria-expanded','aria-hidden','hidden','inert','role','popover','data-fast-mode','data-fast-mode-enabled','data-selected-reasoning-effort']})
 on(doc,'toggle',()=>uiSync(true),true)
 on(doc,'pointerup',uiSync,true);on(doc,'keydown',uiSync,true)
 on(doc,'pointermove',e=>{if(e.target.closest?.('[data-model-picker-power-slider]'))uiSync()},true)
 const homeQuery='.home-composer-anchor,[data-composer-placement=home],[data-home-feed-composer],.ir-demo-home,[class*="HomeComposer-"]'
 const pageHome=()=>!!anchor?.isConnected&&!!(anchor.closest(homeQuery)||anchor.closest('[data-codex-composer-root]')?.querySelector('[data-responsive-home-utility-bar]')&&doc.querySelector('[data-testid="home-icon"]'))
 const insight=doc.createElement('section')
 insight.id='insight';insight.hidden=true;insight.setAttribute('aria-label','本机用量概览')
 insight.innerHTML='<div class="insHead"><div class="insTitle"><svg viewBox="0 0 20 20"><path d="M3 15V9m5 6V4m5 11V7m5 8V2"/></svg>本机用量</div><div style="flex:1"></div><div class="insSwitch"><button data-days="182">26 周</button><button data-days="30">30 天</button><button data-days="7">7 天</button></div><button id="fold" aria-label="收起用量概览" aria-expanded="true">⌃</button></div><div id="insBody"><div id="figures"></div><div id="grid" aria-hidden="true"></div><div class="insNote"><span id="dayInfo"></span><div class="legend">少 '+[0,21,44,72,100].map(n=>'<i style="--q:'+n+'%"></i>').join('')+' 多</div></div></div>'
 const decor=doc.createElement('div'),walkway=doc.createElement('div')
 let lastPills=''
 decor.id='decor';walkway.id='walkway'
 decor.append(dawn,aura,walkway,bar,insight)
 root.append(decor)
 let days=182,archive=null,requested=0,historySeq=0,digest='',inHome=false,loadingHome=false
 const helloMarks=new Map()
 function clearGreeting(){
   for(const item of helloMarks.keys()){
     item.removeAttribute('data-ir-hello');item.style.removeProperty('--ir-dx');item.style.removeProperty('--ir-dy')
   }
   helloMarks.clear()
 }
 function greet(item,kind,x,y,child=item){
   const old=helloMarks.get(item)||[0,0]
   if(item.dataset.irHello!==kind)item.dataset.irHello=kind
   const r=child.getBoundingClientRect()
   const dx=Math.round(old[0]+x-(kind==='logo'?r.left+r.width/2:r.left))
   const dy=Math.round(old[1]+y-(r.top+r.height/2))
   if(dx!==old[0])item.style.setProperty('--ir-dx',dx+'px')
   if(dy!==old[1])item.style.setProperty('--ir-dy',dy+'px')
   helloMarks.set(item,[dx,dy])
 }
 function drawSummary(){
   const cells=archive?.days||[],data=cells.slice(-days)
   const sum=k=>data.reduce((a,c)=>a+(c[k]||0),0)
   const count=sum('count'),eligible=sum('eligible')
   const total=x=>x==null?'—':x>=1e9?(x/1e9).toFixed(2)+'B':fmt(x)
   const tiles=[['会话数',count],['Token 总量',sum('tokens')],['缓存命中',eligible?(100*sum('cached')/eligible).toFixed(1)+'%':'—'],['活跃天数',data.filter(x=>x.count).length],['输入 Token',sum('input')],['输出 Token',sum('output')]]
   $('#figures').innerHTML=tiles.map(([label,v])=>'<div><small>'+label+'</small><b>'+(cells.length?typeof v==='string'?v:total(v):'—')+'</b></div>').join('')
   const peak=Math.max(1,...data.map(c=>c.tokens))
   const grid=$('#grid'),frag=doc.createDocumentFragment()
   for(const [i,c] of cells.entries()){
     const dot=doc.createElement('i'),dim=i<cells.length-days
     const power=dim||!c.tokens?0:Math.round(18+82*Math.sqrt(c.tokens/peak))
     dot.style.setProperty('--q',power+'%');dot.toggleAttribute('data-dim',dim)
     dot.dataset.day=c.day.replaceAll('/','-')+' · '+c.count+' 个会话 · '+total(c.tokens)+' tokens'
     frag.append(dot)
   }
   grid.replaceChildren(frag)
   grid.hidden=!cells.length
   digest=loadingHome?'正在读取本机用量…':!cells.length?'暂无本机记录':(preview?'演示 · ':'')+'按会话创建日汇总'+(archive.missed?' · '+archive.missed+' 份未计入':' · 仅本机')
   $('#dayInfo').textContent=digest
   for(const btn of insight.querySelectorAll('[data-days]'))btn.setAttribute('aria-pressed',String(+btn.dataset.days===days))
 }
 on($('#grid'),'pointerover',e=>{$('#dayInfo').textContent=e.target.dataset.day||digest})
 on($('#grid'),'pointerleave',()=>$('#dayInfo').textContent=digest)
 on(insight,'click',e=>{
   if(e.target.dataset.days){days=+e.target.dataset.days;drawSummary()}
   if(e.target.closest('#fold')||insight.hasAttribute('data-folded')){
     const folded=insight.toggleAttribute('data-folded')
     $('#fold').textContent=folded?'⌄':'⌃'
     $('#fold').setAttribute('aria-expanded',String(!folded))
     $('#fold').setAttribute('aria-label',folded?'展开用量概览':'收起用量概览')
     schedule()
   }
 })
 async function getSummary(){
   const seq=++historySeq
   loadingHome=true;requested=Date.now();if(!archive)drawSummary()
   const info=preview?preview.overview:await node.invoke('overview',{}).catch(()=>null)
   if(!alive||seq!==historySeq)return
   archive=Array.isArray(info?.days)?info:null;loadingHome=false;drawSummary();schedule()
 }
 function placeSummary(show,b){
   const hide=()=>{insight.hidden=true;if(helloMarks.size)clearGreeting()}
   if(!show||!cfg.meter||!cfg.overview||!prefsReady||!(node||preview?.overview)||b.width<328||b.top<306)return hide()
   const w=Math.min(520,Math.floor(b.width-18)),x=Math.round(b.left+(b.width-w)/2)
   if(x<0||x+w>innerWidth)return hide()
   const head=[...doc.querySelectorAll('.text-center.select-none h1:not([inert],[aria-hidden=true]),[class*="Greeting-"] h1:not([inert],[aria-hidden=true])')].find(h=>{
     const r=h.getBoundingClientRect();return r.width>0&&r.left>=b.left-40&&r.right<=b.right+40&&r.top<b.top
   })
   const group=head?.closest('.text-center.select-none')
   const logo=doc.querySelector('[data-testid="home-icon"]')
   const hasGreeting=group&&logo&&logo.getClientRects().length
   if(helloMarks.size&&(!hasGreeting||!helloMarks.has(group)||!helloMarks.has(logo)))clearGreeting()
   let top= Math.max(88,Math.min(103,innerHeight*.09))
   if(hasGreeting){
     greet(group,'title',x+31,top+12,head)
     greet(logo,'logo',x+11,top+12)
     const hr=head.getBoundingClientRect()
     if(hr.width>w-34||hr.height>45){clearGreeting();return hide()}
     top+=38
   }else if(head||logo){
     const r=(head||logo).getBoundingClientRect()
     if(r.bottom+244<b.top)top=r.bottom+18
     else return hide()
   }
   const space=b.top-top-80
   if(space<112)return hide()
   insight.style.left=x+'px';insight.style.top=Math.round(top)+'px';insight.style.width=w+'px'
   insight.classList.toggle('compact',space<354||w<395)
   insight.classList.toggle('tight',space<213||w<365)
   insight.hidden=false
   if(!loadingHome&&Date.now()-requested>180000)getSummary()
   if(insight.offsetHeight>space)hide()
 }

 function paintSky(){
   if(!alive||sky.hidden||doc.hidden)return
   const w=sky.width,h=sky.height,b=sky.getBoundingClientRect(),ctx=brush
   const t=active()?performance.now()/1000:0
   ctx.clearRect(0,0,w,h);ctx.font='10px Consolas,monospace'
   ctx.fillStyle=ink
   const rnd=n=>{const x=Math.sin(n*12.9898)*43758.5453;return x-Math.floor(x)}
   // Procedural runes, with an empty band behind the central heading and editor.
   for(let j=0;j<Math.ceil(h/22);j++)for(let k=0;k<Math.ceil(w/102);k++){
     const id=j*131+k,n=rnd(id+1)
     const x=k*102+9,y=j*22+10+3*Math.sin(t*.19+n*9)
     const d=Math.abs(x+40-w/2)/w
     if((d<.21&&y>h*.13&&y<h*.75)||y>h-150)continue
     ctx.globalAlpha=.012+n*.041
     ctx.fillText((Math.floor(n*1e12).toString(16)+'  ·  ').toUpperCase(),x,y)
   }
   for(let i=1;i<Math.min(137,w*.14);i++){
     const n=rnd(i),x=w*n+8*Math.sin(i+t*.2),y=h*rnd(i+204)+7*Math.cos(i+t*.23)
     const distance=Math.hypot(skyX-b.left-x,skyY-b.top-y)
     const hot=active()?Math.max(0,1-distance/136):0
     ctx.globalAlpha=.11+.18*(1+Math.sin(t*.9+i))*.5+hot*.57
     const size=i%9===0?1.5:1
     ctx.fillRect(x,y,size,size)
     if(i%9===0||hot>.54){ctx.fillRect(x-2,y,5,1);ctx.fillRect(x,y-2,1,5)}
   }
   ctx.globalAlpha=1
 }
 function skyLayout(show){
   const sidebar=doc.querySelector('.app-shell-left-panel,.rail.sidebar-navigation')?.getBoundingClientRect()
   const left=sidebar&&sidebar.width&&sidebar.right<innerWidth*.5?Math.round(sidebar.right):0
   const w=innerWidth-left,h=Math.max(0,innerHeight-60)
   if(!show||!cfg.wallpaper||!w||!h){sky.hidden=true;return}
   const dirty=sky.width!==w||sky.height!==h||sky.hidden||ink!==getComputedStyle(html).getPropertyValue('--ir-link')
   sky.hidden=false
   if(dirty){
     sky.style.left=left+'px';sky.width=w;sky.height=h
     ink=getComputedStyle(html).getPropertyValue('--ir-link');paintSky()
   }
 }
 function workSignal(){
   const sel='button:is([aria-label="停止"],[aria-label="停止生成"],[aria-label="停止回复"],[aria-label="Stop"],[aria-label="Stop generating"],[aria-label="Stop generation"],[aria-label="中断"],[aria-label="停止任务"],[aria-label="Interrupt"],[aria-label="Stop task"],[data-testid=stop-button],[data-testid=composer-stop-button]),[data-composer-trailing-controls] [data-state=streaming]'
   return !!anchor?.querySelector(sel)?.getClientRects().length
 }
 on(doc,'input',e=>{if(e.target.closest?.('[data-model-picker-power-slider]'))effort()},true)
 const attr=html.getAttribute('data-iris')
 const pair=dragonPair({root:walkway,on,active:()=>active(),open,talk(p,message){
   clearTimeout(p.timer)
   p.bubble.hidden=true;if(!message)return
   p.bubble.textContent=message;p.bubble.hidden=false
   p.timer=setTimeout(()=>{p.bubble.hidden=true},1350)
 }})
 const off=()=>{
  if(!alive)return
  alive=false
  clearInterval(tick);clearInterval(updater);pair.stop();cancelAnimationFrame(lightFrame);clearTimeout(saveTimer);cancelAnimationFrame(raf)
  if(changed&&node)node.invoke('save',cfg).catch(()=>{})
  clearInterval(skyTimer)
  for(const el of fixed)el.removeAttribute('data-ir-contrast')
  for(const el of marked)clearLevel(el)
  changes.disconnect();cancelAnimationFrame(frame)
  for(const a of flashes)a.cancel()
  clearChip()
  for(const el of shiftedTips.keys())clearTip(el)
  clearGreeting();historySeq++
  controller.abort();unreg?.()
  css.remove();vars.remove();shell.remove()
  if(attr==null)html.removeAttribute('data-iris');else html.setAttribute('data-iris',attr)
  if(window[mounted]===off)delete window[mounted]
 }
 let unreg,tick,updater
 window[mounted]=off
 onCleanup?.(off)
 doc.head.append(css,vars);doc.body.append(shell)
 const active=()=>cfg.motion&&!reduce.matches
 function refresh(save=false){
  repairAt=0
  readout.toggleAttribute('data-ir-animate',active())
  const tokens=cssTokens({...cfg,motion:active()},mq.matches)
  vars.textContent='html[data-iris]{'+Object.entries(tokens).map(([k,v])=>'--ir-'+k+':'+v+';').join('')+'}'
  html.dataset.iris=String(cfg.mode===4?+mq.matches:cfg.mode)
  for(const el of root.querySelectorAll('[data-k]')){
   const k=el.dataset.k
   if(el.type==='checkbox')el.checked=cfg[k]
   else{el.value=cfg[k];el.nextElementSibling.textContent=cfg[k]+(['offset','size'].includes(k)?'px':'%')}
  }
  for(const b of root.querySelectorAll('[data-m]'))b.setAttribute('aria-pressed',String(+b.dataset.m===cfg.mode))
  $('#auto').checked=cfg.mode===4
  if(save){
   changed=true; clearTimeout(saveTimer)
   if(node)saveTimer=setTimeout(()=>node.invoke('save',cfg).catch(()=>{}),250)
   preview?.changed?.({...cfg})
  }
  updateBar();layout()
 }
 function set(p){cfg=parsePrefs({...cfg,...p});refresh(true)}
 function open(v=true){
   box.hidden=!v
  readout.hidden=true
  if(v){box.style.right='16px';box.style.bottom='22px';updateBar()}
 }
 function say(row=3,message='一起加油！'){
  if(!cfg.pet){set({pet:true})}
  pair.interact(0,row,message)
 }
 function threadKey(){
   if(pageHome())return ''
   const match=(location.pathname+'/'+location.hash).match(/(?:^|\/)(?:thread|threads|local|conversation|c)\/([0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12})(?:\/|$|\?)/i)
   if(match)return match[1].toLowerCase()
   const extract=v=>String(v||'').match(/(?:^|[^a-f0-9])([a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12})(?![a-f0-9])/i)?.[1]?.toLowerCase()
   const local=extract(anchor?.closest('[data-conversation-id]')?.dataset.conversationId)||extract(anchor?.querySelector('[data-conversation-id]')?.dataset.conversationId)
   if(local)return local
   const ids=new Set()
   for(const el of doc.querySelectorAll('[data-above-composer-conversation-id],[data-app-action-sidebar-thread-active="true"][data-app-action-sidebar-thread-kind="local"],[data-sidebar-active-conversation=true] [data-sidebar-archive-thread-id]')){
     if(el.closest('[hidden],[aria-hidden=true],[inert]'))continue
     const v=extract(el.dataset.aboveComposerConversationId)||extract(el.dataset.appActionSidebarThreadId)||extract(el.dataset.sidebarArchiveThreadId)
     if(v)ids.add(v)
   }
   return ids.size===1?[...ids][0]:''
 }
 function quota(q){
  if(!q)return ''
  const name=({300:'5 小时',10080:'本周'})[q.minutes]||(q.minutes?q.minutes+' 分钟':'额度')
  const reset=q.reset?new Date(q.reset*1000):null
  return '<div class="metrics"><span>'+name+'剩余</span><b>'+pc(q.left)+'</b></div>'+(reset?'<div class="small">'+reset.toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})+' 重置</div>':'')
 }
 // Only use the accessibility label of the native gauge. Never inspect the editor or messages.
 function nativeGauge(){
   const query='[role="img"][aria-label]:is([aria-label*="上下文"],[aria-label*="情境"],[aria-label*="context" i])'
   for(const el of doc.querySelectorAll(query)){
     if(el.closest('[hidden],[aria-hidden=true],[contenteditable],.markdown,.prose,[data-user-message-bubble]')||!el.getClientRects().length)continue
     const m=el.getAttribute('aria-label').match(/^(?:context usage|上下文(?:窗口)?(?:使用(?:情況|情况|率|量)?|用量|占用(?:率)?)?|情境使用量)\s*[:：]?\s*(\d{1,3}(?:\.\d+)?)\s*[%％]$/i)
     if(m&&Number(m[1])<=100)return {ctx:+m[1],native:true}
   }
   return null
 }
 function modelLabel(){
   const el=anchor?.querySelector('[data-composer-model-picker] [class*="ModelPickerTriggerModelText-"],[data-composer-model-picker] [class*="ModelPickerTriggerModelLabel-"]')
   return el?.innerText?.trim().slice(0,45)||''
 }
 // Keep the live readout nodes stable. A periodic sample must not replay the opening animation.
 function updateQuotas(rows){
   const list=$('#quotaLine')
   while(list.childElementCount>rows.length)list.lastElementChild.remove()
   rows.forEach((q,i)=>{
     let row=list.children[i]
     if(!row){
       row=doc.createElement('div')
       row.className='miniQuota'
       row.innerHTML='<span></span><div class="track"><i></i></div><b></b>'
       list.append(row)
     }
     row.firstElementChild.textContent=({300:'5 小时',10080:'本周'}[q.minutes]||'额度')+'剩余'
     row.querySelector('i').style.width=pc(q.left)
     row.lastElementChild.textContent=pc(q.left)
   })
 }
 function updateMetric(el,value){
   if(el.textContent===value)return
   el.textContent=value
   if(active()&&!readout.hidden&&!doc.hidden)gleam(el,[{opacity:.62,translate:'0 2px'},{opacity:1,translate:'0 0'}],280)
 }
 function updateBar(){
   const s=latest
   const aged=!preview&&s&&Date.now()-s.at>20000
   const source=preview?'演示':s?.native?'原生':s?.exact?'本会话':'最近活跃'
   const speed=s?.speed!=null?'≈'+s.speed.toFixed(1):'—'
   const cache=s?.cache==null?'—':s.cache.toFixed(1)+'%'
   const fill=pc(s?.ctx??0),pctText=pc(s?.ctx)
   $('#ct').textContent=s?pctText:'黑曜棱镜'
   $('.vial span').hidden=fill==='0%'
   $('.vial span').style.height=fill
   $('.dial').style.setProperty('--fill',fill)
   const full=!!s&&!s.native
   $('#more').innerHTML=full?
     '<span class="rate unit"><svg viewBox="0 0 18 16"><path d="M1 9h4l3-7 3 12 3-7h3"/></svg><b>'+(aged&&s.speed!=null?'<em>上次</em>':'')+speed+'</b>tok/s</span>'+
     '<span class="cache unit"><svg viewBox="0 0 18 16"><path d="m1 5 8-4 8 4-8 4zM2 9l7 3 7-3M2 12l7 3 7-3"/></svg>缓存<b>'+cache+'</b></span>'+
     '<span class="limit unit">上限 <b>'+fmt(s.max)+'</b></span>':''
   $('#scopeNote').textContent=full&&!s.exact?source:''
   $('#scopeNote').hidden=!$('#scopeNote').textContent
   $('#rates').hidden=!full
   if(full){
     $('#rates small').textContent=aged?'上次输出':'输出估速'
     updateMetric($('#rates strong span'),speed)
     updateMetric($('#rates>div+div strong'),cache)
   }
   if(s?.ctx!=null){
    $('#usageText').textContent=pctText+' 已用  ·  '+pc(100-s.ctx)+' 剩余'
    $('.readout .track i').style.width=fill
    $('#modelText').textContent=s.exact||s.native||preview?modelLabel():''
    $('#source').textContent=source+(s.used!=null&&s.max!=null?'  ·  '+s.used.toLocaleString()+' / '+s.max.toLocaleString()+' tokens':'')
    updateQuotas(full?[s.primary,s.secondary].filter(Boolean):[])
    $('.meter').setAttribute('aria-label',[source,'上下文已用 '+pctText,full?'上限 '+fmt(s.max)+'，估速 '+speed+' tok/s，缓存 '+cache:'','点击打开外观设置'].join(' '))
   }else readout.hidden=true
   if(s?.native){
    $('.stats').innerHTML='<div class="metrics"><span>上下文窗口 · Codex</span><b>'+pc(s.ctx)+' 已用</b></div><div class="track"><i style="width:'+fill+'"></i></div>'
    return
   }
   $('.stats').innerHTML=s?'<div class="metrics"><span>'+source+' · 上下文</span><b>'+fmt(s.used)+' / '+fmt(s.max)+'</b></div><div class="track"><i style="width:'+(s.ctx||0)+'%"></i></div><div class="metrics"><span>'+(aged?'上次输出估速':'输出估速')+'</span><b>'+(s.speed==null?'等待采样':speed+' tok/s')+'</b></div><div class="metrics"><span>累计缓存命中</span><b>'+cache+'</b></div>'+quota(s.primary)+quota(s.secondary)+'<div class="small">'+(preview?'示例数据，未连接会话':new Date(s.at).toLocaleString('zh-CN')+' · 日志快照')+'</div>':
     '<span class="small">'+(node?(cfg.meter?'暂无可用的本地统计':'已关闭本地统计'):'Lite · 暂无上下文数据。可在 Codex「设置 → 常规」开启「显示上下文使用情况」。')+'</span>'
 }
 async function poll(){
  if(!alive||doc.hidden)return
  if(pageHome()){if(latest){latest=null;updateBar()}return}
  if(preview){latest=preview.sample;updateBar();layout();return}
  if(!node){latest=nativeGauge();updateBar();layout();return}
  if(!prefsReady||!cfg.meter)return
  const key=threadKey()
  if(scope!==key){scope=key;latest=null;updateBar()}
  const r=++req
  const value=await node.invoke('usage',{thread:key}).catch(()=>null)
  if(!alive||r!==req||!cfg.meter||pageHome()||key!==threadKey())return
  latest=value||nativeGauge();updateBar();layout()
 }
 function visible(el){
  const b=el.getBoundingClientRect()
  return b.width>150&&b.height>12&&b.top>12&&b.top<innerHeight-12&&b.right>30&&b.left<innerWidth-20&&!el.closest('[hidden]')&&(!el.closest('[aria-hidden=true],[inert]')||el===anchor&&panels.length>0)
 }
 function find(){
  const e=[...doc.querySelectorAll(editorSelector)].filter(el=>!el.closest('[role=dialog],.monaco-editor')).find(visible)
  const wrap=e?.closest(anchorSelector)
  if(wrap&&visible(wrap))return wrap
  return [...doc.querySelectorAll(anchorSelector)].filter(visible).at(-1)||e
 }
 // Look for a real gap between the native toolbar buttons, never cover the editor.
 function meterSlot(b,barWidth){
   if(bar.hidden||$('.meter').hidden||b.width<535||b.height<68)return null
   const controls=anchor.querySelector('[data-composer-trailing-controls],.foot,[data-composer-model-picker]')
   if(!controls)return null
   const rects=[...anchor.querySelectorAll('button,[role=button],[role=img],[role=combobox],[role=checkbox],input:not([type=hidden]),[data-composer-model-picker],a[href]')]
    .map(el=>el.getBoundingClientRect()).filter(r=>r.width>1&&r.height>1&&r.bottom<=b.bottom+2&&r.bottom>b.bottom-54&&r.left<b.right&&r.right>b.left)
   if(!rects.length)return null
   const end=rects.reduce((a,r)=>r.right>a.right?r:a)
   const mid=Math.round(end.top+end.height/2)
   if(mid+13>b.bottom+1||mid-13<b.top+24)return null
   for(const el of anchor.querySelectorAll(editorSelector)){
    const r=el.getBoundingClientRect()
    if(r.height&&r.bottom>mid-13&&r.top<mid+13)return null
   }
   let cursor=b.left+10,best=0,x
   for(const r of [...rects.sort((a,b)=>a.left-b.left),{left:b.right-10,right:b.right,top:b.top,bottom:b.bottom}]){
     if(r.top>mid+14||r.bottom<mid-14)continue
     const gap=r.left-cursor-16
     if(gap>=barWidth&&gap>best){best=gap;x=r.left-8-barWidth}
     cursor=Math.max(cursor,r.right)
   }
   return x==null?null:{x:Math.round(x),y:mid-13}
 }
 function layout(){
  if(!alive||doc.hidden)return

  const t=performance.now()
  if(t>=repairAt){repairAt=t+1200;repair()}
  portals()
  if(!anchor?.isConnected||!visible(anchor)||t>locateAt&&!panels.length){
   anchor=find();locateAt=t+900
   if(!pageHome()&&!preview&&(!node||cfg.meter&&(!latest||latest.native))){
    const gauge=anchor?nativeGauge():null
    if(gauge?.ctx!==latest?.ctx){latest=gauge;updateBar()}
   }
  }
  const home=pageHome()
  const switched=inHome!==home
  inHome=home
  if(switched||node&&prefsReady&&cfg.meter&&scope!==threadKey()){
    ++req;scope=threadKey();latest=null;updateBar()
    if(!home&&anchor)poll()
  }
  if(!cfg.meter||!cfg.overview){archive=null;loadingHome=false;requested=0;historySeq++}
  effort()
  if(!anchor||!visible(anchor)||doc.fullscreenElement){
    placeSummary(false);sky.hidden=true;pair.hide();bar.hidden=dawn.hidden=aura.hidden=readout.hidden=true
    return
  }
  const b=anchor.getBoundingClientRect()
  const width=Math.min(b.right,innerWidth)-Math.max(b.left,0)
  const y=Math.round(b.top)
  const left=Math.max(8,Math.round(b.left)),right=Math.min(innerWidth-8,Math.round(b.right))
  bar.hidden=y<70||width<165
  const nearby=home
  skyLayout(home);placeSummary(home,b)
  dawn.dataset.home=String(home)
  aura.hidden=!cfg.glow||width<220||!anchor.matches(anchorSelector)
  aura.classList.toggle('home',!!nearby)
  aura.style.transform='translate('+left+'px,'+y+'px)'
  aura.style.width=Math.round(width)+'px';aura.style.height=Math.round(b.height)+'px'
  dawn.hidden=aura.hidden
  if(!dawn.hidden){
   const sidebar=doc.querySelector('.app-shell-left-panel,.rail.sidebar-navigation')?.getBoundingClientRect()
   const cutoff=sidebar&&sidebar.right<=left?Math.round(sidebar.right):0
   dawn.style.left=cutoff+'px'
   dawn.style.height=Math.max(210,Math.min(490,innerHeight-y+(home?Math.max(215,innerHeight*.22):171)))+'px'
   const x0=left-cutoff,y0=parseFloat(dawn.style.height)-innerHeight+y
   const x1=x0+Math.round(width),y1=y0+Math.round(b.height)
   // Cut the glow out of the actual rounded surface without tinting any controls.
   dawn.style.setProperty('--cutout','path(evenodd,"M0 0H'+innerWidth+'V500H0Z M'+(x0+12)+' '+y0+'H'+(x1-12)+'q12 0 12 12V'+(y1-12)+'q0 12 -12 12H'+(x0+12)+'q-12 0 -12 -12V'+(y0+12)+'q0 -12 12 -12Z")')
   dawn.dataset.animate=String(active())
   aura.dataset.animate=String(active())
  }
  $('.meter').hidden=!cfg.hud||latest?.ctx==null||width<280
  if($('.meter').hidden)readout.hidden=true
  $('.gem').hidden=!$('.meter').hidden
  $('#more').hidden=width<Math.max(535,433+cfg.size*2)
  if(bar.offsetWidth>width-2*cfg.size-48)$('#more').hidden=true
  if(home)bar.hidden=true
  const bw=bar.offsetWidth,slot=latest&&!latest.native?meterSlot(b,bw):null
  const {bx,by}=positionMeter(left,right,y,slot?.x??(cfg.side?right-bw-4:left+4),slot?.y??(y-34),bw)
  maskPills(left,right,y)
  bar.classList.toggle('inline',!!slot&&by===slot.y)
  bar.style.transform='translate('+bx+'px,'+by+'px)'
  if(y-cfg.offset<cfg.size+20||width<200)pair.hide()
  else pair.layout(left+4,right-4,y-cfg.offset+2,cfg,workSignal())
  readout.style.left=Math.max(10-bx,Math.min(innerWidth-362-bx,slot?Math.round(bw/2)-174:cfg.side?bw-348:0))+'px'
  readout.style.bottom=by>280?'34px':'auto';readout.style.top=by>280?'auto':'34px'
  if(!active())dim()
 }
 function schedule(){if(!raf)raf=requestAnimationFrame(()=>{raf=0;layout()})}
 function updateCaption(){measureCaption();schedule()}
 if(navigator.windowControlsOverlay?.addEventListener)on(navigator.windowControlsOverlay,'geometrychange',updateCaption)
 on(window,'resize',updateCaption);on(doc,'fullscreenchange',updateCaption);on(doc,'scroll',schedule,true)
 on(doc,'visibilitychange',()=>{if(!doc.hidden){schedule();poll()}})
 on(mq,'change',()=>refresh());on(reduce,'change',()=>refresh())
 on(window,'keydown',e=>{
  if(e.altKey&&e.shiftKey&&e.code==='KeyI'){e.preventDefault();open(box.hidden)}
  else if(e.key==='Escape'&&!box.hidden){e.preventDefault();e.stopPropagation();open(false)}
 },true)
 const showGauge=()=>{
   if(latest?.ctx==null||!box.hidden)return
   updateBar();readout.hidden=false
   if(panels.some(r=>intersect(r,readout.getBoundingClientRect(),6)))readout.hidden=true
 }
 on($('.meter'),'pointerenter',showGauge);on($('.meter'),'focus',showGauge)
 on($('.meter'),'pointerleave',()=>readout.hidden=true);on($('.meter'),'blur',()=>readout.hidden=true)
 on(doc,'pointerdown',e=>{
  if(e.composedPath().includes(shell))return
  open(false)
  if(!cfg.ripple||!active()||!inHome||!e.target.closest?.(homeQuery+', [class*="Greeting-"],[role=main]')||e.target.closest('button,input,textarea,a,[contenteditable]'))return
  const wave=doc.createElement('div');wave.className='wave';wave.style.cssText='left:'+e.clientX+'px;top:'+e.clientY+'px';root.append(wave)
  const a=wave.animate([{opacity:.36,transform:'scale(.35)'},{opacity:0,transform:'scale(5.5)'}],{duration:680,easing:'ease-out'})
  a.onfinish=()=>wave.remove()
 },true)
 on(bar,'click',()=>open(box.hidden));on($('#close'),'click',()=>open(false))
 let mx=0,my=0
 function dim(){aura.classList.remove('on-chip');aura.style.setProperty('--shine','0')}
 on(doc,'pointermove',e=>{
   skyX=e.clientX;skyY=e.clientY
   if(e.pointerType==='touch'||!anchor||aura.hidden||!active())return
   mx=e.clientX;my=e.clientY
   if(lightFrame)return
   lightFrame=requestAnimationFrame(()=>{
     lightFrame=0
     if(!anchor?.isConnected||!alive)return
     const b=anchor.getBoundingClientRect(),x=mx-b.left,y=my-b.top
     const distance=Math.hypot(Math.max(0,-x,x-b.width),Math.max(0,-y,y-b.height))
     if(distance>110){dim();return}
     aura.style.setProperty('--px',Math.round(x)+'px')
     aura.style.setProperty('--py',Math.round(y)+'px')
     aura.style.setProperty('--shine',String(1-distance/110))
     dawn.style.setProperty('--drift',Math.round((x-b.width/2)*.16)+'px')
     const capsule=doc.elementFromPoint(mx,my)?.closest(chipSel)
     if(capsule){
       const r=capsule.getBoundingClientRect()
       aura.style.setProperty('--cx',Math.round(r.left-b.left)+'px')
       aura.style.setProperty('--cy',Math.round(r.top-b.top)+'px')
       aura.style.setProperty('--cw',Math.round(r.width)+'px')
       aura.style.setProperty('--ch',Math.round(r.height)+'px')
     }
     aura.classList.toggle('on-chip',!!capsule)
   })
 },true)
 on(doc,'pointerleave',dim);on(window,'blur',dim)
 on($('#duo'),'click',()=>{open(false);set({pet:true,baby:true});pair.playTogether()})
 on($('#jump'),'click',()=>{open(false);say()})
 let beforeImport=null
 const code=$('#themeCode'),notice=$('#notice'),undo=$('#undoLook')
 on($('#reset'),'click',()=>{beforeImport=null;undo.disabled=true;set({...defaults,meter:cfg.meter,overview:cfg.overview});poll()})
 on($('#transfer'),'toggle',()=>{
  if(!$('#transfer').open)return
  $('#compat').textContent='输入框'+(anchor?.isConnected?'已识别':'未识别')+' · 模型按钮'+(doc.querySelector(chipSel)?'已识别':'未识别')+'。请在聊天页检查。'
 })
 on($('#exportLook'),'click',()=>{
  code.value=presetText(cfg);code.focus();code.select()
  notice.textContent='已选中分享码，按 Ctrl + C 复制。'
 })
 on($('#importLook'),'click',()=>{
  let next
  try{next=readPreset(code.value.trim())}catch{notice.textContent='分享码格式或数值有误，已保留原设置。';return}
  beforeImport=readPreset(presetText(cfg));set(next);undo.disabled=false
  notice.textContent='外观已应用，可撤销本次导入。'
 })
 on(undo,'click',()=>{
  if(!beforeImport)return
  set(beforeImport);beforeImport=null;undo.disabled=true;notice.textContent='已恢复导入前的外观。'
 })
 on($('#auto'),'change',e=>set({mode:e.target.checked?4:+mq.matches}))
 on(box,'click',e=>{const b=e.target.closest('[data-m]');if(b)set({mode:Number(b.dataset.m)})})
 on(box,'input',e=>{
  const k=e.target.dataset.k;if(!k)return
  set({[k]:e.target.type==='range'?Number(e.target.value):e.target.checked})
  if(k==='meter'){latest=null;req++;updateBar();layout();poll()}
 })
 if(ui?.settingsSections){
  try{const reg=ui.settingsSections.register({id:'iris-prism',mount(el){
   const btn=doc.createElement('button');btn.type='button';btn.textContent='✦ 黑曜棱镜  ·  打开外观与用量面板'
   btn.style.cssText='margin:16px;padding:12px;border-radius:12px;background:var(--ir-wash);color:var(--ir-accent);cursor:pointer'
   btn.onclick=()=>open();el.append(btn)
   return ()=>btn.remove()
  }})
  unreg=()=>reg.unregister()}catch{}
 }
 refresh()
 if(node)node.invoke('prefs',{}).catch(()=>({})).then(p=>{
  if(!alive)return
  if(!changed)cfg=parsePrefs(p)
  prefsReady=true;scope=threadKey();refresh();poll()
 })
 else poll()
 skyTimer=setInterval(()=>{if(!sky.hidden&&active())paintSky()},125)
 tick=setInterval(()=>{if(!doc.hidden)layout()},420)
 if(node||preview)updater=setInterval(poll,2400)
 preview?.ready?.({open,set,say,off,threadKey,duo:pair.playTogether})
}

