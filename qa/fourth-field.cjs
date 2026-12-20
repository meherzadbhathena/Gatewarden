// B03 and B04. Run with node qa/fourth-field.cjs or under qa/run.cjs.
'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
process.chdir(__dirname);
if (!fs.existsSync('game.txt')) {
 const source=['systems','phaser-platform','game'].map(x=>fs.readFileSync('../'+x+'.js','utf8')).join('\n');
 fs.writeFileSync('game.txt',source.replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset'),{flag:'wx'});
 process.on('exit',()=>fs.unlinkSync('game.txt'));
}
const K=require('./audit-core.cjs').context(),{scene}=require('./audit-scenes.cjs'),{C,T}=K;
const close=(x,y)=>assert(Math.abs(x-y)<1e-5,x+' != '+y);
function arena(hz,ruler='queen'){
 T.Save.reset();Object.assign(T.Save.data,{unlocked:17,seenTutorial:true});
 const init=C.GameScene.prototype.init;
 C.GameScene.prototype.init=function(data){return init.call(this,{...data,seed:5})};
 const {g,tick}=scene(K,{stage:6,ruler});C.GameScene.prototype.init=init;
 g.modal=null;g.pendingPicks=0;g.setBattlePaused(false);
 g.prepareTierArt=()=>{};g.startWave();g.spawnList=[];
 g.heroAnim=T.sheets[g.heroTex()];g.hero.displayHeight=g.heroAnim.fh;
 let frame=0;
 g.run=n=>{while(n-->0){tick(1/hz);g.update(++frame*1000/hz,1000/hz)}};
 g.foe=(type,x,y)=>{g.spawn(type,{x,y});return g.enemies.at(-1)};
 return g;
}
// Stage 7, both approaches. A caught Amazon remains pinned even when a
// second trap prolongs the hold or pursuit began before the first trap.
for(const hz of [30,60,120])for(const left of [true,false])for(const early of [true,false]){
 const g=arena(hz);
 g.hero.x=g.heroTargetX=left?970:110;
 assert(g.buildTower()); if(!left)assert(g.buildTower());
 const tower=g.towers.at(-1);
 const e=g.foe('brute',left?430:650,early?652:674);
 if(!early){g.run(hz/30);assert.equal(e.siegeT,tower);}
 const triggerX=e.x;
 assert(g.placeTrap(triggerX,early?700:e.y));g.run(hz/15);assert(e.trapT>0);
 const lane=e.x;assert(Math.abs(triggerX-lane)<1);
 let held=0;
 const sample=()=>{
  g.run(1);assert(!e.dead);
  if(e.trapT>0){
   close(e.x,lane);
   if(early)assert(!e.siegeT);else assert.equal(e.siegeT,tower);
   held++;
  }
 };
 for(let i=0;i<hz/2;i++)sample();
 const prior=e.trapT;assert(prior>0);
 const before=[e.x,e.y,e.trapT,g.t];
 g.setBattlePaused(true);g.run(hz/2);assert.deepEqual([e.x,e.y,e.trapT,g.t],before);
 g.setBattlePaused(false);
 assert(g.placeTrap(lane,e.y));sample();sample();assert(e.trapT>prior);
 for(let i=0;i<hz*2&&e.trapT>0;i++)sample();
 assert(e.trapT<=0);assert(held>=1.77*hz);
 g.run(hz/2);
 assert.equal(e.siegeT,tower);assert(Math.abs(e.x-tower.x)<65);
}
console.log('B03 · Both tower sites stay clear of trapped approaches. Prior pursuit pauses, a second trap extends the hold and steering resumes after release at 30/60/120 Hz.');

// Recreate a live climb, the trip and each Market hire with their actual clocks.
for(const ruler of ['king','queen'])for(const purchase of [65,78]){
 const g=arena(60,ruler);g.hero.x=g.heroTargetX=305;
 const e=g.foe('runner',200,1355);
 g.runGold=100;g.run(30);g.dropCoins(305,480,5);g.sendRulerForCoins(g.fieldCoins[0]);g.run(purchase-30);
 assert.equal(e.state,'climb');
 assert(g.buyMarketItem(g.marketItems().find(m=>m.id==='archer')));
 const a=g.allies[0];
 let attacks=0,wait=0;
 for(let i=purchase;i<195;i++){
   const old=e.state;g.run(1);assert(g.heroOut);
   if(g.onBattlement(e)&&a.joining){
     assert.equal(e.state,'infiltrate');assert(!e.defenderTarget);wait++;
   }
   if(e.state==='dagger'){
     assert.equal(e.defenderTarget,a);if(old!=='dagger')attacks++;
   }
 }
 assert.equal(wait>0,purchase===78);
 assert.equal(attacks,1);assert.equal(a.maxHp-a.hp,purchase===65?12:6);
 assert.equal(g.heroHp,g.heroMaxHp);
}
// Losing a target mid-swing must clear its nearly-expired timer. No free
// stab against the next eligible defender, even if they stand in reach.
for(const alternative of ['none','archer','guard']){
 const g=arena(60);
 g.hero.x=g.heroTargetX=540;
 const rogue=g.foe('runner',428,g.heroBaseY);
 Object.assign(rogue,{state:'dagger',defenderTarget:g.hero,daggerDir:1,atkT:.001});
 const tick=()=>g.updateInfiltrator(rogue,1/60,1);
 g.dropCoins(540,500,5);g.sendRulerForCoins(g.fieldCoins[0]);
 assert.equal(g.chooseDefender(540),g.hero); // Field-capable shooters are unaffected.
 tick();assert(!rogue.defenderTarget);assert.equal(rogue.state,'infiltrate');
 const x=rogue.x;
 for(let i=0;i<50;i++){tick();assert(!rogue.defenderTarget);close(rogue.x,x);}
 let who;
 if(alternative==='archer'){
   g.addAlly(450);who=g.allies[0];
   tick();assert(!rogue.defenderTarget);
   who.joining=false;who.returning=true;tick();assert(!rogue.defenderTarget);
   who.returning=false;
 }else if(alternative==='guard'){
   g.addRoyalGuard();who=g.royalGuards[0];who.target=rogue;
 }else{
   g.updateHeroOut(1/60);assert(g.recallRuler());tick();assert(!rogue.defenderTarget);
   for(let i=0;i<20&&g.heroOut;i++)g.updateHeroOut(1/60);
   assert(!g.heroOut);who=g.hero;
 }
 tick();assert.equal(rogue.defenderTarget,who);assert(rogue.atkT>=.54);
 assert.equal(g.heroHp,g.heroMaxHp);if(who!==g.hero)assert.equal(who.hp,who.maxHp);
}
console.log('B04 · Both recruitment timings select the available archer. Abandoned swings wait, reset and reacquire the next archer, intercepting guard or returning ruler.');
