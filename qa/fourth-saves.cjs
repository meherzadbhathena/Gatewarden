// B09. Inject faults only into local simulation storage. Works standalone or from qa/run.cjs.
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {context}=require('./audit-core.cjs');
const B='gatewarden_save_v1',P='CapacitorStorage.'+B,Q=P+'.quarantine';
const bytes=s=>[P,B].map(key=>[key,s.getItem(key)]);
const get=(s,key=P)=>JSON.parse(s.getItem(key));
const same=s=>{assert.equal(s.getItem(P),s.getItem(B));return get(s);};
function seed(s,a,b=a){s.setItem(P,JSON.stringify(a));s.setItem(B,JSON.stringify(b));}
const read=fs.readFileSync;
const source=['systems','phaser-platform','game'].map(n=>read(path.resolve(__dirname,'../'+n+'.js'),'utf8')).join('\n')
 .replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset');
function kit(){
 try{fs.readFileSync=(name,...args)=>name==='game.txt'?source:read(name,...args);return context();}
 finally{fs.readFileSync=read;}
}
async function open(s){
 const k=kit();
 k.ctx.window.localStorage=s;
 await k.T.Save.load();return k.T;
}
const live={
 gold:700,unlocked:9,ruler:'queen',stars:{0:3,1:3},outfit:'base',
 owned:['base','summer','leather'],armory:{dmg:4,rate:3,wall:2,start:1},throne:2,
 legacy:{claims:{0:{flawless:true}},foes:{runner:{encounters:3,kills:2}}},
 equipment:{owned:['militiaBow'],equipped:{queen:{weapon:'militiaBow'}}}
};
async function fresh(){
 const s=kit().localStorage;
 seed(s,live);const {Save}=await open(s);assert(!Save.temporary);same(s);return s;
}
function keep(s){
 const actual=same(s);
 for(const [field,val] of Object.entries(live))assert.deepEqual(actual[field],val,field);
 return actual;
}
async function oneBad(){
 const bad=[
   {owned:['base','summer','leatheX']},{armory:{dmX:4}},
   {outfit:'missing'},{outfit:'battle'},{owned:['base','summer','summer']},
   {owned:['leather']},{owned:null},{outfit:null},
   {armory:{dmg:11}},{armory:{start:3}},{armory:{dmg:'4'}},
   {armory:{constructor:4}},{armory:[]},{throne:4},{throneLook:'misspelled'},
   {legacy:{claims:{0:{flawless:'yes'}},foes:{}}},
   {legacy:{claims:{17:{flawless:true}},foes:{}}}
 ];
 for(let i=0;i<bad.length;i++){
   const s=await fresh(),prior=same(s),key=i%2?B:P;
   s.setItem(key,JSON.stringify({...prior,_gwRevision:prior._gwRevision+1,...bad[i]}));
   const before=bytes(s),writes=[],write=s.setItem;
   s.setItem=(key,v)=>{if([Q,P,B].includes(key))writes.push(key);write(key,v)};
   const {Save}=await open(s);
   assert(!Save.temporary&&!Save.hasAlert);assert.match(Save.notice,/repaired/i);
   assert.deepEqual(writes,[Q,P,B]);assert.deepEqual(get(s,Q).records,before);
   keep(s);
   const repaired=bytes(s),cold=await open(s);
   assert.deepEqual(bytes(s),repaired);assert(!cold.Save.temporary);
   assert.equal(cold.Save.level('dmg'),4);assert(cold.Save.data.owned.includes('leather'));
   if(i===0){
     const a=new cold.Armory();a.scene={isActive:()=>false};a.init({tab:'wardrobe'});
     await a.buyOutfit(cold.outfits.find(o=>o.id==='leather'));
     assert.equal(same(s).gold,700);assert.equal(same(s).outfit,'leather');
   }
 }
 console.log('B09 · '+bad.length+' invalid wardrobe, Armory, throne and claim variants archived before repair. Cold reload and repeat outfit purchase retained 700 gold and four damage ranks.');
}
async function dualDamage(){
 const s=await fresh(),v=same(s);
 const damaged={...v,owned:['base','summer','leatheX'],outfit:'leatheX',armory:{dmX:4,rate:3,wall:2,start:99},throne:4,
   legacy:{claims:{0:{flawless:true,unknown:'yes'}},foes:live.legacy.foes}};
 seed(s,damaged);
 const before=bytes(s),{Save}=await open(s);
 assert(Save.temporary&&Save.hasAlert);assert.deepEqual(before,bytes(s));assert.equal(s.getItem(Q),null);
 assert.equal(Save.data.outfit,'base');assert.deepEqual([...Save.data.owned],['base','summer']);
 assert.equal(Save.level('dmg'),0);assert.equal(Save.level('rate'),3);assert.equal(Save.level('start'),0);
 assert.equal(Save.data.gold,700);assert.equal(Save.data.unlocked,9);
 assert.equal(Save.data.legacy.claims[0].flawless,true);assert.equal(Save.data.legacy.claims[0].unknown,undefined);
 Save.data.vibrate=false;assert(await Save.persist());assert.deepEqual(bytes(s),before);
 assert(await Save.recover());assert(!Save.temporary&&!Save.hasAlert);
 assert.deepEqual(get(s,Q).records,before);assert.equal(same(s).vibrate,false);
 const restored=bytes(s),cold=await open(s);assert.deepEqual(bytes(s),restored);
 assert(!cold.Save.temporary);assert.deepEqual(same(s).armory,{rate:3,wall:2});assert.equal(same(s).equipment.equipped.queen.weapon,'militiaBow');
 // A successful repair must never overwrite another tab's later write.
 seed(s,damaged);const stale=await open(s);assert(stale.Save.temporary);
 seed(s,v);assert(!await stale.Save.recover());assert.deepEqual(same(s),v);
 console.log('B09 · Dual damage keeps identifiable progress temporary until explicit recovery. The originals survive restoration and stale recovery cannot overwrite another tab.');
}
async function errors(){
 const s=await fresh(),v=same(s),fault={...v,_gwRevision:v._gwRevision+1,armory:{dmX:4}};
 seed(s,fault,v);const before=bytes(s),write=s.setItem;
 s.setItem=(key,val)=>{if(key===Q)throw Error('storage full');write(key,val);};
 const k=await open(s);
 assert(k.Save.hasAlert);assert.deepEqual(bytes(s),before);assert.equal(k.Save.level('dmg'),4);
 s.setItem=write;assert(await k.Save.recover());assert.deepEqual(get(s,Q).records,before);keep(s);
 // Repeat with the backup as the damaged copy, then restore storage.
 seed(s,v,fault);const both=bytes(s);
 s.setItem=(key,val)=>{if(key===B)throw Error('read-only backup');write(key,val);};
 const retry=await open(s);
 assert(retry.Save.hasAlert);assert.match(retry.Save.notice,/backup could not be verified/i);
 assert.deepEqual(get(s,Q).records,both);assert.notEqual(s.getItem(P),s.getItem(B));
 s.setItem=write;assert(await retry.Save.recover());keep(s);
 assert(!retry.Save.hasAlert);assert(!((await open(s)).Save.temporary));
 console.log('B09 · Blocked archive leaves originals untouched. Backup write failures remain visible and recoverable.');
}
async function legacy(){
 const k=kit(),s=k.localStorage;
 const all=k.T.outfits.map(o=>o.id),levels=Object.fromEntries(k.T.armory.map(u=>[u.id,u.max]));
 for(const legacy of [
   {gold:700,stars:{0:3},unlocked:2},
   {gold:700,owned:['leather'],outfit:'leather',armory:{dmg:4}},
   {gold:700,owned:all,outfit:'ball',armory:levels,stats:{battles:8},throne:3,throneLook:'moonstone'},
   {gold:700,ruler:'king',unlocked:5,stars:{0:3,1:2},_gwRevision:10,equipment:{},armory:{start:2},legacy:{claims:{0:{old:true}}}}
 ]){
   seed(s,legacy);const {Save}=await open(s);assert(!Save.temporary&&!Save.hasAlert);assert.equal(s.getItem(Q),null);
   const stored=same(s);
   assert.equal(stored.gold,700);assert.equal(stored.outfit,legacy.outfit||'base');
   assert.deepEqual(stored.armory,legacy.armory||{});assert.deepEqual(stored.owned,[...new Set(['base',...(legacy.owned||[])])]);
   const cold=await open(s);assert(!cold.Save.temporary);assert.deepEqual(same(s),stored);
 }
 console.log('B09 · Sparse profiles, legacy wardrobe entries, every current outfit and all maximum Armory ranks survived migration and cold reload.');
}
(async()=>{await oneBad();await dualDamage();await errors();await legacy()})().catch(e=>{console.error(e);process.exitCode=1;});
