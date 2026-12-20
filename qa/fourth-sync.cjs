'use strict';
// B10–12. Shared campaign state, delayed purchases and local power choices.
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{EventEmitter}=require('node:events');
const {context,noop}=require('./audit-core.cjs');
const {scene}=require('./audit-scenes.cjs');
const read=fs.readFileSync;
const source=['systems','phaser-platform','game'].map(name=>read(path.join(__dirname,'..',name+'.js'),'utf8'))
  .join('\n').replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset');
// Reuse the shipped panel and Phaser mock without running its other tests.
const fixture=read(path.join(__dirname,'desktop-menus.cjs'),'utf8').split('async function run(){')[0];
const {boot,uiScene,menuControl,flush}=Function('require',fixture+'\nreturn {boot,uiScene,menuControl,flush};')(require);
async function pair(opts={}){
  const a=await boot({gold:40,courtSeen:[],reducedEffects:true,stars:{0:3},unlocked:2,powers:['barrage','healing'],...opts});
  const b=context();b.ctx.window.localStorage=a.localStorage;await b.T.Save.load();
  const win=new EventEmitter();
  Object.assign(a.ctx.window,{addEventListener:win.on.bind(win),removeEventListener:win.off.bind(win)});
  const tab=cls=>{const s=uiScene(cls);s.events=new EventEmitter();return s;};
  const change=async(fields,kind='storage')=>{
    assert(await b.T.Save.transact(account=>{Object.assign(account,fields);return true;}));
    if(kind)win.emit(kind,{type:kind,key:'gatewarden_save_v1'});
  };
  return {a,b,win,change,tab};
}
function holdNextWrite(a){
  let release;
  a.ctx.navigator.locks={request:(_,fn)=>new Promise((resolve,reject)=>{
    release=()=>{try{resolve(fn());}catch(e){reject(e);}};
  })};
  return ()=>{assert(release);delete a.ctx.navigator.locks;release();};
}
function makeMenu(a,tab){
 const menu=tab(a.T.Menu);menu.sys={settings:{}};menu.drawBackdrop=menu.loadMenuArt=noop;
 const painted=[],add=menu.add;
 menu.add=new Proxy({},{get(_,k){return (...args)=>{
   const o=add[k](...args);o.addAt=(v,i)=>o.list.splice(i,0,v);
   painted.push(o);return o;
 }}});
 menu.textures.exists=key=>key!=='gw_painted_field';menu.create({});
 return {menu,labels:()=>painted.filter(o=>o.type==='Text').map(o=>o.text)};
}
const wait=async()=>{await flush();await flush();};
const stopPrimary=a=>{
 const store=a.localStorage,write=store.setItem;
 store.setItem=(k,v)=>{if(k==='CapacitorStorage.gatewarden_save_v1')throw Error('Simulated storage failure');write(k,v);};
 return ()=>store.setItem=write;
};
const readStore=a=>JSON.parse(a.localStorage.getItem('CapacitorStorage.gatewarden_save_v1'));
async function menuViews(){
 const {a,change,tab,win}=await pair();
 const {menu,labels}=makeMenu(a,tab);
 const queen=menuControl(menu,'menu:queen'),king=menuControl(menu,'menu:king');
 queen.focus();assert.equal(menu.hero.texture.key,'pt_hero_queen_base1');
 await change({ruler:'king',gold:200,stars:{0:3,1:3},unlocked:3,mastery:{king:120},bestWave:8});await wait();
 assert.equal(menu.hero.texture.key,'pt_hero_king_base1');
 assert.equal(menu.summary.role,'king');assert.equal(menu.summary.totalStars,6);
 assert(labels().includes('The King'));assert(labels().includes('Mastery rank 2 / 10'));
 assert(labels().includes('6 / 51 campaign stars'));
 assert.match(menuControl(menu,'menu:campaign').textContent,/2\/17 cleared/);
 assert.match(menuControl(menu,'menu:endless-siege').textContent,/Wave 8/);
 assert.equal(menu.walletText.text,'200');
 assert.equal(king.attrs['aria-pressed'],'true');assert.equal(queen.attrs['aria-pressed'],'false');
 assert.equal(a.ctx.document.activeElement,queen);
 await queen.click();await wait();
 assert.equal(menu.summary.role,'queen');assert.equal(readStore(a).ruler,'queen');assert.equal(menu.hero.texture.key,'pt_hero_queen_base1');
 assert.equal(scene(a,{ruler:a.T.Save.data.ruler}).g.ruler,'queen');
 await change({unlocked:9},'focus');assert.equal(menu.hero.texture.key,'pt_hero_queen_base3');
 await change({outfit:'summer',owned:['base','summer']});assert.equal(menu.hero.texture.key,'pt_hero_queen_summer');
 const allow=stopPrimary(a);await king.click();await wait();allow();
 assert.equal(menu.summary.role,'queen');assert.equal(menu.hero.texture.key,'pt_hero_queen_summer');
 // Hold the King's portrait until the Queen is picked again. Late art
 // completion must never replace the new choice on this same scene.
 const arrivals=[];
 a.ctx.Image=class {set src(v){arrivals.push(this);}};
 const exists=menu.textures.exists;
 menu.textures.exists=k=>k!=='pt_hero_king_summer'&&exists(k);
 menu.textures.addImage=()=>{menu.textures.exists=exists;};
 await change({ruler:'king'});await wait();assert.equal(arrivals.length,1);
 await change({ruler:'queen'});await wait();assert.equal(menu.hero.texture.key,'pt_hero_queen_summer');
 arrivals[0].onload();await wait();assert.equal(menu.hero.texture.key,'pt_hero_queen_summer');
 menu.events.emit('shutdown');assert.equal(win.listenerCount('storage'),0);
 console.log('B10 · Ruler, art, mastery, campaign and Endless labels follow storage and focus. Selection and failed writes leave matching art and gameplay.');
}
async function powers(){
 for(const response of ['powers-retry','powers-discard']){
  const {a,change,tab,win}=await pair(),m=tab(a.T.Map);m.create();m.selectWave(0);
  const p=a.ui.showAbilities(m);await wait();
  const fields=()=>p.main.all().filter(o=>o.tag==='select');
  const values=()=>fields().map(s=>s.value);
  const pick=async(index,value)=>{const s=fields()[index];s.focus();s.value=value;return s.onchange();};
  const press=key=>p.main.all().find(o=>o.dataset.focusKey===key).click();
  fields()[1].focus();p.main.scrollTop=114;
  const remote=['castleShield','frostStorm'];
  await change({powers:remote});assert.deepEqual(values(),remote);
  assert.equal(a.ctx.document.activeElement,fields()[1]);assert.equal(p.main.scrollTop,114);
  await change({powers:['barrage','healing']},'focus');
  const release=holdNextWrite(a),pending=pick(0,'mark');
  await change({powers:remote});
  assert.deepEqual(values(),['mark','healing']);
  p.close();assert(p.root.isConnected);
  release();await pending;await wait();
  assert.deepEqual(readStore(a).powers,remote);assert.deepEqual(values(),['mark','healing']);
  assert.equal(a.ctx.document.activeElement.dataset.focusKey,'powers-retry');
  p.close();assert(p.root.isConnected);
  await press(response);await wait();
  const chosen=response==='powers-retry'?['mark','healing']:remote;
  assert.deepEqual(readStore(a).powers,chosen);assert.deepEqual(values(),chosen);
  p.close();m.events.emit('postupdate');assert(!p.root.isConnected);
  assert.deepEqual([...scene(a).g.powerState.equipped],chosen);
  m.events.emit('shutdown');assert.equal(win.listenerCount('storage'),0);
 }
 const {a,change,tab,win}=await pair(),m=tab(a.T.Map);m.create();m.selectWave(0);
 const p=a.ui.showAbilities(m),s=p.main.all().find(o=>o.tag==='select');
 const allow=stopPrimary(a);s.value='command';await s.onchange();allow();
 assert.deepEqual(readStore(a).powers,['barrage','healing']);
 const retry=p.main.all().find(o=>o.dataset.focusKey==='powers-retry');
 assert.equal(retry.textContent,'Retry save');await retry.click();await wait();
 assert.deepEqual(readStore(a).powers,['command','healing']);
 await change({powers:['frostStorm','healing']},null);
 p.close();assert(p.root.isConnected);assert.match(p.subtitle.textContent,/changed/);
 p.close();assert(!p.root.isConnected);
 m.events.emit('shutdown');assert.equal(win.listenerCount('storage'),0);
 console.log('B11 · Active picker refresh, focus and scroll, delayed local changes against another tab, explicit pair choice, failed save retry and early Done.');
}
async function delayedPurchase(){
 for(const succeeds of [true,false]){
  const {a,tab,win}=await pair({gold:100});
  const {menu}=makeMenu(a,tab);
  const gear=()=>a.ui.showEquipment(menu),bow=p=>p.main.all().find(o=>o.dataset.focusKey==='gear-militiaBow');
  const first=gear(),release=holdNextWrite(a),buy=bow(first).click();first.close();
  const next=gear();await wait();bow(next).focus();
  const allow=succeeds?noop:stopPrimary(a);release();await buy;await wait();allow();
  const gold=succeeds?20:100;
  assert.equal(menu.walletText.text,String(gold));assert.equal(readStore(a).gold,gold);
  assert.equal(bow(next).textContent,succeeds?'Equip':'80 gold');
  assert(next.subtitle.textContent.endsWith(gold+' gold'));
  assert.equal(a.ctx.document.activeElement,bow(next));
  next.close();menu.events.emit('shutdown');assert.equal(win.listenerCount('storage'),0);
 }
 for(const succeeds of [true,false]){
  const {a,tab}=await pair({gold:500});
  const arm=tab(a.T.Armory);arm.init({tab:'upgrades'});arm.create();
  const release=holdNextWrite(a),purchase=arm.buy(a.T.armory.find(o=>o.id==='dmg'));
  arm.back();arm.events.emit('shutdown');arm.scene.isActive=()=>false;
  const {menu}=makeMenu(a,tab);
  const allow=succeeds?noop:stopPrimary(a);release();await purchase;await wait();allow();
  const expected=succeeds?460:500;
  assert.equal(menu.walletText.text,String(expected));assert.equal(readStore(a).gold,expected);
  menu.events.emit('shutdown');
 }
 console.log('B12 · Local delayed purchases update reopened Equipment or the replacement menu. Failed writes keep the old quote and funds.');
}
(async()=>{
 try{
  fs.readFileSync=(file,...args)=>file==='game.txt'?source:read(file,...args);
  await menuViews();await powers();await delayedPurchase();
 }finally{fs.readFileSync=read;}
})().catch(e=>{console.error(e);process.exitCode=1});
