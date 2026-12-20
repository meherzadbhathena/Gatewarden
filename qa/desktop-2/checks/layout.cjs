const C=require('@napi-rs/canvas'), vm=require('node:vm'),fs=require('fs'),path=require('path');
// Use system font fallback for local measurements.
const root=path.resolve(process.argv[2]||'../source');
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
const out={widths:[],market:{},commands:[],power:[]},fname=process.argv[3]||'layout.json';
const setViewport=(w,h,game)=>{
 W=w;H=h;
 for(const node of [document.body,document.documentElement,nodes.game])Object.assign(node,{offsetWidth:w,offsetHeight:h,clientWidth:w,clientHeight:h});
 Object.assign(ctx,{innerWidth:W,innerHeight:H,outerHeight:H,outerWidth:W});
 game.scale.setParentSize(W,H);game.scale.refresh();
}
let step=0,n=0;
setInterval(()=>{
 const game=ctx.__gatewarden,s=game?.scene.getScenes(true)[0],key=s?.sys.settings.key;
 console.log(n,step,s?.modal)
 if(++n>40)throw Error('Timeout '+key+' '+step);
 if(key==='Menu'&&s?.cameras.main.fadeEffect.progress>=1){
  if(!step){ctx.__gatewardenSave.data.ruler='queen';ctx.__gatewardenSave.data.seenTutorial=true;s.scene.restart();step++}
  else if(step===1){s.scene.start('Game',{stage:0,mode:'campaign'});step++}
 }else if(key==='Game'&&s?.hero&&s.sys.isActive()){
  const details=()=>s.upgradeCardView.list.filter(o=>o.type==='Text').map(o=>({text:o.text,css:+(parseFloat(o.style.fontSize)*o.scaleY*game.canvas.getBoundingClientRect().width/1080).toFixed(2)}));
  const view=()=>s.openUpgradeCard(s.treeBranches()[0],0,'power',false);
  const readText=(root)=>{let texts=[];function visit(o){if(o.list)for(const item of o.list)visit(item);if(o.type==='Text'&&o.text)texts.push({text:o.text,size:+(o.scaleY*parseFloat(o.style.fontSize)*game.canvas.getBoundingClientRect().width/1080).toFixed(2),bounds:o.getBounds()})}visit(root);return texts};
  if(step===2){step++}
  else if(step===3){if(!s.modal){s.pendingPicks=1;s.openCardPick(true)} s.starterChoice=false;s.drawUpgradeTree();view();step++}
  else if(step===4){out.power.push({case:'1920x1080',w:game.canvas.getBoundingClientRect().width,details:details()});setViewport(1024,660,game);step++}
  else if(step===5){out.power.push({case:'1024x660 open card',w:game.canvas.getBoundingClientRect().width,details:details()});view();step++}
  else if(step===6){out.power.push({case:'1024x660 reopened',w:game.canvas.getBoundingClientRect().width,details:details()});s.learnTreeNode('power',false);step++}
  else if(step===7){if(s.modal)return;s.runGold=1000;s.buildTower();s.openMarket();s.marketTab='defences';s.drawMarket();step++}
  else if(step===8){let texts=readText(s.marketRoot);out.market={w:game.canvas.getBoundingClientRect().width,texts:texts.map(t=>[t.size,t.text])};fs.writeFileSync('market.png',game.canvas.toBuffer('image/png'));s.closeMarket();step++}
  else if(step===9){if(s.modal)return;s.openPause();step++}
  else if(step===10){fs.writeFileSync('pause.png',game.canvas.toBuffer('image/png'));out.pause=readText(s.pauseRoot).map(t=>[t.size,t.text]);s.closePause();step++}
  else if(step===11){if(s.modal)return;const r=nodes['gw-desktop'];out.commands.push({railVisible:!r.hidden});r.children[1].click();out.commands.push({q:s.commandAim});s.input.keyboard.emit('keydown-M',{});out.commands.push({m:s.modal});step++}
  else if(step===12){out.commands.push({railVisible:!nodes['gw-desktop'].hidden});console.log(out.power,out.commands);fs.writeFileSync(fname,JSON.stringify(out,null,2));process.exit(0)}
 }
},420)
