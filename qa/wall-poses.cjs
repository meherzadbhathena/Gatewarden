// Desktop 4.1. Verify the visual release, including the rendered boots.
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const setup=fs.readFileSync(path.join(__dirname,'wall-amazon-compare.cjs'),'utf8').split('// Desktop 4 timings')[0];
const {K,C,T,root,scene}=Function('require','__dirname',setup+';return {K,C,T,root,scene}')(require,__dirname);
let checked=0,blows=0;
for(const stage of [1,6,13,16])for(const z of [.8,1,1.36])for(const mode of ['shield','exposed','break','death']){
 T.Save.reset();Object.assign(T.Save.data,{unlocked:17,seenTutorial:true});
 const {g,tick}=scene(K,{stage});
 g.modal=null;g.pendingPicks=0;g.setBattlePaused(false);g.prepareTierArt=()=>{};g.startWave();g.fieldZoom=z;
 g.L.wallTop=g.fieldY(g.wallTop);delete g.addImpact;
 g.spawnList=[{type:'grunt',t:999}];g.fireCd=99;g.markPending=false;
 g.hero.x=g.heroTargetX=540;g.combatRandom=()=>.5;g.waveRandom=()=>.5;
 g.spawn('brute',{x:540,y:g.wallTop-64});const e=g.enemies.at(-1);
 if(mode==='exposed'){e.amazon.hp=0;e.armor=0;e.speed*=1.22;}
 const sequence=new Set();let surface=false,contacts=0;
 for(let t=1;t<=390;t++){
  if(mode==='break'&&t===124)g.damage(e,e.amazon.hp+e.armor,{arrow:true,source:'ruler',silent:true});
  if(mode==='death'&&t===147){
   const feet=e.s.y;
   g.damage(e,8000,{blast:true,source:'ruler',silent:true});
   assert.equal(e.s.y,feet);assert(e.dead);break;
  }
  const before=g.wallHp;
  tick(1/60);g.stepBattle(1/60);
  if(e.dead)break;
  const f=+e.s.frame.name;
  if(e.amazon.planted)surface=true;
  if(surface){
   assert(Math.abs((g.wallTop-e.s.y)*z-6)<1e-5,'foot alignment');
   assert(!(e.anim.smoothWalk.includes(f)||e.anim.smoothExposedWalk.includes(f)));
   sequence.add(f);
  }
  if(before>g.wallHp){
   const hit=g.hitRings.at(-1),w=hit.weapon;
   assert(w);assert([18,30,78].includes(f));
   assert.equal(w.bash,f===18);
   assert.equal(hit.x,w.x);assert.equal(hit.y,w.y);
   assert(Math.abs((e.s.y-w.y)*z-({18:130,30:117,78:101})[f])<1e-5,'glint location');
   assert(Math.abs(w.wallY-g.wallTop-10/z)<1e-5,'stone height');
   assert(Math.abs(w.wallX-e.x)>15);
   contacts++;
  }
  if(t===115){
   const state=[e.s.frame.name,e.amazon.elapsed,g.wallHp];
   g.setBattlePaused(true);g.stepBattle(1/60);g.setBattlePaused(false);
   assert.deepEqual([e.s.frame.name,e.amazon.elapsed,g.wallHp],state);
  }
 }
 assert(surface);
 if(mode==='shield')for(const f of [36,38,39,40,15,17,18,19,30])assert(sequence.has(f),'Missing guard or strike '+f);
 if(mode==='exposed'||mode==='break')assert(sequence.has(78));
 if(mode!=='death')assert(contacts>0);
 checked++;blows+=contacts;
}
console.log('Amazon wall · '+checked+' combinations of stage, scale and shield state. '+blows+' visible contacts, with pause and defeat checks.');

async function pixels(){
 let raster;
 try{raster=require('@napi-rs/canvas')}catch{console.log('Optional boot pixel verification requires @napi-rs/canvas.');return}
 let poses=0;
 for(const tier of [1,2,3])for(const compact of [false,true]){
  const url='sprites/en_brute_'+tier+'_amazon.webp';
  const img=await raster.loadImage(path.join(root,compact?'compact':'assets',url+(compact?'.webp':'')));
  const fw=img.width/12, boxes=new Map(),atlas=new Map();
  const tm={
   exists:k=>atlas.has(k),
   getFrame:(src,n)=>({source:{image:img},cutX:n%12*fw,cutY:Math.floor(n/12)*fw,cutWidth:fw,cutHeight:fw,gwCut:{w:fw,h:fw,sw:320,sh:320}}),
   createCanvas:(key,w,h)=>{
    const cv=raster.createCanvas(w,h);atlas.set(key,cv);
    return {getContext:()=>cv.getContext('2d'),refresh:()=>{},add:(n,k,x,y,w,h)=>boxes.set(n,{x,y,w,h})};
   }
  };
  const render=()=>C.GameScene.prototype.amazonStanceAtlas.call({textures:tm},url);
  const key=render();assert.notEqual(key,url);assert.equal(render(),key);
  assert.equal(atlas.size,1);assert.equal(boxes.size,16);
  let boots;const upper=new Set(),c=atlas.get(key).getContext('2d');
  for(const [n,{x,y,w,h}] of boxes){
   assert.equal(w,320);assert.equal(h,320);
   const now=Buffer.from(c.getImageData(x+138,y+252,75,56).data);
   assert(now.some((v,i)=>i%4===3&&v>220));
   if(!boots)boots=now;else assert(now.equals(boots),'Boot motion on frame '+n);
   const top=c.getImageData(x+67,y+40,200,104).data;
   upper.add(require('crypto').createHash('sha1').update(top).digest('hex'));
   poses++;
  }
  assert(upper.size>=13,'Expected distinct guard and drive poses.');
 }
 console.log('Amazon wall · '+poses+' shield poses across all full and compact tiers. The two boot regions are pixel-stable during each bash.');
}
pixels().catch(err=>{console.error(err);process.exitCode=1});
