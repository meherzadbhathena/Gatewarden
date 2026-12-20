'use strict';
// Capture live postrender pixels in a simulated DOM. The test never edits the release.
const C=require('@napi-rs/canvas'), vm=require('node:vm'),fs=require('fs'),path=require('path');
// Use system font fallback for local measurements.
const root=path.resolve(process.argv[2]??'.');
let W=1920,H=1080;const noop=()=>{};
const shared={addEventListener:noop,removeEventListener:noop,focus:noop,blur:noop,scrollTo:noop};
const nodes={};
function decorate(el,name){
const fields={...shared,events:{},addEventListener(k,f){(this.events[k]??=[]).push(f)},click(){for(let fn of this.events.click||[])fn({preventDefault:noop,stopPropagation:noop,target:this,detail:0});this.onclick?.({})},id:'',style:{setProperty:noop,removeProperty:noop},dataset:{},classList:{add:noop,remove:noop,toggle:noop},nodeType:1,children:[],childNodes:[],nodeName:name.toUpperCase(),tagName:name.toUpperCase(),clientWidth:W,clientHeight:H,offsetWidth:W,offsetHeight:H,
 append(...items){items.forEach(t=>this.appendChild(t))},appendChild(x){x.parentNode=x.parentElement=this;this.children.push(x);this.lastChild=x;this.firstChild=this.children[0];if(x.id)nodes[x.id]=x;return x},removeChild(x){x.parentNode=null;return x},remove:noop,contains(){return false},querySelector(){return null},querySelectorAll(){return []},getAttribute(k){return this[k]},setAttribute(k,v){this[k]=v},removeAttribute(k){delete this[k]},getBoundingClientRect(){const width=parseFloat(this.style.width)||W,height=parseFloat(this.style.height)||H;return {x:(W-width)/2,y:(H-height)/2,width,height,left:(W-width)/2,top:(H-height)/2,right:(W+width)/2,bottom:(H+height)/2}}};
return Object.assign(el,fields);
}
const src=Object.getOwnPropertyDescriptor(C.Image.prototype,'src');
let count=0;
class Image extends C.Image{
 constructor(...args){super(...args);decorate(this,'img')}
 set src(url){
 count++;
 let b;
 if(url.startsWith('data:')){const i=url.indexOf(',');b=url.slice(0,i).includes('base64')?Buffer.from(url.slice(i+1),'base64'):Buffer.from(decodeURIComponent(url.slice(i+1)));}
 else{let p=path.resolve(root,url);if(!p.startsWith(root+path.sep)||!fs.existsSync(p)){console.warn('bad src',url.slice(0,80));return}b=fs.readFileSync(p);}
 this.url=url;src.set.call(this,b);
 }
 get src(){return this.url}
}
const elem=name=>name==='img'?new Image():decorate(name==='canvas'?C.createCanvas(300,150):{},name);
const document={...shared,body:elem('body'),head:elem('head'),documentElement:elem('html'),querySelector(){return null},querySelectorAll(){return []},getElementById(id){return nodes[id]||null},createElement:elem,readyState:'complete',hidden:false,visibilityState:'visible',fonts:{async load(){}}};
for (const id of ['game','gw-loading','safe-probe','gw-rotate'])document.body.append(Object.assign(elem('div'),{id}));
const location={protocol:'file:',search:'?quality=compact',href:'file:///Gatewarden.html',origin:'null'}, nav={userAgent:'Mozilla/5.0 (X11; Linux x86_64) Gecko Firefox/124.0',platform:'Linux',maxTouchPoints:0};
const m=new Map(),localStorage={getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k),clear:()=>m.clear()};
const globalCtx={MutationObserver:class{observe(){} disconnect(){}},Element:class{},HTMLElement:class{},...shared,performance,location,localStorage,sessionStorage:localStorage,document,console,Image,HTMLImageElement:Image,HTMLCanvasElement:C.createCanvas(1,1).constructor,HTMLVideoElement:class{},CanvasRenderingContext2D:C.createCanvas(1,1).getContext('2d').constructor, navigator:nav,screen:{width:W,height:H,orientation:{type:'landscape-primary'}},innerWidth:W,innerHeight:H,outerWidth:W,outerHeight:H,devicePixelRatio:1,pageXOffset:0,pageYOffset:0,scrollX:0,scrollY:0,URL,URLSearchParams,TextEncoder,TextDecoder,atob,btoa,Blob,AbortController,crypto,structuredClone,setTimeout,clearTimeout,setInterval,clearInterval,queueMicrotask,requestAnimationFrame:fn=>setTimeout(()=>fn(performance.now()),16),cancelAnimationFrame:clearTimeout,getComputedStyle:()=>({paddingTop:'0px',paddingBottom:'0px',paddingLeft:'0px',paddingRight:'0px',getPropertyValue:()=>''}),matchMedia:q=>({...shared,matches:q.includes('fine')}),GW_ERROR(e){console.error(e?.stack||e);process.exit(1)}};
globalCtx.window=globalCtx.self=globalCtx.parent=globalCtx.top=document.defaultView=globalCtx; document.location=location;
const ctx=vm.createContext(globalCtx);
for(const file of ['systems.js','phaser-platform.js','game.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),ctx,{filename:file});
const assert=require('node:assert/strict');
const frameMs=1000/60;
const saveTo=path.resolve(process.argv[3]??'.');
fs.mkdirSync(saveTo,{recursive:true});
let started=false,frame=0;
// Run using node drain-render.cjs PATH_TO_BUILD OUTPUT_DIR [--frames].
const dump=process.argv.includes('--frames'),out=[];

function start(game,s){
 s.cardRoot?.destroy();s.cardRoot=null;s.starterChoice=false;s.modal=null;s.pendingPicks=0;s.setBattlePaused(false);s.startWave();
 s.spawnList=[];s.enemies=[];s.fireCd=15;s.hero.x=s.heroTargetX=970;
 s.combatRandom=()=>.5;s.waveRandom=()=>.6;
 s.hero.x=s.heroTargetX=240;s.fireCd=999;
 s.spawn('vampire',{x:540,y:680,encounter:true});
 const e=s.enemies.at(-1),q=e.challenge;
 e.hp=Math.floor(e.maxHp*.8);assert(e.anim?.url&&q);
 s.lastActiveFrame=null;s.battleCarryMs=0;
 s.sys.sceneUpdate=()=>{s.update(++frame*frameMs,frameMs);if(frame>270)throw Error('Stalled scene');};
 const crop=C.createCanvas(600,620),draw=crop.getContext('2d');
 game.events.on('postrender',()=>{
  if(!frame)return;
  out.push({tick:frame,cell:+e.s.frame.name,x:e.s.x,y:e.s.y,hp:e.hp,hero:s.heroHp,done:q.done});
  if(frame>=125){
   draw.drawImage(game.canvas,240,190,600,620,0,0,600,620);
   if(dump)fs.writeFileSync(path.join(saveTo,'drain-'+String(frame).padStart(3,'0')+'.png'),crop.toBuffer('image/png'));
  }
  if(frame===237){
   fs.writeFileSync(path.join(saveTo,'drain-frames.json'),JSON.stringify(out,null,1));
   console.log('Countess',out.find(r=>r.done),out.at(-1));process.exit(0);
  }
 });
}
const check=setInterval(()=>{
 const game=ctx.__gatewarden,s=game?.scene.getScenes(true)[0],key=s?.sys.settings.key;
 if(key==='Menu'&&!started&&s.cameras.main.fadeEffect.progress>=1){
   Object.assign(ctx.__gatewardenSave.data,{ruler:'queen',seenTutorial:true,stars:{7:1},unlocked:17,reducedEffects:true,sound:false,music:false});
   started=true;s.scene.start('Game',{stage:7,mode:'campaign'});
 }else if(key==='Game'&&s?.hero&&s.sys.isActive()&&s.cameras.main.fadeEffect.progress>=1&&s.modal==='cards'){
   clearInterval(check);start(game,s);
 }
},120);
setTimeout(()=>{throw Error('Timed out waiting for the campaign scene')},60000);
