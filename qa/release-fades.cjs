'use strict';
// D27. Standalone: node qa/release-fades.cjs. The fixture replaces the DOM,
// file storage and Phaser timer. Combat and the presentation update are real.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {context}=require('./audit-core.cjs'),{scene}=require('./audit-scenes.cjs');
function kit(){
  const read=fs.readFileSync;
  const source=['systems','phaser-platform','game'].map(n=>read(path.join(__dirname,'..',n+'.js'),'utf8')).join('\n')
    .replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset');
  try{fs.readFileSync=(p,...a)=>p==='game.txt'?source:read(p,...a);return context();}
  finally{fs.readFileSync=read;}
}
const K=kit(),frame=1000/60;
function wave(final=true){
  Object.assign(K.T.Save.data,{seenTutorial:true,unlocked:17});
  const {g}=scene(K,{stage:1});
  g.modal=null;g.pendingPicks=0;g.setBattlePaused(false);g.startWave();g.spawnList=[];
  g.wave=g.stage.waves-(final?0:1);
  delete g.renderBattleFrame;delete g.rememberBattleWear;delete g.updateBattleWearArt;
  g.drawConditionArt=()=>{};
  const record={wins:0,delay:0,shown:0};
  g.settleBattle=(kind,done)=>{assert.equal(kind,'victory');record.wins++;done({win:true});};
  const delay=g.time.delayedCall;
  g.time.delayedCall=(ms,fn)=>{
    if(!g.over)return delay(ms,fn);
    record.delay=ms;record.reveal=fn;
  };
  g.showResult=()=>record.shown++;
  let t=0;
  const step=(ms=frame)=>g.update(t+=ms,ms);
  function spawn(type,x){
    g.spawn(type,{x,y:880});
    const enemy=g.enemies.at(-1),s=enemy.s;
    s.setAlpha=n=>{s.alpha=n;return s;};
    enemy.battleWear=1;
    return enemy;
  }
  return {g,record,step,spawn};
}
const totals=g=>[g.t,g.activeSeconds,g.kills,g.runGold,g.goldRemainder,g.fieldCoins.length,g.xp,g.heroHp,g.wallHp];
for(const final of [false,true]){
  const {g,step,spawn,record}=wave(final);
  const a=spawn('runner',460),b=spawn('runner',700);
  g.killEnemy(a);for(let i=0;i<15;i++)step();
  g.killEnemy(b);
  // A gameplay timer due just after landing must never fire on the victory clock.
  let fired=0;
  const gameplay=g.battleTween({duration:700,onComplete:()=>fired++},true);
  for(let i=0;i<38;i++)step();
  assert.equal(g.over,final);assert.equal(g.battleFlights.size,0);
  assert(Math.abs(a.s.alpha-.48484848)<1e-6);assert.equal(b.s.alpha,1);
  if(final){
    assert.equal(record.delay,900);
    const before=totals(g),value=gameplay.getValue(),alpha=a.s.alpha;
    K.ctx.document.hidden=true;step(400);K.ctx.document.hidden=false;
    assert.equal(a.s.alpha,alpha);
    step(50);assert(a.s.alpha>0&&a.s.alpha<alpha);
    step(100);assert(!a.s.scene&&b.s.scene);
    step(100);assert(b.s.alpha>0&&b.s.alpha<1);
    step(649);assert.equal(record.shown,0);
    assert.equal(fired,0);assert.equal(gameplay.getValue(),value);assert.deepEqual(totals(g),before);
    assert.equal(record.wins,1);record.reveal();assert.equal(record.shown,1);
  }else{
    g.setBattlePaused(true);const alpha=a.s.alpha;step(300);
    assert.equal(a.s.alpha,alpha);g.setBattlePaused(false);
    for(let i=0;i<33;i++)step();
    assert.equal(fired,1);assert.equal(record.wins,0);
  }
  for(const {s} of [a,b]){
    assert(!s.scene&&!g.wearActors.has(s));assert.equal(s.alpha,0);
  }
}
for(const type of ['grunt','boss','vampire','usurper','succubus']){
  const {g,step,spawn,record}=wave();
  const e=spawn(type,540);g.killEnemy(e);
  const fall=[...g.battleFlights].at(-1);
  for(let i=0;i<180&&!g.over;i++)step();
  assert(g.over&&record.wins===1&&record.delay===900,type+' victory timing');
  const before=totals(g);
  for(let i=0;i<53;i++)step();
  assert(!e.s.scene&&!g.wearActors.has(e.s)&&!g.battleTweens.has(fall),type+' cleanup before report');
  assert.equal(g.warlordDefeats,0);assert.deepEqual(totals(g),before);
}
console.log('D27 passed. Two staggered Rogues, ordinary pause, hidden frame, visible victory clock, four boss falls, wear cleanup and frozen gameplay.');
