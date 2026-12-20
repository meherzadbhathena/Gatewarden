'use strict';
// A08–09. Exercise the regular ally clock with short and smooth bow pages.
// Can run standalone or from the game suite, without browser storage.
const fs=require('node:fs'),assert=require('node:assert/strict');
const {scene}=require('./audit-scenes.cjs'),{context}=require('./audit-core.cjs');
process.chdir(__dirname);
function kit(smooth=false){
 const read=fs.readFileSync;
 let src=fs.existsSync('game.txt')?read('game.txt','utf8'):['systems','phaser-platform','game'].map(f=>read('../'+f+'.js','utf8')).join('\n').replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset');
 if(smooth)src=src.replace('smooth:!compact&&gl>=8160','smooth:true');
 try{fs.readFileSync=(p,...a)=>p==='game.txt'?src:read(p,...a);return context();}
 finally{fs.readFileSync=read;}
}
function encounter(k,tier,foe,x=800){
 const {T}=k;T.Save.reset();Object.assign(T.Save.data,{unlocked:17,seenTutorial:true});
 const {g}=scene(k,{stage:8});
 g.modal=null;g.pendingPicks=0;g.setBattlePaused(false);g.startWave();
 g.spawnList=[{t:3600,type:'grunt'}];g.markPending=false;g.tier=tier;g.fireCd=600;g.waveRandom=()=>.5;g.combatRandom=()=>.5;
 g.spawn(foe,{x,y:800});
 const e=g.enemies.at(-1);e.y=e.stopY;g.arrive(e);e.atkT=.5;
 g.addAlly(275);const a=g.allies[0];
 const tick=()=>{g.stepBattle(1/60);assert(!g.paused&&!g.over)};
 for(let i=0;i<180&&!a.defectT&&!a.lured;i++)tick();
 assert(a.defectT>0||a.lured);
 e.atkT=99;
 return {g,e,a,tick};
}
function paused(g,a){
 const snap=()=>[a.s.x,a.s.y,a.s.texture.key,a.s.frame.name,a.defCd,a.shotT,a.escort?.phase,a.escort?.time];
 const original=snap();
 g.setBattlePaused(true);for(let i=0;i<30;i++)g.stepBattle(1/60);
 assert.deepEqual(snap(),original);
 g.setBattlePaused(false);
}
function hostile(k,tier,n){
 const {g,a,tick}=encounter(k,tier,'cupid');
 const poses=new Set(),shot=g.defectShot.bind(g),hurt=g.hurtWall.bind(g),shots=[],hits=[];
 let clock=0;assert.equal(a.anim.shoot.length,n);
 g.defectShot=archer=>{
   shot(archer);
   const sprite=[...g.battleFlights].at(-1).target;
   assert.equal(+archer.s.frame.name,archer.anim.release);
   assert.equal(archer.s.texture.key,'anim:'+archer.anim.url);
   assert.equal(archer.s.x,sprite.x);
   assert.equal(archer.s.y-sprite.y,archer.anim.bow[1]);
   assert.equal(archer.anim.bow[1],214);
   shots.push(clock);
 };
 g.hurtWall=(d,x,h,reason)=>{
   if(reason==='Turned archer')hits.push(clock);
   return hurt(d,x,h,reason);
 };
 const hp=g.wallHp;
 for(;a.defectT>1/60&&clock<900;){
   clock++;tick();poses.add(+a.s.frame.name);
   if(clock===6||clock===39)paused(g,a);
 }
 assert.equal(shots.length,5);assert.equal(hits.length,shots.length);
 assert(Math.abs(hp-g.wallHp-30.824)<.01);
 for(let i=0;i<shots.length;i++){
   assert.equal(hits[i]-shots[i],14);if(i)assert.equal(shots[i]-shots[i-1],72);
 }
 assert.equal(poses.size,n);
 tick();assert(a.defectT<=0);
 for(let i=0;i<88;i++)tick();
 assert.equal(shots.length,5);
}
function rescue(k,tier,interrupted=false,missing=false){
 const {g,e,a,tick}=encounter(k,tier,'temptress',interrupted?125:800);
 const key='anim:'+a.anim.travelUrl,def='anim:'+a.anim.defenseUrl;
 if(missing){const exists=g.textures.exists;g.textures.exists=x=>x!==key&&exists(x);}
 function move(out){
   const poses=new Set();let ticks=0;
   while(a[out?'walking':'returning']&&ticks<130){
     tick();ticks++;
     if(ticks===11)paused(g,a);
     if(a.s.texture.key===key){
       assert(!missing);
       const f=Number(a.s.frame.name);poses.add(f);
       assert(out?f>=0&&f<8:f>=8&&f<16);
     }else if(a.s.texture.key===def){
       assert(missing||[40,41].includes(+a.s.frame.name));
     }else assert(!a.returning&&!out);
     if(interrupted&&out&&ticks===50)break;
   }
   if(!missing&&!interrupted)assert.equal(poses.size,8);
   assert.equal(ticks,out?(interrupted?50:108):42);
 }
 move(true);g.killEnemy(e);move(false);
 assert.equal(a.s.x,a.x);assert(Math.abs(a.s.y-a.baseY)<=2);
 assert(!a.escort&&!a.lured&&!a.walking&&!a.returning);
 assert.equal(a.s.texture.key,'anim:'+a.anim.url);
}
for(const smooth of [false,true]){
 const k=kit(smooth);
 for(const t of [1,2,3]){
   hostile(k,t,smooth?48:12);rescue(k,t);rescue(k,t,true);rescue(k,t,false,true);
 }
}
console.log('A08 · Five hostile releases per tier from the 214-unit bow anchor. All 12 and 48 draw poses sampled. Unchanged wall damage and flight duration.');
console.log('A09 · All eight travel poses each way, normal and interrupted rescues, pauses and missing-sheet fallback on both bow profiles.');

// The compact wear cells are rounded down to 42 × 60. Sample at the same
// world scale as the actor when comparing their coverage.
async function checkAtlases(){
 let canvas;try{canvas=require('@napi-rs/canvas')}catch{}
 const metadata=require('./imgs.json'),compact=require('./manifest.json');
 let count=0,maxLeak=0;
 for(const tier of [1,2,3])for(const small of [false,true]){
   const w=small?85:170,h=small?120:240;
   const url=wear=>'sprites/'+(wear?'wear/':'')+'ally_run_t'+tier+'.webp';
   const read=wear=>{
     const name=url(wear),file=(small?'../compact/':'../assets/')+name+(small?'.webp':'');
     const width=8*(wear?Math.floor(w/2):w),height=2*(wear?Math.floor(h/2):h);
     assert(fs.existsSync(file),file);
     assert.deepEqual(small?compact[name]:[metadata[name].w,metadata[name].h],[width,height]);
     if(!canvas)return;
     return canvas.loadImage(file).then(im=>{assert.equal(im.width,width);assert.equal(im.height,height);return im;});
   };
   const [body,marks]=await Promise.all([read(false),read(true)]);
   if(!canvas)continue;
   const ctx=canvas.createCanvas(w,h).getContext('2d');
   const pixels=(frame,tex)=>{
     ctx.clearRect(0,0,w,h);
     ctx.drawImage(tex,(frame%8)*tex.width/8,(frame>>3)*tex.height/2,tex.width/8,tex.height/2,0,0,w,h);
     return ctx.getImageData(0,0,w,h).data;
   };
   for(let i=0;i<16;i++){
     let bottom=-1,leak=0,total=0;
     const a=pixels(i,body),b=pixels(i,marks);
     for(let k=3;k<a.length;k+=4){
       if(a[k]>96)bottom=Math.floor(k/(w*4));
       if(a[k]<32)leak+=b[k];
       total+=b[k];
     }
     const ref=url(false)+' / '+i;
     assert(Math.abs(bottom-(small?113:227))<=1,ref+' footing '+bottom);
     assert(total>0&&leak/total<.05,ref+' marks '+leak/total);
     maxLeak=Math.max(maxLeak,leak/total);count++;
   }
 }
 if(canvas)assert.equal(count,96);
 console.log('A09 · All 12 travel files present.'+(canvas?' '+count+' body/mark pairs decoded, max spill '+(maxLeak*100).toFixed(2)+'%.':' Install @napi-rs/canvas for pixel tests.'));
}
checkAtlases().catch(e=>{console.error(e);process.exitCode=1;});
