// Full-frame fall registration, attack/walk handoff, wear and wave timing.
// Run from the suite or on its own. The older motion-opponents test forces
// a missing sheet and checks the procedural recovery path separately.
'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const {context}=require('./audit-core.cjs'),{scene}=require('./audit-scenes.cjs');
process.chdir(__dirname);
function setup(){
  if(fs.existsSync('game.txt'))return context();
  const read=fs.readFileSync;
  const src=['systems','phaser-platform','game'].map(x=>read('../'+x+'.js','utf8')).join('\n')
    .replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset');
  try{fs.readFileSync=(p,...a)=>p==='game.txt'?src:read(p,...a);return context();}
  finally{fs.readFileSync=read;}
}
const K=setup(),{C,T}=K;
const actors=['grunt','runner','archer','dancer','enchantress','temptress','icewitch','cupid','burglar','fatale','whip','boss'];
function arena(type,tier,damaged){
 T.Save.reset();Object.assign(T.Save.data,{seenTutorial:true,unlocked:17});
 const {g}=scene(K,{stage:4});g.tier=tier;
 g.modal=null;g.pendingPicks=0;g.setBattlePaused(false);g.startWave();g.tier=tier;g.spawnList=[];
 g.spawn(type,{x:460,y:880});const e=g.enemies.at(-1);
 e.battleWear=damaged ? 1 : 0;e.recoilDir=damaged?-1:1;
 delete g.updateBattleWearArt;delete g.rememberBattleWear;g.rememberBattleWear(e,e.s);
 return {g,e,s:e.s,a:e.anim};
}
let n=0;
for(const type of actors)for(const tier of [1,2,3]){
 const a=T.sheets['en_'+type+'_'+tier];
 const url='sprites/en_'+type+'_'+tier+'_fall.webp',key='anim:'+url;
 assert.equal(a.defeatUrl,url);
 const marks=T.wear[key];
 assert.equal(marks.url,url.replace('sprites/','sprites/wear/'));
 assert.equal(marks.fw*2,a.defeatFw);assert.equal(marks.fh*2,a.defeatFh);
 for(const attack of [false,true])for(const damaged of [false,true]){
   const {g,e,s}=arena(type,tier,damaged);
   const seq=C.labSequences(g,type,tier).filter(row=>row.name==='defeat');
   assert.equal(seq.length,1);assert.equal(seq[0].key,key);assert(!seq[0].actorClip);
   assert.deepEqual([...seq[0].frames],Array.from({length:12},(_,i)=>i));
   const f=attack?17:4,initial=s.texture.key,seqSeen=[];
   const scale=type==='boss'?1.12:1;
   e.state=attack?(a.act||a.shoot?'shoot':'attack'):'walk';
   s.setFrame(f).setPosition(e.x+3,e.y-4).setScale(scale);
   s.originX=a.ox;s.originY=a.oy;s.depth=10;
   s.setOrigin=(x,y)=>{s.originX=x;s.originY=y;return s;};
   let removed=0;
   g.frameBlends=new Map([[s,{ghost:{destroy:()=>removed++}}]]);
   const begin=g.battleFlights.size;
   g.killEnemy(e);
   assert.equal(removed,1);assert.equal(g.frameBlends.size,0);
   const tw=[...g.battleFlights].at(-1);
   assert.equal(g.battleFlights.size,begin+1);
   tw.pause();tw.advance(300);assert.equal(tw.getValue(),0);tw.resume();
   tw.advance(16);
   assert.equal(s.texture.key,initial);assert.equal(s.frame.name,f);
   const settle=type==='boss'?1120:type==='runner'?620:750;
   let last=null,clearedAt=null;
   for(let ms=26;ms<=2006;ms+=10){
     tw.advance(10);
     if(!g.battleFlights.has(tw)&&!clearedAt)clearedAt=ms;
     if(!s.scene)break;
     if(s.texture.key!==key){
       assert.equal(last,null);assert.equal(s.texture.key,initial);
       assert(!s.gwFallRig);
       if(type==='boss'&&ms>55)assert(a.hit.includes(Number(s.frame.name)));
       continue;
     }
     assert.equal(s.x,e.x);assert.equal(s.y,e.y);assert.equal(s.scaleX,scale);assert.equal(s.scaleY,scale);
     assert.equal(s.originX,.5);assert.equal(s.originY,a.fallGround/a.defeatFh);
     assert.equal(s.rotation,0);
     assert(!s.gwFallRig);
     const cell=Number(s.frame.name);
     if(last!==cell){
       seqSeen.push(cell);last=cell;
       g.updateBattleWearArt();
       const layer=g.wearActors.get(s).wear;
       if(damaged){
         assert.equal(layer.texture.key,'gw-wear:'+key);
         assert.equal(Number(layer.frame.name),cell);
       }else assert(!layer?.visible);
     }
     if(ms<settle)assert.equal(s.alpha,1);
   }
   const entry=type==='dancer'&&attack?4:0;
   assert.deepEqual(seqSeen,[...seq[0].frames].slice(entry),type+' tier '+tier);
   assert(clearedAt>=settle&&clearedAt<=settle+10,type+' cleared at '+clearedAt);
   assert(!s.scene&&!g.wearActors.has(s)&&!g.battleTweens.has(tw));assert.equal(g.warlordDefeats,0);
   n++;
 }
}
for(const state of ['climb','infiltrate','dagger']){
 const {g,e,s,a}=arena('runner',1,true);e.state=state;
 const key='anim:'+(state==='climb'?a.climbUrl:a.wallUrl);s.setTexture(key,3);
 g.killEnemy(e);const tw=[...g.battleFlights].at(-1);
 tw.advance(300);assert.notEqual(s.texture.key,'anim:'+a.defeatUrl);
 tw.stop();assert(!s.scene);
}
{
 const {g,e,s}=arena('boss',2,true);
 g.killEnemy(e);const tw=[...g.battleFlights].at(-1);
 tw.advance(680);tw.stop();tw.stop();assert.equal(g.warlordDefeats,0);
 assert(!s.scene&&!g.battleFlights.size&&!g.battleTweens.has(tw)&&!g.wearActors.has(s));
}
console.log(n+' full-frame falls across 36 tier/actor pairs, clean and worn, attack and walk. Wall clips, pause, stop, ownership and cue timing passed.');

// A late contact may have already shown part of the kneel or silk turn.
// The first full-body key should advance the movement, never reset it.
let interrupted=0;
for(let tier=1;tier<=3;tier++)for(const type of ['grunt','dancer']){
  for(let i=12;i<(type==='grunt'?22:24);i++){
    const {g,e,s,a}=arena(type,tier,true);
    s.setFrame(i).setScale(1);e.state='attack';
    const live=s.texture.key,first=type==='grunt'?(i>=19?2:0):[0,0,1,2,3,4,4,5,5,6,0,0][i-12];
    g.killEnemy(e);
    const tween=[...g.battleFlights].at(-1),keys=[];
    for(let j=0;j<161;j++){
      tween.advance(5);
      const n=Number(s.frame.name);
      if(s.texture.key===live)assert(n>=12,'unexpected walk on interruption');
      else if(keys.at(-1)!==n)keys.push(n);
    }
    assert.deepEqual(keys,Array.from({length:12-first},(_,j)=>j+first));
    assert(!g.battleFlights.has(tween));tween.stop();interrupted++;
  }
}
console.log('Interrupted club swings and veil turns retained their phase in',interrupted,'cases.');
