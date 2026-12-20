// Use with the stripped runtime in game.txt and the audit harness.
const {context}=require('./audit-core.cjs'),{scene,sprite}=require('./audit-scenes.cjs'),assert=require('node:assert/strict');
const k=context(),{C,ctx}=k;
const rivals=['boss','vampire','pirate','empress','usurper','succubus'];
for(let wave=1;wave<=120;wave++){
 const boss=wave%5===0?rivals[(wave/5-1)%6]:false, w=C.buildWave({wave,endless:true});
 assert.equal(w.boss,boss);
 assert.equal(w.list.filter(e=>C.ENEMIES[e.type].boss).length,boss?1:0);
 const all=ctx.endlessPool(wave), wants=ctx.endlessPick(wave,wave+2);
 const tier=ctx.F({wave,endless:true});
 for(const e of w.list){
   assert.ok(all.includes(e.type));
   assert.ok(wants(C.ENEMIES[e.type].tex+'_'+tier));
 }
 if(wave%30===25)for(const type of C.ENEMIES.usurper.command.types)assert.ok(all.includes(type));
 if(wave%30===20)assert.ok(all.includes('icewitch'));
}
console.log('Endless schedule, summoned assets, active and next-two-wave sheet selection passed for 120 waves');
for(let i=1;i<=16;i++){
 const fresh=C.STAGES[i].pool.filter(t=>!C.STAGES[i-1].pool.includes(t));
 for(let w=1;w<=C.STAGES[i].waves;w++)for(let n=0;n<10;n++){
   const cfg={stageIndex:i,wave:w}, rolled=C.buildWave(cfg),{list}=C.planWaveFormations(rolled.list,cfg);
   assert.deepEqual([...list].map(e=>e.type).sort(),[...rolled.list].map(e=>e.type).sort());
   assert.ok(list.every((e,j)=>!j||e.t>=list[j-1].t));
   if(w===1){
    assert.ok(fresh.every(t=>list.slice(0,2).some(e=>e.type===t)));
    if(fresh.length)assert.ok(list[1].t-list[0].t>=2);
   }
 }
}
console.log('New campaign threats are first, kept apart and within the rolled roster');
for(const type of rivals)for(const avoid of [false,true]){
 const {g,tick}=scene(k,{stage:C.STAGES.findIndex(s=>s.boss===type)});
 g.pendingPicks=0;g.modal=null;g.setBattlePaused(false);g.wave=5;g.waveActive=true;g.bars=sprite();
 g.spawn(type,{encounter:true,x:540,y:660});
 const e=g.enemies[0],q=e.challenge;
 let drain=0,fire=0,order=0;
 for(const [m,set] of Object.entries({cannonball:()=>fire++,usurperCast:()=>order++,succubusDrain:()=>drain++})){
    const old=g[m].bind(g);g[m]=(...args)=>{set();return old(...args)};
 }
 for(let f=0;f<360&&!q.done;f++){
   if(avoid){
     const target=q.marks.find(m=>m.age<m.hold);
     if(target)g.hero.x=target.x;
     if(type==='vampire'&&q.link&&!q.link.dead)g.damage(q.link,1000,{arrow:true,source:'ruler'});
     if(type==='usurper'&&f<3)g.damage(e,30,{arrow:true,source:'ruler'});
     if(type==='succubus')g.hero.x=90;
   }
   g.t+=1/60;g.updateEnemies(1/60);tick(1/60);
   if(!q.done)g.drawBossChallenge(g.bars,e);
 }
 const event=g.bossEvents[0];
 assert.equal(event.outcome,avoid?'interrupted':'released',type);
 if(type==='boss')assert.equal(g.enemies.filter(o=>o.type==='grunt').length,avoid?0:2);
 if(type==='pirate')assert.equal(fire,avoid?0:1);
 if(type==='empress')assert.equal(g.heroChillT>0,!avoid);
 if(type==='succubus')assert.equal(drain,avoid?0:1);
 if(type==='usurper')assert.equal(order,avoid?0:1);
 if(type==='vampire')assert.equal(g.heroHp<g.heroMaxHp,!avoid);
 console.log(type,event.outcome,event.end.toFixed(2));
}
{
 const {g}=scene(k,{mode:'endless'});g.pendingPicks=0;g.modal=null;g.setBattlePaused(false);g.wave=25;g.waveActive=true;
 const add=()=>g.spawn('grunt',{x:530,y:85});
 for(let i=0;i<35;i++)add();
 assert.equal(g.enemies.length,26);
 g.spawnList=[{t:0,type:'runner'}];g.updateWaves(1/60);
 assert.equal(g.spawnList.length,1);
 g.enemies.length=5;g.updateWaves(1/60);
 assert.equal(g.spawnList.length,0);
 const boss=C.ENEMIES.boss;
 g.bountyWave=g.wave;
 g.spawn('boss',{encounter:true,x:540,y:620});
 const earned=g.enemies.at(-1);
 assert.equal(earned.hp,Math.round(boss.hp*1.3));
 let payout=0;g.dropCoins=(x,y,value)=>{payout+=value;};
 g.killEnemy(earned);
 assert.equal(payout,Math.floor(boss.gold*g.goldMult*1.5));
 console.log('Endless crowd cap, withheld spawns, optional bounty HP and gold passed');
}
