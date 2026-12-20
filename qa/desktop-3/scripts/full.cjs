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
const location={protocol:'file:',search:'?quality=full',href:'file:///Gatewarden.html',origin:'null'}, nav={userAgent:'Mozilla/5.0 (X11; Linux x86_64) Gecko Firefox/124.0',platform:'Linux',maxTouchPoints:0};
const m=new Map(),localStorage={getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k),clear:()=>m.clear()};
const globalCtx={MutationObserver:class{observe(){} disconnect(){}},Element:class{},HTMLElement:class{},...shared,performance,location,localStorage,sessionStorage:localStorage,document,console,Image,HTMLImageElement:Image,HTMLCanvasElement:C.createCanvas(1,1).constructor,HTMLVideoElement:class{},CanvasRenderingContext2D:C.createCanvas(1,1).getContext('2d').constructor, navigator:nav,screen:{width:W,height:H,orientation:{type:'landscape-primary'}},innerWidth:W,innerHeight:H,outerWidth:W,outerHeight:H,devicePixelRatio:1,pageXOffset:0,pageYOffset:0,scrollX:0,scrollY:0,URL,URLSearchParams,TextEncoder,TextDecoder,atob,btoa,Blob,AbortController,crypto,structuredClone,setTimeout,clearTimeout,setInterval,clearInterval,queueMicrotask,requestAnimationFrame:fn=>setTimeout(()=>fn(performance.now()),16),cancelAnimationFrame:clearTimeout,getComputedStyle:()=>({paddingTop:'0px',paddingBottom:'0px',paddingLeft:'0px',paddingRight:'0px',getPropertyValue:()=>''}),matchMedia:q=>({...shared,matches:q.includes('fine')}),GW_ERROR(e){console.error(e?.stack||e);process.exit(1)}};
globalCtx.window=globalCtx.self=globalCtx.parent=globalCtx.top=document.defaultView=globalCtx; document.location=location;
// Simulate the maximum texture size only for the initial quality decision.
// All rendered pixels still come from the original Phaser Canvas path.
const savedElement=document.createElement;
let hardwareChecked=false;
document.createElement=function(name){
 const el=savedElement(name);
 if(name==='canvas'&&!hardwareChecked){
   const old=el.getContext.bind(el);
   el.getContext=(type,...args)=>{
     if(type==='webgl'&&!hardwareChecked){hardwareChecked=true;document.createElement=savedElement;return {getParameter:()=>4096,getExtension:()=>null};}
     return old(type,...args);
   };
 }
 return el;
};
const ctx=vm.createContext(globalCtx);
for(const file of ['systems.js','phaser-platform.js','game.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),ctx,{filename:file});
const assert=require('node:assert/strict');
const frameMs=1000/60;
const saveTo=path.resolve(process.argv[3]??'.');
fs.mkdirSync(saveTo,{recursive:true});
let started=false,frame=0;
const out=[],shots=[];
function capture(game,s,actors){
 const keys=['gw-cannonball','gw-frost-shard'];
 const projectiles=keys.map(k=>s.children.list.filter(o=>o.texture?.key===k&&o.active));
 if(!projectiles.every(x=>x.length))return;
 assert(projectiles.every(x=>x.length===1));
 const elapsed=out.length;
 const rows=actors.map((a,i)=>{
   const p=projectiles[i][0];
   return {type:a.type,pose:Number(a.s.frame.name),x:a.s.x,y:s.fieldY(a.s.y),rotation:a.s.rotation,projectile:p.texture.key,px:p.x,py:s.fieldY(p.y),visible:p.visible};
 });
 out.push({tick:elapsed,ms:+(elapsed*frameMs).toFixed(2),rows});
 if([0,6,9,13].includes(elapsed)){
   const canvas=C.createCanvas(game.canvas.width,game.canvas.height);
   canvas.getContext('2d').drawImage(game.canvas,0,0);shots.push({elapsed,canvas,rows});
 }
 if(elapsed===14){
   annotate(game,s,actors);
   process.exit(0);
 }
}
function annotate(game,s,actors){
 const actual=actors.map(a=>a.s.texture.getSourceImage().width);
 console.log('Decoded sheet widths',actual);
 assert.deepEqual(actual,[3800,2280]);
 const pix=shots[0].canvas.getContext('2d').getImageData(300,470,110,110).data;
 let n=0,xSum=0,ySum=0;
 for(let q=0;q<pix.length;q+=4)if(pix[q]>240&&pix[q+1]>204&&pix[q+2]<210){
   n++;xSum+=300+q/4%110;ySum+=470+Math.floor(q/4/110);
 }
 assert(n>450,'Expected a visible cannon flash');
 const fx=xSum/n,fy=ySum/n,ball=out[0].rows[0],distance=Math.round(ball.py-fy);
 const hash=rel=>require('node:crypto').createHash('sha256').update(fs.readFileSync(path.join(root,rel))).digest('hex');
 const checked=['game.js','systems.js','phaser-platform.js',...actors.map(a=>'assets/'+a.anim.url),'assets/sprites/cannonball.png','assets/sprites/projectiles/frost-shard.png'];
 const hashes=Object.fromEntries(checked.map(rel=>[rel,hash(rel)]));
 const measured={hashes,renderer:'Phaser Canvas',width:game.canvas.width,height:game.canvas.height,
    graphics:"full",stage:10,fieldZoom:s.fieldZoom,bossScale:s.bossDrawScale,
    assets:actors.map(a=>a.anim.url),flash:{pixelCount:n,x:fx,y:fy},deltaY:distance,
    frames:out};
 fs.writeFileSync(path.join(saveTo,'projectiles.json'),JSON.stringify(measured,null,2)+'\n');
 const sheet=C.createCanvas(1304,1050),p=sheet.getContext('2d');
 p.fillStyle='#101f2b';p.fillRect(0,0,sheet.width,sheet.height);
 const text=(str,x,y,sz,col='#f2f5ef',weight=500)=>{
   p.fillStyle=col;p.font=weight+' '+sz+'px sans-serif';p.fillText(str,x,y);
 };
 const row=(top,name,explanation,actor,x0,y0,h)=>{
    text(name,28,top,27,'#f3ce84',700);
    text(explanation,28,top+31,20);
    shots.forEach(({elapsed,canvas,rows},j)=>{
      const x=28+315*j,y=top+48;
      p.drawImage(canvas,x0,y0,300,h,x,y,300,h);
      const r=rows[actor];
      text((elapsed===0?'Release':'+'+Math.round(elapsed*frameMs)+' ms'),x,y+h+27,18,'#e9ecf0',700);
      text('Cell '+r.pose,x+213,y+h+27,17,'#b8cbda');
    });
 };
 row(45,'Pirate Queen','Cannonball and flash centres are '+Math.abs(distance)+' canvas pixels apart vertically.',0,170,388,376);
 row(580,'Ice Witch','The painted shard passes to the moving projectile as the caster enters cell 21.',1,613,561,310);
 text('Stage 10   /   Tier 3   /   Phaser Canvas   /   Full graphics   /   60 Hz   /   Original pixels   /   Cell IDs start at 0',28,1018,16,'#aac3d2');
 fs.writeFileSync(path.join(saveTo,'projectiles.png'),sheet.toBuffer('image/png'));
 console.log('Pirate Queen. Cannonball at '+ball.px+', '+ball.py+' and flash centre at '+fx.toFixed(1)+', '+fy.toFixed(1)+'. Vertical distance '+distance+' px.');
 assert(Math.abs(distance)<6);
 assert(Math.abs(fx-ball.px)<6);
 for(const {rows} of out)assert.equal(rows[1].visible,rows[1].pose>=21);
 console.log('Ice Witch. Single visible shard through the release and handoff in '+out.length+' ticks.');
}
function start(game,s){
 s.cardRoot?.destroy();s.cardRoot=null;s.starterChoice=false;s.modal=null;s.pendingPicks=0;s.setBattlePaused(false);s.startWave();
 s.spawnList=[];s.enemies=[];s.fireCd=15;s.hero.x=s.heroTargetX=135;
 s.combatRandom=()=>.5;s.waveRandom=()=>.6;
 const actors=['pirate','icewitch'].map((type,i)=>{
   s.spawn(type,{x:i?780:310,y:850});const e=s.enemies.at(-1);
   e.stopY=e.y;s.arrive(e);e.atkT=.3;return e;
 });
 assert(actors.every(e=>e.anim?.url&&e.state==='shoot'));
 s.lastActiveFrame=null;s.battleCarryMs=0;
 s.sys.sceneUpdate=()=>{
   s.update(++frame*frameMs,frameMs);
   if(frame>120)throw Error('Timed out waiting for both projectiles');
 };
 game.events.on('postrender',()=>capture(game,s,actors));
}
const check=setInterval(()=>{
 const game=ctx.__gatewarden,s=game?.scene.getScenes(true)[0],key=s?.sys.settings.key;
 if(key==='Menu'&&!started&&s.cameras.main.fadeEffect.progress>=1){
   Object.assign(ctx.__gatewardenSave.data,{ruler:'queen',seenTutorial:true,stars:{9:1},unlocked:17,reducedEffects:true,sound:false,music:false});
   started=true;s.scene.start('Game',{stage:9,mode:'campaign'});
 }else if(key==='Game'&&s?.hero&&s.sys.isActive()&&s.cameras.main.fadeEffect.progress>=1&&s.modal==='cards'){
   clearInterval(check);start(game,s);
 }
},120);
setTimeout(()=>{throw Error('Timed out waiting for the campaign scene')},30000);
