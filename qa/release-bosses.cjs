// Run with the stripped runtime created by qa/run.cjs.
'use strict';
const assert=require('node:assert/strict');
const {EventEmitter}=require('node:events');
const {context}=require('./audit-core.cjs');
const {scene}=require('./audit-scenes.cjs');
const dt=1/60;
function arena(stage,wave,trial=false){
  const kit=context(),{T,C}=kit;
  Object.assign(T.Save.data,{unlocked:17,seenTutorial:true,stars:trial?{[stage-1]:1}:{}});
  if(trial){
    const init=C.GameScene.prototype.init;
    C.GameScene.prototype.init=function(data){init.call(this,{...data,trial:true});};
  }
  const {g,tick}=scene(kit,{stage:stage-1,mode:wave?'endless':'campaign'});
  assert.equal(g.crownTrial,trial);
  g.modal=null;g.pendingPicks=0;g.setBattlePaused(false);
  g.wave=(wave||g.stage.waves)-1;
  g.prepareTierArt=()=>{};g.settleBattle=()=>{};
  g.startWave();g.spawnList=[];g.heroAnim=T.sheets[g.heroTex()];
  function foe(type,x=540,y=680){
    g.spawn(type,{x,y,encounter:!!C.ENEMIES[type].boss});
    return g.enemies.at(-1);
  }
  function step(){tick(dt);g.stepBattle(dt);}
  function enemyTick(){g.t+=dt;g.updateEnemies(dt);}
  return {kit,g,foe,step,enemyTick,label:e=>C.battleBossSummary(e).label};
}

// Keyboard release must brake in practice, even during the swoop.
for(const key of ['LEFT','A','RIGHT','D'])for(const ticks of [5,8,15,50]){
  const {g:practice}=arena(17,null,true);
  const {g,foe,step}=arena(17,null,true);
  practice.input=new EventEmitter();practice.input.keyboard=new EventEmitter();
  practice.events=new EventEmitter();practice.keyboardControls={live:{}};
  delete practice.showBossIntro;
  practice.showBossIntro(()=>{});
  const q=foe('succubus').challenge,hp=g.heroHp,wall=g.wallHp;
  const keys=g.moveKeys=practice.moveKeys={[key]:{isDown:true}};
  const state=practice.drainPractice;
  const frame=i=>practice.events.emit('update',i*1000*dt,1000*dt);
  const held=ticks>=8;
  for(let i=1;i<=350&&!q.done;i++){
    keys[key].isDown=i<=ticks;
    step();frame(i);
    assert.equal(state.x,g.hero.x);
    assert.equal(state.v,g.heroVx);
    if(i>ticks)assert.equal(state.v,0);
    assert.equal(state.success,q.done&&held);
  }
  assert.equal(g.bossEvents[0].outcome,held?'interrupted':'released');
  assert.equal(state.success,held);
  assert.equal(hp-g.heroHp,held?0:8);
  assert.equal(Math.round(wall-g.wallHp),held?0:63);
  if(!held){
    keys[key].isDown=true;
    for(let i=351;i<=450&&!state.success;i++)frame(i);
    assert(state.success,'short taps can be corrected in the same lesson');
  }
  assert.equal(practice.t,0);assert.equal(practice.hero.x,540);
  practice.dismissIntro();
  assert.equal(practice.events.listenerCount('update'),0);
}
console.log('D07 · All four movement keys brake on release. Practice matches the fight for 5, 8, 15 and 50 ticks.');

// Controlled spawns nudge the boss into a left tower approach before takeoff.
for(const early of [false,true]){
  const {g,foe,step}=arena(17);
  assert(g.buildTower());
  const tower=g.towers[0],boss=early?foe('succubus',410,652):foe('succubus');
  if(early){
    for(let i=0;i<3;i++)g.applyCard('frost');
    g.applyDirectArrowEffects(boss,{},boss.x,boss.y);
  }
  if(!early)for(let i=0;i<3;i++)foe('grunt',551+15*i,675);
  let targeted=false,flew=false,landed=false;
  for(let i=0;i<170;i++){
    const prior=boss.y;
    step();
    if(!flew&&boss.siegeT===tower)targeted=true;
    if(boss.airborne){
      flew=true;assert.equal(boss.siegeT,null);assert.equal(boss.siegeSide,null);
    }else if(flew)landed=true;
    assert(boss.y>=prior,'swoop must never pull the boss backward');
  }
  assert(targeted&&flew&&landed);
  if(early){
    assert.equal(boss.siegeT,tower);assert(tower.hp<tower.maxHp);
  }else{
    assert(boss.y>tower.y);assert(!boss.siegeT);
  }
}
console.log('D13 · Swooping drops the old siege slot and landing checks the remaining distance.');

{
  const {g,foe,enemyTick,label}=arena(13);
  const boss=foe('usurper');
  for(let i=0;i<210&&!boss.challenge.done;i++)enemyTick();
  g.damage(boss,Math.ceil(boss.maxHp*.7));
  enemyTick();
  assert.match(label(boss),/Charging/);
  for(let i=0;i<1200&&boss.state!=='attack';i++)enemyTick();
  assert.equal(boss.state,'attack');
  const wall=g.wallHp;
  for(let i=0;i<90;i++){
    assert.match(label(boss),/Attacking/);
    assert.doesNotMatch(label(boss),/Charging/);
    enemyTick();
  }
  assert(g.wallHp<wall);
}
console.log('D14 · The Usurper switches from Charging to Attacking at the wall.');

for(const accepted of [false,true]){
  const {g,foe,label}=arena(1,5);
  if(accepted)g.bountyWave=5;
  const boss=foe('boss');
  assert.equal(boss.maxHp,accepted?3783:2910);
  for(const [i,name] of ['Conqueror','Battle Rage','Last Stand'].entries()){
    if(i)g.warlordPhase(boss,i+1);
    for(const mode of ['walk','attack','rest']){
      boss.warlord.mode=mode;
      const text=label(boss);
      assert(text.includes(name));
      assert.equal(text.includes('Bounty'),accepted);
      assert.equal(text.includes('Recovering'),mode==='rest'&&i<2);
      assert.equal(text.includes('Exposed'),mode==='rest'&&i===2);
    }
  }
}
console.log('D15 · Bounty coexists with all three Warlord phases and every recovery label.');

function report(kit,g){
  const labels=[];
  function element(){
    return {style:{},classList:{add(){},remove(){}},append(){},remove(){},setAttribute(){},
      querySelector:element,querySelectorAll:()=>[],addEventListener(){},focus(){},
      set textContent(value){labels.push(String(value));}};
  }
  Object.assign(kit.ctx.document,{querySelectorAll:()=>[],body:element(),createElement:element});
  kit.C.GameScene.prototype.showResult.call(g,{win:false});
  return labels.join('\n');
}
for(const sameWave of [true,false]){
  const {g,kit,foe,enemyTick}=arena(1,5);
  const boss=foe('boss');
  for(let i=0;i<210&&!boss.challenge.done;i++)enemyTick();
  assert.equal(g.bossEvents[0].outcome,'released');
  if(!sameWave){
    for(const enemy of g.enemies)g.killEnemy(enemy);
    g.updateWaves(dt);
    g.startWave();g.spawnList=[];
    assert.equal(g.wave,6);
  }
  g.wallHp=1;foe('grunt',450,1280);
  for(let i=0;i<180&&!g.over;i++)enemyTick();
  assert(g.over);
  const summary=report(kit,g);
  assert.match(summary,/Gate breached · Bandit Belle/);
  assert.equal(summary.includes('Counter missed'),sameWave);
  assert.equal(summary.includes('Warlord Queen'),sameWave);
}
console.log('D26 · Only a missed opening from the defeat wave appears with the breach.');
