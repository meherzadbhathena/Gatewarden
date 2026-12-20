const assert=require('node:assert/strict'),{context,noop}=require('./audit-core.cjs'),{scene,sprite}=require('./audit-scenes.cjs');
function documentModel(){
 const doc={};
 class Element{
  constructor(tag){this.tag=tag;this.children=[];this.events={};this.attrs={};this.style={};this.hidden=false;this.disabled=false;}
  append(...kids){for(const kid of kids){kid.parent=this;this.children.push(kid);}}
  contains(el){return el===this||this.children.some(child=>child.contains(el));}
  get isConnected(){return doc.body.contains(this);}
  setAttribute(key,val){this.attrs[key]=val;}
  remove(){if(this.parent)this.parent.children=this.parent.children.filter(c=>c!==this);this.parent=null;}
  addEventListener(type,fn){(this.events[type]||=[]).push(fn);}
  dispatch(type,ev={}){for(const fn of this.events[type]||[])fn(ev);}
  focus(){doc.activeElement=this;this.parent?.dispatch('focusin');}
  click(){if(!this.hidden&&!this.disabled)this.dispatch('click');}
  getClientRects(){return this.isConnected&&!this.hidden?[{}]:[];}
  all(){return this.children.flatMap(n=>[n,...n.all()]);}
  querySelectorAll(sel){return this.all().filter(x=>sel==='.gw-controls'?x.className==='gw-controls':x.tag==='button'&&!x.disabled&&!x.hidden);}
  querySelector(sel){return this.querySelectorAll(sel)[0]||null;}
 }
 doc.body=new Element('body');doc.activeElement=doc.body;doc.createElement=t=>new Element(t);
 doc.addEventListener=noop;doc.removeEventListener=noop;doc.querySelectorAll=s=>doc.body.querySelectorAll(s);
 doc.querySelector=s=>s.includes('aria-modal')?null:doc.body.querySelector(s);
 doc.getElementById=()=>null;return doc;
}
const kit=context(),d=documentModel();kit.ctx.document=d;const {C,T}=kit;
function screen(s){
 const canvas={getBoundingClientRect(){return {width:390,height:800,top:0,left:0};}};
 s.game.canvas=canvas;s.events.on??=noop;
}
function use(s,match){
 const ui=s.keyboardControls;assert(ui);ui.sync(true);
 const e=[...ui.entries.values()].find(e=>!e.button.disabled&&!e.button.hidden&&match(e.button.textContent));
 assert(e,'No active accessible control: '+match);e.button.focus();e.button.click();
}
function display(x,y,v){
 const s=sprite(x,y,v);s.type='Text';s.text=String(v??'');
 s.add=function(list){for(const item of [].concat(list)){item.parentContainer=this;this.list.push(item);}return this;};
 s.removeAll=function(){this.list=[];return this;};
 return s;
}
function uiScene(Cls){
 const g=new Cls(),events={on:noop,once:noop,off:noop},changes=[];
 Object.assign(g,{scale:{width:1080,height:1920},events,game:{events},textures:{exists:()=>true,get:()=>({getSourceImage:()=>({height:840,width:560})})},tweens:{add:noop},input:{enabled:true},cameras:{main:{fadeIn:noop,fadeOut:noop,once:(n,fn)=>fn()}},scene:{isActive:()=>true,start:(key,data)=>changes.push([key,data]),restart:()=>changes.push(['restart'])}});
 g.add=new Proxy({},{get:(_,n)=>(x,y,v)=>display(x,y,v)});screen(g);return {g,changes};
}
const {g,tick}=scene(kit)
g.add=new Proxy({},{get:(_,n)=>(x,y,v)=>{
let s=display(x,y,v)
s.addAt=function(it,j){this.list.splice(j,0,it);it.parentContainer=this;return this}
s.clearTint=s.setBackgroundColor=s.setPadding=()=>s
return s}})
g.input=sprite();g.input.keyboard=sprite();g.input.enabled=true;C.GameScene.prototype.setupInput.call(g);screen(g)
function buttons(){const k=g.keyboardControls;k.sync(true);return [...k.entries.values()].filter(e=>!e.button.hidden&&!e.button.disabled).map(e=>e.button.textContent)}
g.maybeShowTutorial=C.GameScene.prototype.maybeShowTutorial;g.modal=null;g.pendingPicks=1;g.runGold=100;g.openCardPick=C.GameScene.prototype.openCardPick;
g.openCardPick(true);console.log('Tree',buttons().length)
use(g,t=>t.startsWith('Sharp Tips'));console.log('Opened card buttons',buttons().length,buttons().slice(0,3),buttons().slice(-2))
function key(value){g.keyboardControls.root.dispatch('keydown',{key:value,preventDefault:noop,stopPropagation:noop});}
assert.deepEqual(buttons(),['Back','Learn']);
key('Tab');assert.equal(d.activeElement.textContent,'Learn')
key('Escape');assert(buttons().length>2);assert(d.activeElement.textContent.startsWith('Sharp Tips'))
use(g,t=>t.startsWith('Defenders'));use(g,t=>t.startsWith('Call Archer'));use(g,t=>t==='Call');tick(.5)
assert.equal(g.modal,'deployment')
key('Escape');assert.equal(g.modal,'cards');assert.equal(g.pendingPicks,1);assert.equal(g.allies.length,0)
use(g,t=>t==='Save for later');tick(.5);assert.equal(g.modal,null);
g.openMarket();console.log('Market',buttons())
assert(buttons().includes('Close'))
key('Escape');tick(.5);assert.equal(g.modal,null)
g.openMarket();use(g,t=>t.startsWith('Defences'))
use(g,t=>t.startsWith('Spike Trap'));assert.equal(g.modal,'trapAim')
console.log('Trap',buttons());assert(buttons().includes('Cancel'))
const shade=g.trapAimRoot.list[0],p={id:3,x:200,y:700,wasTouch:true}
shade.emit('pointerup',p)
shade.emit('pointerdown',p);shade.emit('pointerup',{...p,wasCanceled:true})
shade.emit('pointerdown',p);shade.emit('pointerup',{...p,id:2});shade.emit('pointerout',p);shade.emit('pointerup',p)
shade.emit('pointerdown',p);shade.emit('pointerupoutside',p);shade.emit('pointerup',p)
assert.equal(g.runGold,100);assert.equal(g.traps.length,0)
key('Escape');assert.equal(g.modal,'market')
use(g,t=>t.startsWith('Spike Trap'));key('ArrowLeft');key('ArrowDown')
use(g,t=>t.startsWith('Place trap'));assert.equal(g.traps.length,1);assert.equal(g.traps[0].x,480)
assert.equal(g.modal,null);assert.equal(g.runGold,75);console.log('All UI events passed')
