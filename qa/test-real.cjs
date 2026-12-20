const {context}=require('./audit-core.cjs'),{scene}=require('./audit-scenes.cjs'),a=require('node:assert/strict'),fs=require('fs')
async function trial(){
 const k=context(),{C,T}=k,init=C.GameScene.prototype.init;
 C.GameScene.prototype.init=function(d){return init.call(this,{...d,trial:true})};
 await T.Save.load()
 Object.assign(T.Save.data,{armory:{dmg:10,rate:10,wall:10,start:2},stars:{0:3},mastery:{queen:1620,king:1620,archer:1620,guard:1620},unlocked:4,powers:['command','castleShield'],seenTutorial:true,ruler:'queen'})
 await T.Save.persist()
 let {g}=scene(k)
 a(g.crownTrial);a.equal(g.heroMaxHp,100);a.equal(g.wallMax,420);a.equal(g.st.dmg,22);a.equal(g.pendingPicks,1);a.equal(g.st.rate,1.7);a.equal(g.goldMult,1)
 a.equal(g.powerState.equipped.join(','),'barrage,healing')
 let r=g.waveRandom(),x=g.rewardRandom()
 g.wallHp=220;await g.victory();a.equal(T.Save.data.trials[0],2);a.equal(T.Save.data.stars[0],3);a.equal(T.Save.data.armory.wall,10)
 let h=scene(k).g;a.equal(h.waveRandom(),r);a.equal(h.rewardRandom(),x);h.wallHp=10;await h.victory();await T.Save.load();a.equal(T.Save.data.trials[0],2)
 let v=scene(k,{stage:2}).g;a(!v.crownTrial);a.equal(v.st.dmg,44);a.equal(v.wallMax,1050)
 console.log('Cleared stages only, fixed seed, neutral gear, separate record, no downgrade and normal perks restored')
}
async function coins(){
 const k=context();let {g}=scene(k);Object.assign(g,{modal:null,pendingPicks:0});g.setBattlePaused(false)
 const y=g.wallTop-520
 g.dropCoins(450,y,30,false);g.dropCoins(610,y,20,false)
 let [p,q]=g.fieldCoins;g.previewOrCollect(p);a(!g.heroOut&&g.coinPreview);g.t+=5;g.updateWaves(.01);a(!g.coinPeek&&!g.coinPreview)
 g.previewOrCollect(p);a(!g.heroOut);g.previewOrCollect(p);a(g.heroOut);a(!g.coinPreview)
 for(let i=0;i<480&&g.heroOut;i++)g.updateHeroOut(1/60)
 a(!g.heroOut);a.equal(g.runGold,30);a.equal(g.fieldCoins.length,1);g.sweepFieldCoins();a.equal(g.runGold,50);a.equal(g.fieldCoins.length,0)
 console.log('Coin preview expires safely, second tap confirms, exactly one errand, automatic balance pays once')
}
async function bonus(){
 const k=context();let {g}=scene(k,{stage:16});Object.assign(g,{modal:null,pendingPicks:0});g.setBattlePaused(false)
 g.startWave();g.spawn('succubus',{x:540,y:700,encounter:true})
 let e=g.enemies[0];e.armor=0;let hp=e.hp
 g.damage(e,20,{arrow:true,source:'archer'});a.equal(hp-e.hp,10)
 e.challenge.done=true;g.cardLv.battalion=1;hp=e.hp;for(let j=0;j<4;j++)g.damage(e,20,{arrow:true,source:'archer'})
 a.equal(hp-e.hp,80+Math.round(e.maxHp*.025)*2);g.cardLv.siege=1;hp=e.hp;g.explode(e.x,e.y-e.def.hitY,185,100,{source:'catapult'})
 a.equal(hp-e.hp,100+Math.round(e.maxHp*.14))
 console.log('Opening ward, archer boss bonus cap and siege bonus for grounded hit')
}
;(async()=>{await trial();await coins();await bonus()})().catch(e=>{console.error(e);process.exitCode=1})
