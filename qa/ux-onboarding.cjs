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
// Reuse the headless scene harness, restoring onboarding, tree, input and HUD actions before create.
const createScene=Function('noop','assert','sprite','return ('+scene.toString().replace('g.init({mode','kit.controls(g);g.init({mode')+')')(noop,assert,sprite);
function exercise({width=390,height=844,top=0,bottom=0,seen=false}={}){
 const kit=context(),{ctx,C,T}=kit,d=ctx.document=documentModel();
 T.Save.data.seenTutorial=seen;
 Object.assign(ctx.window,{innerWidth:width,innerHeight:height});
 d.getElementById=id=>id==='safe-probe'?{}:null;
 ctx.getComputedStyle=()=>({paddingTop:top+'px',paddingBottom:bottom+'px'});
 kit.controls=g=>{
  g.scale.height=T.initialHeight();
  g.game.canvas={getBoundingClientRect:()=>({width,height,top:0,left:0})};
  g.input=sprite();g.input.enabled=true;g.input.keyboard=sprite();
  for(const k of ['maybeShowTutorial','openCardPick','setupInput'])g[k]=C.GameScene.prototype[k];
  const mockHud=g.makeHud;g.makeHud=function(){mockHud.call(this);this.makeUpgradeButton();this.makeMarketButton()};
  g.add=new Proxy({},{get:(_,n)=>(x,y,v,f)=>{
   const s=sprite(x,y,v,f);s.type=n==='text'?'Text':n;s.text=String(v??'');
   s.add=function(list){for(const it of [].concat(list)){it.parentContainer=this;this.list.push(it)}return this};
   s.addAt=function(it,j){this.list.splice(j,0,it);it.parentContainer=this;return this};
   s.once=s.on;s.clearTint=s.setBackgroundColor=s.setPadding=()=>s;
   s.setY=y=>{s.y=y;return s};
   s.setX=x=>{s.x=x;return s};
   s.removeAll=function(destroy=false){if(destroy)this.list.forEach(node=>node.destroy());this.list=[];return this};
   s.destroy=function(){if(!this.scene)return;this.scene=null;this.emit('destroy',this);this.removeAll(true)};
   return s;
  }});
 };
 const {g,tick}=createScene(kit);let frame=0;
 function advance(frames=1){
  for(let i=0;i<frames;i++){tick(1/30);g.update(++frame*1000/30,1000/30);g.refreshUpgradeButton();g.refreshMarketButton();}
 }
 function controls(){
  const ui=g.keyboardControls;ui.sync(true);
  return [...ui.entries].filter(([,e])=>!e.button.hidden&&!e.button.disabled);
 }
 function ids(){return controls().map(([o])=>o.name)}
 function use(name,pointer=false){
  const [o,e]=controls().find(([o,e])=>o.name===name||e.button.textContent===name)||[];assert(e,name+' absent: '+ids().join(', '));
  if(pointer){const p={id:7,x:o.x,y:o.y,wasTouch:true};o.emit('pointerdown',p);o.emit('pointerup',p);}
  else {e.button.focus();e.button.click()}
  advance(12);
 }
 function drag(dx,cancel=false){
  const p={id:1,x:540,y:900,wasTouch:true};
  g.input.emit('pointerdown',p,[]);g.input.emit('pointerup',{...p,x:p.x+dx,wasCanceled:cancel});
 }
 return {g,d,advance,ids,controls,use,drag,T};
}
let trees=0,details=0;
function layout(s){
 const {g,controls}=s,boxes=[];
 for(const [o,e] of controls()){
  let x=0,y=0;for(let node=o;node;node=node.parentContainer){x+=node.x;y+=node.y}
  const r={a:x-o.width/2,b:y-o.height/2,c:x+o.width/2,d:y+o.height/2,label:o.name||e.button.textContent};
  assert(r.a>=-0.1&&r.b>=g.L.top-.1&&r.c<=1080.1&&r.d<=g.H-g.L.bottom+.1,'Control clipping: '+JSON.stringify(r));
  for(const q of boxes)assert(r.c<=q.a||r.a>=q.c||r.d<=q.b||r.b>=q.d,'Control overlap: '+JSON.stringify([r,q]));
  boxes.push(r);
 }
}
function checkTree(s,eachDetail=false){
 const {g,use,ids}=s;
 for(let i=0;i<4;i++){
  use('tree:tab'+i,i%2===0);assert.equal(g.treeTab,i);layout(s);trees++;
  if(i===3){assert(ids().includes('tree:overview2'));continue;}
  for(const id of g.treeBranches()[i].tiers.flat()){
   assert(ids().includes('tree:'+id));
   if(eachDetail){
    use('tree:'+id);assert(g.upgradeCardView&&g.paused);layout(s);
    assert(ids().includes('upgrade:back')&&ids().length<=2);use('upgrade:back');
    assert(!g.upgradeCardView&&g.paused);details++;
   }
  }
 }
 use('tree:overview1');assert.equal(g.treeTab,1);assert(ids().includes('tree:ally'));
}
function lesson(s,dx){
 const {g,T,drag,advance,ids}=s;
 advance(150);assert(g.tutorial&&g.firstLesson&&!g.modal&&!g.hasStartedWave&&g.pendingPicks===1);
 assert(ids().includes('battle:skipLesson')&&!ids().includes('battle:upgrade'));
 drag(6);drag(220,true);assert(g.tutorial&&!T.Save.data.seenTutorial&&g.heroTargetX===540);
 drag(dx);
 assert(!g.tutorial&&g.firstLesson&&T.Save.data.seenTutorial);
 advance(360);assert(g.starterChoice&&g.modal==='cards'&&g.paused&&g.wave===1);
 assert(g.kills>0||g.spawnClock>=8);
 assert.deepEqual(ids(),['battle:later','tree:power','tree:ally','tree:allChoices']);layout(s);
 const now=g.t;advance(50);assert.equal(g.t,now);
}
function playing(s){
 const {g,advance,ids}=s;
 assert(!g.tutorial&&!g.firstLesson&&!g.modal&&!g.paused&&!g.starterChoice);
 assert(!g.pendingPicks&&!ids().includes('battle:upgrade'));
 const now=g.t;advance(90);assert(g.wave===1&&g.t>now+2);
}
{
 const s=exercise(),{g,use}=s;lesson(s,225);assert(g.kills>=1);
 use('tree:power',true);assert.deepEqual(s.ids(),['upgrade:back','upgrade:learn']);
 use('upgrade:back');assert(g.starterChoice);
 use('tree:power');const n=g.goldNodeId==='power'?2:1;
 use('upgrade:learn',true);assert.equal(g.cardLv.power,n);playing(s);
}
{
 const s=exercise(),{g,use}=s;lesson(s,-225);
 use('tree:ally',true);use('upgrade:learn');assert(g.paused&&g.modal==='deployment');layout(s);
 use('Back');assert(g.modal==='cards'&&g.pendingPicks===1&&!g.allies.length);
 if(!g.starterChoice)use('tree:tab1');
 use('tree:ally');use('upgrade:learn');use('3',true);use('Deploy archer');
 assert(g.allies.length===1&&g.allies[0].x===450);playing(s);
}
{
 const s=exercise(),{g,use,advance,ids}=s;lesson(s,100);
 use('battle:later');assert(g.pendingPicks===1&&ids().includes('battle:upgrade')&&!g.paused);
 const t=g.t;advance(10);assert(g.t>t);use('battle:upgrade',true);
 assert(g.paused&&!g.starterChoice&&g.modal==='cards');checkTree(s,true);
 use('tree:tab0');use('tree:power');use('upgrade:learn');playing(s);
}
{
 const s=exercise(),{g,use}=s;lesson(s,220);
 use('tree:allChoices');assert(!g.starterChoice&&g.modal==='cards');checkTree(s);
}
for(const dims of [[320,568,44,34],[375,600,44,34],[390,844,59,34],[430,930,0,0],[844,390,0,0]]){
 const [width,height,top,bottom]=dims,s=exercise({width,height,top,bottom}),{g,T,use,advance}=s;
 advance(12);use('battle:skipLesson',true);
 assert(!g.tutorial&&!g.firstLesson&&!g.starterChoice&&g.paused&&g.modal==='cards'&&T.Save.data.seenTutorial);
 assert(!g.hasStartedWave);checkTree(s);
 g.rerolls=1;g.fortuneId=null;checkTree(s);
 g.fortuneId='lgVolley';checkTree(s);
 use('tree:fortune');assert(g.upgradeCardView);layout(s);use('upgrade:back');
 use('battle:later',true);assert(!g.paused&&!g.tutorial);advance(90);assert(g.hasStartedWave);
}
{
 const s=exercise({seen:true}),{g,advance}=s;advance(12);
 assert(!g.tutorial&&!g.firstLesson&&!g.starterChoice&&g.paused&&g.modal==='cards');
}
console.log('PASS: first drag, cancelled drag, Skip, learn, archer deployment + refund, Save for later, return to battle, seen lesson.',trees,'tab layouts,',details,'individual details.');
