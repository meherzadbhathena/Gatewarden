const C=require('@napi-rs/canvas'), vm=require('node:vm'),fs=require('fs'),path=require('path');

const root=path.resolve(process.argv[2]);
const W=1440,H=900, noop=()=>{};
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
let n=0,step=0;
setInterval(()=>{
 const game=ctx.__gatewarden,s=game?.scene.getScenes(true)[0],key=s?.sys.settings.key;
 console.log('frame',++n,game?.loop.frame,key,s?.load.progress,count,s?.modal,step,s?.pendingPicks, s?.sys.settings.status);
 const shot=name=>{};
 if(key==='Menu'&&s?.cameras.main.fadeEffect.progress>=1){
   if(!step){ctx.__gatewardenSave.data.ruler='queen';ctx.__gatewardenSave.data.seenTutorial=false;s.scene.restart();step++}
   else if(step===1){s.scene.start('Map');step++}
 }else if(key==='Map'&&s.sys.isActive()&&s?.cameras.main.fadeEffect.progress>=1){shot('map');s.scene.start('Game',{stage:0,mode:'campaign'})
 }else if(key==='Game'&&s?.hero&&s.sys.isActive()){
   if(step===2){step++}
   else if(step===3){shot('tutorial');s.firstLesson=false;s.hideTutorial();s.openCardPick(true);step++}
   else if(step===4){shot('starterFirst');s.learnTreeNode('power',false);step++}
   else if(step===5){step++}

   else if(step>=6){
    try {
      const r=nodes['gw-desktop'];console.log('rail',r.hidden,r.style.left,r.children.map(o=>[o.firstChild?.textContent,o.disabled]));
      const cv=game.canvas,rc=cv.getBoundingClientRect();
      function mouse(button,x,y){
        const pageX=rc.left+rc.width*x/s.scale.width,pageY=rc.top+rc.height*y/s.scale.height;
        for(const type of ['mousedown','mouseup']) {
            let ev={type,timeStamp:performance.now(),target:cv,currentTarget:cv,button,buttons:type==='mouseup'?0:[1,4,2][button],pageX,pageY,clientX:pageX,clientY:pageY,preventDefault(){this.defaultPrevented=true}};
            for (const fn of cv.events[type]||[])fn(ev);
        }
      }
      function keyboard(keyCode,mods={}){for (const type of ['keydown','keyup']){let ev={keyCode,type,timeStamp:performance.now(),preventDefault(){this.defaultPrevented=true},...mods}; game.input.keyboard[type==='keydown'?'onKeyDown':'onKeyUp'](ev)}}
      const targets=()=>[...s.keyboardControls.entries].filter(([o,e])=>!e.button.hidden&&!e.button.disabled).map(([o,e])=>o.name);
      const find=name=>[...s.keyboardControls.entries.keys()].find(o=>o.name===name);
      console.log('actual input',cv.events.mousedown?.length,rc,targets());

      if(step===6){
      s.runGold=200;s.supplies=0;
      s.moveKeys.D.isDown=true; keyboard(81);console.log('Q during D',s.commandAim);s.updateKeyboardMovement();console.log('after move',s.commandAim);s.moveKeys.D.isDown=false;
      s.dropCoins(480,800,12,false);keyboard(71);console.log('coin selected',!!s.coinPeek);keyboard(70,{ctrlKey:true});console.log('Ctrl+F hero left?',!!s.heroOut);keyboard(82);
      r.children[5].click();console.log('panel opened',s.modal);
      s.input.on('gameobjectdown',(p,o)=>console.log('objdown',o.name,p.x,p.y,p.button));
      s.input.on('pointerdown',(p,o)=>console.log('pointerdown',p.x,p.y,p.button));
      step++;return;
      }
      if(step<=9){
       const [name,btn]=[['market:guard',1],['market:archer',2],['market:archer',0]][step-7];
       s.keyboardControls.sync(true);let t=find(name);console.log('buy',name,btn,t.x,t.y,s.runGold,targets());
       mouse(btn,t.x,t.y); console.log('after',s.runGold,s.royalGuards.length,s.allies.length);
       step++;return;
      }
      process.exit()
    }catch(e){console.error(e.stack);process.exit(1)}
   }
 }
 if(n>30)process.exit(2);
},380)
