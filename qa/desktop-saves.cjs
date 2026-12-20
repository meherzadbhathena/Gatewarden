'use strict';
// Run directly with node qa/desktop-saves.cjs, or under qa/run.cjs.
// All storage, window events, locks, buttons and game scenes are simulated.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {EventEmitter}=require('node:events');
const {context,noop}=require('./audit-core.cjs'),{scene,sprite}=require('./audit-scenes.cjs');
const P='CapacitorStorage.gatewarden_save_v1',B='gatewarden_save_v1';
const wait=()=>new Promise(resolve=>setImmediate(resolve));
function read(s){
  assert.equal(s.getItem(P),s.getItem(B));
  return JSON.parse(s.getItem(P));
}
async function open(s,extra={}){
  const k=context();
  if(s)k.ctx.window.localStorage=s;
  else {
    s=k.localStorage;
    const account={ruler:'queen',gold:500,unlocked:9,seenTutorial:true,...extra};
    for(const key of [P,B])s.setItem(key,JSON.stringify(account));
  }
  const save=k.T.Save;
  await save.load();
  return {...k,s,save};
}
function hold(...tabs){
  const jobs=[];
  for(const k of tabs)k.ctx.navigator.locks={request:(_,fn)=>new Promise((resolve,reject)=>{
    jobs.push(()=>{try{resolve(fn());}catch(error){reject(error);}});
  })};
  return async(index=0)=>{
    assert(jobs[index],'expected a queued account write');
    jobs.splice(index,1)[0]();
    await wait();
  };
}
// Same panel primitives as the bundled ra-controls test, plus Codex thumbnails.
function menuModel(k){
  const d=k.ctx.document;
  class Element {
    constructor(tag){Object.assign(this,{tag,events:{},children:[],dataset:{},style:{setProperty:noop},classList:{add:noop}});}
    setAttribute(n,v){this[n]=v;}
    set innerHTML(s){
      assert(s.includes('<article>'));
      const article=new Element('article'),header=new Element('header');
      header.append(Object.assign(new Element('div'),{className:'eyebrow'}),new Element('h2'),Object.assign(new Element('div'),{className:'subtitle small'}));
      article.append(header,new Element('main'),new Element('footer'));this.append(new Element('style'),article);
    }
    append(...items){for(const el of items){el.remove();el.parent=this;this.children.push(el);}}
    prepend(el){el.parent=this;this.children.unshift(el);}
    remove(){if(!this.parent)return;this.parent.children=this.parent.children.filter(e=>e!==this);this.parent=null;}
    replaceChildren(...items){this.children.slice().forEach(e=>e.remove());this.append(...items);}
    get childNodes(){return this.children;}
    get isConnected(){return d.body.contains(this);}
    getClientRects(){return this.isConnected?[{}]:[];}
    contains(el){return this===el||this.children.some(e=>e.contains(el));}
    all(){return this.children.flatMap(e=>[e,...e.all()]);}
    matches(s){
      if(s==='[data-focus-key]')return !!this.dataset.focusKey;
      if(s.startsWith('.'))return (this.className||'').split(' ').includes(s.slice(1));
      return s.split(':')[0]===this.tag&&(!s.includes(':not(:disabled)')||!this.disabled);
    }
    querySelectorAll(s){return this.all().filter(e=>s.split(',').some(si=>e.matches(si.trim())));}
    querySelector(s){return this.querySelectorAll(s)[0];}
    addEventListener(type,fn){(this.events[type]??=[]).push(fn);}
    focus(){if(this.isConnected&&!this.disabled)d.activeElement=this;}
    click(){assert(this.isConnected&&!this.disabled);for(const fn of this.events.click||[])fn({});}
  }
  Object.assign(d,{body:new Element('body'),createElement:t=>new Element(t),querySelectorAll:s=>d.body.querySelectorAll(s),querySelector:s=>d.body.querySelector(s)});
  d.activeElement=d.body;k.ctx.setTimeout=noop;
  return Object.assign(new k.T.Menu(),{input:{enabled:true},events:new EventEmitter(),walletText:sprite().setText(k.save.data.gold)});
}
async function queued(){
  const k=await open(),{save,s}=k,release=hold(k);
  let count=0;
  const buy=save.transact(a=>{count++;return k.C.buyEquipment(a,'militiaBow');});
  save.data.sound=false;
  const setting=save.persist();
  await release();assert(await buy);
  assert.equal(save.data.sound,false);
  assert.equal(save.data.gold,420);
  assert.deepEqual([...save.data.equipment.owned],['militiaBow']);
  const write=s.setItem;
  s.setItem=(key,value)=>{if(key===P)throw Error('quota');write(key,value);};
  await release();assert.equal(await setting,false);
  save.refresh();
  assert.equal(save.data.gold,420);assert.equal(read(s).gold,420);
  assert.equal(save.data.sound,false);assert.equal(read(s).sound,true);
  assert.deepEqual([...save.data.equipment.owned],['militiaBow']);
  delete k.ctx.navigator.locks;s.setItem=write;
  assert(await save.recover());assert.equal(count,1);
  assert.equal(read(s).sound,false);assert.equal(read(s).gold,420);
  assert.deepEqual(read(s).equipment.owned,['militiaBow']);
  console.log('W36 · Confirmed purchase survives a failed preference write and retry');
}
async function wallet(){
  for(const early of [true,false]){
    const k=await open(),menu=menuModel(k),p=k.ctx.window.__gwLegacyUI.showEquipment(menu),release=hold(k);
    p.main.querySelectorAll('button').find(b=>b.dataset.focusKey==='gear-militiaBow').click();
    if(early)p.close();
    await release();
    if(!early)p.close();
    assert.equal(menu.walletText.text,'420');assert.equal(read(k.s).gold,420);
    assert.deepEqual(read(k.s).equipment.owned,['militiaBow']);
  }
  console.log('W37 · Early and normal Equipment dismissal show the same balance');
}
function shopModel(k,tab='upgrades'){
  const arm=new k.T.Armory(),win=new EventEmitter(),events=new EventEmitter();
  Object.assign(k.ctx.window,{addEventListener:win.on.bind(win),removeEventListener:win.off.bind(win)});
  Object.assign(arm,{scale:{width:1080,height:1920},events,game:{events:new EventEmitter()},
    textures:{exists:()=>true,get:()=>({getSourceImage:()=>({height:840,width:560})})},
    tweens:{add:noop},input:{enabled:true},cameras:{main:{fadeIn:noop,fadeOut:noop,once:noop}},
    scene:{isActive:()=>true,start:noop,restart:noop}});
  arm.add=new Proxy({},{get:(_,type)=>(x,y,v)=>{
    const s=sprite(x,y,v);s.type=type==='text'?'Text':type;s.text=type==='text'?String(v):'';return s;
  }});
  arm.init({tab});arm.create();
  return {arm,win};
}
async function liveRanks(){
  const a=await open(),b=await open(a.s),{g}=scene(a),{arm}=shopModel(b);
  const dmg=g.st.dmg;assert.equal(dmg,22);
  for(const id of ['dmg','rate'])await arm.buy(b.T.armory.find(d=>d.id===id));
  g.spawn('grunt',{x:540,y:220});await a.save.persist();
  assert.equal(a.save.level('dmg'),1);assert.equal(a.save.level('rate'),1);
  g.applyCard('rapid');assert.equal(g.st.dmg,dmg);assert.equal(g.st.rate,1.7*1.22);
  const later=scene(a).g;assert.equal(later.st.dmg,dmg*1.1);assert.equal(later.st.rate,1.7*1.1);
  later.applyCard('rapid');assert.equal(later.st.rate,1.7*1.1*1.22);
  console.log('W38 · A second window changes damage and rate only in the next battle');
}
function codexText(k){
  const p=k.C.showVillainCodex(menuModel(k));
  const text=p.main.all().map(n=>n.textContent||'').join(' ');p.close();return text;
}
async function reload(){
  const a=await open(),{g}=scene(a,{stage:8});
  g.spawn('grunt',{x:540,y:220});g.addGold(52);await a.save.persist();
  const cold=await open(a.s),entry=cold.C.codexEntries(cold.save.data).find(e=>e.type==='grunt');
  assert(entry.unlocked&&!entry.previewOnly);assert.equal(entry.encounters,0);assert.deepEqual([...entry.tiers],[3]);
  assert.equal(cold.save.data.gold,500);assert.equal(g.legacy.foes.grunt.encounters,1);
  const text=codexText(cold);assert.doesNotMatch(text,/older save|Preview/);assert.match(text,/Tier 3 · First look/);assert.match(text,/counted when you finish/);
  await g.quit(true);assert.equal(read(a.s).legacy.foes.grunt.encounters,1);
  const old=await open(null,{seenFoes:['runner']});
  const preview=codexText(old);assert.match(preview,/Tier 1 · Preview/);assert.doesNotMatch(preview,/First look/);
  const run=scene(old,{stage:8}).g;run.spawn('runner',{x:540,y:220});await run.quit(true);
  assert.deepEqual(read(old.s).legacy.foes.runner.tiers,[3]);
  console.log('W39 · Cold discovery, first settled encounter and unrecorded legacy outfit');
}
async function simultaneous(){
  for(const sameFoe of [false,true])for(const reverse of [false,true]){
    const a=await open(),b=await open(a.s);
    const one=scene(a,{stage:sameFoe?4:8}).g,two=scene(b,{stage:8}).g;
    const release=hold(a,b);
    one.spawn(sameFoe?'runner':'grunt',{x:540,y:220});two.spawn('runner',{x:540,y:220});
    await release(reverse?1:0);await release();
    delete a.ctx.navigator.locks;delete b.ctx.navigator.locks;
    const expected=sameFoe?(reverse?[3,2]:[2,3]):[3],disk=read(a.s);
    assert.deepEqual(disk.legacy.foes.runner.tiers,expected);assert.equal(disk.legacy.foes.runner.encounters,0);
    assert.equal(disk.seenFoes.length,sameFoe?1:2);
    if(!sameFoe)assert.deepEqual(disk.legacy.foes.grunt.tiers,[3]);
    await one.quit(true);await two.quit(true);
    const settled=read(a.s);assert.deepEqual(settled.legacy.foes.runner.tiers,expected);
    assert.equal(settled.legacy.foes.runner.encounters,sameFoe?2:1);
    if(!sameFoe)assert.equal(settled.legacy.foes.grunt.encounters,1);
  }
  // A failed sighting may be re-applied after another session settles. Its
  // retry must keep the newer encounter counts, wallet and objective claims.
  const a=await open(),b=await open(a.s),first=scene(a,{stage:8}).g,second=scene(b).g;
  const write=a.s.setItem;
  a.s.setItem=(key,value)=>{if(key===P)throw Error('quota');write(key,value);};
  first.spawn('runner',{x:540,y:220});await wait();assert(a.save.hasAlert);
  a.s.setItem=write;
  second.spawn('grunt',{x:540,y:220});second.legacy.barrages=1;
  second.wave=b.C.STAGES[0].waves;second.runGold=50;await second.victory();
  const before=read(a.s);assert(Object.keys(before.legacy.claims[0]).length);
  assert(await a.save.recover());
  const retry=read(a.s);assert.equal(retry.gold,before.gold);
  assert.deepEqual(retry.legacy.claims,before.legacy.claims);
  assert.equal(retry.legacy.foes.grunt.encounters,1);assert.deepEqual(retry.legacy.foes.runner.tiers,[3]);
  console.log('W40 · Concurrent foes and outfits merge in both commit orders without invented tiers');
}
async function otherWindow(){
  const a=await open(null,{gold:0}),b=await open(a.s),{arm,win}=shopModel(a);
  assert.equal(arm.rows[0].note.text,'NEED 40');
  const {g}=scene(b);g.runGold=100;await g.quit(true);
  win.emit('storage',{type:'storage',key:P+'.writer.test'});assert.equal(arm.rows[0].note.text,'NEED 40');
  win.emit('storage',{type:'storage',key:P});assert.equal(arm.rows[0].note.text,'GOLD');
  assert.equal(arm.gold.list.at(-1).text,'100');
  const buy=arm.rows[0].buy;
  const release=hold(a);
  buy.emit('pointerdown',{id:1});buy.emit('pointerup',{id:1});
  assert(await b.save.transact(x=>b.C.buyEquipment(x,'militiaBow')));
  await release();delete a.ctx.navigator.locks;
  assert.equal(read(a.s).gold,20);assert.equal(a.save.level('dmg'),0);assert.equal(arm.rows[0].note.text,'NEED 20');
  await b.save.transact(x=>{x.gold+=80;return true;});
  win.emit('focus',{type:'focus'});assert.equal(arm.rows[0].note.text,'GOLD');
  await b.save.transact(x=>{x.gold-=100;return true;});
  win.emit('storage',{type:'storage',key:B});assert.equal(arm.rows[0].note.text,'NEED 40');
  arm.events.emit('shutdown');assert.equal(win.listenerCount('storage'),0);assert.equal(win.listenerCount('focus'),0);
  await b.save.transact(x=>{x.gold+=100;return true;});
  const reopened=shopModel(a).arm;assert.equal(reopened.rows[0].note.text,'GOLD');
  const current=reopened.rows[0].buy;current.emit('pointerdown',{id:1});current.emit('pointerup',{id:1});await wait();
  assert.equal(read(a.s).gold,60);assert.equal(read(a.s).armory.dmg,1);
  console.log('W48 · Armory updates, removal of listeners, reopening and under-lock price check');
}
async function main(){
  const old=process.cwd(),tmp=old===__dirname&&fs.existsSync('game.txt')?null:fs.mkdtempSync(path.join(__dirname,'save-test-'));
  try{
    if(tmp){
      const js=['systems','phaser-platform','game'].map(n=>fs.readFileSync(path.join(__dirname,'..',n+'.js'),'utf8')).join('\n');
      fs.writeFileSync(path.join(tmp,'game.txt'),js.replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset'));
      process.chdir(tmp);
    }
    for(const test of [queued,wallet,liveRanks,reload,simultaneous,otherWindow])await test();
  }finally{
    process.chdir(old);if(tmp)fs.rmSync(tmp,{recursive:true,force:true});
  }
}
main().catch(e=>{console.error(e);process.exitCode=1;});
