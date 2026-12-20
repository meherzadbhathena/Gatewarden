// Node-only regression tests. Run with node qa/motion-interface.cjs or
// as part of the standard suite while its temporary game.txt exists.
const fs=require('node:fs'), assert=require('node:assert/strict')
const {context}=require('./audit-core.cjs'), {sprite}=require('./audit-scenes.cjs')
process.chdir(__dirname)
const standalone=!fs.existsSync('game.txt')
if(standalone){
 const text=['systems','phaser-platform','game'].map(n=>fs.readFileSync('../'+n+'.js','utf8')).join('\n')
 fs.writeFileSync('game.txt',text.replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset'),{flag:'wx'})
}
let kit
try{kit=context()}finally{if(standalone)fs.unlinkSync('game.txt')}
const {C,T}=kit

// Test the same projection that positions the painted throne, slots, labels,
// and button band. Both ruler textures are anchored at the same step.
for(const [H,top,bottom] of [[1760,149,115],[1843,69,0],[1920,0,0],[2337,163,94],[2400,0,0],[1760,230,120]]){
 const menu=new T.Menu();menu.L={H,top,bottom}
 const b=menu.courtLayout()
 assert(b.headH>=190 && b.dais-b.throneH>=top+b.headH-.001)
 assert(b.imageH>200)
 assert(b.rivalBase(0)-b.imageH>=b.dais+30)
 assert(b.rivalBase(0)+80<=b.rivalBase(1)-b.imageH)
 assert(b.rivalBase(1)+80<=b.buttonY-b.buttonsH/2)
 assert(b.buttonY+b.buttonsH/2<=H-bottom)
}

// The entrance may only change opacity. In reduced mode it must settle
// synchronously. Never require a texture to complete the entrance queue.
for(const reduced of [false,true])for(const available of [false,true]){
 const m=new T.Menu(),slot=sprite(190,1150),c={addAt(){},list:[slot]},tweens=[]
 const rival={view:slot,nameText:sprite(),subText:sprite()}
 m.textures={exists:()=>available}
 m.court=c;T.Save.data.reducedEffects=reduced;T.Sfx.play=()=>{}
 m.tweens={add:q=>tweens.push(q)}
 m.add={image:(x,y)=>sprite(x,y)}
 let calls=0
 m.courtArrival(c,rival,()=>calls++)
 assert.equal(!!tweens.length,!reduced&&available)
 for(const tween of tweens){
  for(const k of ['x','y','scale','rotation'])assert(!(k in tween))
  tween.onComplete?.()
 }
 assert.deepEqual([slot.x,slot.y],[190,1150])
 assert.equal(calls,1)
 assert.equal(rival.busy,false)
}

// One fixed-size, cached miniature per affected upgrade, with a graceful
// fallback if the renderer cannot allocate an extra small surface.
{
 const g=new C.GameScene(),drawn=new Map()
 const ctx=new Proxy({createLinearGradient:()=>({addColorStop(){}})},{get:(o,k)=>o[k]??(()=>{})})
 g.textures={exists:k=>drawn.has(k),createCanvas:(key,w,h)=>({getContext:()=>ctx,refresh:()=>drawn.set(key,w*h)})}
 for(const id of ['medic','physician','ironWill','executioner']){
  const card=C.CARDS.find(c=>c.id===id),key=g.upgradeBadgeKey(card)
  assert.notEqual(key,card.icon)
  assert.equal(key,g.upgradeBadgeKey(card))
  assert.equal(drawn.get(key),128*128)
 }
 assert.equal(drawn.size,4)
 g.textures={exists:()=>false,createCanvas:()=>null}
 for(const card of C.CARDS)assert.equal(g.upgradeBadgeKey(card),card.icon)
}

// Verify dimming and readiness are backed by geometry in Canvas. A tint
// property alone cannot distinguish the states when opening the local file.
{
 const g=new C.GameScene(),draw=[],art=sprite(),st=sprite(),under=sprite()
 art.setTint=()=>assert.fail('cooldown must not depend on setTint')
 under.fillStyle=(color,alpha)=>{draw.push([color,alpha]);return under}
 under.lineBetween=(...v)=>{draw.push(['line',...v]);return under}
 g.powerButtons=[{id:'barrage',art,g:under,status:st}]
 g.powerState={effects:{},cooldowns:{}}
 g.waveActive=true;g.barrageCharge=38;g.updateBarrageButton(true)
 assert.match(st.text,/38%/)
 assert(draw.some(([color,alpha])=>color===0x07121e&&alpha>.45))
 draw.length=0;g.barrageCharge=100;g.updateBarrageButton(true)
 assert.equal(st.text,'READY')
 assert.equal(draw.filter(a=>a[0]==='line').length,2)
 assert(!draw.some(a=>a[0]===0x07121e))
 g.paused=true;g.updateBarrageButton(true)
 assert.equal(st.text,'PAUSED')
}
console.log('Court safe areas, stationary arrival, cached miniature badges and Canvas readiness passed.')
