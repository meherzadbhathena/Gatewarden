// Run with node qa/release-saves.cjs or as part of qa/run.cjs.
// Saves, windows and storage faults are simulated. Nothing touches browser data.
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {context}=require('./audit-core.cjs'),{scene}=require('./audit-scenes.cjs');
const B='gatewarden_save_v1',P='CapacitorStorage.'+B,Q=P+'.quarantine';
const wait=()=>new Promise(resolve=>setImmediate(resolve));
const raw=s=>[P,B].map(k=>[k,s.getItem(k)]);
function read(s){
  assert.equal(s.getItem(P),s.getItem(B));
  return JSON.parse(s.getItem(P));
}
function seed(s,data){for(const k of [P,B])s.setItem(k,JSON.stringify(data));}
async function open(s,extra={}){
  const kit=context();
  if(s)kit.ctx.window.localStorage=s;
  else{
    s=kit.localStorage;
    seed(s,{ruler:'queen',unlocked:9,stars:Object.fromEntries(Array.from({length:8},(_,i)=>[i,3])),seenTutorial:true,gold:500,...extra});
  }
  const save=kit.T.Save;
  await save.load();
  return {...kit,s,save};
}
function fault(s,key,write){
  s.setItem=(k,v)=>{if(k===key)throw Error('Write refused');write(k,v);};
}
function overlay(k){
  let panel;
  k.ctx.document={
    hidden:false,getElementById:id=>id==='gw-save-status'?panel:null,
    createElement:tag=>({tag,children:[],setAttribute(){},append(n){this.children.push(n);},remove(){panel=null;}}),
    body:{append(n){panel=n;}}
  };
  return name=>panel?.children.find(b=>b.textContent===name);
}
async function recoverPending(){
  const a=await open(null,{legacy:{claims:{0:{goal:true}},foes:{runner:{kills:3,encounters:4,tiers:[2]}}}});
  const {s,save}=a,{getItem,setItem}=s;
  const {g}=scene(a,{stage:8});
  fault(s,P,setItem);
  g.spawn('grunt',{x:540,y:220});await wait();
  g.spawn('runner',{x:420,y:220});await wait();
  save.data.sound=false;assert.equal(await save.persist(),false);assert(save.hasAlert);
  s.getItem=()=>{throw Error('Reads unavailable')};save.refresh();assert(save.temporary);
  s.getItem=getItem;
  assert.equal(await save.recover(),false);assert(save.hasAlert);
  s.setItem=setItem;
  assert(await save.recover());assert(!save.hasAlert);assert(!save.temporary);
  const saved=read(s),cold=await open(s);
  assert.deepEqual(saved.seenFoes,['grunt','runner']);assert.equal(saved.sound,false);
  assert.deepEqual(saved.legacy.foes.grunt,{encounters:0,kills:0,tiers:[3]});
  assert.deepEqual(saved.legacy.foes.runner,{encounters:4,kills:3,tiers:[2,3]});
  assert.deepEqual(saved.legacy.claims,{0:{goal:true}});
  const belle=cold.C.codexEntries(cold.save.data).find(e=>e.type==='grunt');
  assert(belle.unlocked);assert.deepEqual([...belle.tiers],[3]);assert.equal(belle.encounters,0);
  await g.quit(true);assert.equal(read(s).legacy.foes.grunt.encounters,1);
  console.log('D16 · Discovery and preference survive write failure, read outage, failed retry, successful retry and cold launch');
}
async function gear(){
  const good={owned:['militiaBow'],equipped:{queen:{weapon:'militiaBow'}}};
  for(const [index,bad] of [
    {owned:['militiaBoX'],equipped:{}},
    {owned:['militiaBow'],equipped:{guard:{weapon:'militiaBow'}}},
    {owned:['militiaBow'],equipped:{queen:{accessory:'militiaBow'}}},
    {owned:['militiaBow'],equipped:{ghost:{weapon:'militiaBow'}}}
  ].entries()){
    const {s}=await open(null,{equipment:good});
    const damaged=index%2?B:P,prior=read(s);
    s.setItem(damaged,JSON.stringify({...prior,equipment:bad,_gwRevision:prior._gwRevision+1}));
    const records=raw(s),{save,C}=await open(s);
    assert.deepEqual(read(s).equipment,good);
    assert.deepEqual(JSON.parse(s.getItem(Q)).records,records);
    assert.equal(await save.transact(a=>C.buyEquipment(a,'militiaBow')),false);
    assert.equal(read(s).gold,500);
  }
  const {s}=await open(null,{equipment:good});
  seed(s,{...read(s),equipment:{...good,owned:['militiaBow','unknownItem']}});
  const records=raw(s),{save}=await open(s);
  assert(save.temporary&&save.hasAlert);assert.deepEqual(raw(s),records);
  assert.equal(save.data.gold,500);assert.equal(save.data.unlocked,9);
  assert.deepEqual([...save.data.equipment.owned],['militiaBow']);
  assert(await save.recover());assert.deepEqual(JSON.parse(s.getItem(Q)).records,records);
  assert.deepEqual(read(s).equipment.owned,['militiaBow']);
  console.log('D17 · Invalid items, roles and slots quarantined, healthy gear preserved, two damaged copies await explicit recovery');
}
async function replacement(){
  // Two windows may boot the same pre-ID save before either gets the writer lock.
  const one=context(),two=context(),storage=one.localStorage,locks=[];
  seed(storage,{gold:440,unlocked:3,stars:{0:2,1:3},ruler:'queen'});
  two.ctx.window.localStorage=storage;
  for(const k of [one,two])k.ctx.navigator.locks={request:(_,fn)=>new Promise(resolve=>locks.push(()=>resolve(fn())))};
  const loads=[one.T.Save.load(),two.T.Save.load()];assert.equal(locks.length,2);
  locks.pop()();await loads[1];const campaign=read(storage)._gwCampaignId;assert(campaign);
  locks.pop()();await loads[0];
  for(const k of [one,two])assert.equal(k.T.Save.data._gwCampaignId,campaign);
  assert.equal(read(storage)._gwCampaignId,campaign);assert.equal(read(storage).gold,440);
  assert.deepEqual(read(storage).stars,{0:2,1:3});
  for(const mode of ['equal','higher','lower','alternate','discovery']){
    const a=await open(null,{gold:0}),{s}=a;
    if(mode==='equal'||mode==='lower'){a.save.data.music=false;await a.save.persist();}
    if(mode==='lower'){a.save.data.vibrate=false;await a.save.persist();}
    const first=read(s);
    const {g}=scene(a,{stage:8});g.wave=g.stage.waves;g.runGold=30;
    if(mode==='alternate'){
      s.setItem(B,JSON.stringify({...first,ruler:'king',stars:{},unlocked:1}));
      const b=await open(s);assert(b.save.temporary);assert(await b.save.recover(true));
    }else{
      s.removeItem(P);s.removeItem(B);
      const b=await open(s);
      b.save.data.ruler='king';await b.save.persist();
    }
    const replacement=read(s);
    assert.notEqual(replacement._gwCampaignId,first._gwCampaignId);
    if(mode==='equal')assert.equal(first._gwRevision,replacement._gwRevision);
    if(mode==='lower')assert(first._gwRevision>replacement._gwRevision);
    if(mode==='higher')assert(first._gwRevision<replacement._gwRevision);
    if(mode==='discovery'){g.spawn('grunt',{x:300,y:140});await wait();}
    const result=await g.victory();
    assert(result.win);assert(a.save.temporary&&a.save.hasAlert);
    assert.match(a.save.notice,/Another campaign/);
    assert.equal(a.save.data._gwCampaignId,first._gwCampaignId);
    assert.equal(a.save.data.unlocked,10);assert(a.save.data.gold>0);
    assert.equal(await a.save.recover(),false);assert.deepEqual(read(s),replacement);
    const cold=await open(s);
    assert.equal(cold.save.data.ruler,'king');assert.equal(cold.save.data.unlocked,1);
    assert.deepEqual(Object.keys(cold.save.data.stars),[]);
  }
  const first=await open(),second=await open(first.s);
  const id=first.save.data._gwCampaignId;assert(id);assert.equal(second.save.data._gwCampaignId,id);
  const {g}=scene(first,{stage:8});
  await second.save.transact(x=>second.C.buyEquipment(x,'militiaBow'));
  g.runGold=30;await g.quit(true);
  const data=read(first.s);assert.equal(data.gold,450);assert.equal(data._gwCampaignId,id);
  assert.deepEqual(data.equipment.owned,['militiaBow']);
  console.log('D18 · Concurrent legacy upgrade, lower/equal/higher replacements, explicit branch choice, mid-battle discovery and same-campaign writes');
}
async function retryBackup(){
  const a=await open(),{s,save}=a,{setItem}=s,button=overlay(a);
  fault(s,B,setItem);save.data.sound=false;assert(await save.persist());
  assert(button('Retry backup'));assert(save.hasAlert);
  fault(s,P,setItem);await button('Retry backup').onclick();
  assert(save.hasAlert);assert.notEqual(s.getItem(P),s.getItem(B));assert(button('Retry backup'));
  await button('Dismiss').onclick();await button('Save alert').onclick();
  assert(button('Retry backup'));
  fault(s,B,setItem);assert.equal(await save.recover(),false);assert(save.hasAlert);
  s.setItem=setItem;await button('Retry backup').onclick();
  assert.equal(read(s).sound,false);assert(!save.hasAlert);
  console.log('D19 · Retry remains available after a second write failure and dismissal until both copies match');
}
async function main(){
  const cwd=process.cwd(),dir=cwd===__dirname&&fs.existsSync('game.txt')?null:fs.mkdtempSync(path.join(__dirname,'save-release-'));
  try{
    if(dir){
      const source=['systems','phaser-platform','game'].map(x=>fs.readFileSync(path.join(__dirname,'..',x+'.js'),'utf8')).join('\n');
      fs.writeFileSync(path.join(dir,'game.txt'),source.replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset'));
      process.chdir(dir);
    }
    for(const test of [recoverPending,gear,replacement,retryBackup])await test();
  }finally{process.chdir(cwd);if(dir)fs.rmSync(dir,{recursive:true,force:true});}
}
main().catch(error=>{console.error(error);process.exitCode=1;});
