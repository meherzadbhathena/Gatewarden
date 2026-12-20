const fs=require('fs'),assert=require('assert/strict'),Events=require('events'),compact=require('./manifest.json'),imgs=require('./imgs.json'),vm=require('vm')
const game=fs.readFileSync('game.txt','utf8')
const frameSource=game.slice(game.indexOf('4327:((e,t,n)=>{var r=n(83419),i=n(45319)'),game.indexOf(',79237:((e,t,n)')).slice(5)
const mod={};vm.runInNewContext(frameSource)(mod,{},n=>n===83419?function Class(c){let k=c.initialize;for(let [p,v] of Object.entries(c))if(typeof v==='function')k.prototype[p]=v;else if(v.get)Object.defineProperty(k.prototype,p,v);return k}:null)
const PhaserFrame=mod.exports
const src=fs.readFileSync('audit-core.cjs','utf8').replace('navigator:{},','navigator:{maxTouchPoints:windowTouches},').replace('getElementById:()=>null','createElement:()=>({getContext:()=>({getParameter:()=>cap,getExtension:()=>null})}),getElementById:()=>null').replace('Boot:Dr','manifest:GW_ART,profile:GW_MEDIA,loadPreview:ensurePreviewFiles,stopPreview:releasePreviewFiles,Boot:Dr')
function mode(windowTouches,cap){
 let module={exports:{}};eval(src)
 return module.exports.context()
}
function check(touches,cap){
 const {T,C,ctx}=mode(touches,cap)
 for(const k of Object.keys(T.manifest))T.manifest[k]=k
 T.Save.data.ruler='queen';T.Save.data.outfit='base'
 let calls={},art=new Map(),fail=new Set()
 const g=new T.Game(),load=new Events(),events=new Events(), mobile=T.profile.compact
 function add(k,p,a={}){
  calls[k]=(calls[k]||0)+1
  if(fail.has(k)){load.emit('loaderror',{key:k});return}
  const url=p.replace(/^compact\/(.+)\.webp$/,'$1'),im=imgs[url];assert(im,p)
  let [width,height]=p.startsWith("compact/")?compact[url]:[im.w,im.h]
  if(p.startsWith('compact/'))assert(width<=2048&&height<=2048&&fs.existsSync('../'+p),p)
  let tex={source:[{width,height,resolution:1}],frames:{},p,url,mem:width*height*4}
  if(a.frameWidth){
    assert.equal(width%a.frameWidth,0,p);assert.equal(height%a.frameHeight,0,p)
    let fw=a.frameWidth,fh=a.frameHeight
    tex.frames['0']=new PhaserFrame(tex,0,0,width-fw,height-fh,fw,fh)
  }else if(a.frames){
    let f=a.frames[0],r=f.frame,v=f.spriteSourceSize,s=f.sourceSize
    let frame=new PhaserFrame(tex,0,0,r.x,r.y,r.w,r.h);frame.setTrim(s.w,s.h,v.x,v.y,v.w,v.h)
    tex.frames['0']=frame
  }
  art.set(k,tex)
 }
 Object.assign(load,{image:add,spritesheet:add,atlas:add,isLoading:()=>false,start:()=>load.emit('complete')})
 const textures={get:k=>art.get(k),remove:k=>art.delete(k),getTextureKeys:()=>[...art.keys()],exists:k=>art.has(k),addSpriteSheet:(k,i,a)=>add(k,i.src,a)}
 Object.assign(g,{events,game:{renderer:{gl:cap>=4096}},textures,load,children:{list:[]},add:{text:()=>({setOrigin(){return this}})}})
 T.Boot.prototype.preload.call(g)
 const mem=()=>Math.round([...art.values()].reduce((s,t)=>s+t.mem,0)/1048576*10)/10
 let base=mem(),peak=0,stages=[]
 const checkFrames=()=>{
 for(const [k,t] of art.entries()){
 if(!k.startsWith('anim:')||!t.p.startsWith('compact/'))continue
 let f=t.frames[0];assert(f.gwCut,t.p)
 assert(Math.abs(f.u1-f.u0-f.gwCut.w/t.source[0].width)<1e-5)
 assert(Math.abs(f.v1-f.v0-f.gwCut.h/t.source[0].height)<1e-5)
 assert(Math.abs((f.cutWidth/f.source.resolution)-f.gwCut.sw)<=1)
 assert(Math.abs((f.cutHeight/f.source.resolution)-f.gwCut.sh)<=1)
 assert.equal(f.realWidth,imgs[t.url].w/compact[t.url][0]*f.gwCut.w===f.gwCut.sw&&!t.p.includes('-directional')&&!t.p.includes('_directional')&&!t.p.includes('barrage')?f.gwCut.sw:f.realWidth)
 }}
 for(let i=0;i<17;i++){g.init({mode:'campaign',stage:i});g.preload();load.emit('complete');checkFrames();stages.push(mem());events.emit('shutdown');assert.equal(mem(),base)}
 g.init({mode:'endless'});g.endless=true;g.preload();load.emit('complete')
 let failed='anim:sprites/en_siren_1_song.webp'
 let num=calls[failed]||0;fail.add(failed)
 for(let i=1;i<=40;i++){
   g.wave=i;g.prepareTierArt();checkFrames();peak=Math.max(peak,mem())
   if(i===5){assert(!art.has(failed));fail.clear()}
   if(i===6){assert(art.has(failed));assert.equal(calls[failed],num+2)}
 }
 events.emit('shutdown');assert.equal(mem(),base)
 console.log({touches,cap,mobile,base,stages,peak})
 return {g,ctx,T,C,mem}
}
;(async()=>{
 for(let [t,c] of [[0,8192],[1,8192],[1,2048],[0,4096]]){
 let {g,ctx,T,C,mem}=check(t,c)
 let base=mem(),peak=0,im=[]
 ctx.Image=class {set src(u){this.path=u;im.push(this)}get src(){return this.path}}
 for(let {type} of C.codexEntries(T.Save.data)){
   let load=T.loadPreview(g,type)
   for(let req of im.splice(0))req.onload()
   await load;peak=Math.max(peak,mem()-base)
 }
 let prev=T.loadPreview(g,'usurper').catch(e=>'dropped')
 T.stopPreview(g)
 for(let req of im)req.onload()
 assert.equal(await prev,'dropped');assert.equal(mem(),base)
 console.log('Codex peak additional MiB',peak)
 }
})().catch(e=>{console.error(e);process.exitCode=1})
