// Run from qa via run.cjs with the supplied stripped source and scene harness.
'use strict';
const assert=require('node:assert/strict');
const {context}=require('./audit-core.cjs');
const {scene}=require('./audit-scenes.cjs');
const K=context(), {C,T}=K;
function arena(stage=8){
  T.Save.reset();
  Object.assign(T.Save.data,{unlocked:17,seenTutorial:true});
  const {g,tick}=scene(K,{stage});
  g.pendingPicks=0;
  g.modal=null;
  g.setBattlePaused(false);
  g.startWave();
  g.spawnList=[];
  g.prepareTierArt=()=>{};
  g.heroAnim=T.sheets[g.heroTex()]||null;
  g.combatRandom=()=>.75;
  let time=0;
  g.run=n=>{for(let i=0;i<n;i++){time+=1000/60;tick(1/60);g.update(time,1000/60)}};
  g.foe=(type,x=540,y=680,encounter=false)=>{
    g.spawn(type,{x,y,encounter});
    return g.enemies.at(-1);
  };
  g.fireAt=(e,sy=e.y-e.def.hitY+15)=>{
    g.hero.x=e.x;
    g.volley(e.x,sy,e);
    for(let i=0;i<80;i++)g.updateArrows(1/60);
  };
  g.finishFlights=()=>{
    assert(g.battleFlights.size>0);
    for(const tw of [...g.battleFlights])tw.advance(3000);
  };
  return g;
}

{
  const g=arena(10),e=g.foe('whip',630,g.wallTop+22);
  g.arrive(e);e.yankT=.001;g.addAlly(450);
  const a=g.allies[0];
  g.run(1);
  assert(a.joining && !g.defenderAlive(a) && !g.freeAllies().includes(a));
  assert.equal(g.legacy.lost.archer,0);
  g.run(20);
  assert(a.joining);
  g.run(1);
  assert(!a.joining && g.freeAllies().includes(a));
  assert(g.addAlly(630)); // The nearer recruit is still joining.
  g.whipYank(e);
  assert.equal(g.legacy.lost.archer,1);
  assert.equal(g.allies.length,1);
  assert(g.allies[0].joining && !g.allies.includes(a));
}
console.log('W16 joining archers are safe and become eligible on the first active frame');

for(const withArcher of [false,true])for(const novaFirst of [false,true]){
  const g=arena(11),witch=g.foe('icewitch'),empress=g.foe('empress',540,500);
  if(withArcher){g.addAlly(450);g.run(25)}
  const remaining=()=>withArcher?g.allies[0].frozenT:g.heroChillT;
  const nova=()=>{empress.novaT=.001;g.bossAbilities(empress,1/60)};
  // Select a live archer before Nova and reverse the order of impact.
  g.iceShard(witch);
  if(novaFirst){nova();assert.equal(remaining(),empress.def.nova.secs)}
  g.finishFlights();
  const shardDuration=witch.def.freeze.secs*Math.sqrt(g.seduce);
  assert(shardDuration>empress.def.nova.secs);
  assert.equal(remaining(),shardDuration);
  if(!novaFirst){nova();assert.equal(remaining(),shardDuration)}
}
for(const oilFirst of [false,true]){
  const g=arena(11),e=g.foe('empress',540,g.wallTop-60);
  g.applyCard('fire');
  if(oilFirst)g.pourOil();
  g.applyDirectArrowEffects(e,{},e.x,e.y);
  if(!oilFirst)g.pourOil();
  assert.deepEqual([e.burnT,e.burnSource,e.burnDps],[4,'oil',g.st.dmg*.5]);
  e.burnT=.5;
  g.applyDirectArrowEffects(e,{},e.x,e.y);
  assert.deepEqual([e.burnT,e.burnSource,e.burnDps],[3,'oil',g.st.dmg*.5]);
}
console.log('W17 shard and Nova, oil and Fire Arrows preserve the later expiry in both orders');

for(const [type,entry] of [['grunt',20],['bat',60]]){
  const g=arena(2),front=g.foe('grunt',540,710),rear=g.foe(type,540,-48);
  g.applyCard('pierce');
  g.fireAt(front,1100);
  assert(front.hp<front.maxHp);
  assert.equal(rear.hp,rear.maxHp);
  front.dead=true;
  rear.y=entry-1;
  assert.equal(g.pickTarget(540),null);
  g.fireAt(rear,430);
  assert.equal(rear.hp,rear.maxHp);
  rear.y=entry;
  assert.equal(g.pickTarget(540),rear);
  g.fireAt(rear,430);
  assert(rear.hp<rear.maxHp);
}
{
  const g=arena(3),front=g.foe('grunt',540,75),rear=g.foe('grunt',540,19);
  for(const card of ['fire','bomb','phoenix'])g.applyCard(card);
  g.volleys=4;g.fireAt(front,400);
  assert(front.hp<front.maxHp);
  assert.equal(rear.hp,rear.maxHp);
  assert.equal(rear.burnT,0);
}
console.log('W18 targeting, collision, splash and Phoenix fire respect entry including the bat threshold');

{
  const g=arena(3),front=g.foe('grunt',540,610),rear=g.foe('grunt',540,340);
  front.hp=front.maxHp=rear.hp=rear.maxHp=500;
  g.applyCard('lgPhantom');g.applyCard('bomb');
  g.fireAt(front,1100);
  assert(rear.hp<500);
  const hp=rear.hp,lead=front.hp;
  g.volleys=4;g.fireAt(front,1100);
  assert(front.hp<lead);assert.equal(rear.hp,hp);
  const card=id=>C.CARDS.find(c=>c.id===id);
  assert.match(card('lgPhantom').desc(),/Blast.*stop/);
  for(let lvl=0;lvl<3;lvl++){
    const text=g.upgradePreview(card('bomb'),{lvl,max:3});
    assert.equal(text,card('bomb').desc(lvl));
    assert.match(text,/stop.*Phantom/);
    assert(text.includes(['5th','4th','3rd'][lvl]));
  }
}
console.log('W19 Phantom pierces on normal arrows while Blast stops after one explosion');

{
  const g=arena(11),e=g.foe('grunt',125,g.wallTop-540);
  e.hp=e.maxHp=500;
  g.buildTower();g.addGold(2000);
  const launch=()=>{g.towers[0].cd=0;g.updateTowers(1/60)};
  const dmg=g.st.dmg;
  launch();g.applyCard('power');assert(g.st.dmg>dmg);
  for(const id of ['towerFire','towerFrost'])assert(g.buyMarketItem(g.marketItems().find(m=>m.id===id)));
  g.finishFlights();
  assert.equal(e.hp,500-Math.round(dmg*.8-e.armor));
  assert.deepEqual([e.burnT,e.slowT],[0,0]);
  const damageNext=g.st.dmg;launch();g.applyCard('power');g.finishFlights();
  assert.equal(e.burnDps,damageNext*.35);
  assert.deepEqual([e.burnT,e.slowT],[3,2.5]);
}
console.log('W20 tower damage and elements are fixed at launch');

{
  const g=arena(12),boss=g.foe('usurper',540,620,true);
  g.combatChoice=list=>list[0];
  boss.casts=1;g.usurperCast(boss);
  const q=g.enemies[1];
  assert(q.usurperSummon && q.type==='whip');
  g.fireAt(q);
  assert(q.hp<q.maxHp);
  const stats=C.legacySnapshot(g);
  assert.deepEqual([stats.arrowHits,stats.arrows,stats.goalArrowHits],[1,1,0]);
  const goal=C.objectiveProgress(12,stats,true)[1];
  assert.match(goal.description,/summons.*accuracy only/);
  assert.match(goal.progress,/Arrows 0\/68/);
  assert(!goal.complete);
  // Piercing arrows must contribute at most once to each tally, in either order.
  for(const targets of [[q,boss,boss],[boss,q,boss]]){
    const shaft={};g.legacy.arrows++;
    for(const e of targets)g.recordArrowHit(shaft,e);
  }
  assert.deepEqual([g.legacy.arrowHits,g.legacy.goalArrowHits],[3,2]);
  assert(C.objectiveProgress(12,{...stats,goalArrowHits:undefined,arrowHits:68},true)[1].complete); // Earlier snapshots.
}
console.log('W22 summons count for accuracy only and a later qualifying hit on the same arrow still counts');

for(const shield of [0,10,67])for(const crit of [false,true]){
  const g=arena(7),s=g.foe('siren',540,650);
  g.arrive(s);g.updateSiren(s,1);
  s.shieldHp=shield;
  assert(g.sirenSinging(s) && g.songSlow>0);
  const hp=s.hp;
  g.st.crit=crit?1:0;g.fireAt(s);
  assert.equal(g.legacy.criticalHits,+crit);
  assert.equal(s.siren.phase,crit?'interrupted':'sing');
  assert.equal(g.songSlow>0,!crit);
  if(shield===67)assert(s.shieldHp>0 && s.shieldHp<67 && s.hp===hp);
  else assert(s.hp<hp);
}
console.log('W24 only crits interrupt on bare, partially shielded and fully shielded hits');

for(const phase of [1,2,3]){
  const g=arena(4),e=g.foe('boss');
  e.hp=e.maxHp*[0,.9,.52,.29][phase];
  if(phase!==1)g.warlordPhase(e,phase);
  for(const mode of ['attack','rest']){
    g.warlordMode(e,mode,1);
    const hp=e.hp,label=C.battleBossSummary(e).label;
    g.damage(e,100,{burn:true,silent:true});
    const exposed=phase===3 && mode==='rest';
    assert.equal(hp-e.hp,exposed?125:100);
    assert.equal(label.includes('Exposed'),exposed);
    assert.equal(label.includes('Recovering'),phase!==3 && mode==='rest');
  }
}
console.log('W25 Warlord label agrees with damage across all phases and rest windows');

{
  const g=arena(),e=g.foe('grunt',540,630);
  g.updateHero=()=>{};e.speed=0;e.hp=e.maxHp=999;
  assert(g.placeTrap(540,630));
  const t=g.traps[0];t.spk.active=true;
  const state=()=>[g.t,e.trapT,t.cd,t.base.scaleX,t.base.scaleY,t.spk.scaleY,t.spk.alpha];
  const freeze=()=>{
    const before=state();
    g.setBattlePaused(true);g.run(110);assert.deepEqual(state(),before);
    g.setBattlePaused(false);
  };
  g.run(3);freeze(); // Extension and placement.
  assert(t.spk.scaleY>.5 && t.base.scaleX<1);
  e.y=510;
  g.run(28);freeze(); // Hold.
  assert(e.trapT>0 && t.spk.scaleY>1 && t.spk.alpha===1);
  g.run(60);freeze(); // Retraction.
  assert(e.trapT<=0 && t.spk.alpha>.6 && t.spk.alpha<1);
  g.run(40);freeze(); // Cooldown.
  assert(t.cd>0 && t.spk.alpha===.6);
  g.run(115);freeze(); // Reset.
  assert(t.cd===0 && t.spk.alpha>.6 && t.spk.alpha<1);
  g.run(15);assert.deepEqual([t.spk.alpha,t.spk.scaleY],[1,.5]);
  e.y=630;g.run(1);
  assert(e.trapT>0 && t.cd===4);
}
console.log('W50 spike placement, strike, hold, retraction and reset stay synchronized across pauses');
