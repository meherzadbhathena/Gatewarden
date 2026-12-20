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
const out=[],frames=[0,3,5,7,9],n=4;
const sheet=C.createCanvas(1040,1000),p=sheet.getContext('2d');
p.fillStyle='#101f2b';p.fillRect(0,0,sheet.width,sheet.height);
const text=(s,x,y,color='#e0effa',size=20)=>{p.fillStyle=color;p.font='600 '+size+'px sans-serif';p.fillText(s,x,y)};
text('Hostile bow    /    Cupid',15,28,'#f3d892');
text('Outbound    /    Temptress',15,361,'#f3d892');
text('Return to post    /    Rescue',15,694,'#f3d892');
function start(game,s){
 s.cardRoot?.destroy();s.cardRoot=null;s.starterChoice=false;s.modal=null;s.pendingPicks=0;s.setBattlePaused(false);s.startWave();
 s.spawnList=[{t:999,type:'grunt'}];s.enemies=[];s.fireCd=20;s.hero.x=s.heroTargetX=135;s.markPending=false;
 s.combatRandom=()=>.5;s.waveRandom=()=>.5;
 s.addAlly(805);let a=s.allies[0];
 s.spawn('temptress',{x:282,y:800});let e=s.enemies.at(-1);e.stopY=e.y;s.arrive(e);e.atkT=999;
 s.lastActiveFrame=null;s.battleCarryMs=0;
 let release;
 const shot=s.defectShot.bind(s);
 s.defectShot=a=>{shot(a);release=frame};
 s.sys.sceneUpdate=()=>{
   frame++;
   if(frame===26){a.defectT=2;a.defCd=.6;a.defectDmg=6;a.draw=0;a.shotT=9;s.tintAlly(a)}
   if(frame===92)s.lure(e);
   if(frame===204)s.killEnemy(e);
   s.update(frame*frameMs,frameMs);
 };
 const lists=[[27,45,58,61,66],[103,110,123,131,140],[212,217,222,230,244]];
 game.events.on('postrender',()=>{
  const u=a.s,row={frame,key:u.texture.key,index:Number(u.frame.name),x:u.x,y:u.y};
  out.push(row);
  lists.forEach((list,i)=>{
    const col=list.indexOf(frame);if(col===-1)return;
    const x=15+203*col,y=40+i*333;
    const py=s.fieldY(u.y);
    p.drawImage(game.canvas,Math.round(u.x-98),Math.round(py-252),196,263,x,y,196,263);
    text('Cell '+u.frame.name+'   /   '+frame,x,y+21+263,'#b8cfde',16);
  });
  if(frame>=245){
    fs.writeFileSync(path.join(saveTo,'archers.png'),sheet.toBuffer('image/png'));
    fs.writeFileSync(path.join(saveTo,'archers.json'),JSON.stringify({release,out},null,2)+'\n');
    console.log('shot',release,[...new Set(out.map(v=>v.key))]);process.exit(0);
  }
 });
}
const check=setInterval(()=>{
 const game=ctx.__gatewarden,s=game?.scene.getScenes(true)[0],key=s?.sys.settings.key;
 if(key==='Menu'&&!started&&s.cameras.main.fadeEffect.progress>=1){
   Object.assign(ctx.__gatewardenSave.data,{ruler:'queen',seenTutorial:true,stars:{8:1},unlocked:17,reducedEffects:true,sound:false,music:false});
   started=true;s.scene.start('Game',{stage:8,mode:'campaign'});
 }else if(key==='Game'&&s?.hero&&s.sys.isActive()&&s.cameras.main.fadeEffect.progress>=1&&s.modal==='cards'){
   clearInterval(check);start(game,s);
 }
},120);
setTimeout(()=>{throw Error('Timed out waiting for the campaign scene')},65000);
