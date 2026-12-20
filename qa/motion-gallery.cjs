// Royal Crest art continuity. Can run on its own or in the bundled QA runner.
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');
const {context}=require('./audit-core.cjs'),{scene,sprite}=require('./audit-scenes.cjs');
const dims=require('./manifest.json');
process.chdir(__dirname);
function kit(hd=false) {
  const read=fs.readFileSync;
  let source=fs.existsSync('game.txt')?read('game.txt','utf8'):['systems','phaser-platform','game'].map(x=>read('../'+x+'.js','utf8')).join('\n');
  if(hd)source=source.replace('hd:!compact&&gl>=8000','hd:true');
  source=source.replace('return GameScene;', 'globalThis.gallery={resultArtUrl,previewLabel,upgradeTreeArt,KING_CARD_ART,media:GW_MEDIA};return GameScene;');
  try{fs.readFileSync=(p,...args)=>p==='game.txt'?source:read(p,...args);return context();}
  finally{fs.readFileSync=read;}
}
const K=kit(),{C,T,ctx}=K,{resultArtUrl,upgradeTreeArt,KING_CARD_ART}=ctx.gallery;
const url=(g)=>resultArtUrl(g,{win:false});
function play(opts={}) {
  const {g}=scene(K,opts);
  Object.assign(g,{pendingPicks:0,modal:null,over:false,defeat(){this.over=true;}});
  g.setBattlePaused(false);
  return g;
}
function cards(){
 for(const role of ['queen','king'])for(const look of ['base','battle','ball','summer','leather']){
  const g=play({mode:'endless',ruler:role,outfit:look});
  g.add=Object.create(g.add);g.add.container=()=>Object.assign(sprite(),{addAt(o,i){this.list.splice(i,0,o);return this;}});
  for(const [tier,wave] of [[1,1],[2,8],[3,16]]){
    g.wave=wave-1;g.startWave();
    const lookId=look==='base'?'base'+tier:look;
    for(const f of Object.values(g.treeArtKeys)){
       assert(f.includes(role)&&f.includes(lookId),f);
       assert(fs.existsSync('../assets/'+f.slice(8)),f);
    }
    assert.deepEqual(g.treeArtKeys,upgradeTreeArt(role,look,tier));
    g.cardRoot=sprite();g.pendingPicks=3;
    for(const id of KING_CARD_ART){
      const b=g.treeBranches().find(x=>x.tiers.flat().includes(id));
      g.openUpgradeCard(b,b?.tiers.findIndex(row=>row.includes(id)),id,!b);
      assert.equal(g.gwDetailKey,role==='king'?null:'gw-upg:'+id);
      if(role==='king'){
        const keys=g.upgradeCardView.list.map(o=>String(o.texture?.key||''));
        assert(keys.includes('pt_hero_king_'+lookId),id);
        assert(!keys.some(k=>k.includes('queen')||k.startsWith('gw-upg:')));
      }
    }
  }
 }
 console.log('A26 King cards, Queen detail paintings and live tree looks passed at waves 1, 8 and 16');
}
function results(){
 const g=play();
 g.enemies=[{type:'grunt',def:C.ENEMIES.grunt}];g.endless=true;g.wave=2;
 assert.equal(url(g),'screens/defeat/grunt.webp');
 assert.equal(url({wave:2,endless:true,enemies:[]}),null);
 g.heroHp=1;g.hurtDefender(g.hero,99,{kind:'steam'});
 assert.equal(url(g),'screens/defeat/maiden.webp');
 for(const [cause,type] of [['Turned archer','cupid'],['Pirate cannonball','pirate'],...Object.entries(C.ENEMIES).filter(([,a])=>!a.noIntro).map(([k,a])=>[a.name,k])]){
   g.over=false;g.wallHp=1;g.hurtWall(5,540,false,cause);g.enemies=[];
   assert.equal(url(g),'screens/'+(C.ENEMIES[type].boss?'court/victory/':'defeat/')+type+'.webp',cause);
 }
 const hero=play({ruler:'king'});
 assert.equal(resultArtUrl(hero,{win:true}),'screens/victory/king_base1.webp');
 console.log('A28 Actual attackers, cleared projectiles, no absent foe and all pictured wall causes passed');
}
function unlocks(){
 const g=play({mode:'endless'}), fresh=T.defaultSave();
 assert(C.codexEntries(fresh).every(r=>!r.unlocked&&r.tiers.length===0));
 const old={seenFoes:Object.keys(C.ENEMIES)};
 const oldRows=C.codexEntries(old);
 assert.equal(oldRows.length,23);
 for(const e of oldRows)assert.equal(e.tiers[0],e.stage>=9?3:e.stage>=5?2:1);
 for(const tier of [2,3,1,2])C.legacyFoe(g.legacy,'grunt','encounters',tier);
 C.settleLegacy(fresh,g,false);
 assert.deepEqual([...C.codexEntries(fresh).find(e=>e.type==='grunt').tiers],[2,3,1]);
 assert.equal(fresh.legacy.foes.grunt.encounters,4);
 const first=play({mode:'endless'});
 T.Save.data.seenFoes=[];delete T.Save.data.legacy;
 first.tier=2;first.spawn('courtesan',{x:300,y:-60});
 assert.equal(C.codexEntries(T.Save.data).find(r=>r.type==='courtesan').tiers[0],2);
 console.log('A32 Older records, fresh profiles, actual encounter order and deduplication passed');
}
async function clips(k,hd){
 const {ctx,C}=k;assert.equal(ctx.gallery.media.hd,hd);
 const map=new Map(),seen=[];
 const g={textures:{exists:k=>map.has(k),get:k=>map.get(k),remove:k=>map.delete(k),addSpriteSheet:(key,img,frame)=>{
   const size=dims[img.src.replace(/^compact\/(.+)\.webp$/,'$1')];assert(size,img.src);
   assert.equal(size[0]%frame.frameWidth,0);assert.equal(size[1]%frame.frameHeight,0);
   const n=size[0]*size[1]/(frame.frameWidth*frame.frameHeight);
   map.set(key,{n});
 }}};
 ctx.Image=class{set src(v){this.path=v;seen.push(this);}get src(){return this.path}};
 for(const {type} of C.codexEntries({}))for(const tier of [1,2,3]){
   const req=ctx.ensurePreviewFiles(g,type,tier);
   for(const img of seen.splice(0))img.onload();await req;
   const list=C.labSequences(g,type,tier);
   assert.equal(list[0].name,'walk',type);
   assert(!list.some(s=>s.name==='oldWalk'||s.name.startsWith('smooth')));
   for(const clip of list)if(!clip.actorClip){
     const n=map.get(clip.key)?.n;assert(clip.frames.every(f=>Number.isInteger(f)&&f>=0&&f<n),type+' '+clip.name);
   }
   if(['vampire','pirate','empress','usurper','succubus'].includes(type)){
     const names=list.map(ctx.gallery.previewLabel);
     assert.equal(new Set(names).size,list.length);
     assert.equal(new Set(list.map(s=>s.frames.join(','))).size,list.length);
     assert(names.includes('Hit reaction')&&names.includes('Defeat'));
     assert(names.includes(type==='usurper'?'Charge':'Last stand'));
     assert(Math.abs(list.find(c=>c.name==='boss-a').frames.length/list.find(c=>c.name==='boss-a').fps-.84)<.0001);
     assert(!names.some(n=>n.startsWith('Boss-')));
   }
   ctx.releasePreviewFiles(g);assert.equal(map.size,0);
 }
 const stale=ctx.ensurePreviewFiles(g,'succubus',3).then(()=>false,()=>true);
 const next=ctx.ensurePreviewFiles(g,'grunt',1);
 for(const img of seen.splice(0))img.onload();
 await next;assert(await stale);assert([...map.keys()].every(key=>key.includes('grunt')));
 console.log('A27/A32 '+(hd?'HD':'Compact')+' catalog passed. 69 variants, clip limits, timings and interrupted load.');
}
(async()=>{cards();results();unlocks();await clips(K,false);await clips(kit(true),true)})().catch(e=>{console.error(e.stack);process.exitCode=1;});
