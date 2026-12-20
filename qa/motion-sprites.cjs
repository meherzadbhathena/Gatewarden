// Render controller regressions. Also runnable from qa/ under the QA runner.
'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const {context}=require('./audit-core.cjs'),{scene}=require('./audit-scenes.cjs');
process.chdir(__dirname);
function stripped(){
  if(fs.existsSync('game.txt'))return context();
  const source=['systems','phaser-platform','game'].map(n=>fs.readFileSync('../'+n+'.js','utf8')).join('\n');
  fs.writeFileSync('game.txt',source.replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset'),{flag:'wx'});
  try{return context()}finally{fs.unlinkSync('game.txt')}
}
const kit=stripped();
function caseFor(tier,type,x=700){
  kit.T.Save.reset();
  Object.assign(kit.T.Save.data,{seenTutorial:true,unlocked:17});
  const {g}=scene(kit,{stage:10});
  g.pendingPicks=0;g.modal=null;g.setBattlePaused(false);g.startWave();
  g.spawnList=[];g.tier=tier;g.runGold=60;
  g.spawn(type,{x,y:920});const e=g.enemies[0];
  e.y=e.stopY;g.arrive(e);
  return {g,e};
}
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
function testClimb(tier,hz,face){
  const {g,e}=caseFor(tier,'runner');
  g.hero.x=e.x+face*220;
  const dt=1/hz,seen=new Set(),grip=e.y;
  g.animateEnemy(e,1,0);
  let i=0;
  while(e.state==='climb'&&i<2*hz){
    const f=Number(e.s.frame.name);
    seen.add(f);
    if(e.climbProgress<=.46)assert.equal(e.s.y,grip);
    if(e.climbProgress>.86)assert.equal(e.s.y,g.heroBaseY);
    assert(Math.abs(e.s.scaleY*432-256)<1);
    assert.equal(e.s.scaleX,e.s.scaleY);
    g.updateEnemies(dt);i++;
  }
  assert.deepEqual([...seen],range(0,7));
  assert(Math.abs(i/hz-1.25)<=dt+1e-8);
  assert.equal(e.state,'infiltrate');
  assert.equal(e.s.y,g.heroBaseY);
  assert.equal(e.s.scaleY,1);
  assert.equal(e.s.frame.name,face===-1?8:0);
}
function testGrab(tier,hz,chill){
  const {g,e}=caseFor(tier,'burglar');
  const dt=1/hz,seen=new Set(),stop=e.y;
  if(chill){e.slowT=3;e.slowMul=.4;}
  g.animateEnemy(e,1,0);
  let i=0;
  for(;i<hz*2;i++){
    const f=Number(e.s.frame.name);
    if(f>=24 && f<=35)break;
    seen.add(f);assert.equal(e.y,stop);g.updateEnemies(dt);
  }
  assert.deepEqual([...seen],[...range(12,19),...range(37,41)]);
  assert.equal(Number(e.s.frame.name),25);
  assert(Math.abs(i/hz-(chill?1.4:.56))<=dt+1e-8);
  assert.equal(e.y,stop);g.updateEnemies(dt);assert(e.y<stop);
}
function testBetweenCasts(tier,type){
  const {g,e}=caseFor(tier,type),rest=e.anim.wallIdle||e.anim.idle;
  const timed=new Set(),shot=type==='archer'?18:e.anim.act[e.anim.release];
  let releases=0,last=-1;
  for(let i=0;i<720;i++){
    g.t+=1/60;g.updateEnemies(1/60);
    const f=Number(e.s.frame.name);
    if(f===shot&&last!==shot)releases++;
    assert(f>=12&&f<(type==='archer'?22:24),type+' '+f);
    if(rest.includes(f))timed.add(f);
    last=f;
  }
  assert(timed.size>=2&&releases>=2,type+' tier '+tier+' releases '+releases);
  assert(!rest.includes(shot));
}
function testDefense(tier,face){
  const {g,e}=caseFor(tier,'runner',275+face*95);
  g.addAlly(275);const a=g.allies[0],dt=1/60;
  a.joining=false;a.s.y=a.baseY;
  Object.assign(e,{state:'dagger',y:g.heroBaseY,hp:999,defenderTarget:a});
  const rear=a.s.texture.key;
  a.s.setFrame(5);
  g.updateAllies(dt);
  assert.equal(a.s.texture.key,rear);
  assert(Number(a.s.frame.name)<5);
  let hits=0;
  const damage=g.damage.bind(g);
  g.damage=(target,...args)=>{assert.equal(target,e);hits++;damage(target,...args);};
  for(let i=1;i<115;i++){
    g.updateAllies(dt);
    if(i>6){
      assert.notEqual(a.s.texture.key,rear);
      assert(Math.abs(a.s.scaleY*226-202)<1);
      assert.equal(a.s.scaleX,a.s.scaleY);
      assert.equal(g.defenderAim(a).y,a.s.y-260*.54);
    }
  }
  assert.equal(hits,1);e.dead=true;
  for(let i=0;i<31;i++)g.updateAllies(dt);
  assert(!a.defense);assert.equal(a.s.texture.key,rear);assert.equal(a.s.scaleX,1);assert.equal(a.s.scaleY,1);
  e.dead=false;
  for(let i=0;i<20;i++)g.updateAllies(dt);
  a.frozenT=1;g.updateAllies(dt);
  assert.equal(a.s.texture.key,rear);assert.equal(a.s.scaleY,1);
}
for(const tier of [1,2,3]){
  for(const type of ['archer','enchantress','temptress','icewitch','cupid'])testBetweenCasts(tier,type);
  for(const hz of [30,60,120]){
    for(const face of [-1,1])testClimb(tier,hz,face);
    for(const slow of [true,false])testGrab(tier,hz,slow);
  }
  for(const face of [-1,1])testDefense(tier,face);
}
console.log('Passed all 57 sprite scenarios: 15 cast cycles, 18 climbs, 18 escapes, 6 archer stance changes.');
