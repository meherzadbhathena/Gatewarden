const C=require('@napi-rs/canvas'), vm=require('node:vm'),fs=require('fs'),path=require('path');
// Use system font fallback for local measurements.
const root=path.resolve(process.argv[2]||'../source');
let W=Number(process.argv[4])||1024,H=Number(process.argv[5])||660;const noop=()=>{};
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
 else{let p=path.resolve(root,url);if(!p.startsWith(root+'/')||!fs.existsSync(p)){console.warn('bad src',url.slice(0,80));return}b=fs.readFileSync(p);}
 this.url=url;src.set.call(this,b);
 }
 get src(){return this.url}
}
const elem=name=>name==='img'?new Image():decorate(name==='canvas'?C.createCanvas(300,150):{},name);
const document={...shared,body:elem('body'),head:elem('head'),documentElement:elem('html'),querySelector(){return null},querySelectorAll(){return []},getElementById(id){return nodes[id]||null},createElement:elem,readyState:'complete',hidden:false,visibilityState:'visible',fonts:{async load(){}}};
for (const id of ['game','gw-loading','safe-probe','gw-rotate'])document.body.append(Object.assign(elem('div'),{id}));
const location={protocol:'file:',search:'',href:'file:///Gatewarden.html',origin:'null'}, nav={userAgent:'Mozilla/5.0 (X11; Linux x86_64) Gecko Firefox/124.0',platform:'Linux',maxTouchPoints:0};
const m=new Map(),localStorage={getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k),clear:()=>m.clear()};
const globalCtx={MutationObserver:class{observe(){} disconnect(){}},Element:class{},HTMLElement:class{},...shared,performance,location,localStorage,sessionStorage:localStorage,document,console,Image,HTMLImageElement:Image,HTMLCanvasElement:C.createCanvas(1,1).constructor,HTMLVideoElement:class{},CanvasRenderingContext2D:C.createCanvas(1,1).getContext('2d').constructor, navigator:nav,screen:{width:W,height:H,orientation:{type:'landscape-primary'}},innerWidth:W,innerHeight:H,outerWidth:W,outerHeight:H,devicePixelRatio:1,pageXOffset:0,pageYOffset:0,scrollX:0,scrollY:0,URL,URLSearchParams,TextEncoder,TextDecoder,atob,btoa,Blob,AbortController,crypto,structuredClone,setTimeout,clearTimeout,setInterval,clearInterval,queueMicrotask,requestAnimationFrame:fn=>setTimeout(()=>fn(performance.now()),16),cancelAnimationFrame:clearTimeout,getComputedStyle:()=>({paddingTop:'0px',paddingBottom:'0px',paddingLeft:'0px',paddingRight:'0px',getPropertyValue:()=>''}),matchMedia:q=>({...shared,matches:q.includes('fine')}),GW_ERROR(e){console.error(e?.stack||e);process.exit(1)}};
globalCtx.window=globalCtx.self=globalCtx.parent=globalCtx.top=document.defaultView=globalCtx; document.location=location;
const ctx=vm.createContext(globalCtx);
for(const file of ['systems.js','phaser-platform.js','game.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),ctx,{filename:file});
const out=process.argv[3]?path.resolve(process.argv[3]):null;if(out)fs.mkdirSync(out,{recursive:true});
function grab(game,s,name){
 const px=game.canvas.getBoundingClientRect().width/1080;
 const text=[];
 function visit(o){
  if(o.visible===false||o.alpha===0)return;
  if(o.list)for(const it of o.list)visit(it);
  if(o.type==='Text'&&o.text){
   const b=o.getBounds();text.push({text:o.text,css:+(parseFloat(o.style.fontSize)*o.scaleY*px).toFixed(2),x:b.x,y:b.y,w:b.width,h:b.height})
  }
 }
 visit(name==="throne"?s.thronePanel:name==="court"?s.court:name.startsWith("picker")?s.wavePicker:s.children);
 const clashes=[];
 for(let i=0;i<text.length;i++){
  let a=text[i];
  for(let j=0;j<i;j++){
   let b=text[j],w=Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x),h=Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y);
   if(w>15&&h>6)clashes.push({a:a.text,b:b.text,w,h})
  }
 }

 const min=Math.min(...text.map(o=>o.css));
 const outside=text.filter(o=>o.x<-1||o.x+o.w>1081||o.y<-1||o.y+o.h>game.canvas.height+1);
 const small=text.filter(o=>o.css<12).map(o=>[o.text,o.css]);
 if(out){
   const pixels=C.createCanvas(Math.round(px*1080),Math.round(px*game.canvas.height));
   pixels.getContext('2d').drawImage(game.canvas,0,0,pixels.width,pixels.height);
   fs.writeFileSync(path.join(out,name+'.png'),pixels.toBuffer('image/png'));
   fs.writeFileSync(path.join(out,name+'.json'),JSON.stringify({text,clashes},null,1));
 }
 console.log(JSON.stringify({W,H,name,n:text.length,min,small,outside,clashes}));
 if(text.length<5||clashes.length||outside.length||small.length)process.exitCode=1;
}
let step=0,n=0;
setInterval(async()=>{
 const game=ctx.__gatewarden,s=game?.scene.getScenes(true)[0],key=s?.sys.settings.key;
 if(++n>55)throw Error('Timeout '+key+' '+step);
 if(!s||s.cameras.main?.fadeEffect?.progress<1)return;
 if(key==='Menu'){
  if(!step){Object.assign(ctx.__gatewardenSave.data,{ruler:'queen',seenTutorial:true,throne:2,gold:1250,stageRecords:{2:{time:1348,crest:true},7:{time:1213,crest:true},12:{time:1529,crest:true},14:{time:2025,crest:true}},stars:Object.fromEntries(Array.from({length:17},(_,i)=>[i,3])),unlocked:17,courtSeen:['boss','vampire','pirate','empress','usurper','succubus'],reducedEffects:true});await ctx.__gatewardenSave.persist();s.scene.restart();step++}
  else if(step===1){grab(game,s,'menu');s.showCourt();step++}
  else if(step===2){if(!s.court||s.court.list.length<5)return;grab(game,s,'court');s.showThronePanel();step=20}
  else if(step===20){grab(game,s,'throne');s.closeCourt();step=2;s.scene.start('Map');step++}
 }else if(key==='Map'){
  if(step===90){s.mapPage=0;s.scene.restart();step++}
  else if(step===91){grab(game,s,'new-map');s.selectWave(0);step++}
  else if(step===92){grab(game,s,'picker1');process.exit(process.exitCode||0)}
  else if(step===3){grab(game,s,'map');s.selectWave(4);step++}
  else if(step===4){grab(game,s,'picker');s.closeWavePicker();s.mapPage=1;s.scene.restart();step=40}
  else if(step===40){grab(game,s,'map4');s.selectWave(16);step=41}
  else if(step===41){grab(game,s,'picker17');s.scene.start('Armory',{tab:'wardrobe'});step=5}
 }else if(key==='Armory'){
  if(step===5){if(!s.wardView?.list?.length)return;grab(game,s,'wardrobe');s.showTab('upgrades');step++}
  else if(step===6){grab(game,s,'armory');s.showTab('castle');step++}
  else if(step===7){grab(game,s,'castle');const d=ctx.__gatewardenSave;Object.assign(d.data,{gold:0,armory:{dmg:10,rate:9,wall:9,gold:9,start:2,reroll:2}});await d.persist();s.showTab('upgrades');step++} 
  else if(step===8){grab(game,s,'armory-late');s.showTab('castle');step++}
  else if(step===9){grab(game,s,'castle-late');const d=ctx.__gatewardenSave;
   Object.assign(d.data,{gold:50,unlocked:1,stars:{},throne:0,stageRecords:{},courtSeen:[],ruler:'king',powers:['frostStorm','healing']});
   await d.persist();s.scene.start('Map');step=90}
 }
},560);
