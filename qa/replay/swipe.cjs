const fs=require('fs'),{context}=require('./audit-core.cjs'),{scene}=require('./qa-scene.cjs')
const priorities={
archers:'ally ally ally ally rapid battalion power multishot pierce crit executioner rapid',
garrison:'royalGuard ally ally physician guard ally rapid battalion power multishot ally',
siege:'catapult power rapid bomb siege catapult catapult pierce multishot power',
bow:'power rapid multishot pierce power rapid crit executioner multishot pierce storm',
mixed:'ally power rapid pierce ally battalion power multishot pierce ally crit executioner',
burst:'power power pierce rapid pierce multishot power pierce crit executioner crit rapid',
}
const play=(K,num,{build='mixed',hz=30,every=5,passive=false,endless=false,ruler='queen',market=false,legend=false,delay=false}={})=>{
let {C,T}=K
let {g,tick}=scene(K,{stage:num-1,ruler,mode:endless?'endless':'campaign'})
if(K.style==='sweep'){
 g.input=Object.assign(new(require('events').EventEmitter)(),{enabled:true})
 g.game.canvas={getBoundingClientRect(){return {width:360}}}
 C.GameScene.prototype.setupInput.call(g)
}
g.heroAnim=T.sheets[g.heroTex()]||null;g.prepareTierArt=()=>{}
if(K.trial&&!g.crownTrial)throw Error('not in trial');if(g.practiceRun)throw Error('practice')
let picks=[],bonus=[],bossTime=0,bossDamage=0,crowd=0,leak=null,hand=0,peak=0,cash=0,late=0,casts=0,trigger=0,active=0,breaks=0,inFlight=0,wait=0,changes=0,overlap=0,first=0,touched=0,spent=0,seq=priorities[build].split(' '),opening=g.pendingPicks,arm={...T.Save.data.armory},ledger=[]
let branches=g.treeBranches(),all={}
for(let b of branches)b.tiers.forEach((a,t)=>a.forEach(id=>all[id]=()=>g.treeNodeState(b,t,id).state==='open'))
for(let f=0;f<hz*900&&!g.over;f++){
if(g.pendingPicks&&(!delay||!g.waveActive||f%(hz*10)===0)){
hand++;if(g.enemies.some(e=>!e.dead&&e.y>=g.wallTop-420))late++
while(g.pendingPicks>0){
let i=seq.findIndex(id=>all[id]())
let id=legend&&g.fortuneId?g.fortuneId:i>=0?seq.splice(i,1)[0]:'power pierce rapid multishot crit executioner ally battalion storm masonry royalGuard physician catapult bomb siege fire phoenix frost glacial guard feast'.split(' ').find(id=>all[id]())
if(!id)throw Error('no move')
let slot=[275,805,450,630,100,980].find(x=>!g.allies.some(l=>l.x===x))
if(id===g.fortuneId)g.fortuneId=null
let gold=g.goldNodeId===id;if(gold){g.goldNodeId=null;bonus.push(id)}
g.applyCard(id,slot);if(gold)g.applyCard(id,undefined,false)
picks.push(id);g.pendingPicks--
}
g.modal=null;g.setBattlePaused(false)}
if(market&&f%15===0&&g.runGold>=10){
let it=g.marketItems().find(i=>!i.why&&i.price<=g.runGold&&(i.id==='heal'&&g.heroHp<60||i.id==='repair'&&g.wallHp<=g.wallMax*.72))
if(it&&g.buyMarketItem(it))spent+=it.price
}
if(K.style==='sweep'){
  let offset=f%every, duration=6;
  if(offset<=duration){
    let lr=Math.floor(f/every)%2===0,from=lr?895:185,to=1080-from;
    let p={id:1,x:from+(to-from)*offset/duration,y:800,wasTouch:true,isDown:offset<duration}
    g.input.emit(offset===0?'pointerdown':offset===duration?'pointerup':'pointermove',p,[])
  }
}else if(!passive&&K.style!=='sweep'&&f%every===0){
let foe=g.enemies.filter(e=>!e.dead&&e.y>20&&!e.airborne).sort((a,b)=>b.y-a.y)[0]
if(foe){if(Math.abs(g.heroTargetX-foe.x)>40)changes++;g.heroTargetX=K.style==='rough'?Math.max(80,Math.min(1000,foe.x+125*Math.sin(.75*f))):foe.x;if(!K.noTaps&&g.onBattlement(foe))g.manualTarget=foe;if(!K.noTaps&&g.barrageCharge>=100&&g.castBarrage())casts++;if(!K.noTaps&&g.heroHp<.75*g.heroMaxHp)g.castPower('healing')}
}
if(K.style==="react"){if(g.siegeMark)g.heroTargetX=g.siegeMark.x; const boss=g.enemies.find(e=>e.challenge&&!e.challenge.done&&!e.dead); if(boss){const q=boss.challenge,m=q.marks.find(a=>a.age<a.hold);if(m)g.heroTargetX=m.x;else if(q.link&&!q.link.dead)g.heroTargetX=q.link.x;else if(boss.type==="usurper")g.heroTargetX=boss.x;else if(boss.type==="succubus")g.heroTargetX=boss.x>540?100:980;}}
let foes=g.enemies.filter(e=>!e.dead&&e.y>0)
peak=Math.max(peak,foes.length)
if(foes.some(e=>e.def.boss)){bossTime++;if(foes.length>1)overlap++}
if(foes.length>=8)crowd++
if(g.waveActive){active++;if(!foes.length)wait++}else breaks++
let wave=g.wave;tick(1/hz);g.update(f*1000/hz,1000/hz)
if(wave!==g.wave)ledger.push([g.wave,Math.round(g.t),g.kills,g.runGold,Math.round(g.wallHp),Math.round(g.heroHp)])
if(leak==null&&(g.legacy.wallDamage>0||g.legacy.rulerDamage>0))leak=Math.round(g.t)
}
let win=g.over&&g.wallHp>0&&g.heroHp>0
return {record:T.Save.data.stageRecords?.[num-1],hits:g.wardHits,miss:g.wardMisses,events:g.bossEvents,seed:g.battleSeed,height:g.H,wallTop:g.wallTop,trial:g.crownTrial,style:K.style,num,ruler,build,arm,win,reason:win?'win':!g.over?'timeout':g.heroHp<=0?'ruler':'wall',stars:win?C.campaignStars(g.wallHp,g.wallMax,g.heroHp,g.heroMaxHp,g):0,t:Math.round(g.t),wave:g.wave,kills:g.kills,peak,leak,wall:Math.round(g.legacy.wallDamage),hero:Math.round(g.legacy.rulerDamage),opening,hand,late,spent,crowd:Math.round(crowd/hz),bossTime:+(bossTime/hz).toFixed(2),overlap:Math.round(overlap/hz),wait:Math.round(wait/hz),breaks:Math.round(breaks/hz),casts,changes,runGold:g.runGold,bank:T.Save.data.gold,picks,bonus,damage:g.legacy.damage,ledger}
}
const fresh=(seed)=>{let K=context(),n=13171+seed;K.ctx.Math.random=()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);K.T.Save.data.seenTutorial=true;return K}
module.exports={fresh,play}
if(require.main===module){
let seed=+process.argv[2]
for(let num of [1,5,11,12,13,15,16,17])for(let lv of [0,6])for(let build of Object.keys(priorities)){
if(num<6&&lv)continue
let K=fresh(seed);Object.assign(K.T.Save.data,{unlocked:17,armory:{dmg:lv,rate:lv,wall:lv}})
let row=play(K,num,{build})
fs.appendFileSync('matrix'+seed+'.jsonl',JSON.stringify({...row,lv,seed})+'\n')
}}
