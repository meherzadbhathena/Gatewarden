// A01, A03. Run with node qa/third-boss.cjs or as part of qa/run.cjs.
'use strict';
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
const types={vampire:8,pirate:10,empress:12,succubus:17};
function arena(type){
 K.T.Save.reset();Object.assign(K.T.Save.data,{unlocked:17,seenTutorial:true});
 const {g,tick}=scene(K,{stage:types[type]-1});
 g.modal=null;g.pendingPicks=0;g.setBattlePaused(false);g.startWave();
 g.spawnList=[{t:999,type:'grunt'}];g.fireCd=999;g.markPending=false;g.waveRandom=g.combatRandom=()=>.5;
 const step=()=>{tick(dt);g.stepBattle(dt);assert(!g.over)};
 return {g,step};
}
let count=0;
for(const type in types)for(const delay of [1,12,16,17,20,33,null])for(const slow of [false,true]){
 const {g,step}=arena(type);
 g.spawn(type,{x:800,y:800});
 const e=g.enemies.at(-1);e.y=e.stopY;g.arrive(e);
 if(delay===null){
   for(let n=0;e.atkT>dt&&n<120;n++)step();
   assert(e.atkT>0&&e.atkT<=dt);
 }else e.atkT=delay/1000;
 if(slow){e.slowT=3;e.slowMul=.5;}
 const threshold=type==='empress'?.5:.3;
 e.hp=Math.ceil(e.maxHp*threshold)+2;
 g.damage(e,8,{blast:true,source:'ruler'});
 assert(e.hp>0&&e.hp<=e.maxHp*threshold);
 const last=[...e.anim.bossClips.last.frames],seen=new Set();
 let released=0;
 for(let i=1;i<=56;i++){
  const previous=type==='pirate'?e.shots||0:g.wallHp;
  step();
  if(i===1){assert.equal(e.bossLockT,.7);assert.equal(+e.s.frame.name,last[0]);}
  const n=+e.s.frame.name;
  if(last.includes(n))seen.add(n);
  const next=type==='pirate'?e.shots||0:g.wallHp;
  if(previous!==next){
   assert(i>=44&&i<=46,type+' launch at tick '+i);
   const clip=e.anim.bossClips[type==='pirate'?'b':'a'];
   assert.equal(n,clip.frames[clip.release],type+' must show attack on the release tick');
   released++;
  }
 }
 assert.deepEqual([...seen],last);assert.equal(released,1,type+' releases once');count++;
}
console.log('A01 ·',count,'phase changes, all cells in order, normal and slowed, one attack on the matching release frame.');
// An opening, a second power or a frozen hit cannot consume the same-tick signal.
for(const type of ['vampire','empress','succubus']){
 const {g,step}=arena(type);
 g.spawn(type,{x:700,y:520});const e=g.enemies.at(-1);
 const clock={vampire:'batT',empress:'novaT',succubus:'swoopT'}[type];
 e[clock]=.005;e.hp=e.maxHp*.2;
 const seen=new Set();
 for(let i=1;i<=49;i++){
  if(i===5)e.evoStagger=.08;
  step();
  if(e.bossClip==='last')seen.add(+e.s.frame.name);
  if(i<=47)assert.equal(e[clock],.005);
 }
 assert.deepEqual([...seen],[...e.anim.bossClips.last.frames]);assert(e[clock]>.005);
}
{
 const {g,step}=arena('succubus');
 g.spawn('succubus',{x:700,y:520});const e=g.enemies.at(-1);e.swoopT=0;
 for(let i=0;i<25;i++)step();
 assert(e.airborne);
 e.hp=e.maxHp*.2;
 while(e.swoopAge!=null){step();assert(!e.lastStand)}
 step();assert.equal(e.bossClip,'last');
}
console.log('A01 · Coincident powers and stagger preserve transitions. A swoop finishes before the threshold animation.');
for(const which of ['thaw','removed','rescued','stopped','frozen']){
 const {g,step}=arena('empress');
 g.addAlly(275);for(let i=0;i<54;i++)step();
 const a=g.allies[0];
 g.spawn('empress',{x:540,y:680,encounter:true});const e=g.enemies.at(-1),q=e.challenge;
 assert.equal(q.ice,a);assert.match(g.bossAlertText,/Thaw ally/);
 step();
 const lane=q.marks[0].x;
 if(which==='frozen'||which==='stopped'){
   e.evoStagger=.75;
   for(let i=0;i<200;i++)step();
   assert(q.left>0&&!q.done&&a.frozenT<=0);
 }else if(which==='removed'){
   g.spawn('whip',{x:275,y:g.wallTop+22});g.whipYank(g.enemies.at(-1));
   assert(!g.allies.includes(a));e.evoStagger=.15;
 }else if(which==='thaw'){a.frozenT=.01;e.evoStagger=.15;}
 if(which==='rescued'||which==='stopped')g.hero.x=g.heroTargetX=lane;
 step();assert.equal(q.marks[0].x,lane);
 if(which==='rescued')assert.match(g.bossAlertText,/Thaw ally/);
 else {assert.match(g.bossAlertText,/Stop Nova/);assert.equal(q.ice,null)}
 for(let i=0;!q.done&&i<260;i++)step();
 assert.equal(q.event.outcome,which==='stopped'||which==='rescued'?'interrupted':'released');
 if(which==='rescued')assert.equal(a.frozenT,0);
}
console.log('A03 · Linked archer is released on a successful hold. Thaw and removal clear the rescue hint, even during stagger. The lane and both outcomes are preserved.');
