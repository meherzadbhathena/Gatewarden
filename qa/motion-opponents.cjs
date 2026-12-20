// Run under qa/run.cjs's stripped game source. The engine-independent timeline
// checks exercise normal speed, paused playback, scene cleanup and all tiers.
'use strict';
const assert=require('node:assert/strict');
const {context}=require('./audit-core.cjs');
const {scene}=require('./audit-scenes.cjs');
const kit=context(),{T,C}=kit;
function arena(stage=9){
 T.Save.reset();Object.assign(T.Save.data,{seenTutorial:true,unlocked:17});
 const {g,tick}=scene(kit,{stage});
 g.modal=null;g.pendingPicks=0;g.setBattlePaused(false);g.startWave();g.spawnList=[];
 g.markPending=false;g.siegeMark=null;g.fireCd=999;
 let time=0;
 g.frame=()=>{time+=1000/60;tick(1/60);g.update(time,1000/60);};
 return g;
}
const foe=(g,type,tier)=>{
 g.tier=tier;g.spawn(type,{x:550,y:800});let e=g.enemies.at(-1);e.recoilDir=1;
 if(e.challenge)e.challenge.done=true;
 return e;
};
const actors=['runner','archer','dancer','enchantress','temptress','icewitch','cupid','burglar','fatale','whip','boss','grunt'];
let count=0;
for(const tier of [1,2,3])for(const type of actors){
 // Deliberately drop the packed pages to keep the procedural backup under test.
 const g=arena();
 g.textures.exists=k=>!String(k).endsWith('_fall.webp');
 const e=foe(g,type,tier);
 assert(e.anim&&e.s,type);
 assert(e.anim.url.includes('_'+tier+'_'),type+' tier '+tier);
 const s=e.s,start=s.texture.key,ready=new Set();
 const source={image:{}};
 const f={source,cutX:0,cutY:0,cutWidth:e.anim.fw,cutHeight:e.anim.fh,name:type==='grunt'?17:0};
 Object.assign(s,{frame:f,originX:e.anim.ox,originY:e.anim.oy,width:e.anim.fw,height:e.anim.fh});
 g.textures.getFrame=()=>f;
 const old=g.textures.createCanvas;g.textures.createCanvas=(key,...args)=>{ready.add(key);return old(key,...args);};
 g.textures.remove=k=>ready.delete(k);
 s.once=(key,fn)=>s.on(key,fn);
 s.destroy=()=>{s.emit('destroy');s.scene=null;};
 const seen=[];
 const set=s.setFrame.bind(s);
 s.setFrame=n=>{seen.push([s.texture.key,n]);return set(n);};
 const setTx=s.setTexture.bind(s);
 s.setTexture=(k,n)=>{seen.push([k,n]);return setTx(k,n);};
 g.killEnemy(e);
 const tw=[...g.battleFlights][0];assert(tw,type+' registered');
 const before=tw.getValue();tw.pause();tw.advance(250);assert.equal(tw.getValue(),before);tw.resume();
 tw.advance(16);
 assert.equal(s.texture.key,start,type+' should start on the active drawing');
 for(let i=0;i<15;i++)tw.advance(25);
 assert(s.gwFallRig||type==='grunt',type+' articulated stage');
 for(let k=0;k<95;k++)tw.advance(20);
 assert(!s.scene);assert.equal(ready.size,0,'transient texture released');
 assert(!g.battleFlights.has(tw));assert(!g.battleTweens.has(tw));
 if(type==='boss'){assert(seen.every(([k,i])=>k!==start||e.anim.hit.includes(i)));assert.equal(g.warlordDefeats,0);}
 if(type==='grunt'){
  const body=seen.filter(([k,i])=>k.includes('_defeat.')).map(([,i])=>i);
  assert.deepEqual(body,[7,8,9]);assert(!body.some(i=>i<7));
 }
 assert(C.labSequences(g,type,tier).some(x=>x.name==='defeat'),type+' gallery fall');
 count++;
}
console.log(count+' tier-specific falls preserve the entry drawing and release the texture');
for(const type of ['courtesan','maiden','wench','usurper','succubus']){
 const g=arena(),e=foe(g,type,3);g.killEnemy(e);
 let ticks=0;while(g.waveActive&&ticks<150){g.frame();ticks++;}
 assert(ticks>=49&&ticks<=(e.def.boss?67:53),type+' wave clear tick '+ticks);
 assert(!g.battleFlights.size);assert(e.s.scene,'cosmetic tail can continue');
 console.log(type+' cleared on tick '+ticks);
}
{
 const g=arena(),e=foe(g,'wench',3);
 const hazard=g.battleTween({duration:1700},true,true);
 g.killEnemy(e);
 for(let i=0;i<80;i++)g.frame();
 assert(g.waveActive&&g.battleFlights.has(hazard));
 for(let i=0;i<35;i++)g.frame();
 assert(!g.waveActive);
}
for(const type of ['courtesan','usurper']){
 const g=arena(),e=foe(g,type,3);
 e.s.setFrame(4);
 g.tearCostume(e);
 const t=e.tornAt;assert(e.torn&&Number.isFinite(t));assert.equal(e.s.frame.name,4);
 const shapes=[];
 const graphic={fillStyle(){return this;},fillPoints(points){for(const p of points){assert(Number.isFinite(p.x)&&Number.isFinite(p.y));}shapes.push(points);return this;},fillTriangle(){return this;}};
 e.s.originY=e.anim.oy;e.s.displayHeight=e.anim.fh;e.s.displayWidth=e.anim.fw;
 g.drawTornHem(graphic,e);assert(shapes.length>1);
 g.t+=1;g.tearCostume(e);assert.equal(e.tornAt,t);
}
console.log('Real hazards still block the wave, torn state keeps the same frame.');
