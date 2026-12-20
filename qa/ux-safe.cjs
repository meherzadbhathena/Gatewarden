const {context}=require('./audit-core.cjs'),{scene,sprite}=require('./audit-scenes.cjs'),assert=require('node:assert/strict')
let posts=0
for(const width of [320,390,430])for(const bottom of [0,34]){
 const k=context(); k.ctx.window.innerWidth=width;k.ctx.window.innerHeight=width*1920/1080
 k.ctx.document.getElementById=id=>id==='safe-probe'?{}:null
 k.ctx.getComputedStyle=()=>({paddingTop:'0px',paddingBottom:bottom+'px'})
 const {g}=scene(k);g.modal=null;g.pendingPicks=0;g.setBattlePaused(false)
 g.game.canvas={getBoundingClientRect:()=>({width})}
 g.input=sprite();g.input.enabled=true;k.C.GameScene.prototype.setupInput.call(g)
 g.makeCommandHud();const bar=g.commandButtons.post
 const marker=g.fieldY(g.heroBaseY+30)
 assert(marker+12*g.fieldZoom<bar.y-48)
 g.addRoyalGuard()
 for(const x of k.C.ALLY_SLOTS){
   g.issueBattleCommand('post')
   const p={x,y:g.fieldY(g.wallTop+60),id:1,wasTouch:true}
   g.input.emit('pointerdown',p,[]);g.input.emit('pointerup',{...p,y:p.y+7*1080/width})
   const cx=g.royalGuards[0].postX;assert.equal(cx,Math.min(955,Math.max(125,x)))
   g.issueBattleCommand('post')
   const tap={...p,y:marker,x:cx}
   g.input.emit('pointerdown',tap,[]);g.input.emit('pointerup',tap)
   assert.equal(g.royalGuards[0].postX,null);posts++
 }
 g.waveHp=1;g.spawn('grunt',{x:440,y:440});g.issueBattleCommand('focus')
 const press={id:1,x:440,y:g.fieldY(440),wasTouch:true},p2={...press,id:2}
 g.input.emit('pointerdown',press,[]);g.input.emit('pointerdown',p2,[])
 g.input.emit('pointerup',p2);assert.equal(g.commandAim,'focus')
 g.input.emit('pointerup',{...press,y:press.y+7*1080/width});assert.equal(g.focusTarget,g.enemies[0])
 g.input.emit('pointerdown',press,[]);g.input.emit('pointerup',{...press,x:press.x+90,wasCanceled:true});assert.equal(g.heroTargetX,540)
 g.input.emit('pointerdown',press,[]);g.input.emit('pointerup',{...press,x:press.x+90});assert(g.heroTargetX>540)
 g.subText=sprite();g.stageHeading='Stage'
 g.banner=k.C.GameScene.prototype.banner;g.updateFoeNotice=k.C.GameScene.prototype.updateFoeNotice
 g.foeQueue=['runner'];g.t=1;g.banner('WAVE 1','Wave ready');assert.equal(g.subText.text,'Wave ready')
 g.t=3;g.updateFoeNotice(.1);g.refreshHudNotice();assert.equal(g.subText.text,'The Rogue')
 g.bossAlertUntil=6;g.bossAlertText='Alert';g.updateFoeNotice(.1);g.refreshHudNotice();assert.equal(g.subText.text,'Alert')
 g.t=7;g.updateFoeNotice(1.4);g.refreshHudNotice();assert.equal(g.subText.text,'Tap Rogues on the wall')
 let hits=0;g.cameras.main.shake=g.cameras.main.flash=()=>hits++;g.setReducedEffects(true)
 k.C.GameScene.prototype.combatShake.call(g,180,.006);k.C.GameScene.prototype.combatFlash.call(g,100,200,100,200);assert.equal(hits,0)
 g.setReducedEffects(false);k.C.GameScene.prototype.combatShake.call(g,180,.006);assert.equal(hits,1)
 console.log(width,bottom,'marker clearance',((bar.y-48-marker-12*g.fieldZoom)*width/1080).toFixed(1),'CSS px')
}
console.log(posts,'guard post and return gestures, vertical drift, secondary pointer, canceled drag, HUD priority and reduced-mode checks passed')
