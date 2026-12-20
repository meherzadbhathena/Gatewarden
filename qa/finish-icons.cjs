// Node-only. The same symbol path is used in battle, on the tree, in
// the guide, in the Market and in the Armory. Optional raster QA when
// @napi-rs/canvas is available. The game needs no installed packages.
'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const {context}=require('./audit-core.cjs'),{scene,sprite}=require('./audit-scenes.cjs');
process.chdir(__dirname);
function kit(){
  if(fs.existsSync('game.txt'))return context();
  const read=fs.readFileSync;
  const source=['systems','phaser-platform','game'].map(k=>read('../'+k+'.js','utf8')).join('\n').replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset');
  try{fs.readFileSync=(p,...args)=>p==='game.txt'?source:read(p,...args);return context();}
  finally{fs.readFileSync=read;}
}
const k=kit(),{C,T}=k;
const extras=['towerRepair','trap','barricade','oil','repair','training'];
const cards=[...C.CARDS,C.FEAST,...T.armory,...extras.map(id=>({id,icon:'ic_power'}))];
const game=new C.GameScene(),surfaces=new Map();
let canvas;
try{canvas=require('@napi-rs/canvas')}catch{}
const dummy=()=>new Proxy({createLinearGradient:()=>({addColorStop(){}})},{get:(o,key)=>o[key]??(()=>{})});
game.textures={
  exists:key=>surfaces.has(key),remove:key=>surfaces.delete(key),
  createCanvas(key,w,h){
    assert.equal(w,128);assert.equal(h,128);
    const cv=canvas?.createCanvas(w,h);
    return {getContext:()=>cv?.getContext('2d')||dummy(),refresh(){surfaces.set(key,cv)}};
  }
};
assert.equal(cards.length,44);
for(const card of cards){
  const key=game.upgradeBadgeKey(card);
  assert.equal(key,'gw-badge:'+card.id);assert.equal(game.upgradeBadgeKey(card),key);
}
assert.equal(surfaces.size,44);
if(canvas){
 for(const n of [14,30]){
  const pixels=new Set();
  for(const [k,cv] of surfaces){
    const sample=canvas.createCanvas(n,n),q=sample.getContext('2d');
    q.drawImage(cv,0,0,n,n);
    const rgba=q.getImageData(0,0,n,n).data;
    let occupied=0;
    for(let j=3;j<rgba.length;j+=4)occupied+=rgba[j]>96;
    assert(occupied>=n*n*.12&&occupied<n*n*.93,k+' at '+n+' px');
    pixels.add(Buffer.from(rgba).toString('base64'));
  }
  assert.equal(pixels.size,cards.length);
 }
 console.log('44 distinct rendered symbols at 14 px and 30 px');
}
surfaces.clear();game.textures.createCanvas=()=>null;
for(const card of cards)assert.equal(game.upgradeBadgeKey(card),card.icon);
const g=scene(k).g;
g.cardLv={};g.buildBar=sprite();g.buildKey='';g.refreshBuildBar();
assert.equal(g.buildBar.list.length,0);
g.cardLv={power:3,rapid:1,fire:1,physician:1,executioner:1,ironWill:1,frost:2};
g.refreshBuildBar();
const target=g.buildBar.list.find(o=>o.name==='battle:guide');
assert(target&&target.width>=330&&target.height>=70);
assert.equal(g.heldUpgrades().length,7);
assert.equal(g.buildBar.list.length,7); // target, five recent, overflow count
assert.equal(g.t,0);
console.log('Guide includes overflow upgrades, one shared hit target and original fallback textures.');
