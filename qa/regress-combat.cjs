'use strict';
const {context}=require('./audit-core.cjs'),{scene}=require('./audit-scenes.cjs'),assert=require('node:assert/strict');
const k=context(),{C,T}=k;
function arena(stage=11,seed=9191){
 T.Save.reset();T.Save.data.unlocked=17;T.Save.data.seenTutorial=true;
 const init=C.GameScene.prototype.init;
 let g,tick;
 C.GameScene.prototype.init=function(data){return init.call(this,{...data,seed})};
 try{({g,tick}=scene(k,{stage}))}finally{C.GameScene.prototype.init=init}
 g.pendingPicks=0;g.modal=null;g.setBattlePaused(false);g.startWave();g.spawnList=[];
 g.heroAnim=T.sheets[g.heroTex()]||null;g.prepareTierArt=()=>{};
 let time=0;
 const frame=ms=>{time+=ms;tick(ms/1000);g.update(time,ms)};
 g.run=(n,hz=60)=>{for(let j=0;j<n;j++)frame(1000/hz)};
 g.frame=frame;
 return g;
}
function foe(g,type,x=540,y=g.wallTop-470){
 g.spawn(type,{x,y});return g.enemies.at(-1);
}
function shotScene(type){
 const g=arena(16);
 g.updateHero=()=>{};
 const e=foe(g,type);
 e.speed=0;e.atkT=1000;e.stopY=g.wallTop;
 return [g,e];
}
for(let [type,fn] of [['wench','mugToss'],['maiden','hotWater']]){
 for(const ground of [true,false]){
  const [g,e]=shotScene(type);
  if(ground){g.heroOut={};g.hero.y-=690}
  const y=g.hero.y,hp=g.heroHp;
  g[fn](e);
  if(ground){g.heroOut=null;g.hero.y+=690;g.addRoyalGuard()}
  else {g.heroOut={};g.hero.y-=690;}
  const guard=g.royalGuards[0],ghp=guard?.hp;
  if(guard){guard.postX=guard.x=g.hero.x;guard.s.x=guard.x}
  g.run(100);
  assert.equal(g.heroHp,hp,type+' followed moving target');
  if(guard)assert.equal(guard.hp,ghp,type+' hit guard on wrong layer');
  if(type==='maiden'){
   assert.equal(g.hazards[0].y,y);assert.equal(g.hazards[0].wallZone,!ground);
  }
 }
 const [g,e]=shotScene(type);
 g[fn](e);e.dead=true;
 assert(g.battleFlights.size>0);
 const hits=[],hurt=g.hurtDefender.bind(g);
 g.hurtDefender=(...args)=>{assert(g.waveActive,'damage after clear');hits.push(g.t);return hurt(...args)};
 g.run(1);assert(g.waveActive);g.setBattlePaused(true);g.run(90);assert.equal(hits.length,0);g.setBattlePaused(false);
 for(let i=0;i<500&&g.waveActive;i++)g.run(1);
 assert(!g.waveActive);assert.equal(g.battleFlights.size,0);assert.equal(g.hazards.length,0);
 g.run(30);
 assert.equal(hits.length,type==='maiden'?4:1);
}
console.log('PASS GW-10/11. Both layer changes, windup, pause, delayed damage and post-clear.');
for(const [type,fn] of [['archer','enemyShoot'],['seductress','blowKiss'],['icewitch','iceShard'],['cupid','loveArrow'],['usurper','blowKiss'],['courtesan','coinToss']]){
 for(let moves of [false,true]){
  const [g,e]=shotScene(type);
  const hp=g.heroHp;g.runGold=50;
  let impact;
  const tracked=g.trackedFlight.bind(g);
  g.trackedFlight=(s,target,x,y,duration,hit,kiss)=>tracked(s,target,x,y,duration,(x,y)=>{impact={x,y};hit(x,y)},kiss);
  g[fn](e);
  if(moves)g.hero.x+=360;
  g.run(120);
  if(type==='archer')assert.equal(g.heroHp===hp,moves);
  else{
   assert.equal(impact.x,g.hero.x,type+' lock');
   assert(g.heroChillT>0||g.heroCharmT>0||g.runGold<50,type+' hit');
  }
 }
}
{
 const [g,e]=shotScene('archer');g.addRoyalGuard();let guard=g.royalGuards[0];
 guard.x=guard.postX=g.hero.x+65;g.run(1);assert.equal(guard.mode,'hold');
 let hp=g.heroHp;g.enemyShoot(e);g.run(60);assert(guard.interceptT>0);assert.equal(g.heroHp,hp);
 g.enemyShoot(e);g.run(60);assert(g.heroHp<hp);g.run(250);
 const ice=foe(g,'icewitch');ice.speed=0;ice.stopY=g.wallTop;
 g.iceShard(ice);g.run(60);assert(guard.interceptT>0);assert(!(g.heroChillT>0));
}
console.log('PASS GW-21. Fixed bolts, five tether sources and guard interception including recharge.');
{
 const g=arena(16),boss=foe(g,'succubus'),alt=foe(g,'grunt',540,g.wallTop-100);
 g.focusEnemy(boss);assert.equal(g.pickTarget(540,true),boss);boss.airborne=true;
 g.updateBattleCommands(1/60);assert.equal(g.pickTarget(540,true),alt);boss.airborne=false;
 assert.equal(g.pickTarget(540,true),boss);
}
console.log('PASS GW-22. Switch on immunity, resume on landing.');
for(const explosive of [false,true]){
 const g=arena(14),m=foe(g,'maiden',540,200),other=foe(g,'grunt',655,200);
 m.hp=m.maxHp=other.hp=other.maxHp=1000;
 Object.assign(g.cardLv,{frost:1,fire:1,bomb:1});g.recompute();
 g.volleys=explosive?4:0;g.frostHits=3;
 g.volley(540,600,m);for(let i=0;i<60;i++)g.updateArrows(1/60);
 assert.equal(m.burnT,3);assert.equal(m.slowT,3);assert(m.frozenHitT>0);
 assert.equal(other.hp<1000,explosive);assert.equal(other.burnT,0);assert.equal(other.slowT,0);
}
{
 const g=arena(14),m=foe(g,'maiden',540,200);m.hp=m.maxHp=1000;m.speed=0;
 g.cardLv.frost=1;g.recompute();g.st.crit=0;
 g.frostHits=3;
 const hit=()=>{const hp=m.hp;g.volley(m.x,600,m);for(let i=0;i<60;i++)g.updateArrows(1/60);return hp-m.hp};
 const first=hit();
 assert(m.frozenHitT>0);assert(hit()>first);
 for(let i=0;i<300;i++)g.updateEnemies(1/60);
 g.siegeFollowup(m.x,m.y-m.def.hitY,160,50);assert(m.evoStagger>0);assert.equal(m.frozenHitT,0);
 assert.equal(hit(),first);
}
console.log('PASS GW-23/24. Direct explosive effects and splash, frost amplification and expiry.');
function sim(hz,stall,shots){
 const g=arena(12);g.updateWaves=()=>{};
 if(shots){
  T.Save.data.armory={rate:10};g.cardLv.rapid=5;g.recompute();
  foe(g,'grunt',540,650);g.updateEnemies=()=>{};g.fireCd=0;
 }else{
  g.applyCard('royalGuard');g.applyCard('ally',275);
  for(const [x,type] of [[190,'icewitch'],[400,'wench'],[540,'archer'],[820,'runner']])foe(g,type,x,500);
  g.startWave();const schedule=g.spawnList;g.spawnList=[];
  g.updateWaves=()=>{g.spawnClock+=1/60;while(schedule.length&&schedule[0].t<=g.spawnClock)g.spawn(schedule.shift().type)};
 }
 const trace=[],volley=g.volley.bind(g);
 g.volley=(...args)=>{trace.push([g.t,args[2].type,g.heroHp,g.wallHp]);if(!shots)return volley(...args)};
 for(let second=0;second<(shots?30:12);second++){
  if(!shots)g.heroTargetX=[540,820,190,400][second%4];
  if(stall&&second===3){g.frame(500);g.run(hz/2,hz)}
  else g.run(hz,hz);
  for(let j=0;j<hz;j++)k.ctx.Math.random();
 }
 if(shots)assert(Math.abs(trace.length-g.st.rate*30)<=1.01,'rate '+g.st.rate+' shots '+trace.length);
 return JSON.stringify({trace,elapsed:g.t,hp:g.heroHp,wall:g.wallHp,enemies:g.enemies.map(e=>[e.type,e.x,e.y,e.hp]),coins:g.runGold,combat:g.combatRandom(),wave:g.waveRandom(),reward:g.rewardRandom()});
}
for(let shots of [true,false]){
 const reference=sim(60,false,shots);
 for(const hz of [30,60,120])for(const stall of [true,false])assert.equal(sim(hz,stall,shots),reference);
 console.log('PASS GW-03 30/60/120 Hz, 500ms stalls, '+(shots?JSON.parse(reference).trace.length+' max-rate volleys in 30s':'identical mixed-battle shots, HP, positions and RNG'));
}
function duel(x,hz){
 const g=arena(11);g.applyCard('royalGuard');
 g.updateHero=g.updateWaves=()=>{};
 const guard=g.royalGuards[0],runner=foe(g,'runner',x,g.wallTop+22);g.arrive(runner);
 for(let i=0;i<25*hz&&guard.hp>0&&!runner.dead;i++)g.run(1,hz);
 return [guard.hp,runner.hp,runner.dead];
}
let wins=0;
for(let x=90;x<=990;x+=30){
 const ref=duel(x,60);wins+=Number(ref[2]);
 for(let hz of [30,120])assert.deepEqual(duel(x,hz),ref);
}
console.log('PASS GW-03, 31 guard duels per refresh rate, '+wins+' wins at each rate.');
{
 const g=arena(11),boss=foe(g,'empress',540,350);
 g.cardLv.frost=1;g.recompute();
 const hit=()=>{g.frostHits=3;g.applyDirectArrowEffects(boss,{},540,350)};
 hit();assert(boss.evoStagger>0&&boss.frozenHitT>0);
 for(let n=0;n<30;n++)g.updateEnemies(1/60);
 assert.equal(boss.evoStagger,0);assert.equal(boss.frozenHitT,0);
 hit();assert(boss.frozenHitT>0);assert.equal(boss.evoStagger,0);
 for(let n=0;n<60;n++)g.updateEnemies(1/60);
 hit();assert(boss.evoStagger>0);
}
{
 const [g,e]=shotScene('cupid');g.addAlly(275);g.run(25);
 const a=g.allies[0];assert(g.defenderAlive(a));
 g.loveArrow(e);g.removeAlly(a,'test',true);g.run(2);
 assert.equal(g.battleFlights.size,0);assert(!(g.heroCharmT>0));
}
{
 const [g,e]=shotScene('temptress');g.addAlly(275);g.run(25);
 const a=g.allies[0];assert(g.defenderAlive(a));
 g.lure(e);g.run(30);assert(a.lured);g.releaseAlly(a);g.run(120);
 assert(!a.lured&&!a.walking&&!a.returning);assert.equal(a.s.x,a.x);assert(Math.abs(a.s.y-a.baseY)<=2);
}
console.log('PASS boss freeze recovery, cancelled tracking shot, rescue during lure.');
