'use strict';
// Run from any directory. The first argument is the extracted build, the
// second is the output directory. No source files or real saves are changed.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const root=path.resolve(process.argv[2]??'.'),output=path.resolve(process.argv[3]??'.');
fs.mkdirSync(output,{recursive:true});
const {context}=require(path.join(root,'qa/audit-core.cjs'));
const {scene}=require(path.join(root,'qa/audit-scenes.cjs'));
const files=['systems.js','phaser-platform.js','game.js'];
const bytes=name=>fs.readFileSync(path.join(root,name));
const hashes=Object.fromEntries([...files,'qa/audit-core.cjs','qa/audit-scenes.cjs'].map(name=>[name,crypto.createHash('sha256').update(bytes(name)).digest('hex')]));
const source=files.map(name=>bytes(name).toString('utf8')).join('\n').replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset');
const read=fs.readFileSync;
let k;
try{fs.readFileSync=(name,...args)=>name==='game.txt'?source:read(name,...args);k=context();}
finally{fs.readFileSync=read;}
const dt=1/60,rounded=n=>+n.toFixed(3);
const outputJSON=(name,data)=>fs.writeFileSync(path.join(output,name+'.json'),JSON.stringify(data,null,2)+'\n');
function setup(stage,type,tier){
  Object.assign(k.T.Save.data,{unlocked:17,seenTutorial:true});
  const {g}=scene(k,{stage:stage-1});
  g.pendingPicks=0;g.modal=null;g.setBattlePaused(false);g.startWave();
  g.spawnList=[{type:'grunt',t:3600}];g.fireCd=600;g.markPending=false;
  g.waveRandom=()=>.5;g.combatRandom=()=>.5;
  if(tier)g.tier=tier;
  g.spawn(type,{x:800,y:800});
  const e=g.enemies.at(-1);e.y=e.stopY;g.arrive(e);
  return {g,e,step:()=>{g.stepBattle(dt);assert(!g.over&&!g.paused);}};
}
function prepareArcher(type,tier){
  const {g,e,step}=setup(9,type,tier);
  g.addAlly(275);
  const a=g.allies[0];
  // Let recruitment finish, then trigger the first cast through the regular
  // enemy attack clock. Keep the next cast outside the measurement window.
  e.atkT=.5;
  for(let i=0;i<180&&!a.defectT&&!a.lured;i++)step();
  assert(a.defectT>0||a.lured);e.atkT=99;
  return {g,e,step,a};
}
const allies=[];
for(const tier of [1,2,3]){
  const {g,e,a,step}=prepareArcher('cupid',tier);
  const shots=[],hits=[],seen=new Set(),wall=g.wallHp;
  const shot=g.defectShot.bind(g),hurt=g.hurtWall.bind(g);
  let tick=0;
  g.defectShot=archer=>{
    shot(archer);
    const arrow=[...g.battleFlights].at(-1).target;
    shots.push({tick,frame:archer.s.frame.name,aboveFeet:rounded(archer.s.y-arrow.y)});
  };
  g.hurtWall=(d,x,heavy,name)=>{
    const value=hurt(d,x,heavy,name);
    if(name==='Turned archer')hits.push({tick,damage:rounded(value)});
    return value;
  };
  while(a.defectT>dt&&tick<900){tick++;step();seen.add(+a.s.frame.name);}
  const row={stage:9,tier,enemy:e.type,ally:a.anim.url,ticks:tick,frames:[...seen],shots,hits,
    wallDamage:rounded(wall-g.wallHp),ordinaryRelease:a.anim.release,normalBowHeight:a.anim.bow[1]};
  allies.push(row);
  console.log('Cupid T'+tier,'archer cells',row.frames.join(','),'ticks',tick,'shots',shots.length,'hits',hits.length,'wall damage',row.wallDamage,'projectile height',shots[0]?.aboveFeet,'bow height',row.normalBowHeight);
  assert(shots.length>1&&hits.length>1);
}
for(const tier of [1,2,3]){
  const {g,e,a,step}=prepareArcher('temptress',tier);
  const move=key=>{
    const frames=new Set(),start=[a.s.x,a.s.y],poses=[];
    let ticks=0;
    while(a[key]&&ticks<200){
      step();ticks++;frames.add(+a.s.frame.name);
      if(ticks===1||ticks%12===0||!a[key])poses.push([ticks,rounded(a.s.x),rounded(a.s.y),a.s.frame.name]);
    }
    assert(!a[key]&&ticks>0);
    return {ticks,frames:[...frames],distance:rounded(Math.hypot(a.s.x-start[0],a.s.y-start[1])),poses};
  };
  const outbound=move('walking');g.killEnemy(e);const back=move('returning');
  const row={stage:9,tier,enemy:e.type,ally:a.anim.url,outbound,back};
  allies.push(row);
  console.log('Temptress T'+tier,'outbound cells',outbound.frames.join(','),'ticks',outbound.ticks,'distance',outbound.distance,'return cells',back.frames.join(','),'ticks',back.ticks,'distance',back.distance);
}
outputJSON('allies',{hashes,allies});
const phases=[];
for(const [stage,type,threshold] of [[8,'vampire',.30],[10,'pirate',.30],[12,'empress',.50],[17,'succubus',.30]]){
 for(const wait of [1,12,16,17,20,33,null]){
   const {g,e,step}=setup(stage,type);
   const last=new Set(e.anim.bossClips.last.frames);
   // The final case keeps the boss's own first attack clock.
   if(wait==null){
     for(let n=0;e.atkT>dt&&n<120;n++)step();
     assert(e.atkT>0&&e.atkT<=dt);
   }else e.atkT=wait/1000;
   const observedMs=e.atkT*1000;
   e.hp=Math.ceil(e.maxHp*threshold)+2;
   const initial=e.hp;g.damage(e,8,{blast:true,source:'ruler'});
   assert(initial>e.maxHp*threshold&&e.hp<=e.maxHp*threshold);
   const afterHit=e.hp,sequence=[],displayed=new Set(),releases=[];
   let lock,flag;
   for(let tick=1;tick<=120;tick++){
     const before=[g.wallHp,e.shots||0];
     step();
     if(tick===1){lock=e.bossLockT;flag=type==='empress'?e.phase2:e.lastStand;}
     const cell=+e.s.frame.name;
     if(last.has(cell))displayed.add(cell);
     if(!sequence.length||sequence.at(-1)[1]!==cell)sequence.push([tick,cell,e.bossClip||'']);
     if(type==='pirate'?(e.shots||0)>before[1]:g.wallHp<before[0])releases.push(tick);
   }
   const row={stage,type,waitMs:wait,observedMs,initial,afterHit,maxHp:e.maxHp,threshold,flag,lock,
     releases,phaseCells:[...displayed],expectedCellCount:last.size,sequence};
   phases.push(row);
   console.log(type,wait==null?'natural cooldown':wait+' ms','phase =',flag,'lock =',lock,'phase frames =',displayed.size+'/'+last.size,'first release at tick',releases[0]);
   assert(flag&&lock===.7&&releases.length);
 }
}
outputJSON('phases',{hashes,phases});
