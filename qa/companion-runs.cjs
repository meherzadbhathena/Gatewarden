'use strict';
// node qa/companion-runs.cjs [--quick] [--csv]
// Reuse the campaign simulator's Bow picks, steering and ruler powers. Each
// pair uses a fresh completed save with no Armory purchases or equipped gear.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {fresh, play} = require('./sim.cjs');
const {Worker, isMainThread, workerData, parentPort} = require('node:worker_threads');
const queens = ['boss','vampire','pirate','empress','usurper','succubus'];

async function run({stage, ruler, endless, deployed}) {
  const seed = (ruler==='king' ? 4100 : 8100) + (endless ? 99 : stage);
  const kit = fresh(seed), {T,C} = kit;
  const stars = Object.fromEntries(C.STAGES.map((_,i)=>[i,1]));
  Object.assign(T.Save.data, {stars, ruler, unlocked:C.STAGES.length, companions:{deployed, shards:{}}});
  await T.Save.persist();

  // The VM is unique to this run. No shared game or fixture code is changed.
  const proto = C.GameScene.prototype, {update,init} = proto;
  proto.init = function(options) { return init.call(this, {...options,seed}); };
  let g, casts=0, nextCast=0, bossSeen=false;
  proto.update = function(time, delta) {
    g=this;
    if (this.companion?.charge >= 100 && this.t >= nextCast && this.waveActive) {
      nextCast=this.t+.2;
      if (this.castCompanion()) casts++;
    }
    update.call(this,time,delta);
    if (!bossSeen && this.enemies.some(e=>e.def.boss)) bossSeen=true;
    // End via the real bank-and-leave path during the break after the boss.
    if (endless && this.wave===5 && !this.waveActive && !this.over) this.quit(true);
  };
  const result=play(kit,stage,{build:'bow',ruler,endless});
  const label=[ruler,endless?'Endless':stage,deployed||'solo'].join('/');
  assert(g.over, label+' did not finish');
  assert.equal(g.companion?.id??null,deployed,label);
  assert.equal(g.battleSeed,seed,label);
  assert(result.changes>0,label+' did not exercise ruler movement');
  assert(result.casts>0,label+' did not use the ruler’s barrage');
  if (endless) {
    assert(bossSeen && g.wave===5 && !g.waveActive && g.wallHp>0 && g.heroHp>0, label+' failed to clear wave 5');
  }
  const receipt=await g.pendingSettlement;
  assert(receipt,label+' missing battle receipt');
  assert.equal(receipt.win, !endless && result.win, label);
  const earned=deployed && (endless||result.win)?5:0;
  assert.equal(receipt.companion?.earned??0,earned,label);
  assert.equal(T.Save.data.companions.shards[deployed]??0,earned,label);
  const damage=result.damage.companion??0;
  if(deployed)assert.equal(g.companion.uses,casts,label);
  assert(Number.isFinite(damage) && damage>=0,label);
  if (!deployed) assert.equal(damage+casts,0,label);
  return {stage:endless?'Endless 5':stage, ruler, deployed:deployed||'solo', cleared:+result.win,
    wallLoss:result.wall, rulerLoss:result.hero, seconds:result.t, barrage:result.casts, ultimates:casts, damage, earned};
}

async function group(jobs) {
  const rows=[];
  for (const job of jobs) rows.push(await run(job));
  return rows;
}
function worker(jobs) {
  return new Promise((resolve,reject)=>{
    const thread=new Worker(__filename,{workerData:jobs});
    thread.once('error',reject);
    thread.once('message',resolve);
    thread.once('exit',code=>{ if(code)reject(Error('Game worker exited with '+code)); });
  });
}
async function main() {
  const quick=process.argv.includes('--quick'), csv=process.argv.includes('--csv');
  const jobs=[];
  for(const ruler of ['queen','king']) {
    const offset = ruler==='king' ? 3 : 0;
    for(const stage of quick ? [1,2,3,5] : Array.from({length:17},(_,i)=>i+1)) {
      for(const deployed of [null,queens[(stage-1+offset)%6]])jobs.push({ruler,stage,deployed,endless:false});
    }
    for(const deployed of [null,queens[offset]])jobs.push({ruler,stage:1,deployed,endless:true});
  }
  // audit-core reads game.txt relative to the working directory. Keep it
  // isolated from the main QA runner and from other concurrent simulations.
  const before=process.cwd(), dir=fs.mkdtempSync(path.join(__dirname,'companion-runs-'));
  try {
    const source=['systems','phaser-platform','game'].map(n=>fs.readFileSync(path.join(__dirname,'..',n+'.js'),'utf8')).join('\n');
    fs.writeFileSync(path.join(dir,'game.txt'),source.replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset'));
    process.chdir(dir);
    const groups=Array.from({length:4},(_,i)=>jobs.filter((_,j)=>j%4===i));
    const all=await Promise.allSettled(groups.map(worker));
    for (const r of all) if(r.status==='rejected')throw r.reason;
    const rows=jobs.map((_,i)=>all[i%4].value[Math.floor(i/4)]);
    const totals=ids=>ids.map(id=>{
      const a=rows.filter(r=>r.deployed===id);
      const sum=k=>a.reduce((v,r)=>v+r[k],0);
      if(id!=='solo')assert(sum('damage')>0 && sum('ultimates')>0,id+' did not contribute');
      return {id,runs:a.length,cleared:sum('cleared'),damage:sum('damage'),ultimates:sum('ultimates'),shards:sum('earned')};
    });
    const summary=totals(['solo',...queens]);
    if(csv){
      console.log(Object.keys(rows[0]).join(','));
      for(const row of rows)console.log(Object.values(row).join(','));
    } else {
      console.table(summary);
      for(const row of rows)if(!row.cleared)console.log('Defeat',row.stage,row.ruler,row.deployed);
    }
    // Balance differences are reported, not asserted. A single scripted
    // strategy should not become the design requirement for every stage.
  } finally {
    process.chdir(before);
    fs.rmSync(dir,{recursive:true,force:true});
  }
}
if (isMainThread) main().catch(e=>{console.error(e);process.exitCode=1});
else group(workerData).then(rows=>parentPort.postMessage(rows));
