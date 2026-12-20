const {context}=require('./audit-core.cjs'),{scene}=require('./audit-scenes.cjs'),assert=require('node:assert/strict'),fs=require('node:fs');
const read=fs.readFileSync;let K;
try{
 fs.readFileSync=(p,...a)=>p==='game.txt'?read(p,...a).replace('function addLootChoices(parent,d)','globalThis.testLoot=addLootChoices;function addLootChoices(parent,d)'): read(p,...a);
 K=context()
}finally{fs.readFileSync=read}
const {T,C,ctx}=K;
(async()=>{
Object.assign(T.Save.data,{unlocked:17,seenTutorial:true,ruler:'queen'});await T.Save.persist();
C.GameScene.prototype.showBossIntro=()=>false;
const fresh=stage=>{const S=scene(K,{stage});S.g.prepareTierArt=()=>{};S.g.modal=null;S.g.setBattlePaused(false);S.g.pendingPicks=0;return S;};
for(let mode of ['start','late','lost']){
 const {g,tick}=fresh(0);if(mode!=='late')g.applyCard('royalGuard');g.startWave();
 if(mode==='late')g.applyCard('royalGuard');
 if(mode==='lost'){tick(.45);g.hurtDefender(g.royalGuards[0],500,{melee:true});}
 g.spawnList=[];tick(.05);g.update(0,50);
 assert.equal(g.waveActive,false);
 assert.equal(g.legacy.watchWaves,mode==='start'?1:0);
}
console.log('Watch awarded only to full-wave survivors');
{
 const {g}=fresh(0),e={burnT:0,burnDps:0};g.applyBurn(e,30,3,'tower');g.applyBurn(e,50,4,'oil');g.applyBurn(e,20,3,'magic');
 assert.equal(e.burnDps,50);assert.equal(e.burnSource,'oil');assert.equal(e.burnT,4); // A weaker arrow cannot cut the oil burn short.
 e.burnT=0;g.applyBurn(e,20,3,'magic');assert.equal(e.burnSource,'magic');
 const old=JSON.parse(JSON.stringify(T.Save.data));old.legacy={claims:{0:{flawless:true,protector:true}}};g.legacy.arrowHits=g.legacy.goalArrowHits=30;g.legacy.barrages=1;
 const result=C.settleLegacy(old,g,true);assert.equal(result.reward,25);assert.equal(C.settleLegacy(old,g,true).reward,0);
}
console.log('Burn source and one-time objective IDs OK');
{
 const stage=C.STAGES.findIndex(s=>s.boss);const {g}=fresh(stage);g.wave=C.STAGES[stage].waves;
 C.legacyFoe(g.legacy,C.STAGES[stage].boss,'kills');
 const result=await T.Save.transact(account=>g.battleReceipt(account,'victory'));
 assert(result.legacy.loot.length);const d=result.legacy.loot[0],role=d.roles[0];assert(T.Save.data.equipment.owned.includes(d.id));
 const element=()=>({childNodes:[],events:{},append(...nodes){this.childNodes.push(...nodes)},setAttribute(){},addEventListener(k,f){this.events[k]=f}});
 ctx.document.createElement=element;let p=element();ctx.testLoot(p,d);let b=p.childNodes[1].childNodes[0];
 await b.events.click();assert.equal(T.Save.data.equipment.equipped[role][d.slot],d.id);assert.equal(b.disabled,true);
 let p2=element();ctx.testLoot(p2,d);assert.equal(p2.childNodes[1].childNodes[0].disabled,true);
}
console.log('Fresh boss loot equipped from report and re-open verified');
})().catch(e=>{console.error(e);process.exitCode=1})
