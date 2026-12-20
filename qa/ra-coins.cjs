// Run from qa/ after preparing game.txt with run.cjs.
const {context}=require('./audit-core.cjs'),{scene,sprite}=require('./audit-scenes.cjs')
const assert=require('node:assert/strict'),{EventEmitter}=require('node:events')
const fresh=()=>{
 const k=context();k.T.Save.data.seenTutorial=true
 const {g}=scene(k)
 Object.assign(g,{pendingPicks:0,modal:null})
 g.setBattlePaused(false)
 g.hero.setDepth=n=>{g.hero.depth=n;return g.hero}
 g.hero.setDepth(42)
 return {g,k}
}
{
 const {g}=fresh()
 const home=g.heroBaseY
 // Force the formerly missed interval, independently of new coin placement bounds.
 for(const dy of [3.001,3.5,3.9999,4]){
   g.hero.y=home-dy;g.heroOut={phase:'back',homeDepth:42,hitT:0,pauseT:0}
   g.updateHeroOut(1/60)
   assert.equal(g.heroOut,null)
   assert.equal(g.hero.y,home)
 }
 let total=0
 for(let i=100;i<=980;i+=10)for(let j=300;j<=1300;j+=20){
   g.hero.x=540;g.hero.y=home
   g.dropCoins(i,j,1)
   const c=g.fieldCoins[0]
   assert(g.sendRulerForCoins(c))
   for(let step=0;step<350&&g.heroOut;step++)g.updateHeroOut(1/60)
   assert(!g.heroOut,'failed return at '+i+', '+j)
   assert.equal(g.hero.y,home)
   assert.equal(g.hero.depth,42)
   assert.equal(g.heroTargetX,g.hero.x)
   assert.equal(g.heroVx,0)
   assert.equal(g.fieldCoins.length,0)
   assert.equal(g.runGold,++total)
 }
 assert.equal(total,4539)
 console.log('RA-06 home snap, depth, resumed steering and balances on',total,'returns')
}
for(const hz of [30,60,120]){
 // Before the HUD fix this Stage 1 drop left the hero stranded at y 1452.27.
 const {g}=fresh()
 const pile={x:543.654297958173,y:260,value:1,root:sprite()}
 g.hero.x=84.2266653341678;g.hero.y=g.heroBaseY;g.fieldCoins=[pile]
 g.previewOrCollect(pile);g.previewOrCollect(pile)
 for(let i=0;i<6*hz&&g.heroOut;i++)g.updateHeroOut(1/hz)
 assert(!g.heroOut)
 assert.equal(g.runGold,1);assert.equal(g.hero.y,g.heroBaseY)
 const x=g.hero.x,shots=g.legacy.arrows
 g.spawn('grunt',{x,y:700})
 g.fireCd=0;g.heroTargetX=920
 for(let i=0;i<Math.ceil(hz/4);i++)g.updateHero(1/hz)
 assert(g.hero.x>x+20)
 assert(g.legacy.arrows>shots)
 const {g:q,k}=fresh()
 q.input=new EventEmitter();q.input.enabled=true;q.input.keyboard=new EventEmitter()
 q.game.canvas={getBoundingClientRect:()=>({width:360})}
 k.C.GameScene.prototype.setupInput.call(q)
 q.coinRecall=sprite();q.buildBar=sprite()
 q.dropCoins(200,565,8);q.dropCoins(825,903,12)
 const [a,b]=q.fieldCoins
 const tap=(obj,cancel=false)=>{
   const p={id:2,x:obj.x,y:q.fieldY?.(obj.y)??obj.y,isDown:true,wasTouch:true}
   q.input.emit('pointerdown',p,[])
   q.input.emit('pointerup',{...p,isDown:false,wasCanceled:cancel},[])
 }
 tap(a);assert(!q.heroOut&&q.coinPeek?.pile===a)
 tap(a,true);assert(!q.heroOut)
 tap(a);assert.equal(q.heroOut.pile,a);assert(q.coinRecall.visible)
 for(let i=0;i<hz*.3;i++)q.updateHeroOut(1/hz)
 tap(b);assert.equal(q.heroOut.pile,a);assert.equal(q.coinPeek.pile,b)
 tap(b);assert.equal(q.heroOut.pile,b)
 q.issueBattleCommand('focus');tap({x:530,y:690})
 assert.equal(q.commandAim,null);assert.equal(q.heroOut.phase,'back')
 tap(a);assert.equal(q.heroOut.phase,'back');assert.equal(q.coinPeek.pile,a)
 q.input.keyboard.emit('keydown-R',{})
 assert(!q.coinPeek)
 q.input.keyboard.emit('keydown-G',{})
 assert(!q.heroOut.pile&&q.coinPeek?.byKey)
 q.input.keyboard.emit('keydown-G',{});q.input.keyboard.emit('keydown-F',{})
 assert.equal(q.heroOut.pile,b)
 q.heroChillT=12
 for(let i=0;i<hz*9&&q.heroOut;i++)q.updateHeroOut(1/hz)
 assert(!q.heroOut);assert.equal(q.hero.y,q.heroBaseY);assert(!q.coinRecall.visible)
 q.sweepFieldCoins()
 assert.equal(q.runGold,20)
 console.log('RA-06/11 controls, shots, second tap, cancel, reroute, recall and chilled return passed',hz,'Hz')
}
{
 const {g}=fresh()
 let total=0
 for(const boss of [false,true]){
  g.coinBossWave=boss
  for(let x=0;x<=1080;x+=45)for(const y of [0,180,240,500,840,g.wallTop]){
    g.dropCoins(x,y,1);total++
  }
  for(const pile of g.fieldCoins){
   const y=g.fieldY?.(pile.y)??pile.y
   assert(y-105>=g.L.top+(boss?350:248))
   assert(y+85<g.L.wallTop-(boss?218:0))
   assert.equal(g.coinAt(pile.x,pile.y),pile)
   g.previewOrCollect(pile)
   assert(g.coinPeek&&g.coinPreview)
   assert(g.coinPeek.button.y+30<g.L.top+120)
   assert(g.coinPeek.button.y-30>g.L.top+49)
   g.clearCoinPreview()
  }
  g.sweepFieldCoins()
  assert.equal(g.runGold,total)
 }
 console.log('RA-12/13',total,'drops with conserved value and safe hit regions')
}
