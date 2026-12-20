const {context}=require('./audit-core.cjs'),{scene}=require('./audit-scenes.cjs'),assert=require('node:assert/strict');
(async()=>{
const K=context(), {T,C}=K;
Object.assign(T.Save.data,{unlocked:17,armory:{start:2},ruler:'queen',seenTutorial:true});await T.Save.persist();
C.GameScene.prototype.showBossIntro=()=>false;
const fresh=stage=>{
 const S=scene(K,{stage});Object.assign(S.g,{cardRoot:{destroy(){}},drawUpgradeTree:()=>{},goldNodeId:null,fortuneId:null}); return S;
};
const offer=(g,id)=>g.marketItems().find(i=>i.id===id);
const buy=(g,id)=>{let it=offer(g,id); assert.equal(g.buyMarketItem(it),true,id);return it.price};
for(let run=0;run<3;run++){
 const {g,tick}=fresh(14);
 for(let i=0;i<7;i++)g.learnTreeNode(i<2?'masonry':'feast',false);
 tick(.25); assert.equal(g.runGold,0);assert.equal(g.supplies,125);assert.equal(g.hasStartedWave,false);
 await g.restart();assert.equal(T.Save.data.gold,0);
}
{
 const {g}=fresh(0);g.addGold(60);g.applyCard('feast');const stale=offer(g,'training');
 assert.equal(buy(g,'training'),30);assert.equal(g.buyMarketItem(stale),false);
 assert.equal(g.supplies,0);assert.equal(g.cashFlow.redeemed,25);assert.equal(g.runGold,55);
 assert.equal(g.cashFlow.collected-g.cashFlow.spent,55);
 await g.restart();await g.restart();assert.equal(T.Save.data.gold,55);
}
console.log('02 three opening restarts, combined tender, stale price and restart idempotence OK');
{
 const {g,tick}=fresh(2);const b=g.treeBranches()[1];g.applyCard('ally');g.applyCard('ally');
 assert.equal(g.treeBranchPoints(b),2);g.setBattlePaused(false);g.modal=null;g.pendingPicks=0;for(let f=1;f<=27;f++){tick(1/60);g.update(f*1000/60,1000/60)}g.hurtDefender(g.allies[0],1000);
 assert.equal(g.allies.length,1);assert.equal(g.treeBranchPoints(b),2);assert.equal(g.treeNodeState(b,1,'physician').state,'open');
 g.hurtDefender(g.allies[0],1000);assert.equal(g.treeNodeState(b,1,'daggerTraining').state,'locked');
 const {g:m}=fresh(1);m.runGold=500;buy(m,'archer');buy(m,'guard');
 assert.equal(m.treeBranchPoints(b),0);assert.equal(m.treeNodeState(b,1,'physician').state,'locked');
}
console.log('12 tier points persist through losses, market units confer no points');
{
 const {g}=fresh(0);
 for(const card of [...C.CARDS,C.FEAST])for(let n=0;n<Math.min(6,card.max||1);n++){
  const txt=g.upgradePreview(card,{lvl:n,max:card.max||1},false);assert(!/NaN|undefined/.test(txt)&&txt.length>0,txt);
 }
 assert.match(g.upgradePreview(g.treeNode('power'),{lvl:1,max:5},true),/75%/);
 assert.match(g.upgradePreview(g.treeNode('shieldMastery'),{lvl:0,max:3}),/50%/);
 g.rerolls=3;g.rewardRandom=()=>.999;assert(g.seekFortune());let first=g.goldNodeId;assert(first&&g.canDoubleRank(first));assert(g.seekFortune());assert.notEqual(g.goldNodeId,first);
 g.rewardRandom=()=>0;assert(g.seekFortune());assert(g.fortuneId);assert.equal(g.rerolls,0);
}
console.log('25 next-rank text, Seer eligibility, odds endpoints and repeats OK');
{
 const {g}=fresh(0);g.heroHp=75;g.goldNodeId='medic';const left=g.pendingPicks;g.learnTreeNode('medic',false);
 assert.equal(g.heroHp,75);assert.equal(g.pendingPicks,left);assert.equal(g.goldNodeId,null);
 g.goldNodeId='power';g.learnTreeNode('power',false);
 assert.equal(g.pendingPicks,left-1);assert.equal(g.cardLv.power,2);assert.equal(g.pointsSpent.bow,1);
 g.applyCard('catapult');g.goldNodeId='catapult';g.runGold=100;buy(g,'catapult');assert.equal(g.cardLv.catapult,2);assert.equal(g.goldNodeId,null);
 g.goldNodeId='catapult';g.learnTreeNode('catapult',false);assert.equal(g.pendingPicks,left-1);assert.equal(g.cardLv.catapult,2);
}
console.log('26 Gold validity before spending and after market OK');
for(let order of [true,false]){
 const {g}=fresh(0);g.runGold=500;if(order)g.applyCard('lgBulwark');
 for(let i=0;i<5;i++)g.applyCard('masonry');
 for(let i=0;i<3;i++)buy(g,'ramparts');
 if(!order)g.applyCard('lgBulwark');assert.equal(g.wallMax,2520);assert.equal(g.wallHp,g.wallMax);
}
console.log('27 both orders 2520/2520');
for(let stage of [0,16])for(let prior=0;prior<=3;prior++){
 const {g}=fresh(stage);g.runGold=3000;for(let p=0;p<prior;p++)buy(g,'training');
 let prices=[],training=offer(g,'training').price;for(let r=0;r<3;r++){let price=buy(g,'catapult');assert(price<training);prices.push(price)}
 assert.equal(g.pointsSpent.crown||0,0);console.log('28 stage',stage+1,'training bought',prior,'next',training,'direct',prices);
}
for(let stage=0;stage<17;stage++){
 const o=C.legacyObjectives(stage)[1];
 for(let stats of [{arrowHits:o.arrows,goalArrowHits:o.arrows},{watchWaves:o.watches},{damage:{trap:o.siege/2,tower:o.siege/2}}]){
   let input=Object.assign(C.newBattleLedger(),stats);
   assert.equal(C.objectiveProgress(stage,input,true)[1].complete,true);assert.equal(C.objectiveProgress(stage,input,false)[1].complete,false);
 }
 assert.equal(C.objectiveProgress(stage,C.newBattleLedger(),true)[1].complete,false);
}
console.log('30 all 17 stages support 3 goal routes; no reward on loss or non-participation');
let {g}=fresh(0);for(let source of ['tower','oil','trap']){C.legacyDamage(g.legacy,100,0,{source});assert.equal(g.legacy.damage[source],100)}
g.setBattlePaused(false);g.defeat=()=>{};g.hurtWall(5000,400,true,'Warlord Queen');assert.equal(g.finalHit,'Warlord Queen');
console.log('31 distinct market damage sources and final blow OK');
})().catch(e=>{console.error(e);process.exitCode=1})
