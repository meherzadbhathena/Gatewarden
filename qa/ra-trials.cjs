// RA-16 to RA-18. Real GameScene with simulated viewport, storage and input.
// The render probes assert that draw transforms never feed back into combat.
const {context,noop}=require('./audit-core.cjs'),{scene,sprite}=require('./audit-scenes.cjs')
const assert=require('node:assert/strict'),{EventEmitter}=require('node:events')
const make=Function('noop','assert','sprite','return ('+scene.toString().replace(
 'g.init({mode,stage,startWave:wave});',
 'kit.attach(g);g.init({mode,stage,startWave:wave,trial:kit.trial,seed:729});')+')')(noop,assert,sprite)
function setup({height=1920,top=0,bottom=0,trial=true,stage=16,practice=false,ruler='queen'}={}){
 const k=context(),{ctx,C,T}=k
 k.trial=trial
 T.Save.data.seenTutorial=true
 T.Save.data.unlocked=17
 T.Save.data.stars={[stage]:1}
 ctx.window.innerWidth=1080;ctx.window.innerHeight=height
 ctx.document.getElementById=id=>id==='safe-probe'?{}:null
 ctx.getComputedStyle=()=>({paddingTop:top+'px',paddingBottom:bottom+'px'})
 k.attach=g=>{
    g.scale.height=height
    g.input=Object.assign(new EventEmitter(),{enabled:true,keyboard:new EventEmitter()})
    g.events=new EventEmitter()
    g.children={list:[]}
    if(practice)delete g.showBossIntro
    g.game.canvas={getBoundingClientRect:()=>({width:360,height:height/3})}
 }
 return {...make(k,{stage,ruler}),C,T,k}
}
for(const ruler of ['queen','king']){
 const {g}=setup({practice:true,ruler})
 assert(g.crownTrial&&g.modal==='intro'&&g.drainPractice&&!g.drainPractice.success&&g.paused)
 const original=g.t,health=g.wallHp
 for(let i=0;i<30;i++)g.events.emit('update',i*40,40)
 assert.equal(g.drainPractice.age,0)
 g.moveKeys={LEFT:{isDown:true}}
 for(let i=0;i<18;i++)g.events.emit('update',i*40,40)
 assert(!g.drainPractice.success)
 g.events.emit('update',720,40)
 assert(g.drainPractice.holdPaused&&!g.drainPractice.success)
 for(let i=19;i<43;i++)g.events.emit('update',i*40,40)
 assert.equal(g.drainPractice.success,true)
 assert.equal(g.t,original);assert.equal(g.wallHp,health);assert.equal(g.hero.x,540)
 const close=g.dismissIntro;close();close()
 assert.equal(g.modal,'cards');assert.equal(g.drainPractice,null);assert.equal(g.input.keyboard.listenerCount('keydown-LEFT'),0)
 const {g:skip}=setup({practice:true,ruler})
 skip.dismissIntro();assert.equal(skip.modal,'cards')
}
console.log('RA-16 tested both rulers, practice success, skip, no live time and no leaked keys')
const heights=[{height:1760,top:82,bottom:75},{height:1920},{height:2340,top:160,bottom:96},{height:2400}]
for(const trial of [true,false]){
 let ref
 for(const view of heights){
  const {g,C,tick}=setup({...view,trial})
  assert.equal(g.wallTop,1360);assert.equal(g.crownTrial,trial)
  assert(g.fieldY(g.heroBaseY+42)<g.H-g.L.bottom-398)
  assert(Math.abs(g.worldY(g.fieldY(930))-930)<1e-8)
  assert.equal(g.fieldY(g.wallTop),g.L.wallTop)
  const actor={active:true,visible:true,type:'Image',depth:10,scaleX:.7,scaleY:.65,y:680,gwBossPaint:true}
  const marker={...actor,type:'Graphics',depth:51,y:0,gwBossPaint:false,scaleY:1}
  const ui={...actor,depth:71,y:105}
  g.children.list=[actor,marker,ui]
  g.events.emit('prerender')
  assert.equal(actor.y,g.fieldY(680))
  assert.equal(actor.scaleX,.7*g.bossDrawScale)
  assert.equal(marker.scaleY,g.fieldZoom)
  assert.equal(ui.y,105)
  g.events.emit('render')
  assert.equal(actor.y,680);assert.equal(actor.scaleX,.7);assert.equal(actor.scaleY,.65)
  assert.equal(marker.scaleY,1);assert.equal(marker.y,0)
  g.modal=null;g.pendingPicks=0;g.setBattlePaused(false)
  g.startWave();g.spawnList=[]
  g.spawn('succubus',{x:540,y:680,encounter:true})
  const e=g.enemies[0]
  g.spawn('grunt',{x:255,y:40})
  g.heroAnim=g.heroAnim||null;g.prepareTierArt=()=>{}
  C.GameScene.prototype.setupInput.call(g)
  g.issueBattleCommand('focus')
  const p={id:1,x:540,y:g.fieldY(e.y)-100,wasTouch:true}
  g.input.emit('pointerdown',p,[]);g.input.emit('pointerup',p,[])
  assert.equal(g.focusTarget,e)
  g.hero.x=g.heroTargetX=100
  const trace=[]
  for(let i=0;i<360&&!g.over;i++){
    tick(1/60);g.update(i*1000/60,1000/60)
    trace.push([e.y,e.swoopAge,e.challenge.done,e.challenge.left,g.heroHp,g.wallHp,g.legacy.arrows,g.enemies[1]?.y])
  }
  assert.equal(g.bossEvents[0].outcome,'interrupted')
  if(ref)assert.deepEqual(trace,ref);else ref=trace
 }
}
console.log('RA-17 matching movement, shots, challenge and health on 4 layouts in campaign and Trial, including safe insets')
;(async()=>{
 const {g,T}=setup()
 await T.Save.persist()
 const record=T.Save.data,unlocked=record.unlocked
 g.heroHp=g.heroMaxHp;g.wallHp=g.wallMax
 const first=g.battleReceipt(record,'victory')
 assert.equal(first.stars,3);assert(!first.firstClear);assert.equal(record.trials[16],3);assert.equal(record.stars[16],1)
 g.wallHp=10;g.battleReceipt(record,'victory')
 assert.equal(record.trials[16],3);assert.equal(record.stars[16],1)
 assert.equal(record.unlocked,unlocked)
 g.crownTrial=false;g.wallHp=g.wallMax*.55
 g.battleReceipt(record,'victory')
 assert.equal(record.trials[16],3);assert.equal(record.stars[16],2)
 console.log('RA-18 separate bests across higher Trial win, lower Trial repeat and regular campaign replay')
})().catch(e=>{console.error(e);process.exitCode=1})
