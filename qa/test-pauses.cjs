const {context}=require('./audit-core.cjs'),{scene,sprite}=require('./audit-scenes.cjs'),assert=require('node:assert/strict');
const k=context(),{C,ctx}=k;
for(const type of ['boss','vampire','pirate','empress','usurper','succubus']){
 const {g,tick}=scene(k,{stage:C.STAGES.findIndex(s=>s.boss===type),mode:'endless'});
 g.pendingPicks=0;g.modal=null;g.setBattlePaused(false);g.wave=5;g.waveActive=true;g.bars=sprite();g.subText=sprite();g.stageHeading='TEST STAGE';
 for(const method of ['bossEntrance','bossCard','banner','updateFoeNotice']) delete g[method];
 const add=g.add;
 g.add=new Proxy({},{get:(o,k)=>(...args)=>{const s=add[k](...args);s.active=true;return s}});
 g.spawn(type,{encounter:true,x:540,y:660});
 const e=g.enemies[0],q=e.challenge;
 assert.equal(g.paused,true);
 assert.equal(g.modal,'entrance');
 for(let i=0;i<210;i++){tick(1/60);if(g.paused)g.stepBattle(1/60)}
 assert.equal(g.paused,false);
 assert.equal(g.modal,null);
 assert.equal(g.t,0);
 assert.equal(q.left,q.duration);
 g.setBattlePaused(true);g.update(1000,1000);g.setBattlePaused(false);g.update(2000,1000);
 assert.equal(q.left,q.duration);
 g.refreshHudNotice();const alert=g.subText.text;
 g.killEnemy(e);
 g.t+=2;g.updateFoeNotice(.1);g.refreshHudNotice();
  assert.equal(g.subText.text,"TEST STAGE");console.log(type,'→',alert,'→',g.subText.text);
}
