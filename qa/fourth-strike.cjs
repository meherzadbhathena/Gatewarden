'use strict';
// Run with node qa/fourth-strike.cjs from a desktop build or from the QA suite.
const fs=require('node:fs'),assert=require('node:assert/strict');
process.chdir(__dirname);
if(!fs.existsSync('game.txt')){
 const raw=['systems','phaser-platform','game'].map(x=>fs.readFileSync('../'+x+'.js','utf8')).join('\n');
 fs.writeFileSync('game.txt',raw.replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset'),{flag:'wx'});
 process.on('exit',()=>fs.unlinkSync('game.txt'));
}
const K=require('./audit-core.cjs').context(),{scene}=require('./audit-scenes.cjs'),{T}=K;
function encounter(type,tier,tower,exposed=false){
 T.Save.reset();Object.assign(T.Save.data,{unlocked:17,seenTutorial:true});
 const {g}=scene(K,{stage:6});
 g.modal=null;g.pendingPicks=0;g.setBattlePaused(false);g.prepareTierArt=()=>{};g.startWave();
 g.spawnList=[{type:'grunt',t:999}];g.tier=tier;g.fireCd=20;
 g.hero.x=g.heroTargetX=970;g.waveRandom=()=>.5;
 if(tower){g.buildTower();g.towers[0].cd=999;}else g.placeBarricade(187,960);
 const object=tower?g.towers[0]:g.barricades[0];
 g.spawn(type,{x:187,y:932});const e=g.enemies.at(-1);
 if(e.challenge)e.challenge.done=true;
 if(exposed)e.amazon.hp=0;
 const hits=[];
 g.addImpact=(x,y,color)=>{if(color===0xffce86)hits.push({x,y,f:+e.s.frame.name});};
 const step=()=>g.stepBattle(1/60);
 return {g,e,step,object,hits};
}
let scenes=0;
for(const tower of [false,true])for(const tier of [1,2,3])for(const name of ['grunt','runner','brute','exposed']){
 const {g,e,step,object,hits}=encounter(name==='exposed'?'brute':name,tier,tower,name==='exposed');
 const seq=e.amazon?e.amazon.hp?e.anim.bash:e.anim.exposedAttack:e.anim.attack;
 const start=object.hp;
 for(let i=0;i<120;i++){
  step();assert.equal(e.state,'walk');assert(seq.includes(+e.s.frame.name),name+' contact '+e.s.frame.name);
  if(i===25){
    const old=[object.hp,+e.s.frame.name,e.structureAttack.age,hits.length];
    g.setBattlePaused(true);for(let j=0;j<60;j++)step();g.setBattlePaused(false);
    assert.deepEqual([object.hp,+e.s.frame.name,e.structureAttack.age,hits.length],old);
  }
 }
 const expected=tower?(e.amazon?48:30):(e.amazon?32:12);
 assert(Math.abs(start-object.hp-expected)<1e-6,name+' damage '+(start-object.hp));
 assert.equal(hits.length,name==='runner'?3:2,name+' visible contacts');
 for(const h of hits){
   assert.equal(h.f,seq[e.amazon?6:7]);assert(Math.abs(h.x-object.x)<=100);assert(h.y<object.y);
 }
 if(tower)g.destroyTower(object);else g.breakBarricade(object);
 step();assert(!e.structureAttack);assert(!e.s.flipX);
 assert([...e.anim.walk,...(e.anim.smoothWalk||[]),...(e.anim.smoothExposedWalk||[])].includes(+e.s.frame.name));
 scenes++;
}
console.log('B05 · '+scenes+' structure encounters checked for attack poses, damage, contact timing, pause and release after destruction.');
for(const type of ['boss','vampire','pirate','empress','usurper','succubus','dancer','whip','fatale','burglar','archer','siren','seductress','icewitch','enchantress','temptress','cupid','wench','maiden','courtesan','bat']){
 const {g,e,hits,object}=encounter(type,3,false);
 const seen=new Set();
 for(let tick=0;tick<180;tick++){
   g.structureContact(e,object,1/60);g.animateEnemy(e,1,1/60);seen.add(+e.s.frame.name);
 }
 assert(hits.length>=1,type+' impact');assert(seen.size>=3,type+' poses');
 if(type!=='bat')for(const i of seen)assert(!e.anim.walk.includes(i),type+' walk '+i);
 assert.equal(g.battleFlights.size,0,type+' fired a real attack');
}
{
 const {g,e,object}=encounter('brute',2,false);
 e.amazon.breakT=.68;e.amazon.hp=0;
 g.structureContact(e,object,1/60);g.animateEnemy(e,1,1/60);
 assert(e.anim.break.includes(+e.s.frame.name));
}
{
 const {g,e,object}=encounter('vampire',2,false);
 e.pendingSignal='last';e.bossLockT=.7;
 g.structureContact(e,object,1/60);g.animateEnemy(e,1,1/60);
 assert(e.anim.bossClips.last.frames.includes(+e.s.frame.name));
}
console.log('B05 · Structure contact preserves boss transitions, shield breaks and airborne ability ownership. No extra gameplay attacks.');
