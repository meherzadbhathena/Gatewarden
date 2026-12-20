// A02, A05. Run with node qa/third-field.cjs or as part of qa/run.cjs.
'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
process.chdir(__dirname);
if (!fs.existsSync('game.txt')) {
 const source=['systems','phaser-platform','game'].map(x=>fs.readFileSync('../'+x+'.js','utf8')).join('\n');
 fs.writeFileSync('game.txt',source.replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset'),{flag:'wx'});
 process.on('exit',()=>fs.unlinkSync('game.txt'));
}
const K=require('./audit-core.cjs').context(),{scene}=require('./audit-scenes.cjs'),{C,T}=K;
const close=(x,y)=>assert(Math.abs(x-y)<1e-5,x+' != '+y);
function arena(hz,ruler='queen'){
 T.Save.reset();Object.assign(T.Save.data,{unlocked:17,seenTutorial:true});
 const init=C.GameScene.prototype.init;
 C.GameScene.prototype.init=function(data){return init.call(this,{...data,seed:5})};
 const {g,tick}=scene(K,{stage:6,ruler});C.GameScene.prototype.init=init;
 g.modal=null;g.pendingPicks=0;g.setBattlePaused(false);
 g.prepareTierArt=()=>{};g.startWave();g.spawnList=[];
 g.heroAnim=T.sheets[g.heroTex()];g.hero.displayHeight=g.heroAnim.fh;
 let frame=0;
 g.run=n=>{while(n-->0){tick(1/hz);g.update(++frame*1000/hz,1000/hz)}};
 g.foe=(type,x,y)=>{g.spawn(type,{x,y});return g.enemies.at(-1)};
 return g;
}
for(const ruler of ['king','queen'])for(const hz of [30,60,120])for(const y of [1080,1250,1300]){
 const g=arena(hz,ruler),e=g.foe('grunt',540,y);
 const trips=[],hurt=g.hurtDefender.bind(g);
 g.hurtDefender=(a,d,o)=>{if(o.kind==='field')trips.push([g.heroOut.phase,g.t]);return hurt(a,d,o)};
 g.dropCoins(540,920,5,false);g.sendRulerForCoins(g.fieldCoins[0]);
 for(let n=0;n<hz*5&&g.heroOut;n++)g.run(1);
 assert(!g.heroOut);assert.equal(g.runGold,5);assert.equal(g.heroMaxHp-g.heroHp,6);
 assert.deepEqual(trips.map(([p])=>p),['out','back']);
 assert(trips[1][1]-trips[0][1]>=.5-1e-8);
}
{
 const g=arena(60),e=g.foe('grunt',540,500);
 g.dropCoins(540,365,5,false);g.sendRulerForCoins(g.fieldCoins[0]);
 for(let i=0;i<5;i++)g.updateHeroOut(1/60);
 assert.equal(g.heroOut.hitT,0);
 const before=g.heroHp;
 for(let i=0;i<31;i++){
  e.y=g.hero.y;g.updateHeroOut(1/60);
  assert.equal(before-g.heroHp,i===30?6:3);
 }
}
console.log('A02 · Both rulers cross Belle on the way out and back at 30, 60 and 120 Hz. Damage totals 6 at all three start heights. Sustained contact hits every half second.');
function observe(g){
 const images=[];
 const old=g.add.image,damage=g.damage.bind(g);
 let result;
 g.add=new Proxy(g.add,{get:(t,k)=>k!=='image'?t[k]:(...args)=>{
   const s=old(...args);
   if(args[2]==='arrow'){images.push(s);s.setRotation=r=>{s.rotation=r;return s}}
   return s;
 }});
 g.damage=(actor,n,options)=>{
   if(options.source==='tower'){
      const a=images[0];result={actor,x:a.x,y:a.y};
      close(a.x,actor.x);close(a.y,actor.y-(actor.def.hitY||60));
   }
   return damage(actor,n,options);
 };
 return {images,hit:()=>result};
}
for(const hz of [30,60,120])for(const right of [false,true])for(const x of [187,455]){
 const g=arena(hz);g.hero.x=g.heroTargetX=right?110:970;g.buildTower();
 if(right){g.buildTower();g.towers.shift()}
 const e=g.foe('brute',right?1080-x:x,610),before=e.amazon.hp;
 const o=observe(g);
 for(let n=0;n<hz*2&&!o.hit();n++)g.run(1);
 assert.equal(o.hit().actor,e);assert.equal(before-e.amazon.hp,14);
}
for(const invalid of ['dead','airborne',null]){
 const g=arena(60),e=g.foe('brute',452,610);
 g.buildTower();const t=g.towers[0],o=observe(g);
 t.cd=0;g.updateTowers(1/60);
 const tw=[...g.battleFlights][0],a=o.images[0];
 const duration=1000*(.18+Math.hypot(e.x-t.x,e.y-t.y+150)/2600);
 close(tw.remaining,duration);
 tw.advance(duration*.2);g.setBattlePaused(true);
 const frozen=[a.x,a.y,tw.remaining];tw.advance(800);assert.deepEqual([a.x,a.y,tw.remaining],frozen);
 g.setBattlePaused(false);
 const px=a.x,py=a.y;
 e.x=335;e.y=720;e.state='attack';
 tw.advance(duration*.3);
 close(a.rotation,Math.atan2((a.y-py)*g.fieldZoom,a.x-px)+Math.PI/2);
 if(invalid)e[invalid]=true;
 tw.advance(duration*.5);
 assert(!g.battleFlights.has(tw));assert(!a.scene);
 assert.equal(!!o.hit(),!invalid);
}
console.log('A05 · Both towers hit moving targets at their current position at three refresh rates. Heading, flight time, pause, dead and airborne targets checked.');
