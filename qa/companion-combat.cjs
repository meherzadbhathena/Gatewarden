'use strict';
// Drive the real GameScene with disposable storage and a headless arena.
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {context}=require('./audit-core.cjs');
const {scene}=require('./audit-scenes.cjs');
const read=fs.readFileSync;
const src=['systems','phaser-platform','game'].map(n=>read(path.join(__dirname,'..',n+'.js'),'utf8'))
  .join('\n').replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset');
let K;
try{
  fs.readFileSync=(p,...args)=>p==='game.txt'?src:read(p,...args);
  K=context();
}finally{fs.readFileSync=read;}

function battle(id,shards=0){
  Object.assign(K.T.Save.data,{stars:Object.fromEntries(K.C.STAGES.map((_,i)=>[i,1])),
    unlocked:17,seenTutorial:true,companions:{deployed:id,shards:{[id]:shards}}});
  const {g}=scene(K,{stage:5});
  g.modal=null;g.pendingPicks=0;g.setBattlePaused(false);
  g.wave=1;g.waveActive=g.hasStartedWave=true;g.waveHp=1;
  assert.equal(g.companion.id,id);
  g.companion.charge=100;
  return g;
}
function spawn(g,x=540,type='grunt',offset=220){
  g.spawn(type,{x,y:g.wallTop-offset,encounter:false});
  const e=g.enemies.at(-1);
  e.hp=e.maxHp=1000;
  return e;
}
function cast(g){
  assert.equal(g.castCompanion(),true);
  assert.equal(g.companion.charge,0);
  assert.equal(g.castCompanion(),false);
  assert.equal(g.companion.uses,1);
  g.drawCompanionEffects();
}
function basic(id,shards=0){
  const g=battle(id,shards),e=spawn(g),q=g.companion;
  for(let i=0;i<25;i++)g.stepRoyalCompanion(1/30);
  g.stepCompanionShots(q,1);
  assert(e.hp<e.maxHp,id+' basic attack');
  assert.equal(g.legacy.damage.companion,e.maxHp-e.hp);
  return e.maxHp-e.hp;
}
for(const id of ['boss','vampire','pirate','empress','usurper','succubus']){
  assert(basic(id,30)>basic(id),id+' promotion');
}
{
  const g=battle('boss'),q=g.companion;
  assert.equal(g.castCompanion(),false);
  assert.equal(q.charge,100);
  spawn(g,540,'grunt',1100);
  g.setBattlePaused(true);
  assert.equal(g.castCompanion(),false);
  g.setBattlePaused(false);
  const guards=g.royalGuards.length;
  cast(g);
  assert.equal(q.guards.length,3);
  assert.equal(g.royalGuards.length,guards);
  g.stepRoyalCompanion(.25);
  assert(q.shots.some(p=>p.kind==='spear'));
  g.hurtCompanion(500);
  assert.equal(q.down,20);
  q.charge=100;
  assert.equal(g.castCompanion(),false);
  g.setBattlePaused(true);
  g.stepBattle(1);
  g.setBattlePaused(false);
  g.waveActive=false;g.stepRoyalCompanion(1);
  assert.equal(q.down,20);
  g.waveActive=true;
  for(let i=0;i<599;i++)g.stepRoyalCompanion(1/30);
  assert(q.down>0);
  assert.equal(q.guards.length,0);
  g.stepRoyalCompanion(1/30);
  assert.equal(q.hp,q.maxHp);
  assert.equal(q.down+q.hurtT,0);
  assert.equal(g.royalGuards.length,guards);
}
{
  const g=battle('vampire'),q=g.companion;
  g.heroHp=g.heroMaxHp-22;
  q.kills=9;
  const summon=spawn(g);summon.usurperSummon=true;
  g.killEnemy(summon);
  assert.equal(q.kills,9);
  const victim=spawn(g);
  g.companionStrike(victim,1500);
  g.companionStrike(victim,1500);
  assert.equal(g.kills,1);
  assert.equal(g.heroHp,g.heroMaxHp-16);
  const e=spawn(g);
  cast(g);
  assert.equal(g.heroHp,g.heroMaxHp-4);
  assert.equal(q.shots.length,6);
  g.stepCompanionShots(q,1);
  assert(e.hp<e.maxHp);
}
{
  const g=battle('pirate'),q=g.companion;
  const a=spawn(g),b=spawn(g,612),far=spawn(g,960);
  const start=g.runGold;
  q.kills=5;g.companionKill();
  assert.equal(g.runGold,start+1);
  g.fieldCoins=[{value:7},{value:3}];
  cast(g);
  assert.equal(g.fieldCoins.length,0);
  assert.equal(g.runGold,start+11);
  assert.equal(q.shots.length,3);
  g.stepCompanionShots(q,1);
  assert(a.hp===b.hp&&a.hp<far.hp);
}
{
  const g=battle('empress'),e=spawn(g),boss=spawn(g,610,'boss');
  const off=spawn(g);off.y=-60;
  cast(g);
  assert.equal(e.companionFrozen,4);
  assert.equal(e.evoStagger,4);
  assert.equal(boss.slowT,4);
  assert(!boss.companionFrozen&&!off.companionFrozen);
  assert(boss.hp<boss.maxHp);
  assert.equal(off.hp,off.maxHp);
}
for(const [id,seconds,limit] of [['usurper',6,3],['succubus',4,5]]){
  const g=battle(id),q=g.companion;
  const foes=Array.from({length:6},(_,i)=>spawn(g,470+20*i));
  const boss=spawn(g,510,'boss');
  cast(g);
  const turned=foes.filter(e=>e.royalTurn);
  assert.equal(turned.length,limit);
  assert(!boss.royalTurn&&boss.hp<boss.maxHp);
  const e=turned[0];
  assert.equal(e.royalTurn,seconds);
  assert.equal(g.damage(e,2000,{source:'ruler'}),0);
  assert(!g.focusEligible(e)&&!g.focusRetained(e)&&!g.towerTargetAvailable(e));
  assert(!g.oilTargets().includes(e));
  g.applyBurn(e,10,3,'tower');
  assert(!e.burnT);
  g.updateTurnedEnemy(e,.25);
  assert(q.shots.some(p=>p.kind==='turn'&&!p.target.royalTurn));
  assert.equal(g.kills,0);
  g.updateTurnedEnemy(e,seconds);
  assert.equal(g.companionFoe(e),true);
  const bat=spawn(g,545,'bat');
  boss.challenge={link:bat,done:false};
  assert(!g.companionCanTurn(bat));
  boss.challenge.done=true;
  assert(g.companionCanTurn(bat));
  const lone=battle(id),last=spawn(lone);
  cast(lone);
  lone.updateTurnedEnemy(last,1);
  assert.equal(last.royalTurn,seconds-1);
  lone.updateTurnedEnemy(last,seconds-1);
  assert.equal(lone.companionFoe(last),true);
}
{
  const g=battle('pirate',10);
  assert.equal(g.companion.rank,2);
  K.T.Save.data.companions.deployed='boss';
  assert.equal(g.companionIdForRun(),'pirate');
  g.init({mode:'campaign',stage:5,trial:true});
  assert(g.crownTrial);
  assert.equal(g.companionIdForRun(),null);
  assert.equal(g.companion,null);
}
console.log('Companion combat passed for six kits, promotions, summons, rewards, recovery, charms and Crown Trials.');
