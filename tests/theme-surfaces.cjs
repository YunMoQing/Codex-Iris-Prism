// No real conversations or app profile. Model the native palette overriding
// the message token, the two separate header rows and an opaque scroll pane.
const {chromium}=require('playwright')
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),sharp=require('sharp')
const fixture=`<!doctype html><html data-codex-window-type="electron"><meta charset="utf-8">
<style>
*{box-sizing:border-box}body{margin:0;background:var(--ir-bg);color:var(--ir-ink);font:14px/1.65 "Microsoft YaHei UI",sans-serif}
button{font:inherit;color:inherit;background:none;border:0}
#menu,header,#menu [role=menubar]{display:flex;align-items:center;gap:12px}
#menu{height:36px;padding:0 14px;font-size:13px}#windows{margin-left:auto;word-spacing:28px}
@media(prefers-color-scheme:dark){#windows{color:white}.host{--color-text-user-message:#f4f7fb}}
@media(prefers-color-scheme:light){#windows{color:black}.host{--color-text-user-message:#17141a}}
aside{width:226px;float:left;height:calc(100vh - 36px)}
.sidebar-navigation,[data-sidebar-navigation-root]{height:100%}
#nav{height:119px;padding:9px 18px;line-height:32px}
#list{overflow-y:auto;background:var(--ir-sidebar);height:calc(100% - 119px);padding:12px 10px}
.sidebar-item{padding:4px 17px;font-size:13px;margin-bottom:4px}
#list small{display:block;color:var(--ir-muted);margin:0 8px 10px}
main{margin-left:226px}header{height:46px;padding:0 15px;font-size:13px}
article{max-width:710px;margin:24px auto;padding:0 20px}
#files{display:flex;gap:9px;justify-content:end}
#files div{width:88px;height:57px;border-radius:7px;background:linear-gradient(155deg,#d8d8f1,#fbf4eb 70%);box-shadow:inset 0 0 0 1px #85869a30}
#files div+div{background:linear-gradient(40deg,#c4d4ed,#f2e9fc)}
.bg-user-message{width:fit-content;margin:10px 0 26px auto;padding:10px 16px}
.MarkdownRoot[data-markdown-text-tone=user-message],.text-user-message{color:var(--color-text-user-message)}
p{margin:0}code{padding:2px 5px;background:var(--ir-sub);border-radius:4px}
#answer{color:var(--ir-ink);margin-bottom:30px}
.iris-editor{height:88px;margin-top:62px;padding:14px 16px;font-size:13px}
.iris-editor div{color:var(--ir-muted)}
</style><body>
<div id="menu" class="flex h-(--app-shell-application-menu-height) [-webkit-app-region:drag]">
 <button id="back">‹　›</button><div role="menubar"><button role="menuitem" id="file">文件</button><button role="menuitem">编辑</button><button role="menuitem">视图</button><button role="menuitem">帮助</button></div><span id="windows">− □ ×</span>
</div><div class="host">
<aside class="app-shell-left-panel"><div class="sidebar-navigation"><div data-sidebar-navigation-root>
 <div id="nav"><b style="font-size:18px">Codex</b><br>＋　新聊天<br>⌕　搜索</div>
 <div id="list" class="overflow-y-auto"><small>项目</small><div class="sidebar-item">界面设计</div><div class="sidebar-item" aria-current="page">主题预览</div><div class="sidebar-item">整理素材</div></div>
</div></div></aside>
<main><header data-app-shell-titlebar="true" data-app-shell-application-menu-bar="true"><button id="title">主题预览 ﹀</button></header>
 <article>
 <div id="files"><div></div><div></div></div>
 <div class="bg-user-message text-user-message" data-user-message-bubble="true">
  <div class="MarkdownRoot" data-markdown-text-tone="user-message"><p id="message">看看这两张图，帮我把<b id="bold">浅色主题</b>的细节再优化一下。</p></div>
 </div>
 <p id="answer">好，我会一起检查标题栏、侧栏和消息文字。</p>
 <div class="bg-user-message"><div data-markdown-text-tone="user-message">请保留 <a href="#theme" id="link">主题设置</a> 和 <code id="code" class="text-user-message">Alt + Shift + I</code> 快捷键。</div></div>
 <div class="iris-editor"><div data-composer-input contenteditable="true">和 Codex 一起工作</div></div>
 </article>
</main></div></body></html>`
const rgb=s=>s.match(/\d+(?:\.\d+)?/g).slice(0,3).map(Number)
function lum(triple){
 const [r,g,b]=triple.map(v=>v/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4)
 return .2126*r+.7152*g+.0722*b
}
function ratio(fg,bg){
 const a=lum(fg),b=lum(bg)
 return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)
}
;(async()=>{
 fs.mkdirSync('dist',{recursive:true})
 const browser=await chromium.launch({channel:'msedge',headless:true})
 try{
  const p=await browser.newPage({offline:true,viewport:{width:1040,height:552}})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  await p.setContent(fixture)
  const dir=process.argv[2]
  const source=dir?'const activate=(()=>{const module={exports:{}};\n'+fs.readFileSync(path.join(dir,'bundle.js'),'utf8')+'\nreturn module.exports.activate})()' :
   ['assets','style','companions','index'].map(name=>fs.readFileSync('源码/双龙皮肤/src/'+name+'.js','utf8').replace(/^import .*$/gm,'').replace(/^export /gm,'')).join('\n')
  await p.addScriptTag({content:'(()=>{'+source+'\nactivate({preview:{ready:v=>window.api=v}})})()'})
  assert.deepEqual(errors,[])
  const labels=['深空黑曜','暖白画册','暖炭玄岩','白昼冷晶']
  let minText=Infinity,minLink=Infinity
  for(const scheme of ['dark','light']){
   await p.emulateMedia({colorScheme:scheme})
   for(const mode of [1,0,3,2,4]){
    const resolved=mode===4?Number(scheme==='light'):mode
    await p.evaluate(mode=>api.set({mode,glow:36,roam:false,motion:false}),mode)
    const s=await p.evaluate(()=>{
     const css=selector=>getComputedStyle(document.querySelector(selector))
     const styles={}
     for(const sel of ['body','header','#menu','#windows','#file','#title','#message','#bold','#code','#link','#answer','#list','.bg-user-message']){
      const v=css(sel)
      styles[sel]={bg:v.backgroundColor,fg:v.webkitTextFillColor,drag:v.webkitAppRegion}
     }
     const {x,y,width}=document.querySelector('.bg-user-message').getBoundingClientRect()
     return {styles,x,y,width,scroll:css('#list').scrollbarColor,mode:document.documentElement.dataset.iris,
      sidebar:['aside','.sidebar-navigation','[data-sidebar-navigation-root]'].map(k=>[css(k).backgroundImage,css(k).backgroundColor])}
    })
    const c=s.styles
    assert.equal(s.mode,String(resolved))
    const shot=await p.screenshot()
    const pixels=await sharp(shot).removeAlpha().raw().toBuffer()
    const sample=(x,y)=>{const i=(Math.floor(y)*1040+Math.floor(x))*3;return [...pixels.subarray(i,i+3)]}
    const bg=[sample(s.x+10,s.y+15),sample(s.x+s.width-9,s.y+15)]
    const text=Math.min(...bg.flatMap(b=>['#message','#bold','#code'].map(k=>ratio(rgb(c[k].fg),b))))
    const link=Math.min(...bg.map(b=>ratio(rgb(c['#link'].fg),b)))
    minText=Math.min(minText,text);minLink=Math.min(minLink,link)
    assert(text>=4.5,'message contrast '+text)
    assert(link>=4.5,'link contrast '+link)
    assert.equal(c.header.bg,c.body.bg)
    assert.equal(c['#title'].fg,c['#answer'].fg)
    for(const k of ['#file','#windows'])assert(ratio(rgb(c[k].fg),rgb(c['#menu'].bg))>=4.5,k)
    assert.deepEqual(['#menu','#file','header','#title'].map(k=>c[k].drag),['drag','no-drag','drag','no-drag'])
    assert.deepEqual(sample(14,154),sample(14,155),'sidebar color seam')
    assert.notDeepEqual(sample(14,38),sample(14,155),JSON.stringify(s.sidebar))
    assert(ratio(rgb(c['#answer'].fg),sample(170,242))>=4.5,'active sidebar row during palette switch')
    assert.notEqual(s.scroll,'auto')
    if(mode!==4&&scheme==='dark')fs.writeFileSync('dist/配色检查-'+labels[mode]+'.png',shot)
   }
  }
  await p.emulateMedia({colorScheme:'dark'})
  await p.waitForSelector('html[data-iris="0"]')
  await p.evaluate(()=>{api.set({mode:3,glow:19,meter:false});api.open()})
  await p.locator('#transfer summary').click()
  await p.locator('#exportLook').click()
  const share=await p.locator('#themeCode').inputValue()
  const preset=JSON.parse(share)
  assert.equal(preset.appearance.mode,3)
  assert.equal(preset.appearance.glow,19)
  assert(!('meter' in preset.appearance)&&!('overview' in preset.appearance))
  assert.match(await p.locator('#compat').textContent(),/输入框已识别/)
  await p.evaluate(()=>api.set({mode:0,glow:33}))
  for(const bad of ['{}','broken',JSON.stringify({...preset,appearance:{meter:true}}),JSON.stringify({...preset,appearance:{mode:10}})]){
   await p.locator('#themeCode').fill(bad)
   await p.locator('#importLook').click()
   assert.match(await p.locator('#notice').textContent(),/有误/)
   assert.equal(await p.locator('html').getAttribute('data-iris'),'0')
  }
  await p.locator('#themeCode').fill(share)
  await p.locator('#importLook').click()
  assert.equal(await p.locator('html').getAttribute('data-iris'),'3')
  assert.equal(await p.locator('[data-k=glow]').inputValue(),'19')
  await p.locator('#undoLook').click()
  assert.equal(await p.locator('html').getAttribute('data-iris'),'0')
  assert.equal(await p.locator('[data-k=glow]').inputValue(),'33')
  console.log('PASS: preset round-trip, private fields, validation, compatibility, undo')
  await p.evaluate(()=>api.off())
  assert.equal(await p.locator('html').getAttribute('data-iris'),null)
  assert.deepEqual(errors,[])
  console.log('PASS: four themes + auto, both native palettes, header hit regions, sidebar boundary. Minimum body / link contrast:',minText.toFixed(2),minLink.toFixed(2))
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
