const {context}=require('./audit-core.cjs'),{scene}=require('./audit-scenes.cjs'),k=context(),{C,T}=k;
for(let stage of [4,7,9,11,12,16])for(let pass=0;pass<12;pass++){
 let seed=20261216+pass; k.ctx.Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
 T.Save.reset();T.Save.data.unlocked=17;T.Save.data.seenTutorial=true;T.Save.data.armory={dmg:6,rate:6,wall:6}
 let {g,tick}=scene(k,{stage,wave:1});g.heroAnim=T.sheets[g.heroTex()]||null;
 let a={stage:stage+1,pass,st:g.st,picks:g.pendingPicks,ids:[],boss:C.STAGES[stage].boss,hit:0,windup:0,reinforce:0,bat:0,maidens:0,phase2:false,ice:0,cannon:0,swoop:0,drain:0,usurper:0,approach:false,damage:0,guard:0,staggerT:0}
 let boss
 for(let fn of ['spawn','killEnemy','warlordStrike','beginWarlordAttack','cannonball','bossAbilities','hurtWall','updateWarlord','succubusDrain','usurperCast','succubusSwoop','usurperPhase','pirateBarrage']){let sub=g[fn].bind(g);g[fn]=function(...args){
 let [e]=args
 if(fn==='killEnemy'&&e.def.boss){a.exit=g.t;a.bossSeconds=+(g.t-a.entry).toFixed(1)}
 if(fn==='warlordStrike')a.hit++
 if(fn==='beginWarlordAttack')a.windup++
 if(fn==='cannonball'||fn==='pirateBarrage')a.cannon++
 if(fn==='spawn'&&e==='bat')a.bat++
 if(fn==='bossAbilities'&&e.def.nova&&e.novaT<=args[1])a.ice++
 if(fn==='bossAbilities'&&e.def.nova&&e.phase2)a.phase2=true
 if(fn==='spawn'&&e==='icewitch'&&boss?.phase2&&args[1]?.formation===undefined)a.maidens++
 if(fn==='hurtWall'&&args[2])a.damage+=args[0]
 if(fn==='succubusDrain')a.drain++
 if(fn==='usurperCast')a.usurper++
 let r=sub(...args)
 if(fn==='succubusSwoop'&&e.swoopAge===0)a.swoop++
 if(fn==='usurperPhase'&&e.shieldUpT>0)a.guard++
 if(fn==='spawn'&&C.ENEMIES[e].boss){boss=g.enemies.find(e=>e.def.boss);a.entry=g.t}
 if(fn==='updateWarlord'&&e.warlord.reinforced)a.reinforce=1
 return r
 }}
 for(let f=0;f<30*500&&!g.over;f++){
 while(g.pendingPicks){
 const pref='multishot rapid frost power pierce crit executioner rapid ally ally ally ally multishot multishot multishot power power rapid power power'.split(' ')
 let id=pref[a.ids.length]||'rapid'
 if(!g.cardAvailable(g.treeNode(id)))id='pierce'
 const b=g.treeBranches().find(b=>b.tiers.flat().includes(id)),tier=b.tiers.findIndex(t=>t.includes(id))
 if(g.treeNodeState(b,tier,id).state!=='open')throw new Error('Invalid '+id)
 let n=g.goldNodeId===id?2:1;if(n===2)g.goldNodeId=null;for(let i=0;i<n;i++)g.applyCard(id,undefined,i===0);a.ids.push(id);g.pendingPicks--
 }
 if(g.modal||g.paused){g.modal=null;g.setBattlePaused(false)}
 if(f%5===0){const target=g.enemies.filter(e=>!e.dead&&!e.airborne&&e.y>20).sort((a,b)=>b.y-a.y)[0];if(target){g.heroTargetX=target.x;if(g.onBattlement(target))g.manualTarget=target;if(g.barrageCharge>=100)g.castBarrage();if(g.heroHp<g.heroMaxHp*.75)g.castPower('healing');}}
 tick(1/30);g.update(f*1000/30,1000/30);
 if(boss&&['attack','shoot'].includes(boss.state))a.approach=true;
 if(boss?.evoStagger>0&&!boss.dead)a.staggerT+=1/30
 }
 a.hp=g.heroHp;a.wall=g.wallHp;a.wave=g.wave;a.maxWall=g.wallMax;a.stars=C.campaignStars(g.wallHp,g.wallMax,g.heroHp,g.heroMaxHp,g);a.damageWall=g.legacy.wallDamage;a.damageRuler=g.legacy.rulerDamage;a.won=g.over&&g.heroHp>0&&g.wallHp>0; a.staggerT=+a.staggerT.toFixed(1);a.events=g.bossEvents;console.log(JSON.stringify(a))
}
