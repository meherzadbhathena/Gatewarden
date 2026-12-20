// Usage: node boss-counter.cjs /path/to/release
'use strict';
const {arena,dt}=require('./analyze.cjs');
const assert=require('node:assert/strict');
for(const type of ['vampire','usurper']){
 for(const frozen of [false,true]){
  const {g,step}=arena(type,.5);
  g.spawn(type,{x:540,y:680,encounter:true});const e=g.enemies.at(-1),q=e.challenge;
  for(let i=0;i<50;i++)step();
  if(frozen){
    g.applyCard('frost');g.frostHits=3;g.applyDirectArrowEffects(e,{frost:1},e.x,e.y);
    assert(e.evoStagger>0);
  }
  if(type==='vampire'){
    g.damage(q.link,3000,{arrow:true,source:'ruler'});assert(q.link.dead);
  }else{
    for(let i=0;i<3;i++)g.damage(e,12,{arrow:true,source:'ruler'});
    assert.equal(q.hits,3);
  }
  step();
  const warning=g.bossAlertText,waiting=!q.done;
  const damage=g.damage(e,100,{blast:true,source:'ruler'});
  let ticks=1;
  while(!q.done&&ticks<100){step();ticks++;}
  console.log(JSON.stringify({type,frozen,waiting,warning,damage,delayTicks:ticks-1,outcome:q.event.outcome}));
 }
}
{
 const {g,step}=arena('vampire',.5);g.spawn('vampire',{x:540,y:680,encounter:true});
 const e=g.enemies.at(-1),q=e.challenge;
 e.hp=Math.floor(e.maxHp*.8);
 const max=e.maxHp,start=e.hp,hero=g.heroHp,b=e.anim.bossClips.b;
 const frames=[],during=new Set();let ticks=0;
 while(!q.done&&ticks<300){
   ticks++;step();during.add(+e.s.frame.name);
   if(ticks>181)frames.push(+e.s.frame.name);
 }
 const detail={ticks,cell:+e.s.frame.name,bossState:e.state,firstChallengeCellSequence:[...during],bloodDrain:b.frames,bloodDrainCellsSeen:b.frames.filter(x=>during.has(x)),heroLoss:hero-g.heroHp,healing:e.hp-start,max,outcome:q.event.outcome};
 for(let i=0;i<18;i++){step();frames.push(+e.s.frame.name);}
 console.log(JSON.stringify({...detail,cellSequenceAroundRelease:frames}));
}
