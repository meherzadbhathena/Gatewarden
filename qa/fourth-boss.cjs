'use strict';
// B02, B06. Run from any directory with node qa/fourth-boss.cjs.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {context}=require('./audit-core.cjs'),{scene}=require('./audit-scenes.cjs');
function kit(){
  const read=fs.readFileSync;
  const source=['systems','phaser-platform','game'].map(n=>read(path.join(__dirname,'..',n+'.js'),'utf8')).join('\n')
    .replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset');
  try{fs.readFileSync=(p,...a)=>p==='game.txt'?source:read(p,...a);return context();}
  finally{fs.readFileSync=read;}
}
const K=kit(),dt=1/60;
function arena(type,tier=3){
  K.T.Save.reset();Object.assign(K.T.Save.data,{unlocked:17,seenTutorial:true});
  const {g,tick}=scene(K,{stage:({vampire:8,usurper:13,pirate:10})[type]-1});
  g.modal=null;g.pendingPicks=0;g.setBattlePaused(false);g.startWave();
  g.spawnList=[{t:999,type:'grunt'}];g.fireCd=999;g.markPending=false;
  g.waveRandom=g.combatRandom=()=>.5;g.tier=tier;
  g.spawn(type,{x:540,y:680,encounter:true});
  const e=g.enemies.at(-1),q=e.challenge;
  function step(){tick(dt);g.stepBattle(dt);}
  return {g,e,q,step};
}
const hit=(g,e)=>g.damage(e,12,{arrow:true,source:'ruler'});
function freeze(g,e){
  g.applyCard('frost');g.frostHits=3;g.applyDirectArrowEffects(e,{frost:1},e.x,e.y);
  assert(e.evoStagger>0);
}
for(const type of ['vampire','usurper'])for(const moment of ['none','first','final','phase'])for(const sameTick of [false,true]){
  const {g,e,q,step}=arena(type);
  for(let n=0;n<50;n++)step();
  if(type==='usurper'){
    hit(g,e);hit(g,e);
    g.damage(e,12,{arrow:true,source:'archer'});
    g.damage(e,12,{blast:true,source:'ruler'});
    assert.equal(q.hits,2);
  }
  if(moment==='first'||moment==='final')freeze(g,e);
  if(moment==='phase')e.bossLockT=.35;
  if(moment==='final')while(e.evoStagger>dt)step();
  const before=q.left;
  if(moment!=='none'){
    g.updateBossChallenge(e,dt);
    assert.equal(q.left,before);
    if(type==='usurper')assert.match(g.bossAlertText,/2\/3/);
    assert(!q.done);
  }
  if(type==='vampire'){
    g.damage(q.link,3000,{arrow:true,source:'ruler'});assert(q.link.dead);
  }else {
    hit(g,e);assert.equal(q.hits,3);
  }
  if(!sameTick)step();
  assert.equal(g.damage(e,100,{blast:true,source:'ruler'}),100);
  assert.equal(q.left,before);
  assert(q.done);assert.equal(q.event.outcome,'interrupted');
  assert.match(g.bossAlertText,/Interrupted/);
  const end=q.event.end;
  for(let i=0;i<15;i++)step();
  assert.equal(q.event.end,end);assert.equal(g.bossEvents.length,1);
}
{
  const {g,e,q,step}=arena('usurper');
  e.shieldHp=500;
  step();freeze(g,e);
  hit(g,e);hit(g,e);hit(g,e);step();
  assert.equal(e.hp,e.maxHp);assert(e.shieldHp>0);assert.equal(q.hits,3);
  assert.equal(q.event.outcome,'interrupted');
}
{
  const {g,e,q,step}=arena('pirate'),m=q.marks[0];
  g.hero.x=g.heroTargetX=m.x;
  step();const age=m.age,time=q.left;
  freeze(g,e);
  for(let i=0;i<10;i++)step();
  assert.equal(m.age,age);assert.equal(q.left,time);assert(!q.done);
}
console.log('B02 · Verified both objectives on the first and final Frost ticks, during phase locks and in the same volley. Blocked direct shots count. Timed holds remain paused.');

let count=0;
for(const tier of [1,2,3])for(const variation of ['normal','slow','frost','hit','reduced','lethal','counter']){
  const {g,e,q,step}=arena('vampire',tier),b=e.anim.bossClips.b;
  assert(e.anim.url.includes('vampire_'+tier+'_'));
  g.reducedEffects=variation==='reduced';
  e.hp=Math.floor(e.maxHp*.8);
  if(variation==='lethal')g.heroHp=4;
  const hero=g.heroHp,seen=new Set(),releases=[];
  const hurt=g.hurtDefender.bind(g),heal=g.heal.bind(g);
  g.hurtDefender=(a,n,o)=>{
    if(o?.kind==='drain')releases.push(['hit',+e.s.frame.name,n]);
    return hurt(a,n,o);
  };
  g.heal=(a,n)=>{if(a===e)releases.push(['heal',+e.s.frame.name,n]);return heal(a,n)};
  let age=0,hp,cast=false;
  while(!q.done&&age<420){
    if(age===175){
      if(variation==='frost')freeze(g,e);
      if(variation==='hit')g.damage(e,e.maxHp*.18,{blast:true,source:'ruler'});
      if(variation==='slow'){e.slowMul=.4;e.slowT=3;}
    }
    if(!cast&&q.left<=dt){
      hp=e.hp;cast=true;
      if(variation==='counter')g.damage(q.link,3000,{arrow:true,source:'ruler'});
    }
    step();age++;
    if(b.frames.includes(+e.s.frame.name))seen.add(+e.s.frame.name);
    if(!q.done){assert.equal(g.heroHp,hero);assert(!releases.length);}
  }
  assert(cast&&q.done);
  if(variation==='counter'){
    assert.equal(q.event.outcome,'interrupted');assert.equal(g.heroHp,hero);assert.equal(e.hp,hp);
    assert(!seen.has(b.frames[b.release]));assert(!releases.length);
    for(let i=0;i<18;i++)step();assert(!releases.length);
    continue;
  }
  assert.equal(q.event.outcome,'released');
  assert.equal(+e.s.frame.name,b.frames[b.release]);assert.equal(g.heroHp,Math.max(0,hero-6));
  assert.deepEqual(releases[0],['hit',b.frames[b.release],6]);
  if(variation==='lethal'){assert(g.over);assert.equal(releases.length,1);continue}
  assert.deepEqual(releases[1],['heal',b.frames[b.release],e.maxHp*.045]);
  assert.equal(e.hp,hp+Math.round(e.maxHp*.045));
  for(let i=0;i<76;i++){
    step();if(b.frames.includes(+e.s.frame.name))seen.add(+e.s.frame.name);
  }
  assert.deepEqual([...seen],[...b.frames],variation+' missing drain cells');
  assert.equal(releases.length,2);count++;
}
console.log('B06 · '+count+' complete drain sequences across all tiers. Release-cell damage and healing, lethal freezes and last-tick bat kills checked.');
