// Additional combat regressions. Run from qa using the same stripped source as run.cjs.
'use strict';
const assert=require('node:assert/strict');
const {context}=require('./audit-core.cjs');
const {scene,sprite}=require('./audit-scenes.cjs');
const K=context(), {C,T}=K;
function arena(stage,ruler='queen'){
  T.Save.reset();
  Object.assign(T.Save.data,{unlocked:17,seenTutorial:true,ruler});
  const {g,tick}=scene(K,{stage,ruler});
  g.pendingPicks=0;
  g.modal=null;
  g.setBattlePaused(false);
  g.startWave();
  g.spawnList=[];
  g.heroAnim=T.sheets[g.heroTex()]||null;
  g.prepareTierArt=()=>{};
  let time=0;
  g.frame=ms=>{time+=ms;tick(ms/1000);g.update(time,ms)};
  g.run=n=>{for(let i=0;i<n;i++)g.frame(1000/60)};
  g.foe=(type,x=540,y=680,encounter=false)=>{
    g.spawn(type,{x,y,encounter});
    return g.enemies.at(-1);
  };
  return g;
}
function breakRecovery(reopens){
  const g=arena(14),buttons={};
  delete g.showTacticalBreak;
  g.placementButton=(x,y,w,h,label,color,press)=>{
    buttons[label]=press;
    const b=sprite(); b.redraw=()=>b;
    return b;
  };
  for(const card of ['ally','royalGuard','physician','physician','physician'])g.applyCard(card);
  g.foe('grunt',100,-200);
  g.run(26);
  g.addGold(2000);
  assert(g.buyMarketItem(g.marketItems().find(it=>it.id==='tower')));
  const a=g.allies[0],r=g.royalGuards[0],t=g.towers[0];
  g.hero.x=g.heroTargetX=t.x;
  g.heroHp=5;r.hp=4;a.hp=2;t.hp=1;
  g.enemies=[];
  g.run(1);
  assert(!g.waveActive);
  const snapshot=()=>[g.t,g.nextWaveIn,g.heroHp,r.hp,a.hp,t.hp];
  while(g.nextWaveIn>.42)g.run(1);
  const before=snapshot();
  for(let i=0;i<reopens;i++){
    buttons['Arrange archers']();
    assert(g.paused);
    g.run(90);
    buttons.Done();
    assert(!g.paused);
    assert.deepEqual(snapshot(),before);
  }
  for(let i=0;i<40&&!g.waveActive;i++)g.run(1);
  assert(g.waveActive&&g.wave===2);
  return snapshot();
}
assert.deepEqual(breakRecovery(25),breakRecovery(0));
console.log('RA-19 · 25 reopens preserve countdown and healing');

function commandPayout(waves) {
  const g=arena(12),boss=g.foe('usurper'),charge=g.barrageCharge;
  for(let i=0;i<waves;i++){
    boss.casts=1;
    g.usurperCast(boss);
    const called=g.enemies.filter(e=>!e.dead&&e!==boss);
    assert.equal(called.length,2);
    for(const e of called){
      assert(e.usurperSummon);
      g.recordArrowHit({},e);
      g.damage(e,e.hp+500,{arrow:true,crit:true,source:'catapult'});
      assert(e.dead);
    }
    g.enemies=[boss];
  }
  assert.equal(g.legacy.summonsDefeated||0,2*waves);
  assert.equal(g.kills,0);
  assert.equal(g.legacy.arrowHits,2*waves); // Count accuracy without awarding objective credit.
  assert.equal(g.legacy.goalArrowHits,0);
  assert.equal(g.legacy.criticalHits,0);
  assert.equal(Object.keys(g.legacy.damage).length,0);
  assert.equal(g.barrageCharge,charge);
  assert.equal(g.fieldCoins.length,0);
  g.killEnemy(boss);
  g.sweepFieldCoins();
  assert(g.runGold>0);
  const payout=[g.kills,g.xp,g.level,g.pendingPicks,g.runGold,g.barrageCharge];
  // Ordinary copies of the same villain must still pay.
  const regular=g.foe('whip');
  g.killEnemy(regular);g.sweepFieldCoins();
  assert(g.runGold>payout[4]&&g.kills===2);
  return payout;
}
assert.deepEqual(commandPayout(65),commandPayout(0));
console.log('RA-20 · the same payout after zero and 130 recurring summons');

for(const hz of [30,60,120])for(const mode of ['base','mark','ward','both','half']){
  const g=arena(7),e=g.foe('vampire',540,400,true);
  g.powerState=C.newPowerState(['mark','castleShield']);
  e.challenge.done=mode==='mark'||mode==='base';
  for(let i=0;i<3;i++)g.applyCard('fire');
  if(mode==='mark'||mode==='both'){g.castPower('mark');g.markEnemy(e)}
  g.applyDirectArrowEffects(e,{},540,400);
  for(let i=0;i<2*hz;i++){
    if(mode==='half'&&i===hz)e.challenge.done=true;
    g.t+=1/hz;
    C.tickPowers(g.powerState,1/hz);
    g.updateEnemies(1/hz);
  }
  const mult={base:1,mark:1.3,ward:.5,both:.65,half:.75}[mode];
  assert.equal(g.legacy.damage.magic,Math.floor(e.burnDps*2*mult),mode+' '+hz);
}
console.log('RA-21 · baseline, Mark, ward, stacked and expiring modifiers at 30/60/120 Hz');

for(const [mastery,gear,limit] of [[0,0,3],[.05,.08,2],[.1,0,2],[.1,.08,2]]){
  const g=arena(14),id='shieldMastery',branch=g.treeBranches()[1];
  Object.assign(g,{modal:'cards',cardRoot:sprite(),drawUpgradeTree(){},pendingPicks:9,goldNodeId:null});
  g.masteryBuffs.guard.block=mastery;
  g.equipmentBuffs.guard.block=gear;
  g.learnTreeNode('royalGuard',false);
  g.learnTreeNode('guard',false);
  for(let i=0;i<limit;i++){
    const before=g.guardBlockPercent();
    assert.equal(g.canDoubleRank(id),i+2<=limit);
    g.learnTreeNode(id,false);
    assert(g.guardBlockPercent()>before);
  }
  assert.equal(g.guardBlockPercent(),70);
  const state=g.treeNodeState(branch,1,id),left=g.pendingPicks;
  assert.equal(state.state,'max');assert.equal(state.max,limit);assert.match(state.why,/70%/);
  for(const gold of [false,true]){
    g.goldNodeId=gold?id:null;
    g.learnTreeNode(id,false,gold);
    assert.equal(g.pendingPicks,left);assert.equal(g.cardLv[id],limit);
  }
  g.setBattlePaused(false);
  const guard=g.royalGuards[0],hp=guard.hp;
  g.hurtDefender(guard,100,{melee:true});
  assert.equal(hp-guard.hp,30);
}
console.log('RA-22 · gear, guard mastery, Gold offers, capped spend and damage agree');

for(const type of ['boss','vampire','pirate','empress','usurper','succubus'])for(const offset of [0,110]){
  const g=arena(C.STAGES.findIndex(s=>s.boss===type));
  const e=g.foe(type,540+offset,680,true);
  e.swoopT=100;
  if(type==='boss'&&offset){e.warlord.phase=2;e.warlord.chargeCooldown=0;}
  const y=755;
  assert(g.placeBarricade(540,y));
  const b=g.barricades[0];
  for(let i=0;i<75;i++)g.updateEnemies(1/60);
  assert(b.hp<b.maxHp,type+' barrier untouched');
  assert(e.y<=y-26,type+' crossed');
}
console.log('RA-23 · centre and edge contacts with six grounded bosses, including a charge');

{
  const g=arena(11);
  g.addAlly(275);
  const cupid=g.foe('cupid',275,660);
  g.run(25);g.loveArrow(cupid);g.killEnemy(cupid);
  const hp=g.wallHp;
  g.run(178);
  assert(!g.waveActive);assert.equal(g.battleFlights.size,0);
  assert.equal(g.allies[0].defectT,0);assert.equal(g.wallHp,hp);
  g.run(180);
  assert(g.waveActive&&g.wave===2);assert.equal(g.wallHp,hp);
}
{
  const g=arena(11);
  g.addAlly(275);g.defectShot(g.allies[0]);
  g.run(2);assert(g.waveActive);g.run(20);
  assert(!g.waveActive);assert(g.legacy.wallDamage>0);
}
console.log('RA-24 · no post-clear friendly fire and existing hostile flights settle first');

{
  const g=arena(16),e=g.foe('succubus');
  g.buildTower();g.upgradeTowerArrows('fire');g.upgradeTowerArrows('frost');
  function launch(){g.towers[0].cd=0;g.updateTowers(1/60)}
  function land(){for(const tw of [...g.battleFlights])tw.advance(1600)}
  launch();assert.equal(g.battleFlights.size,1);
  e.airborne=true;land();
  launch();assert.equal(g.battleFlights.size,0);
  g.phoenixSpread(e.x,e.y-e.def.hitY,200,50);
  assert.equal(e.burnT,0);assert.equal(e.slowT,0);assert.equal(e.hp,e.maxHp);
  e.airborne=false;launch();land();
  assert(e.burnT>0&&e.slowT>0&&e.hp<e.maxHp);
}
console.log('RA-25 · immunity checked on tower launch and impact, re-acquired on landing');

for(const type of ['boss','vampire','pirate','empress','usurper','succubus']){
  const g=arena(C.STAGES.findIndex(s=>s.boss===type));
  const e=g.foe(type,540,g.wallTop-5);
  g.wallHp=1;g.settleBattle=()=>{};
  if(type==='boss'){
    g.beginWarlordAttack(e);g.warlordStrike(e);
  }else if(type==='pirate'){
    g.cannonball(e);
    for(const shot of [...g.battleFlights])shot.advance(1000);
  }else{
    if(type==='usurper')e.hp=e.maxHp*.25;
    if(type==='succubus')e.swoopT=20;
    e.state='attack';e.atkT=.001;
    g.updateEnemies(1/60);
  }
  assert(g.over,type+' did not breach the wall');
  assert.equal(g.finalHit,type==='pirate'?'Pirate cannonball':e.def.name);
}
for(const [type,stage,cause] of [['vampire',7,'Vampire Countess drain'],['succubus',16,'Succubus drain']]){
  for(const ruler of ['king','queen'])for(const reduced of [true,false]){
    const g=arena(stage,ruler),e=g.foe(type,540,680,true);
    delete g.queueDefenderFall;
    delete g.updateDefenderFalls;
    delete g.renderBattleFrame;
    g.updateFrameBlends=()=>{};
    g.reducedEffects=reduced;
    let settled=0;
    g.settleBattle=()=>settled++;
    g.heroHp=4;g.finishBossChallenge(e,false);
    assert.equal(g.finalHit,cause);assert(g.over);
    const fall=g.defenderFalls[0],snapshot=[g.wallHp,g.heroHp,g.t,g.xp,g.runGold];
    const rotation=[];
    fall.s.setRotation=angle=>rotation.push(angle);
    g.run(12);
    assert(fall.elapsed>.1&&fall.elapsed<.3);
    assert.equal(rotation.length>0,!reduced);
    g.run(48);
    assert.equal(g.defenderFalls.length,0);
    assert.deepEqual([g.wallHp,g.heroHp,g.t,g.xp,g.runGold],snapshot);
    assert.equal(settled,1);
  }
}
console.log('RA-26/27 · six boss wall causes, two drain sources, both rulers finish falling, reduced motion and frozen battle');

{
  const g=arena(3);
  let paid;
  g.dropCoins=(_,__,n)=>{assert(Number.isInteger(n));paid+=n};
  for(let tax=0;tax<=10;tax++)for(const tribute of [0,7,48])for(const endless of [false,true])for(const bounty of [false,true]){
    for(const reverse of [false,true]){
      g.goldMult=(1+tax*.1)*(1+tribute/100)*(endless?.5:1);
      g.goldRemainder=paid=0;
      const drops=[...Array(10).fill(1),...Array(25).fill(4)];
      if(reverse)drops.reverse();
      for(const gold of drops){
        const s=sprite();
        g.killEnemy({type:'grunt',def:{...C.ENEMIES.grunt,gold,xp:0},s,x:400,y:800,bounty});
      }
      const units=110*(10+tax)*(100+tribute)*(endless?1:2)*(bounty?3:2);
      assert.equal(paid,Math.floor(units/4000));
      assert.equal(g.goldRemainder,units%4000);
    }
  }
}
console.log('RA-28 · 264 reward orders across all Tax Office ranks, Court, Endless and Bounty');
