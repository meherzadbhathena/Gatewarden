'use strict';
// Run: node companions.cjs [--csv] [--ranks] [--fps=60]
// Tests use time-stepped combat only. These are deterministic scenarios, not player telemetry.
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const fps = +(process.argv.find(x=>x.startsWith('--fps='))?.split('=')[1] || 60);
assert(fps > 0 && fps <= 240);
const sources = ['companions.js', 'sim.js'].map(file=>fs.readFileSync(path.join(__dirname,'../companions',file),'utf8'));
const {COURT, createRun, cast, stepRun, bossSkill} = new Function('sfx', sources.join('\n')+'\nreturn {COURT, createRun, cast, stepRun, bossSkill};')(()=>{});
// Isolated boss mechanics, independent of aim and progression.
function probe(arena) {
 const g=createRun('boss',arena,true,1);
 g.queue=[];g.spawn('boss',200,180);
 const e=g.enemies[0];e.hp-=50;
 bossSkill(g,e);
 return {g,e};
}
{
 const rally=probe(0);
 assert.equal(rally.g.enemies.filter(e=>e.type==='runner').length,2);
 const drain=probe(1);
 assert.equal(drain.g.hero.hp,93);assert.equal(drain.e.hp,drain.e.max-28);
 for(const shield of [false,true]){
   const {g}=probe(2);
   if(shield)cast(g,'repair');
   for(let i=0;i<120;i++)stepRun(g,1/60);
   assert.equal(g.wall,shield?100:84);
 }
 assert.ok(probe(3).g.frost>0);
 const {g,e}=probe(4),hp=e.hp;
 g.hit(e,16,'#fff');assert.equal(hp-e.hp,8);
 for(const dodge of [false,true]){
   const {g}=probe(5);
   if(dodge)g.drive=300;
   for(let i=0;i<150;i++)stepRun(g,1/60);
   assert.equal(g.hero.hp,dodge?100:82);
 }
}
const scenarios = [
  {name:'idle', delay:Infinity},
  {name:'move', delay:.35},
  {name:'slow', delay:1.5, powers:true},
  {name:'active', delay:.35, powers:true},
  {name:'react', delay:.15, powers:true, dodge:true}
];
function simulate(id,arena,rank,scenario) {
 const g=createRun(id,arena,true,rank);
 let next=0, active=true, kos=0, skills=0, prevCast=0;
 let charmedHits=0, heroArrows=0, queenAttacks=0;
 const bolt=g.bolt;
 g.bolt=(x,y,e,color,n,kind)=>{
   if(kind==='arrow') {heroArrows++;if(e.charm>0)charmedHits++;}
   bolt(x,y,e,color,n,kind);
 };
 for(let i=0;i<fps*180&&!g.ended;i++){
   if(g.time>=next) {
     const front=g.enemies.filter(e=>!e.dead&&!e.charm).sort((a,b)=>b.y-a.y)[0];
     if(front&&scenario.delay!==Infinity)g.drive=front.x;
     if(scenario.powers&&front){
       if(g.charge>=100&&!g.down)cast(g,'ult');
       if(g.volley<=0)cast(g,'volley');
       if(g.repair<=0)cast(g,'repair');
     }
     if(scenario.dodge&&g.drain&&Math.abs(g.drive-g.drain.x)<62)
       g.drive=g.drain.x+(g.drain.x<200?90:-90);
     next+=scenario.delay;
   }
   const cd=g.q.cd;
   stepRun(g,1/fps);
   if(g.q.cd>cd)queenAttacks++;
   if(g.down>0&&active)kos++;
   active=!g.down;
   const boss=g.enemies.find(e=>e.boss);
   if(boss){
     if(prevCast&&boss.cast>prevCast)skills++;
     prevCast=boss.cast;
     assert(!(boss.charm||boss.freeze),'Boss was charmed/frozen');
   }
 }
 assert(g.ended,'Stalled '+[id,arena,rank,scenario.name]);
 assert([g.hero.hp,g.wall,g.q.hp,g.time,g.gold,g.queenDamage].every(Number.isFinite));
 if(g.win){
   assert.equal(g.enemies.length,0);
   assert.equal(g.queue.length,0);
   assert(g.kills>=37);
   if(arena!==0)assert.equal(g.kills,37);
 }
 return {scenario:scenario.name,id,boss:COURT[arena].id,rank,win:+g.win,time:+g.time.toFixed(1),wall:g.wall,hp:g.hero.hp,skills,kills:g.kills,gold:g.gold,ults:g.ultUses,damage:Math.round(g.queenDamage),kos,charmedHits,heroArrows,queenAttacks};
}
const results=[];
for(const rank of process.argv.includes('--ranks')?[1,2,3]:[1]){
 for(const policy of scenarios)for(const {id} of COURT)for(let arena=0;arena<6;arena++)
   results.push(simulate(id,arena,rank,policy));
}
if(process.argv.includes('--csv')){
 console.log(Object.keys(results[0]).join(','));
 for(const result of results)console.log(Object.values(result).join(','));
}else{
 const sum=(rows,col)=>rows.reduce((n,r)=>n+r[col],0);
 const avg=(rows,col)=>+(sum(rows,col)/rows.length).toFixed(1);
 const summary=(rows)=>({wins:sum(rows,'win')+'/'+rows.length, avgWall:avg(rows,'wall'), avgRulerHP:avg(rows,'hp'), avgTime:avg(rows,'time'), avgUlts:avg(rows,'ults'), avgDmg:avg(rows,'damage'), avgSkills:avg(rows,'skills'), KOs:sum(rows,'kos'), full:rows.filter(r=>r.win&&r.hp===100&&r.wall===100).length, arrowsAtCharmed:sum(rows,'charmedHits')});
 console.table([...new Set(results.map(r=>r.rank))].flatMap(rank=>scenarios.map(p=>({rank,mode:p.name,...summary(results.filter(r=>r.scenario===p.name&&rank===r.rank))}))));
 const active=results.filter(r=>r.scenario==='active'&&r.rank===1);
 for(const key of ['id','boss'])console.table(COURT.map(({id})=>({[key]:id,...summary(active.filter(r=>r[key]===id))})));
 console.log('No win among simulated options',active.filter(a=>!results.some(r=>r.rank===1&&a.id===r.id&&a.boss===r.boss&&r.win)).map(a=>[a.id,a.boss]));
 console.log('Active losses', active.filter(r=>!r.win).map(r=>[r.id,r.boss]));
}
