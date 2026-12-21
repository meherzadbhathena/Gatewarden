'use strict';
// Exercise the game save, battle settlement and backup paths using disposable storage.
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {context,noop}=require('./audit-core.cjs');
const source=['systems','phaser-platform','game'].map(n=>fs.readFileSync(path.join(__dirname,'..',n+'.js'),'utf8'))
  .join('\n').replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset');
const primary='CapacitorStorage.gatewarden_save_v1', backup='gatewarden_save_v1';
const copy=v=>JSON.parse(JSON.stringify(v));
function kit(storage){
  const read=fs.readFileSync;
  try{
    fs.readFileSync=(p,...args)=>p==='game.txt'?source:read(p,...args);
    const k=context();
    if(storage)k.ctx.window.localStorage=storage;
    return k;
  }finally{fs.readFileSync=read;}
}
function fight(k,stage=0,mode='campaign'){
  const g=new k.C.GameScene();
  g.init({mode,stage});
  Object.assign(g,{endless:mode==='endless',wave:k.C.STAGES[stage].waves,waveActive:false,
    wallHp:420,wallMax:420,heroHp:100,heroMaxHp:100,runGold:0,goldMult:1,kills:0,t:0});
  const id=k.ctx.royalCompanionEquipped(k.T.Save.data);
  // Model an incapacitated participant who still receives the battle reward.
  g.companion=id?{id,down:12,hp:0}:null;
  return g;
}
async function run(){
  const k=kit(),s=k.localStorage,a=k.T.Save;
  // Neither save copy has a companion field in the previous release.
  const old={...k.T.defaultSave(),_gwSchema:2,_gwSavedAt:123,_gwRevision:7,_gwCampaignId:'legacy',
    gold:220,ruler:'queen',unlocked:5,stars:{0:3,1:3,2:3,3:3},music:true};
  delete old.companions;
  for(const key of [primary,backup])s.setItem(key,JSON.stringify(old));
  await a.load();
  assert(!a.temporary);assert.equal(a.data.gold,220);assert.equal(a.data._gwCampaignId,'legacy');
  assert.deepEqual(copy(a.data.companions),{deployed:null,shards:{}});
  const warlord=fight(k,4),first=await warlord.settleBattle('victory',noop);
  assert.equal(first.companion.recruited,'boss');
  assert.equal(first.companion.id,null);
  assert.equal(a.data.companions.deployed,null);
  assert.equal((await fight(k,4).settleBattle('victory',noop)).companion,null);
  assert(await a.transact(ac=>{ac.companions.deployed='boss';ac.unlocked=8;return true;}));
  const countess=fight(k,7);
  const report=await countess.settleBattle('victory',noop);
  assert.deepEqual(copy(report.companion),{id:'boss',recruited:'vampire',total:5,earned:5,rank:1,promoted:false});
  const cold=kit(s);await cold.T.Save.load();
  assert.equal(cold.ctx.royalCompanionEquipped(cold.T.Save.data),'boss');
  countess.pendingSettlement=null;
  assert.deepEqual(copy(await countess.settleBattle('victory',noop)),copy(report));
  assert.equal(a.data.companions.shards.boss,5);

  // A second tab selecting a different queen must not redirect a pending reward.
  const inFlight=fight(k,5);
  assert(await cold.T.Save.transact(ac=>{ac.companions.deployed='vampire';return true;}));
  const receipt=await inFlight.settleBattle('victory',noop);
  assert.deepEqual(copy(receipt.companion),{id:'boss',recruited:null,total:10,earned:5,rank:2,promoted:true});
  assert.equal(a.data.companions.deployed,'vampire');
  assert.equal(k.ctx.royalCompanionRank(a.data,'boss'),2);
  assert.equal(k.ctx.royalCompanionShards(a.data,'vampire'),0);
  for(const flags of [{practiceRun:true},{sandbox:true},{crownTrial:true},{startAtWave:2}]){
    const g=Object.assign(fight(k,4),flags),acct=copy(a.data);
    assert.equal(g.battleReceipt(acct,'victory').companion,null);
    assert.deepEqual(acct.companions,copy(a.data.companions));
  }
  for(const outcome of ['defeat','leave'])assert.equal(fight(k).battleReceipt(copy(a.data),outcome).companion,null);
  for(const [wave,waveActive,outcome,earned] of [[4,false,'leave',0],[5,true,'defeat',0],
      [5,false,'leave',5],[10,true,'defeat',5],[10,false,'leave',10],[15,true,'defeat',10]]){
    const endless=Object.assign(fight(k,0,'endless'),{wave,waveActive});
    const acct=copy(a.data),before=copy(acct.companions);
    const result=endless.battleReceipt(acct,outcome);
    assert.equal(result.companion?.earned||0,earned);
    if(!earned)assert.deepEqual(acct.companions,before);
    else assert.equal(acct.companions.shards.vampire,earned);
  }
  const high=Object.assign(fight(k,0,'endless'),{wave:37,waveActive:true});
  const cap=await high.settleBattle('defeat',noop);
  assert.equal(cap.companion.earned,30);assert.equal(cap.companion.rank,3);
  assert.equal((await fight(k).settleBattle('victory',noop)).companion.earned,0);
  assert.equal(a.data.companions.shards.vampire,30);

  // A damaged newer copy cannot outrank the verified earlier one.
  const good=JSON.parse(s.getItem(backup));
  const bad={...good,_gwRevision:good._gwRevision+1,companions:{deployed:'pirate',shards:{vampire:31}}};
  s.setItem(primary,JSON.stringify(bad));
  const repaired=kit(s);await repaired.T.Save.load();
  assert(!repaired.T.Save.temporary);
  assert.equal(s.getItem(primary),s.getItem(backup));
  assert.deepEqual(copy(repaired.T.Save.data.companions),good.companions);
  assert.equal(JSON.parse(s.getItem(primary+'.quarantine')).records[0][1],JSON.stringify(bad));
  await repaired.T.Save.reset();
  assert.deepEqual(copy(repaired.T.Save.data.companions),{deployed:null,shards:{}});
  console.log('Companion saves passed. Legacy migration, recruitment, retry, two tabs, exclusions, Endless milestones, ranks, backup and reset.');
}
run().catch(err=>{console.error(err);process.exitCode=1;});
