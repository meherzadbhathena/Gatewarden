// Run from qa with the same stripped game.txt used by run.cjs.
'use strict';
const assert=require('node:assert/strict');
const {context}=require('./audit-core.cjs'),{scene,sprite}=require('./audit-scenes.cjs');
const k=context(),{T}=k;
function setup(stage,ruler='queen'){
  T.Save.reset();
  Object.assign(T.Save.data,{ruler,unlocked:17,seenTutorial:true});
  const {g}=scene(k,{stage,ruler});
  g.modal=null;g.pendingPicks=0;g.setBattlePaused(false);g.startWave();g.spawnList=[];
  g.heroAnim=T.sheets[g.heroTex()];g.fireCd=90;
  return g;
}
function actor(type,stage){
  const g=setup(stage);
  g.spawn(type,{x:540,y:650,encounter:true});
  const e=g.enemies[0];
  if(e.challenge)e.challenge.done=true;
  return {g,e};
}
function same(a,b){assert.ok(Math.abs(a-b)<1e-5,a+' != '+b);}
function step(g){
  g.t+=1/60;
  for(const tw of [...g.battleTweens])tw.advance(1000/60);
  g.updateEnemies(1/60);
}
const screens=[.7173333333333334,1,1.278];
for(const ruler of ['king','queen'])for(const aim of ['left','forward','right']){
  const king=ruler==='king',forward=aim==='forward';
  const above=forward?(king?227:233):king?201:aim==='left'?211:207;
  const right=forward?(king?20:31):aim==='left'?(king?-100:-105):(king?100:97);
  let trace;
  for(const zoom of screens){
    const g=setup(0,ruler),h=g.hero;
    g.fieldZoom=zoom;
    // Intentional mismatch. The displayed pose owns the art even in a turn.
    g.queenVisualAim=aim;g.queenReleasedAim=forward?'left':'forward';g.heroVx=490;
    h.setScale(1);h.rotation=0;
    const x=h.x+28,y=h.y-201;
    g.shootArrow(x,y,-1.5,{dmg:1});
    const a=g.arrows.at(-1), path=[];
    for(let n=0;n<12;n++){
      if(n<=1){
        same(a.s.x-h.x,right);same((h.y-a.s.y)*zoom,above);
      }
      path.push([a.x,a.y]);
      g.updateArrows(1/60);
    }
    same(a.x,a.s.x);same(a.y,a.s.y);
    if(trace)assert.deepEqual(path,trace);else trace=path;
  }
}
for(const z of screens){
  const g=setup(0);g.fieldZoom=z;
  const bow=sprite(270,1456);
  g.shootArrow(270,1242,-Math.PI/2,{bowSprite:bow,bowHeight:214,ally:true,dmg:1});
  g.updateArrows(1/60);same((bow.y-g.arrows.at(-1).s.y)*z,214);
}
console.log('A04  Both rulers, all three directions, allied grip and invariant collision paths on three field projections');
for(const mul of [1,.6,.5,.4])for(const hd of [false,true]){
  const {g,e}=actor('succubus',16);
  const c=e.anim.bossClips.c;
  if(hd)e.anim={...e.anim,step:.035,bossClips:{...e.anim.bossClips,c:{...c,frames:c.frames.flatMap(i=>[i,i+80])}}};
  e.swoopT=0;e.slowT=4;e.slowMul=mul;
  let protectedTicks=0;
  for(let i=0;i<65;i++){
    if(i===11)e.pendingSignal='hit';
    step(g);
    const frame=Number(e.s.frame.name)%80;
    assert.equal(!!e.airborne,i>=13&&i<=46);
    assert.equal(frame>=39&&frame<=46,!!e.airborne);
    if(e.airborne)protectedTicks++;
    if(i===13)assert.equal(frame,39);
    if(i===47)assert.equal(frame,47);
  }
  assert.equal(protectedTicks,34);
}
console.log('A06  Flight pose matches every immunity tick with and without Frost, compact and HD');
{
  const {g,e}=actor('usurper',12);
  e.y=e.stopY;g.arrive(e);
  let overlapping=false,expired=false;
  for(let i=0;i<490;i++){
    if(i===162)e.hp=e.maxHp*.69;
    step(g);
    let rings=0;const graphics=sprite();
    graphics.strokeEllipse=()=>{rings++;return graphics};
    g.drawBossState(graphics,e);
    assert.equal(rings>0,e.shieldUpT>0);
    if(e.bossClip==='a'&&e.shieldUpT>2)overlapping=true;
    if(overlapping&&e.shieldUpT<=0)expired=true;
  }
  assert(overlapping&&expired);
  e.shieldUpT=2;e.hp=e.maxHp*.3;g.usurperPhase(e,1/60);
  assert(!e.shieldUpT&&e.charging);
}
console.log('A07  Aegis remains visible through Command. Timer expiry and charge remove it');
for(const z of screens){
  const {g,e}=actor('succubus',16);
  g.fieldZoom=z;g.bossDrawScale=z<1?.57:1;
  e.s.setScale(1);e.s.rotation=0;e.s.setFrame(30);g.hero.setScale(1);g.hero.rotation=0;
  g.succubusDrain(e);const beam=e.drainStream;
  assert(beam);
  beam.setRotation=a=>{beam.rotation=a;return beam};
  for(const x of [122,490,850]){
    e.s.x+=7;g.hero.x=x;
    g.drawBossState(sprite(),e);
    same(beam.x,x);same((g.hero.y-beam.y)*z,184);
    same(beam.x+beam.displayWidth*Math.cos(beam.rotation),e.s.x+19*g.bossDrawScale);
    same(beam.y*z+beam.displayWidth*Math.sin(beam.rotation),e.s.y*z-306*g.bossDrawScale);
  }
  for(let i=0;i<60;i++)for(const tw of [...g.battleTweens])tw.advance(1000/60);
  assert(!beam.scene&&!e.drainStream);
}
console.log('A13  Beam follows two moving endpoints at native sprite scale and cleans up on time');
for(const mul of [1,.6,.5,.4])for(const hd of [false,true]){
  const {g,e}=actor('wench',15);
  if(hd)e.anim={...e.anim,step:.035,act:e.anim.act.flatMap(i=>[i,i+48]),release:12};
  e.y=e.stopY;g.arrive(e);e.slowT=4;e.slowMul=mul;
  let mug,release,painted=0,launch;
  const add=g.add;g.add=new Proxy(add,{get(target,name){
    if(name!=='image')return target[name];
    return (x,y,key,frame)=>{
      const art=sprite(x,y,key,frame);
      if(key==='gw-ale-mug'){assert(!mug);mug=art}
      return art;
    };
  }});
  for(let i=0;i<84;i++){
    step(g);
    const hasPaintedMug=Number(e.s.frame.name)===18;
    if(hasPaintedMug){painted++;release??=i;assert(!mug)}
    if(mug){launch??=i;assert(!hasPaintedMug)}
  }
  assert.equal(painted,5);assert.equal(launch-release,5);
  let remaining=.35, expected=4;
  while(remaining>0){remaining-=(1/60)*mul; expected++}
  assert.equal(launch,expected);
}
console.log('A14  One mug at a time and unchanged release delay in eight throwing scenarios');
for(const z of screens)for(const tower of [false,true]){
  const {g,e}=actor('archer',3);g.fieldZoom=z;
  let projectile;
  g.add={image:(x,y,key)=>projectile=sprite(x,y,key),ellipse:sprite};
  if(tower)g.shootTower(e,{x:780,y:1370});else g.fireHuntressBolt(e);
  assert.equal(projectile.texture.key,'gw-huntress-bolt');
  same((e.y-projectile.y)*z,e.anim.bow[1]);
}
console.log('A34  Tower and defender shots keep the Huntress bolt at a consistent height');
