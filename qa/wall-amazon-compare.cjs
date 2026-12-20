'use strict';
// Run 'node qa/wall-amazon-compare.cjs' in a Desktop 4.1 build.
// Optional first argument points at a different build for verification.
// Stage 7, 530 fixed steps per encounter, tier forced for each of the three sprite sheets.
// Compare against the original Desktop 4 chronology and actual fight coordinates.
// Only the display position and selected poses may change in this repair.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const root=process.argv[2]?path.resolve(process.argv[2]):path.dirname(__dirname);
const read=fs.readFileSync;
const src=['systems','phaser-platform','game'].map(name=>read(path.join(root,name+'.js'),'utf8')).join('\n').replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset');
const {context}=require(path.join(root,'qa/audit-core.cjs')),{scene}=require(path.join(root,'qa/audit-scenes.cjs'));
let K;
try{fs.readFileSync=(name,...args)=>name==='game.txt'?src:read(name,...args);K=context();}
finally{fs.readFileSync=read;}
const {T,C}=K;
function run(tier,lane,fire,frost,mode) {
  T.Save.reset();
  Object.assign(T.Save.data,{unlocked:17,seenTutorial:true});
  const {g,tick}=scene(K,{stage:6});
  g.modal=null;g.pendingPicks=0;g.setBattlePaused(false);g.prepareTierArt=()=>{};g.startWave();
  g.spawnList=[{type:'grunt',t:999}];g.tier=tier;g.fireCd=fire?0:99;
  g.hero.x=g.heroTargetX=lane;g.combatRandom=()=>.5;g.waveRandom=()=>.5;
  g.powerState=C.newPowerState(['frostStorm','castleShield']);
  if(frost)assert(g.castPower('frostStorm'));
  g.spawn('brute',{x:lane,y:g.wallTop-64});const e=g.enemies.at(-1);
  assert(e.anim?.amazon&&e.anim.url.includes('_'+tier+'_'),e.anim?.url);
  if(mode==='exposed'){e.amazon.hp=0;e.armor=0;e.speed*=1.22;}
  const walk=new Set([...e.anim.walk,...e.anim.smoothWalk,...e.anim.exposedWalk,...e.anim.smoothExposedWalk]);
  let time=0,cross=null,arrival=null,visibleWalk=0,postWalk=0,breakAt=null,maxShield=e.amazon.hp;
  const hits=[],frames=[],trajectory=[],breakFrames=new Set();
  const hurt=g.hurtWall.bind(g);
  g.hurtWall=(...args)=>{
    const before=g.wallHp,loss=hurt(...args);
    if(args[3]===e.def.name){assert.equal(loss,before-g.wallHp);hits.push([time,loss,e.amazon.attackKind]);}
    return loss;
  };
  for(time=1;time<=530&&!e.dead;time++){
    const attackBreak=mode==='breakDuring'&&arrival!=null&&time===arrival+12;
    const entryBreak=mode==='breakNear'&&e.y>=g.wallTop-10;
    if((attackBreak||entryBreak)&&e.amazon.hp>0)g.damage(e,e.amazon.hp+e.armor,{arrow:true,source:'ruler',silent:true});
    tick(1/60);g.stepBattle(1/60);
    if(e.dead)break;
    if(e.amazon.hp===0&&maxShield>0)breakAt??=time;
    const f=+e.s.frame.name;
    trajectory.push([time,Math.round(e.x*1000),Math.round(e.y*1000),e.hp,e.amazon.hp]);
    if(e.y>=g.wallTop){cross??=time;if(walk.has(f))visibleWalk++;}
    if(e.state==='attack'){arrival??=time;if(walk.has(f))postWalk++;}
    if(e.anim.break.includes(f))breakFrames.add(f);
    if(hits.at(-1)?.[0]===time)frames.push(f);
  }
  assert(arrival!=null&&hits.length>0,[tier,lane,fire,frost,mode,arrival,hits]);
  if(mode.startsWith('break'))assert(breakAt&&breakFrames.size>=5,[tier,lane,fire,frost,mode,breakAt,e.amazon.hp,breakFrames.size]);
  if(!fire)assert.equal(e.hp,e.maxHp);
  if(fire)assert(e.hp<e.maxHp||e.amazon.hp<maxShield);
  const trajectoryHash=crypto.createHash('sha256').update(JSON.stringify(trajectory)).digest('hex');
  return {cross,arrival,hits,frames,visibleWalk,postWalk,breakAt,breakPoses:breakFrames.size,trajectoryHash};
}

// Desktop 4 timings, identical across all three lanes and tiers.
// [arrival tick, shield break tick, [[strike tick, HP lost, attack kind], ...]]
const reference={
  'noFire-normal-shield':[103,null,[[147,25,"bash"],[235,25,"bash"],[318,23,"thrust"],[401,25,"bash"],[489,25,"bash"]]],
  'noFire-normal-exposed':[84,null,[[113,19,"exposedAttack"],[170,19,"exposedAttack"],[227,19,"exposedAttack"],[284,19,"exposedAttack"],[341,19,"exposedAttack"],[398,19,"exposedAttack"],[455,19,"exposedAttack"],[512,19,"exposedAttack"]]],
  'noFire-normal-breakNear':[144,66,[[173,19,"exposedAttack"],[230,19,"exposedAttack"],[287,19,"exposedAttack"],[344,19,"exposedAttack"],[401,19,"exposedAttack"],[458,19,"exposedAttack"],[515,19,"exposedAttack"]]],
  'noFire-normal-breakDuring':[103,115,[[191,19,"exposedAttack"],[248,19,"exposedAttack"],[305,19,"exposedAttack"],[362,19,"exposedAttack"],[419,19,"exposedAttack"],[476,19,"exposedAttack"]]],
  'noFire-frost-shield':[205,null,[[293,25,"bash"],[384,25,"bash"],[467,23,"thrust"]]],
  'noFire-frost-exposed':[168,null,[[225,19,"exposedAttack"],[321,19,"exposedAttack"],[378,19,"exposedAttack"],[435,19,"exposedAttack"],[492,19,"exposedAttack"]]],
  'noFire-frost-breakNear':[288,130,[[323,19,"exposedAttack"],[380,19,"exposedAttack"],[437,19,"exposedAttack"],[494,19,"exposedAttack"]]],
  'noFire-frost-breakDuring':[205,217,[[336,19,"exposedAttack"],[393,19,"exposedAttack"],[450,19,"exposedAttack"],[507,19,"exposedAttack"]]],
  'auto-normal-shield':[103,142,[[218,19,"exposedAttack"],[275,19,"exposedAttack"],[332,19,"exposedAttack"],[389,19,"exposedAttack"],[446,19,"exposedAttack"]]],
  'auto-normal-exposed':[84,null,[[113,19,"exposedAttack"],[170,19,"exposedAttack"],[227,19,"exposedAttack"],[284,19,"exposedAttack"],[341,19,"exposedAttack"]]],
  'auto-normal-breakNear':[144,66,[[173,19,"exposedAttack"],[230,19,"exposedAttack"],[287,19,"exposedAttack"],[344,19,"exposedAttack"],[401,19,"exposedAttack"]]],
  'auto-normal-breakDuring':[103,115,[[191,19,"exposedAttack"],[248,19,"exposedAttack"],[305,19,"exposedAttack"],[362,19,"exposedAttack"],[419,19,"exposedAttack"],[476,19,"exposedAttack"]]],
  'auto-frost-shield':[290,142,[[324,19,"exposedAttack"],[381,19,"exposedAttack"],[438,19,"exposedAttack"]]],
  'auto-frost-exposed':[168,null,[[225,19,"exposedAttack"],[321,19,"exposedAttack"]]],
  'auto-frost-breakNear':[288,130,[[323,19,"exposedAttack"],[380,19,"exposedAttack"],[437,19,"exposedAttack"],[494,19,"exposedAttack"]]],
  'auto-frost-breakDuring':[290,142,[[324,19,"exposedAttack"],[381,19,"exposedAttack"],[438,19,"exposedAttack"]]]
};
// SHA-256 of every trajectory. Each track hashes [tick, x and y in thousandths of a world
// unit, body HP, shield HP] for all living ticks. Rendering changes must not affect aiming.
const trajectoryReference='0e8844483f323eea217ce88f2511c32631c0795584d89bdc24ffe83e896b5b90';
const tracks=[];let contacts=0,breaks=0;
for(const tier of [1,2,3])for(const x of [170,540,910])for(const fire of [false,true])for(const frost of [false,true]){
  for(const mode of ['shield','exposed','breakNear','breakDuring']){
    const key=[fire?'auto':'noFire',frost?'frost':'normal',mode].join('-');
    const id=[tier,x,key].join('-');
    const r=run(tier,x,fire,frost,mode);
    assert.deepEqual([r.arrival,r.breakAt,r.hits],reference[key],'Changed arrival, shield break, or wall strike sequence in '+id);
    assert.equal(r.visibleWalk,0,'Walking at or beyond the wall in '+id);
    assert.equal(r.postWalk,0,'Walking during the wall attack in '+id);
    contacts+=r.hits.length;
    if(r.breakAt!=null)breaks++;
    tracks.push([id,r.trajectoryHash]);
  }
}
assert.equal(crypto.createHash('sha256').update(JSON.stringify(tracks)).digest('hex'),trajectoryReference,'World positions or health changed');
console.log('Amazon wall · '+tracks.length+' encounters, '+contacts+' hits and '+breaks+' shield breaks matched Desktop 4. No walk frames beyond the wall edge.');
