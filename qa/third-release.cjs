'use strict';
// A06/A07. Exercise the actual shot and cast handlers and their combat clock.
const fs=require('node:fs'),assert=require('node:assert/strict');
process.chdir(__dirname);
if(!fs.existsSync('game.txt')){
 const raw=['systems','phaser-platform','game'].map(x=>fs.readFileSync('../'+x+'.js','utf8')).join('\n');
 fs.writeFileSync('game.txt',raw.replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset'),{flag:'wx'});
 process.on('exit',()=>fs.unlinkSync('game.txt'));
}
const kit=require('./audit-core.cjs').context(),{scene}=require('./audit-scenes.cjs');
const dt=1/60,near=(a,b)=>assert(Math.abs(a-b)<1e-5,a+' != '+b);
function fixture(type,tier,zoom,side){
 kit.T.Save.reset();Object.assign(kit.T.Save.data,{seenTutorial:true,unlocked:17});
 const {g}=scene(kit,{stage:9});g.modal=null;g.pendingPicks=0;g.setBattlePaused(false);g.startWave();g.spawnList=[];
 g.fieldZoom=zoom;g.bossDrawScale=zoom<1?.57:1;g.tier=tier;g.hero.x=side>0?140:940;
 const add=g.add,shots=[];
 g.add=new Proxy(add,{get(o,k){return k==='image'?(...args)=>{
   const p=add.image(...args);if(/^gw-(cannonball|frost-shard)/.test(args[2]))shots.push(p);
   p.setRotation=r=>{p.rotation=r;return p};return p;
 }:add[k]}});
 g.spawn(type,{x:540,y:850});const e=g.enemies.at(-1);e.stopY=e.y;g.arrive(e);
 assert(e.anim.url.includes(type+'_'+tier+'_'));e.swingDir=side;e.atkT=.001;
 e.s.setRotation=r=>{e.s.rotation=r;return e.s};
 if(e.challenge)e.challenge.done=true;
 const step=()=>{g.t+=dt;for(const t of [...g.battleTweens])t.advance(dt*1e3);g.updateEnemies(dt);};
 return {g,e,step,shots};
}
const tiers=[1,2,3],zooms=[.72,1,1.28];
for(const tier of tiers)for(const zoom of zooms)for(const dir of [-1,1])for(const blast of [false,true]){
 const {g,e,step,shots}=fixture('pirate',tier,zoom,dir);
 if(blast){e.hp=e.maxHp*.4;e.phase2=true;e.shots=2}
 const hits=[];g.hurtWall=(damage,x)=>hits.push({damage,x});
 step();assert.equal(Number(e.s.frame.name),blast?41:30);
 const grips=blast?[[-148,227],[-139,397],[108,349]]:[[44,346]];
 assert.equal(shots.length,grips.length);
 for(const [j,[dx,y]] of grips.entries()){
   const mark=g.paintedPoint(e.s,dx,y);
   near(shots[j].x,mark.x);near(shots[j].y,mark.y);
 }
 const expected=blast?[820,910,1000]:[900],dmg=blast?Math.max(1,Math.round(e.dmg/3)):e.dmg;
 const timer=[...g.battleFlights];assert.equal(timer.length,shots.length);
 for(let i=0;i<shots.length;i++){
   near(timer[i].remaining,expected[i]);timer[i].advance(expected[i]-.05);assert.equal(hits.length,i);
   timer[i].advance(.05);assert.equal(hits[i].damage,dmg);assert(!shots[i].scene);
 }
}
for(const tier of tiers)for(const slow of [false,true])for(const dead of [false,true]){
 const {g,e,step,shots}=fixture('pirate',tier,1,1);
 e.phase2=true;e.hp=e.maxHp*.4;e.shots=2;
 if(slow){e.slowT=2;e.slowMul=.45}
 const hits=[];let at=0;g.hurtWall=(damage,x)=>hits.push(at);
 step();const seen=new Set();
 for(at=0;at<=60;at++){
   if(at===6&&dead)e.dead=true;
   if(at>0)step();
   const f=Number(e.s.frame.name),painted=!e.dead&&f>=41&&f<=45;
   if(painted)seen.add(f);
   for(const p of shots)if(p.scene)assert.equal(p.visible,!painted,'cell '+f+' tick '+at);
   if(at===4){const remaining=[...g.battleFlights].map(x=>x.remaining);
     g.setBattlePaused(true);for(const tw of g.battleFlights)tw.advance(990);
     assert.deepEqual([...g.battleFlights].map(x=>x.remaining),remaining);g.setBattlePaused(false)}
 }
 if(!dead){assert.equal(seen.size,5);assert(!e.cannonStarts)}
 assert.deepEqual(hits,[50,55,60]);
}
console.log('A06 · Pirate cannon and triple barrage use painted release anchors across 3 tiers, both leans, 3 zooms and unchanged damage deadlines.');
for(const tier of tiers)for(const zoom of zooms)for(const dir of [-1,1])for(const slow of [false,true]){
 const {g,e,step,shots}=fixture('icewitch',tier,zoom,dir);
 if(slow){e.slowT=3;e.slowMul=.4;}
 const duration=Math.hypot(e.x-g.hero.x,e.y-150-(g.hero.y-140));
 let n=0;g.applyChill=(who,time)=>{assert.equal(who,g.hero);near(time,e.def.freeze.secs*Math.sqrt(g.seduce));n++;};
 step();assert.equal(shots.length,1);const p=shots[0],clock=[...g.battleFlights][0];near(clock.remaining,duration);
 assert.equal(Number(e.s.frame.name),19);assert.equal(p.visible,false);
 g.setBattlePaused(true);clock.advance(500);near(clock.remaining,duration);g.setBattlePaused(false);
 const seen=new Set();for(let i=1;i<=18;i++){
   if(i===7)g.hero.x+=dir*90;
   step();const f=Number(e.s.frame.name);seen.add(f);
   assert.equal(p.visible,f!==19&&f!==20);
   if(i===9){
     const grip=g.paintedPoint(e.s,7,53);
     assert(Math.hypot(p.x-grip.x,(p.y-grip.y)*zoom)<30);
   }
 }
 for(const f of [19,20,21])assert(seen.has(f));
 clock.advance(clock.remaining-.01);assert.equal(n,0);
 clock.advance(.01);assert.equal(n,1);assert(!p.scene);
}
{
 const {e,shots,step}=fixture('icewitch',3,1,1);step();e.dead=true;step();
 assert(shots[0].visible,'A launched shard survives the caster');
}
console.log('A07 · Witch displays one shard through release, pause, frost, movement and caster death. Impact and chill timing preserved.');
