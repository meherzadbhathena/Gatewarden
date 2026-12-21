'use strict';
// Simulate both renderer profiles against the actual sheet catalog and scene methods.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {context,noop}=require('./audit-core.cjs'),{sprite}=require('./audit-scenes.cjs');
function kit(hd,full){
  const read=fs.readFileSync;
  let source=['systems','phaser-platform','game'].map(n=>read(path.join(__dirname,'..',n+'.js'),'utf8'))
    .join('\n').replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset');
  if(hd)source=source.replace('let gl=0,mobile=false,memory=0','let gl=8192,mobile=false,memory=0');
  if(full)source=source.replace('let preferCompact=false,full=false','let preferCompact=false,full=true');
  try{fs.readFileSync=(p,...args)=>p==='game.txt'?source:read(p,...args);return context();}
  finally{fs.readFileSync=read;}
}
for(const [hd,full] of [[false,false],[true,false],[true,true]]){
 const {C,T,ctx}=kit(hd,full);
 for(const id of ['boss','vampire','pirate','empress','usurper','succubus']){
  for(const tier of [1,2,3]){
   const g=new C.GameScene(),textures=new Set(),loads=new Map(),removed=[],shutdown=[];
   const compactHD=hd&&!full&&['usurper','succubus'].includes(id);
   const a=T.sheets[C.ENEMIES[id].tex+'_'+(compactHD?1:tier)],key='anim:'+a.url;
   const q={x:315,y:945,id,hp:100,maxHp:100,down:0,attackT:0,hurtT:0,ultT:0,moving:true,face:1,guards:[]};
   const sheet=(k,url,opts)=>{
     assert(!loads.has(k),'Duplicate load '+k);
     loads.set(k,{url,...opts});
   };
   Object.assign(g,{tier,t:.2,companion:q,companionIdForRun:()=>id,
     textures:{exists:k=>textures.has(k),remove(k){textures.delete(k);removed.push(k)},getTextureKeys:()=>[...textures]},
     add:{image:sprite,graphics:sprite},load:{spritesheet:sheet,on:noop,off:noop},
     events:{once:(k,f)=>{if(k==='shutdown')shutdown.push(f)}}});
   ctx.ownBattleMedia(g);
   assert.equal(g.queueCompanionArt(tier),id==='boss'?3:2);
   assert.equal(loads.get(key).frameWidth,full?380:compactHD?95:190);
   assert.equal(loads.get(key).frameHeight,full?500:compactHD?125:250);
   assert.equal(loads.get('gw-court:face-'+id).frameWidth,320);
   if(['usurper','succubus'].includes(id))assert.equal(a.walk.length,hd?24:12);
   for(const k of loads.keys())textures.add(k);
   assert.equal(g.queueCompanionArt(tier),0);
   g.initCompanionArt();
   const v=g.companionArt,s=v.body;
   assert.equal(s.texture.key,key);
   assert(a.walk.includes(s.frame.name));
   q.attackT=.28;g.renderCompanion(1/60);
   assert(!a.walk.includes(s.frame.name));
   assert(Number.isInteger(s.frame.name));
   q.hurtT=.18;g.renderCompanion(1/60);
   assert((a.hit||a.bossClips.hit.frames).includes(s.frame.name));
   q.attackT=q.hurtT=0;q.ultT=.7;g.renderCompanion(1/60);
   assert(Number.isInteger(s.frame.name)&&!a.walk.includes(s.frame.name));
   q.down=19.4;g.renderCompanion(1/60);
   if(id==='boss')assert.equal(s.texture.key,'anim:'+a.defeatUrl);
   else assert(a.defeat.includes(s.frame.name));
   q.down=17;g.renderCompanion(1/60);assert(!s.visible);
   q.down=q.ultT=0;g.renderCompanion(1/60);
   assert(s.visible&&s.texture.key===key&&a.walk.includes(s.frame.name));
   textures.delete(key);g.initCompanionArt();textures.add(key);
   g.renderCompanion(1/60);
   assert.equal(g.companionArt.body.texture.key,key,'Recovered companion sheet');
   if(id==='boss'){
     q.guards=[{x:100,y:840,attackT:.32},{x:780,y:850,attackT:0}];
     textures.add('anim:'+T.sheets.royal_guard.url);
     g.renderCompanion(1/60);
     const soldiers=g.companionArt.guards;assert.equal(soldiers.length,2);
     assert(T.sheets.royal_guard.attack.includes(soldiers[0].frame.name));
     assert(T.sheets.royal_guard.idle.includes(soldiers[1].frame.name));
     q.guards=[];g.renderCompanion(1/60);assert(soldiers.every(o=>!o.visible));
   }
   for(const f of shutdown)f();
   assert(removed.includes(key));assert(removed.includes('gw-court:face-'+id));
  }
 }
}
console.log('Companion preloading, compact and HD frame selection, attacks, injury, fall, return, guards, retry and release passed.');
