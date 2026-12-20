const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]??'.');
const {context}=require(root+'/qa/audit-core.cjs'),{scene}=require(root+'/qa/audit-scenes.cjs');
function kit(){
  const read=fs.readFileSync;
  const source=['systems','phaser-platform','game'].map(n=>read(path.join(root,n+'.js'),'utf8')).join('\n')
    .replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset');
  try{fs.readFileSync=(p,...a)=>p==='game.txt'?source:read(p,...a);return context();}
  finally{fs.readFileSync=read;}
}
const K=kit(),dt=1/60;
const types={vampire:8,pirate:10,empress:12,succubus:17,usurper:13};
function arena(type,r){
 K.T.Save.reset();Object.assign(K.T.Save.data,{unlocked:17,seenTutorial:true});
 const {g,tick}=scene(K,{stage:types[type]-1});
 g.modal=null;g.pendingPicks=0;g.setBattlePaused(false);g.startWave();
 g.spawnList=[{t:999,type:'grunt'}];g.fireCd=999;g.markPending=false;g.waveRandom=g.combatRandom=()=>r;
 const step=()=>{tick(dt);g.stepBattle(dt);assert(!g.over)};
 return {g,step};
}
module.exports={types,arena,dt}
