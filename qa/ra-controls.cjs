// RA-07 through RA-10. Exercise the embedded Phaser input methods and the
// game's real handlers against a deterministic scene and in-memory profile.
const vm=require('node:vm');
const fs=require('node:fs'),assert=require('node:assert/strict'), {EventEmitter}=require('node:events');
let src=fs.readFileSync('ux-onboarding.cjs','utf8').split('function lesson(')[0];
src=src.replace('g.input=sprite();g.input.enabled=true;g.input.keyboard=sprite();',`
  g.game.events=new EventEmitter();g.game.events.setMaxListeners(100);
  g.input=new EventEmitter();g.input.setMaxListeners(200);g.input.enabled=true;
  g.input.keyboard=new EventEmitter();g.input.keyboard.addKeys=()=>({RIGHT:{},LEFT:{},A:{},D:{}});
`).replace('=>({width,height,top:0,left:0})','=>({width:Math.min(width,height*1080/g.scale.height),height:Math.min(height,width*g.scale.height/1080),top:0,left:0})')
  .replace('const mockHud=g.makeHud;g.makeHud=function(){mockHud.call(this);this.makeUpgradeButton();this.makeMarketButton()};','g.makeHud=C.GameScene.prototype.makeHud;g.updateCommandHud=C.GameScene.prototype.updateCommandHud;')
  .replace('g.refreshMarketButton();','g.refreshMarketButton();g.updateCommandHud();g.keyboardControls?.sync(true);')
  .replace('return {g,d,advance,ids,controls,use,drag,T};','return {g,d,advance,ids,controls,use,drag,T,ctx,C,tick};');
const {exercise,layout,checkTree,counts}=Function('EventEmitter','require',src+'\nreturn {exercise,layout,checkTree,counts:()=>[trees,details]}')(EventEmitter,require);
function press(s,id,type='tap'){
 const [b,e]=s.controls().find(([b,e])=>b.name===id||e.button.textContent===id)||[];
 assert(b,id+' not found '+s.ids().join(' / '));
 const p={x:b.x,y:b.y,id:1,wasTouch:true,identifier:707}; 
 if(type==='key'){e.button.focus();e.button.click();return}
 if(type!=='up'){b.emit('pointerdown',p);s.g.input.emit('pointerdown',p,[b]);}
 if(type!=='down'){b.emit('pointerup',p);s.g.input.emit('pointerup',p,[b]);}
}
function play({seen=true,...rest}={}){
 const s=exercise({seen,...rest});s.advance(15);if(seen){s.use('battle:later');s.advance(40)}return s;
}
function key(s,k){s.g.input.keyboard.emit('keydown-'+k,{key:k});}
function nav(s,k){s.g.keyboardControls.root.dispatch('keydown',{key:k,preventDefault(){},stopPropagation(){}});}
const engine=fs.readFileSync('../phaser-platform.js','utf8');
function method(name,vars){
 const i=engine.indexOf(name+':function(');assert(i>-1);
 let j=engine.indexOf('{',i),n=1;
 while(n){j++;if(engine[j]==='{')n++;if(engine[j]==='}')n--;}
 return Function(...Object.keys(vars),'return ('+engine.slice(i+name.length+1,j+1)+')')(...Object.values(vars));
}
function phaserManager(g){
 let events=new EventEmitter(),canvas=g.game.canvas;
 const vars={document:{elementFromPoint:(x,y)=>x<0?{}:canvas},i:{TOUCH_MOVE:'pointermove'},o:{GAME_OUT:'gameout',GAME_OVER:'gameover'},f:{GAME_OUT:'gameout'}};
 const manager={pointers:[{},{id:1,active:true,identifier:707},{id:2,active:true,identifier:708}],events,isOver:true,canvas,
 onTouchMove:method('onTouchMove',vars),setCanvasOut:method('setCanvasOut',vars),setCanvasOver:method('setCanvasOver',vars),updateInputPlugins(){}};
 events.on('gameout',method('onGameOut',vars).bind({isActive:()=>true,emit:(...args)=>g.input.emit(...args)}));
 return manager;
}

const rotation=fs.readFileSync('../game.js','utf8').split('// Keep the game upright')[1];
function installRotation(s){
 const {g}=s;
 let apply;
 const mq={matches:false,addEventListener:(k,fn)=>apply=fn},box={hidden:true};
 s.ctx.window.matchMedia=()=>mq;s.ctx.window.__gatewarden={scene:{getScene:()=>g}};g.sys={isActive:()=>true};
 const get=s.d.getElementById;
 s.d.getElementById=id=>id==='gw-rotate'?box:get(id);
 vm.runInContext(rotation.slice(rotation.indexOf('(()=>{')),s.ctx);
 return side=>{mq.matches=side;apply();assert.equal(box.hidden,!side);};
}
function snapshot(g){return [g.t,g.heroHp,g.wallHp,g.wave,g.barrageCharge,g.spawnClock,g.over]}
let checked=0;
for(const interruption of ['rotate','apppause','hidden'])for(const path of ['ordinary','upgrade','market','learn']){
 const duration={upgrade:10,market:9,learn:11,ordinary:1}[path];
 for(let tick=0;tick<duration;tick++){
  const s=play(),g=s.g,rotate=installRotation(s);
  if(path==='upgrade'){s.use('battle:upgrade');press(s,'battle:later');}
  if(path==='market'){s.use('battle:market');press(s,'market:close');}
  if(path==='learn'){s.use('battle:upgrade');s.use('tree:power');press(s,'upgrade:learn');}
  // Sample every rendered close frame at 60 Hz (150 / 160 / 170 ms).
  let now=g.lastActiveFrame??g.t*1000;
  const frame=()=>{s.tick(1/60);g.update(now+=1000/60,1000/60)};
  for(let i=0;i<tick;i++)frame();
  const before=snapshot(g);
  if(interruption==='rotate')rotate(true);
  else {
   if(interruption==='hidden')s.d.hidden=true;
   g.game.events.emit(interruption);
  }
  const count=path==='market'&&tick===0&&interruption==='rotate'?2400:30;
  for(let i=0;i<count;i++)frame();
  assert(g.paused);assert.equal(g.modal,'pause');
  key(s,'ESC');nav(s,'Escape');g.closePause();
  frame();assert.deepEqual(snapshot(g),before);
  if(interruption==='rotate')rotate(false);
  if(interruption==='apppause')g.game.events.emit('appresume');
  if(interruption==='hidden'){s.d.hidden=false;g.game.events.emit('visible');}
  frame();assert(g.paused);assert.deepEqual(snapshot(g),before);
  key(s,'ESC');frame();frame();assert(!g.paused&&g.t>before[0]);checked++;
 }
}
{
 const s=play(),{g}=s,rotate=installRotation(s);
 s.use('battle:market');press(s,'market:close');
 const before=snapshot(g);
 rotate(true);g.game.events.emit('apppause');s.advance(12);
 rotate(false);key(s,'ESC');s.advance(12);assert.deepEqual(snapshot(g),before);
 rotate(true);g.game.events.emit('appresume');key(s,'ESC');s.advance(12);assert.deepEqual(snapshot(g),before);
 rotate(false);s.advance(12);assert(g.paused);s.use('pause:resume');assert(!g.paused&&g.t>before[0]);
}
console.log('RA-07',checked,'interruption timings, 40 s covered, overlapping holds and explicit resume');
function leave(g,identifier){
 phaserManager(g).onTouchMove({type:'touchmove',timeStamp:9000,changedTouches:[{identifier,clientX:-3,clientY:250}]});
}
for(const owner of [false,true]){
 const s=play(),{g}=s;
 const p={x:380,y:900,id:1,wasTouch:true,isDown:true,identifier:707},q={...p,id:2,x:90,identifier:708};
 g.input.emit('pointerdown',p,[]);g.input.emit('pointerdown',q,[]);
 g.input.emit('pointermove',{...p,x:510});s.advance(2);
 leave(g,owner?707:708);
 assert.equal(!!g.drag,!owner);
 g.input.emit('pointermove',{...p,x:660});g.input.emit('pointerup',{...p,x:660,isDown:false});
 assert.equal(g.heroTargetX===862,!owner);
 press(s,'battle:market','down');leave(g,owner?707:708);press(s,'battle:market','up');
 assert.equal(g.modal,owner?null:'market');
}
{
 const s=play(),{g}=s;
 s.d.elementFromPoint=x=>x<0?{}:g.game.canvas;
 g.input.emit('pointerdown',{x:380,y:900,id:1,wasTouch:true,isDown:true,identifier:707},[]);
 g.input.emit('gameout',9000,{changedTouches:[{identifier:708,clientX:-1,clientY:15},{identifier:707,clientX:55,clientY:70}]});
 assert(g.drag);
 g.game.events.emit('blur');assert(!g.drag);
 // A visible window losing focus now pauses combat. Resume explicitly
 // before the separate test of an interrupted Market press.
 assert(g.paused);g.game.events.emit('focus');assert(g.paused);s.use('pause:resume');
 press(s,'battle:market','down');key(s,'ESC');s.advance(12);key(s,'ESC');s.advance(12);
 press(s,'battle:market','up');assert.equal(g.modal,null);
}
console.log('RA-09 independent owner and secondary exits, mixed changed touches, blur and interrupted press');
for(const pointer of [true,false])for(const item of ['trap','barricade']){
 const s=play(),{g}=s;g.runGold=500;
 s.use('battle:market',pointer);s.use('market:tab:defences',pointer);s.use('market:'+item,pointer);
 const [ghost,ui]=s.controls().find(([b,e])=>e.button.textContent.startsWith('Place '+item));
 assert.equal(s.d.activeElement,ui.button);
 const x=ghost.x;
 key(s,'LEFT');assert.equal(ghost.x,x-60);
 nav(s,'ArrowRight');assert.equal(ghost.x,x);
 key(s,'ESC');assert.equal(g.modal,'market');assert.equal(g.runGold,500);
}
console.log('RA-10 immediate trap and barricade arrows after touch and keyboard entry, free cancellation');

const {context,noop}=require('./audit-core.cjs');
const K=context(),d=K.ctx.document;
class Element {
 constructor(tag){Object.assign(this,{tag,attrs:{},events:{},children:[],dataset:{},style:{setProperty:noop},classList:{add:noop}})}
 setAttribute(n,v){this.attrs[n]=v}
 set innerHTML(s){if(!s.includes('<article>'))throw Error('Unexpected HTML');const article=new Element('article'),header=new Element('header'),title=new Element('h2');this.append(new Element('style'),article);
 header.append(Object.assign(new Element('div'),{className:'eyebrow'}),title,Object.assign(new Element('div'),{className:'subtitle small'}));article.append(header,new Element('main'),new Element('footer'))}
 append(...arr){for(const el of arr){el.remove();el.parent=this;this.children.push(el)}}
 remove(){if(!this.parent)return;if(this.contains(d.activeElement))d.activeElement=d.body;this.parent.children=this.parent.children.filter(e=>e!==this);this.parent=null}
 replaceChildren(...arr){this.children.slice().forEach(e=>e.remove());this.append(...arr)}
 get childNodes(){return this.children}
 get isConnected(){return d.body.contains(this)}
 getClientRects(){return this.isConnected?[{}]:[]}
 contains(el){return this===el||this.children.some(e=>e.contains(el))}
 all(){return this.children.flatMap(e=>[e,...e.all()])}
 matches(s){return s==='[data-focus-key]'?!!this.dataset.focusKey:s==='[tabindex="0"]'?this.tabIndex===0:s.includes(':not(:disabled)')?this.tag===s.split(':')[0]&&!this.disabled:s[0]==='.'?(this.className||'').split(' ').includes(s.slice(1)):s===this.tag}
 querySelectorAll(s){return this.all().filter(e=>s.split(',').some(si=>e.matches(si.trim())))}
 querySelector(s){return this.querySelectorAll(s)[0]}
 addEventListener(type,fn){(this.events[type]??=[]).push(fn)}
 dispatch(type,opt={}){const e=Object.assign({stopPropagation(){this.stopped=true},preventDefault(){this.defaultPrevented=true}},opt);
 for(let el=this;el&&!e.stopped;el=el.parent)for(const fn of el.events[type]||[])fn(e);return e}
 focus(){if(this.isConnected&&!this.disabled)d.activeElement=this}
 click(){if(this.isConnected&&!this.disabled)this.dispatch('click')}
}
Object.assign(d,{body:new Element('body'),createElement:t=>new Element(t),querySelectorAll:s=>d.body.querySelectorAll(s),querySelector:s=>d.body.querySelector(s)});d.activeElement=d.body;
const menu=new K.T.Menu();Object.assign(menu,{input:{enabled:true},events:new EventEmitter()});
(async()=>{
 K.T.Save.data.ruler='queen';K.T.Save.data.gold=1000;await K.T.Save.persist();
 const p=K.ctx.window.__gwLegacyUI.showEquipment(menu);
 await new Promise(f=>setImmediate(f));
 const opener=p.main.querySelector('.art-thumb');opener.focus();opener.click();
 const view=p.root.querySelector('.art-view');
 assert(view.contains(d.activeElement));

 for(let i=0;i<8;i++){
   const event=d.activeElement.dispatch('keydown',{key:'Tab',shiftKey:!!(i%2)});
   assert(event.defaultPrevented&&view.contains(d.activeElement));
 }
 const buy=p.main.querySelectorAll('button').find(el=>el.dataset.action==='buy');
 assert(buy&&p.main.inert);
 buy.click();await new Promise(f=>setImmediate(f));assert.equal(K.T.Save.data.gold,1000);
 d.activeElement.dispatch('keydown',{key:'Escape'});
 assert(!p.main.inert&&!view.isConnected&&p.root.isConnected);
 assert.equal(d.activeElement,opener);
 opener.click();d.activeElement.click();
 assert.equal(d.activeElement,opener);
 buy.click();await new Promise(f=>setImmediate(f));assert.equal(K.T.Save.data.gold,920);
 console.log('RA-08 picture keeps focus both directions, blocks hidden purchase, restores opener and allows visible purchase');
})().catch(e=>{console.error(e);process.exitCode=1});
