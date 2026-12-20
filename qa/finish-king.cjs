// Keep every King return in contact -> passing -> opposite contact -> passing order.
// Run under qa/run.cjs or directly with node qa/finish-king.cjs.
'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const {context}=require('./audit-core.cjs'),{scene}=require('./audit-scenes.cjs');
process.chdir(__dirname);
function game(){
  if(fs.existsSync('game.txt'))return context();
  const src=['systems','phaser-platform','game'].map(k=>fs.readFileSync('../'+k+'.js','utf8')).join('\n');
  fs.writeFileSync('game.txt',src.replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset'),{flag:'wx'});
  try{return context()}finally{fs.unlinkSync('game.txt')}
}
const kit=game(),{T}=kit;
let trips=0;
for(const outfit of ['base1','base2','base3','summer','battle','leather','ball']){
  const A=T.sheets['hero_king_'+outfit];
  assert.deepEqual([...A.runHome],[10,11,12,13]);
  assert.deepEqual([...A.runOut],[6,7,8,9]);
  assert.deepEqual([...A.smitten],[0,1,2,3,4,5]);
  const stage=outfit==='base3'?8:outfit==='base2'?4:0;
  for(const hz of [30,60,120])for(const chilled of [false,true])for(const sign of [-1,1]){
    T.Save.reset();
    Object.assign(T.Save.data,{seenTutorial:true,unlocked:17});
    const {g}=scene(kit,{ruler:'king',outfit:outfit.startsWith('base')?'base':outfit,stage});
    delete g.applyHeroLook;delete g.animateDirectionalQueen;
    g.applyHeroLook();assert.equal(g.heroAnim.url,A.url);
    g.pendingPicks=0;g.modal=null;g.setBattlePaused(false);g.startWave();g.enemies=[];g.spawnList=[];
    g.hero.x=g.heroTargetX=540;
    if(chilled)g.heroChillT=12;
    g.dropCoins(540+sign*225,500,2);g.sendRulerForCoins(g.fieldCoins[0]);
    let frames=[],out=new Set(),previous=0,tick=0,pivot=false;
    while(g.heroOut && tick++<hz*8){
      g.updateHero(1/hz);
      const name=g.heroPoseMode,index=+g.hero.frame.name;
      if(name==='turn-at-pile')pivot=true;
      if(name==='run-out')out.add(index);
      if(name!=='run-home')continue;
      assert(pivot);assert.equal(g.hero.texture.key,'anim:'+A.smittenUrl);
      assert(index>=10&&index<=13);
      assert(g.hero.y>=previous);previous=g.hero.y;
      if(frames.at(-1)!==index)frames.push(index);
    }
    assert.deepEqual([...out],[6,7,8,9]);
    assert.equal(g.heroOut,null);assert.equal(g.hero.y,g.heroBaseY);
    assert(frames.length>=8);
    for(let i=1;i<frames.length;i++)assert.equal(frames[i],10+(frames[i-1]+1-10)%4);
    trips++;
  }
}
console.log('King coin return passed',trips,'trips across seven looks, both directions, normal/chilled at 30/60/120 Hz');
