const assert=require('node:assert/strict'),{context,noop}=require('./audit-core.cjs'),{scene,sprite}=require('./audit-scenes.cjs');
async function run(){
const K=context(),{C,T}=K;
const arm=new T.Armory(),events={on:noop,once:noop,off:noop};
Object.assign(arm,{scale:{width:1080,height:1920},events,game:{events},textures:{exists:()=>true,get:()=>({getSourceImage:()=>({height:840,width:560})})},tweens:{add:noop},input:{enabled:true},cameras:{main:{fadeIn:noop,fadeOut:noop,once:()=>{}}},scene:{isActive:()=>true,start:noop,restart:noop}});
arm.add=new Proxy({},{get:(_,k)=>(x,y,v)=>{const s=sprite(x,y,v);s.type=k==='text'?'Text':k;s.text=k==='text'?String(v):'';s.removeAll=()=>{s.list=[];return s};return s}});
T.Save.data.gold=1000;arm.init({tab:'upgrades'});arm.create();
console.log('Before touchcancel test',T.Save.data.gold);
arm.rows[0].buy.emit('pointerdown',{id:1,wasTouch:true,wasCanceled:false});arm.rows[0].buy.emit('pointerup',{id:1,wasTouch:true,wasCanceled:true});
await new Promise(f=>setImmediate(f));
console.log('After touchcancel test',T.Save.data.gold,T.Save.level(arm.rows[0].def.id));
assert.equal(T.Save.data.gold,1000)
const btn=arm.rows[0].buy,press={id:1,wasTouch:true}
btn.emit('pointerdown',press);btn.emit('pointerup',{id:2,wasTouch:true});btn.emit('pointerupoutside',press);btn.emit('pointerup',press)
btn.emit('pointerdown',press);btn.emit('pointerout',press);btn.emit('pointerup',press)
btn.emit('pointerdown',press);btn.emit('pointerup',{...press,event:{type:'touchcancel'}})
await new Promise(f=>setImmediate(f))
assert.equal(T.Save.data.gold,1000)
btn.emit('pointerdown',press);btn.emit('pointerup',press)
await new Promise(f=>setImmediate(f))
assert.equal(T.Save.data.gold,960)
console.log('Armory invalid presses rejected. Legitimate purchase debited 40.')
const ga=sprite(),k=scene(context()).g;k.input=ga;ga.enabled=true;C.GameScene.prototype.setupInput.call(k);k.modal=null;k.setBattlePaused(false);k.waveActive=true;
let n=0;k.castPower=()=>n++;k.powerButtonArt=noop;k.makeBarrageButton();const b=k.powerButtons[0].c
b.emit('pointerdown',press);b.emit('pointerup',{...press,wasCanceled:true})
b.emit('pointerdown',press);b.emit('pointerup',{...press,id:2});b.emit('pointerupoutside',press);b.emit('pointerup',press)
assert.equal(n,0)
b.emit('pointerdown',press);b.emit('pointerup',press);assert.equal(n,1)
console.log('Powers invalid presses rejected. One normal activation.')
}
run().catch(e=>{console.error(e);process.exitCode=1})
