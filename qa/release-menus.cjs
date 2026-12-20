'use strict';
// D20–D23. Run with node qa/release-menus.cjs. All saves and events are local
// simulations. When available, @napi-rs/canvas adds full RGBA comparisons.
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{EventEmitter}=require('node:events');
const {context,noop}=require('./audit-core.cjs');
const {scene}=require('./audit-scenes.cjs');
const read=fs.readFileSync;
const source=['systems','phaser-platform','game'].map(name=>read(path.join(__dirname,'..',name+'.js'),'utf8'))
  .join('\n').replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset');
// Reuse the shipped panel and Phaser mock without running its other tests.
const fixture=read(path.join(__dirname,'desktop-menus.cjs'),'utf8').split('async function run(){')[0];
const {boot,uiScene,menuControl,flush,controls}=Function('require',fixture+'\nreturn {boot,uiScene,menuControl,flush,controls};')(require);
let canvas;
try{canvas=require('@napi-rs/canvas');}catch{}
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
async function wardrobe(){
  for(const target of ['upgrades','castle','wardrobe']){
    const {a,tab}=await pair({gold:500});
    const arm=tab(a.T.Armory);arm.init({tab:'wardrobe'});arm.create();await flush();
    const release=holdNextWrite(a);
    const changed=arm.buyOutfit(a.T.outfits.find(o=>o.id==='leather'));
    arm.showTab(target);assert.equal(arm.gold.list.at(-1).text,'500');
    release();await changed;await flush();
    assert.equal(arm.tab,target);assert.equal(arm.gold.list.at(-1).text,'0');
    assert.equal(a.T.Save.data.gold,0);assert(a.T.Save.data.owned.includes('leather'));
    if(target==='upgrades'){
      assert.equal(arm.rows[0].note.text,'NEED 40');
      assert(menuControl(arm,'buy:dmg').disabled);
    }
    if(target==='castle')assert(controls(arm).filter(([k])=>k==='buy:castle').at(-1)[1].disabled);
    if(target==='wardrobe')assert(controls(arm).filter(([k])=>k==='outfit-action:leather').at(-1)[1].disabled);
    arm.events.emit('shutdown');
  }
  console.log('D20 delayed outfit write updates all three Armory tabs');
}
async function shops(){
  const {a,b,change,tab,win}=await pair();
  const menu=tab(a.T.Menu);menu.sys={settings:{}};
  for(const key of ['makeHero','drawBackdrop','drawSettings','loadMenuArt','courtLights','courtBadgeFor'])menu[key]=noop;
  const make=menu.menuCard;menu.menuCard=()=>({});menu.create({});menu.menuCard=make;
  menu.tweens.killTweensOf=noop;menu.time={delayedCall:()=>({remove:noop})};
  const listeners=win.listenerCount('storage');
  await change({gold:140},null);
  const p=a.ui.showEquipment(menu);await flush();
  const bow=()=>p.main.all().find(el=>el.dataset.focusKey==='gear-militiaBow');
  assert(!bow().disabled);assert.match(p.subtitle.textContent,/140 gold/);assert.equal(menu.walletText.text,'140');
  await change({gold:20});assert(bow().disabled);assert.equal(menu.walletText.text,'20');
  await change({gold:140},'focus');assert(!bow().disabled);
  // If another purchase wins the write lock, a stale enabled button cannot overdraw.
  const release=holdNextWrite(a),pending=bow().click();
  await change({gold:30},null);release();await pending;await flush();
  assert.equal(a.T.Save.data.gold,30);assert(bow().disabled);assert.equal(menu.walletText.text,'30');
  p.close();assert.equal(win.listenerCount('storage'),listeners);
  await change({gold:525},null);menu.showCourt({throne:true});
  const short=()=>menu.thronePanel.list.find(o=>/more needed/.test(o.text))?.text;
  assert(!short());assert.equal(menu.walletText.text,'525');
  await change({gold:0});assert.equal(short(),'500 more needed');
  await change({gold:525},'focus');assert(!short());
  const releaseThrone=holdNextWrite(a),attempt=menu.buyThrone(0);
  await change({gold:100},null);releaseThrone();await attempt;await flush();
  assert.equal(a.T.Save.data.gold,100);assert.equal(short(),'400 more needed');
  await change({gold:525},null);await menu.buyThrone(0);
  await b.T.Save.load();assert.equal(b.T.Save.data.gold,25);assert.equal(b.T.Save.data.throne,1);
  assert.equal(menu.walletText.text,'25');assert.equal(short(),(1200-25).toLocaleString()+' more needed');
  await menu.buyThrone(0);assert.equal(a.T.Save.data.gold,25);
  menu.closeCourt();assert.equal(win.listenerCount('storage'),listeners);
  menu.showCourt({throne:true});
  assert.equal(win.listenerCount('storage'),listeners+1);
  await change({throne:2,gold:3010});
  assert.equal(menu.thronePanel.gold,3010);assert.equal(win.listenerCount('storage'),listeners+1);
  assert(menu.thronePanel.list.some(o=>o.label?.text===(2500).toLocaleString()+' gold'));
  menu.events.emit('shutdown');assert.equal(win.listenerCount('storage'),0);assert.equal(win.listenerCount('focus'),0);
  console.log('D21 Equipment and Court update on entry, storage and focus. Concurrent purchases are rechecked under lock');
}
async function map(){
  const {a,change,tab,win}=await pair();
  const m=tab(a.T.Map);m.create();m.selectWave(0);
  const warning=()=>m.wavePicker.list.find(s=>/Equip Royal Barrage/.test(s.text));
  const without=['frostStorm','healing'],withPower=['barrage','healing'];
  assert(!warning().visible);
  await change({powers:without});assert(warning().visible);
  assert.match(menuControl(m,'wave:1').textContent,/requires Royal Barrage/);
  await change({powers:withPower},'focus');assert(!warning().visible);
  let starts=0;m.scene.start=()=>starts++;
  let panel=a.ui.showLegacyObjectives(m,0);
  await change({powers:without});assert(!warning().visible);
  panel.close();m.launchStage(0,1);assert.equal(starts,0);assert(warning().visible);
  panel=a.ui.showLegacyObjectives(m,0);
  await change({powers:withPower,stars:{0:3,1:3},unlocked:3});
  assert(!m.restarts);panel.close();m.events.emit('postupdate');
  assert.equal(m.restarts,1);assert.equal(a.T.Save.data.stars[1],3);
  m.launchStage(0,1);assert.equal(starts,0);m.events.emit('shutdown');
  m.create();assert(m.wavePicker);assert(!warning().visible);assert.equal(starts,0);
  await change({powers:without},null);m.launchStage(0,1);assert.equal(starts,0);assert(warning().visible);
  m.launchStage(0,1);assert.equal(starts,1);
  m.events.emit('shutdown');assert.equal(win.listenerCount('storage'),0);
  console.log('D22 Stage 1 covers power changes, dialogs, early Start and deferred map records');
}
function iconSurface(){
  if(canvas){
    const ctx=canvas.createCanvas(128,128).getContext('2d');
    return {ctx,pixels:()=>Buffer.from(ctx.getImageData(0,0,128,128).data)};
  }
  const calls=[];
  const ctx=new Proxy({isContextLost:()=>false,createLinearGradient:()=>({addColorStop:noop})},
    {get:(o,key)=>o[key]??((...args)=>calls.push([key,...args]))});
  return {ctx,pixels:()=>Buffer.from(JSON.stringify(calls.filter(([k])=>!['scale','save','restore'].includes(k))))};
}
async function guide(){
  const {a}=await pair(),doc=a.ctx.document,create=doc.createElement;
  doc.createElement=tag=>{
    const e=create(tag);
    if(tag==='canvas'){const surface=iconSurface();e.getContext=()=>surface.ctx;e.pixels=surface.pixels;}
    return e;
  };
  const {g}=scene(a);g.modal='pause';g.buildTower();g.showUpgradeGuide();
  const p=g.legacyPanel;await p.main.all().find(el=>el.textContent==='All upgrades').click();
  const rows=p.main.all().filter(el=>el.tag==='canvas');assert.equal(rows.length,52);
  const market=g.marketItems(true);
  const ids=['ally','royalGuard','catapult','masonry','wall','fire','frost','towerRepair','trap','barricade','oil','repair','medic','training'];
  assert.equal(market.length,ids.length);
  for(const row of rows){
    const pixels=row.pixels();assert(canvas?pixels.some((n,i)=>i%4===3&&n>0):pixels.length>2,'empty guide symbol');
  }
  for(const [i,row] of rows.slice(-market.length).entries()){
    const expected=iconSurface();assert(a.ctx.drawUpgradeSymbol(expected.ctx,ids[i]));
    assert(row.pixels().equals(expected.pixels()),market[i].name);
  }
  p.close();
  console.log('D23 all 52 guide symbols visible and all 14 Market aliases verified using '+(canvas?'RGBA pixels':'drawing calls'));
}
(async()=>{
  try{
    fs.readFileSync=(file,...args)=>file==='game.txt'?source:read(file,...args);
    await wardrobe();await shops();await map();await guide();
  }finally{fs.readFileSync=read;}
})().catch(e=>{console.error(e);process.exitCode=1;});
