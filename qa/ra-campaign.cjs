// RA-14 and RA-15. Stage rules, player options, score persistence and spending.
const assert=require('node:assert/strict'),{context}=require('./audit-core.cjs'),{scene,sprite}=require('./audit-scenes.cjs');
function boot(stage=13){
 const k=context(),{T,C}=k;
 T.Save.data.seenTutorial=true;
 const {g,tick}=scene(k,{stage});
 Object.assign(g,{modal:null,hasStartedWave:true,pendingPicks:0,goldNodeId:null,fortuneId:null});
 g.setBattlePaused(false);g.prepareTierArt=()=>{};
 return {g,C,T,tick}
}
function beacon(g,x=420){
 g.markPending=true;g.spawnClock=3.2;g.enemies=[{x,y:510}];g.tickSiegeMark(1/60);
 assert.equal(g.siegeMark.x,x);
 g.enemies=[];
}
for(const hz of [30,60,120]){
 const {g}=boot();
 beacon(g);g.hero.x=420;g.heroTargetX=420;
 const before=g.wallHp;
 for(let i=0;i<hz*.25;i++)g.tickSiegeMark(1/hz);
 assert.equal(g.wardHits,0);
 g.hero.x=980;g.tickSiegeMark(1/hz);assert.equal(g.siegeMark.age,0);
 g.hero.x=420;for(let i=0;i<hz*.5;i++)g.tickSiegeMark(1/hz);
 assert.equal(g.wardHits,1);assert(!g.siegeMark);
 g.hero.x=80;beacon(g);g.powerState.effects.castleShield=1;g.tickSiegeMark(1/hz);
 assert.equal(g.wardHits,2);g.powerState.effects.castleShield=0;
 beacon(g);g.addRoyalGuard();g.royalGuards[0].x=g.royalGuards[0].postX=420;
 g.updateRoyalGuards(1/hz);assert.equal(g.royalGuards[0].mode,'hold');
 for(let i=0;i<hz*.6;i++)g.tickSiegeMark(1/hz);
 assert.equal(g.wardHits,3);assert.equal(g.wallHp,before);g.royalGuards=[];
 beacon(g);g.setBattlePaused(true);const t=g.siegeMark.left;g.stepBattle(1/60);assert.equal(g.siegeMark.left,t);g.setBattlePaused(false);
 for(let i=0;i<6*hz;i++)g.tickSiegeMark(1/hz);
 assert.equal(g.wardMisses,1);assert.equal(before-g.wallHp,78);
}
console.log('RA-14 move, interrupt, post, shield, pause, reset and missed mark at three rates');
for(let i=0;i<17;i++){
 const {g,T,C}=boot(i);
 const score=()=>C.campaignStars(420,420,100,100,g);
 if(i<2)assert.equal(g.crestPlan,null)
 else{
  const p=g.crestPlan;assert.equal(p.waves.length,p.goal);
  assert.equal(p.goal,new Set(p.waves).size);
  assert(p.waves.every(w=>w>=1&&w<=g.stage.waves-(g.stage.boss?1:0)));
  assert.equal(score(),i>=5?2:3);g.wardHits=p.three;assert.equal(score(),3);
  assert.equal(C.campaignStars(294,420,70,100,g),3);
  assert.equal(C.campaignStars(294,420,69,100,g),2);
  assert.equal(C.campaignStars(145,420,100,100,g),1);
 }
}
console.log('RA-14 all 17 plans, boss separation and score thresholds');
for(const special of ['none','gold','fortune','stale','banked','canceled']){
 let {g,tick}=boot();
 g.pendingPicks=1;g.modal='cards';g.cardRoot=sprite();g.setBattlePaused(true);
 g.learnTreeNode('power',false,false,true);tick(.6);
 assert.equal(g.cardLv.power,1);assert.equal(g.pointsSpent.bow,1);assert.equal(g.queuedRank.id,'power');
 if(special==='canceled'){
   g.openPause();
   const b=g.pauseRoot.list.find(o=>o.name==='pause:unpin');
   assert(b,'Expected a cancel action in Pause');
   b.parentContainer=g.pauseRoot; // Phaser normally sets this link on container.add.
   const p={id:3,x:b.x,y:b.y,wasTouch:true};
   b.emit('pointerdown',p);b.emit('pointerup',p);
   assert.equal(g.queuedRank,null);assert.equal(b.visible,false);
   g.closePause();assert(!g.paused);
 }
 if(special==='gold')g.goldNodeId='rapid';
 if(special==='fortune')g.fortuneId='lgMidas';
 if(special==='stale')g.queuedRank.from=2;
 g.pendingPicks=special==='banked'?2:1;
 const bought=g.spendQueuedPoint();assert.equal(bought,special==='none');
 assert.equal(g.cardLv.power,bought?2:1);assert.equal(g.pointsSpent.bow,bought?2:1);
 assert.equal(g.pendingPicks,bought?0:special==='banked'?2:1);
 assert.equal(!!g.queuedRank,['gold','fortune','banked'].includes(special));
 assert(!g.spendQueuedPoint());assert(!g.rankCanQueue('ally',1));
 assert(!g.rankCanQueue('medic',1));assert(!g.rankCanQueue('power',5));
}
console.log('RA-15 one-shot queue, no implicit spending on special offers or banked points');
(async()=>{
 const {g,T}=boot(12),save=T.Save;
 await save.load();Object.assign(save.data,{unlocked:13,ruler:'queen',stars:{11:3},gold:200});await save.persist();
 g.wardHits=g.crestPlan.goal-1;g.bossEvents=[{outcome:'interrupted'}];g.t=126.24;
 const result=await save.transact(a=>g.battleReceipt(a,'victory'));
 assert(result.record.newCrest);assert.equal(result.record.prize,90);
 assert.equal(result.record.best,1262);const earned=save.data.gold;
 await save.load();assert.equal(save.data.gold,earned);assert(save.data.stageRecords[12].crest);
 g.t=141;const redo=await save.transact(a=>g.battleReceipt(a,'victory'));
 assert.equal(redo.record.prize,0);assert(!redo.record.newCrest);assert.equal(redo.record.best,1262);
 g.t=98;g.wardHits=0;g.bossEvents=[];const retry=await save.transact(a=>g.battleReceipt(a,'victory'));
 assert.equal(retry.stars,2);assert.equal(retry.record.prize,0);
 await save.load();assert.equal(save.data.stars[12],3);assert.equal(save.data.stageRecords[12].time,980);assert(save.data.stageRecords[12].crest);
 g.crownTrial=true;const trial=g.battleReceipt(save.data,'victory');assert.equal(trial.record,null);
 assert.equal(save.data.stageRecords[12].time,980);
 console.log('RA-14/15 one-time reward, best time, earlier stars and replay state survive reload')
})().catch(e=>{console.error(e);process.exitCode=1})
