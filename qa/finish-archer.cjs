// Combat stance, pivot interruptions and drop-in sprites.
'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const {context}=require('./audit-core.cjs'),{scene}=require('./audit-scenes.cjs');
process.chdir(__dirname);
function load(){
 if(fs.existsSync('game.txt'))return context();
 const s=['systems','phaser-platform','game'].map(n=>fs.readFileSync('../'+n+'.js','utf8')).join('\n');
 fs.writeFileSync('game.txt',s.replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset'),{flag:'wx'});
 try{return context()}finally{fs.unlinkSync('game.txt')}
}
const kit=load();
function trial(tier,dir,hz,cancel){
 kit.T.Save.reset();Object.assign(kit.T.Save.data,{seenTutorial:true,unlocked:17});
 const {g}=scene(kit,{stage:10});
 g.pendingPicks=0;g.modal=null;g.setBattlePaused(false);g.startWave();g.spawnList=[];g.tier=tier;
 g.addAlly(275);const a=g.allies[0],dt=1/hz;
 a.joining=false;a.s.y=a.baseY;
 g.spawn('runner',{x:a.x+95*dir,y:g.heroBaseY});
 const e=g.enemies.at(-1);
 Object.assign(e,{state:'dagger',y:g.heroBaseY,hp:999,defenderTarget:a});
 const bow=a.s.texture.key,side='anim:'+a.anim.defenseUrl;
 let hits=0;
 g.damage=()=>{hits++};
 const frames=[];
 function tick(){
   g.updateAllies(dt);
   const f=Number(a.s.frame.name);
   if(a.s.texture.key===side){
     assert.equal(a.s.scaleY,202/226);assert.equal(a.s.scaleX,a.s.scaleY);
     assert(Number.isInteger(f)&&f>=0&&f<56);frames.push(f)
   }else{assert.equal(a.s.texture.key,bow);assert.equal(a.s.scaleY,1)}
   assert(Math.abs(a.s.y-a.baseY)<=2);
   if(a.defense)assert.equal(g.defenderAim(a).y,a.s.y-260*.54);
 }
 if(cancel){
   // Reverse while moving, then reverse again. The first frame after
   // each interruption must be adjacent and remain on the same route.
   for(let i=0;i<Math.round(hz*.25);i++)tick();
   assert(frames.length>0);
   const n=frames.at(-1);
   e.dead=true;tick();assert(Math.abs(frames.at(-1)-n)<=1);
   const m=frames.at(-1);
   e.dead=false;tick();assert(Math.abs(frames.at(-1)-m)<=1);
   e.dead=true;
   for(let i=0;i<hz*.6;i++)tick();
   assert(!a.defense);assert.equal(a.s.texture.key,bow);assert.equal(hits,0);
   assert(frames.every(f=>f>=40&&f<=44));return
 }
 for(let i=0;i<Math.ceil(hz*1.85);i++)tick();
 assert.equal(hits,1);
 e.dead=true;
 for(let i=0;i<Math.ceil(hz*.58);i++)tick();
 const turns=[...new Set(frames.filter(f=>f>=40))];
 assert.deepEqual(turns,Array.from({length:16},(_,i)=>40+i));
 assert(!a.defense);assert.equal(a.s.texture.key,bow);
}
let count=0;
for(let t of [1,2,3])for(let d of [-1,1])for(let hz of [30,60,120])for(let cancel of [false,true]){
 trial(t,d,hz,cancel);count++
}
console.log('A17 passed '+count+' normal and interrupted changes of stance across both directions and three update rates.');
