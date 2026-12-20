// Run against the stripped runtime created by qa/run.cjs.
'use strict';
const assert=require('node:assert/strict');
const {EventEmitter}=require('node:events');
const {context}=require('./audit-core.cjs');
const {scene,sprite}=require('./audit-scenes.cjs');
const dt=1/60;
function arena(stage,mode='campaign',wave){
  const kit=context();
  Object.assign(kit.T.Save.data,{unlocked:17,seenTutorial:true});
  const {g,tick}=scene(kit,{stage:stage-1,mode});
  g.modal=null;g.pendingPicks=0;g.setBattlePaused(false);
  g.wave=(wave??g.stage?.waves??1)-1;
  g.prepareTierArt=()=>{};g.settleBattle=()=>{};
  g.startWave();g.spawnList=[];g.heroAnim=kit.T.sheets[g.heroTex()];
  function foe(type,x=540,y=680,encounter=false){
    g.spawn(type,{x,y,encounter});
    return g.enemies.at(-1);
  }
  function step(){tick(dt);g.stepBattle(dt);}
  function enemyTick(){g.t+=dt;g.updateEnemies(dt);}
  return {kit,g,foe,step,enemyTick};
}

function rehearsal(key){
  const {g}=arena(17);
  delete g.showBossIntro;g.crownTrial=true;
  g.input=new EventEmitter();g.input.keyboard=new EventEmitter();
  g.events=new EventEmitter();g.keyboardControls={live:{}};
  g.showBossIntro(()=>{});
  g.moveKeys={[key]:{isDown:true}};
  return {g,advance:i=>g.events.emit('update',i*1000/60,1000/60)};
}
function drag(g,x){
  g.drag={sx:540,sy:880,hx:g.heroTargetX,moved:false,slop:20};
  g.applyDrag({x:540+(x-g.heroTargetX)/1.15,y:880});
  g.drag=null;
}
for(const key of ['LEFT','D']){
  const {g:practice,advance}=rehearsal(key);
  const {g,foe,step}=arena(17);g.crownTrial=true;
  const e=foe('succubus',540,680,true),q=e.challenge,hp=g.heroHp;
  g.moveKeys={[key]:{isDown:true}};
  let pausedTicks=0;
  for(let i=1;i<=180&&!q.done;i++){
    const age=q.breakAge||0;
    step();advance(i);
    const state=practice.drainPractice;
    assert.equal(state.x,g.hero.x);
    assert.equal(state.age,q.breakAge);
    assert.equal(state.success,q.done);
    assert.equal(state.holdPaused,q.holdPaused);
    if(q.holdPaused){
      pausedTicks++;
      assert.equal(q.breakAge,age);
      assert.match(g.bossAlertText,/paused/i);
      assert.equal(practice.keyboardControls.live.textContent,g.bossAlertText);
    }
    if(i===45)assert(q.holdPaused&&!state.success&&q.breakAge<.75);
  }
  assert(pausedTicks>45&&q.done);
  assert.equal(q.breakAge,.75);
  assert.equal(g.bossEvents[0].outcome,'interrupted');
  assert.match(g.bossAlertText,/return and fire/i);
  assert.equal(practice.keyboardControls.live.textContent,g.bossAlertText);
  g.moveKeys[key].isDown=false;
  drag(g,540);
  for(let i=0;i<60;i++)step();
  assert.equal(g.heroHp,hp);assert.equal(g.hero.x,540);
  practice.dismissIntro();assert.equal(practice.input.keyboard.listenerCount('keydown-'+key),0);
}
{
  const {g,foe,enemyTick}=arena(17);
  const e=foe('succubus',540,680,true),hp=g.heroHp;
  for(let i=1;i<320&&!e.challenge.done;i++){
    g.hero.x=i<=45?192:540;
    enemyTick();
    if(i===45)assert(e.airborne&&e.challenge.breakAge<.75);
    if(i===46)assert.equal(e.challenge.breakAge,0);
  }
  assert.equal(g.bossEvents[0].outcome,'released');assert.equal(hp-g.heroHp,8);
}
console.log('W11 · Left and right rehearsals follow each live movement, pause and safe return tick. An early return still costs 8 HP.');

for(const positions of [[755,1100],[1100,755],[1100]]){
  const {g,foe,enemyTick}=arena(17),e=foe('succubus',540,680,true);
  for(const y of positions)assert(g.placeBarricade(540,y));
  const first=g.barricades.find(b=>b.y===755),second=g.barricades.find(b=>b.y===1100);
  let cleared=false;
  for(let i=0;i<420;i++){
    enemyTick();
    if(e.airborne){assert.equal(e.blockB,null);cleared||=e.y>795;}
    assert(e.y<=1074);
  }
  if(first)assert(cleared&&first.hp>0&&first.hp<first.maxHp);
  assert.equal(e.blockB,second);assert.equal(e.y,1074);
  assert(second.hp>0&&second.hp<second.maxHp);
}
console.log('W12 · The swoop clears the first barricade and the second stops the boss, in either purchase order.');

for(const shield of [true,false])for(const arrows of [2,3]){
  const {g,foe,enemyTick}=arena(1,'endless',25);
  const e=foe('usurper',540,680,true);
  if(shield)g.castShields(foe('enchantress',720,770));
  g.damage(e,12,{arrow:true,source:'archer'});
  g.damage(e,12,{blast:true,source:'ruler'});
  assert.equal(e.challenge.hits,0);
  const hp=e.hp,ward=e.shieldHp;
  for(let i=0;i<arrows;i++){
    g.volley(540,g.heroBaseY-233,e);
    for(let j=0;j<36;j++)g.updateArrows(dt);
    assert.equal(g.legacy.arrowHits,i+1);assert.equal(e.challenge.hits,i+1);
  }
  assert(shield?e.hp===hp&&e.shieldHp<ward:e.hp<hp);
  for(let i=0;i<210&&!e.challenge.done;i++)enemyTick();
  assert.equal(g.bossEvents[0].outcome,arrows===3?'interrupted':'released');
  assert.equal(g.enemies.filter(o=>o.usurperSummon).length,arrows===3?0:2);
}
console.log('W13 · Three direct ruler arrows stop Orders with and without a shield. Two, ally hits and splash do not.');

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
for(const [stage,boss] of [[5,'boss'],[13,'usurper']])for(const release of [false,true]){
  const {g,kit,foe,enemyTick}=arena(stage);
  const e=foe(boss,540,680,true);
  if(release)for(let i=0;i<210&&!e.challenge.done;i++)enemyTick();
  g.wallHp=1;foe('grunt',450,1280);
  for(let i=0;i<180&&!g.over;i++)enemyTick();
  assert(g.over);assert.equal(g.finalHit,'Bandit Belle');
  assert.equal(g.bossEvents[0].outcome,release?'released':'warning');
  if(!release)assert(e.challenge.left>0);
  const summary=report(kit,g);
  assert.match(summary,/Gate breached · Bandit Belle/);
  assert.equal(summary.includes('Counter missed'),release);
}
console.log('W14 · A breach during either boss warning names Belle. Only a released attack displays a missed counter.');

for(const kind of ['air','ground','shield','mixed']){
  const {g,kit,foe,enemyTick}=arena(17);
  const e=foe('succubus',540,680,true);
  const flying=kind==='air'||kind==='mixed';
  if(flying)for(let i=0;i<90&&!e.airborne;i++)enemyTick();
  if(kind==='shield')e.shieldHp=80;
  const other=kind==='mixed'?foe('grunt',400,735):null;
  const hp=e.hp;
  g.barrageCharge=100;assert(g.castBarrage());
  const calls=[0,0,0];
  ['fxBurst','addImpact','combatShake'].forEach((fn,i)=>g[fn]=()=>calls[i]++);
  for(let i=0;i<10;i++){g.updateBarrage(dt);enemyTick();}
  assert.equal(!!e.airborne,flying);
  assert.equal(g.barrage.visual.some(v=>v.passThrough),flying);
  assert.deepEqual(calls,kind==='air'?[0,0,0]:[1,1,1]);
  assert.equal(hp-e.hp,kind==='ground'?10:0);
  if(kind==='shield')assert.equal(e.shieldHp,70);
  if(other)assert(other.hp<other.maxHp);
  const colors=[];g.impactG=sprite();g.laneG=sprite();
  g.impactG.lineStyle=(_,color)=>{colors.push(color);return g.impactG;};
  kit.C.GameScene.prototype.updateImpactArt.call(g,dt);
  assert.equal(colors.includes(0xace6ff),flying);
}
console.log('W15 · Barrage passes beneath an airborne target. Ground, shield and mixed hits retain one set of impact effects.');

for(const post of [null,950,540]){
  const {g,foe}=arena(16,'campaign',1);
  g.applyCard('royalGuard');
  const guard=g.royalGuards[0];
  g.hero.x=99;g.markPending=true;g.spawnClock=3.1;foe('wench',540,880);
  if(post!==null){g.issueBattleCommand('post');g.selectCommandTarget(post,g.wallTop);}
  for(let i=0;i<25;i++){
    g.tickSiegeMark(dt);
    if(i===0)assert.equal(g.siegeMark.age,0);
    g.updateRoyalGuards(dt);
  }
  assert.equal(guard.mode,post===540?'hold':'patrol');
  assert.equal(g.wardHits,post===540?1:0);
  if(post!==540)assert.equal(g.siegeMark.age,0);
}
console.log('W23 · Patrol and travel to another post earn no intercept. Holding the amber post for 0.4 seconds earns one.');
