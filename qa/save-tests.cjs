// Execute from this directory with game.txt and the headless harness.
const {context,noop}=require('./audit-core.cjs'),{scene}=require('./audit-scenes.cjs')
const assert=require('node:assert/strict')
const key='CapacitorStorage.gatewarden_save_v1',backup='gatewarden_save_v1'
const root={gold:740,ruler:'queen',unlocked:5,stars:{0:3,1:3,2:3,3:3}}
function seed(store,value=root){for(let k of [key,backup])store.setItem(k,JSON.stringify(value))}
const disk=(s,k=key)=>JSON.parse(s.getItem(k))
const same=(s,v)=>{for(const k of [key,backup])assert.equal(disk(s,k).gold,v)}
const results={}
async function recovery(){
 for(const bad of ['{}','{','[]','{"stars":{}}','{"ruler":null}','{"unlocked":-2}','{"gold":0,"_gwRevision":-1}','{"gold":0,"_gwRevision":99}']){
  const k=context(),s=k.localStorage,save=k.T.Save
  seed(s);await save.load();s.setItem(key,bad);save.refresh();save.data.vibrate=false
  assert.equal(await save.persist(),true);same(s,740);assert.equal(disk(s).unlocked,5);assert(!disk(s).vibrate)
  assert.equal(disk(s,key+'.quarantine').records[0][1],bad)
 }
 const k=context(),save=k.T.Save,s=k.localStorage;seed(s);await save.load()
 s.setItem(key,'{}');s.setItem(backup,'{');save.refresh()
 assert.match(save.notice,/recovery/);assert.equal(save.temporary,true);assert.equal(save.data.gold,740)
 save.data.sound=false;assert(await save.persist());assert.equal(s.getItem(key),'{}');assert.equal(s.getItem(backup),'{')
 await save.recover();same(s,740);assert.equal(disk(s).sound,false);assert.equal(disk(s,key+'.quarantine').records.length,2)
 const fresh=context();fresh.localStorage.setItem(key,'{}');fresh.localStorage.setItem(backup,'{')
 await fresh.T.Save.load();assert(fresh.T.Save.temporary);assert.match(fresh.T.Save.notice,/recovery/)
 await fresh.T.Save.transact(a=>{a.gold=11;return true});assert.equal(fresh.localStorage.getItem(backup),'{')
 seed(fresh.localStorage);await fresh.T.Save.recover();same(fresh.localStorage,740);assert(fresh.T.Save.temporary)
 const newer=context(),ns=newer.localStorage
 ns.setItem(key,JSON.stringify({...root,equipment:{},_gwRevision:8,gold:400}))
 ns.setItem(backup,JSON.stringify({...root,equipment:{},_gwRevision:9,gold:125}))
 await newer.T.Save.load();assert.equal(newer.T.Save.data.gold,125);same(ns,125)
 const prior=JSON.stringify({...root,equipment:{},_gwRevision:7,gold:900})
 ns.setItem(key,prior);ns.setItem(backup,prior);newer.T.Save.refresh()
 assert(newer.T.Save.temporary);assert.equal(newer.T.Save.data.gold,125);await newer.T.Save.recover();same(ns,125)
 results.recovery='8 invalid primary shapes, dual corruption live and cold, quarantine, recovery, competing campaign, latest revision'
}
async function ordering(){
 for(let reverse of [false,true])for(let refresh of [false,true])for(let pref of [false,true]){
 const a=context(),b=context(),s=a.localStorage;b.ctx.window.localStorage=s
 seed(s,{...root,gold:500});await Promise.all([a.T.Save.load(),b.T.Save.load()])
 const queue=[],locks={request:(_,fn)=>new Promise(resolve=>queue.push(()=>resolve(fn())))}
 a.ctx.navigator.locks=locks;b.ctx.navigator.locks=locks
 const buy=()=>a.T.Save.transact(x=>a.C.buyEquipment(x,'militiaBow'))
 const bank=()=>b.T.Save.transact(x=>{x.gold+=60;return true})
 const [f1,f2]=reverse?[buy(),bank()]:[bank(),buy()]
 assert.equal(queue.length,2);queue.shift()();await f1
 if(refresh){a.T.Save.refresh();b.T.Save.refresh()}
 if(pref)a.T.Save.data.music=false
 queue.shift()();await f2
 delete a.ctx.navigator.locks;delete b.ctx.navigator.locks
 a.T.Save.refresh();b.T.Save.refresh();assert.equal(a.T.Save.data.gold,480);assert.equal(b.T.Save.data.gold,480)
 a.T.Save.data.vibrate=false;await a.T.Save.persist();same(s,480);assert(!disk(s).vibrate)
 if(pref)assert(!disk(s).music)
 assert.equal(disk(s).equipment.owned.join(','),'militiaBow')
 }
 results.overlap='8 lock orders and preference/refresh combinations preserve bow and 480 gold'
}
async function unavailable(){
 for(let denied of ['read','write']){
 const k=context(),s=k.localStorage,save=k.T.Save
 const old={...s};s.setItem=()=>{throw Error('Read only')};if(denied==='read')s.getItem=()=>{throw Error('Denied')}
 await save.load();assert(save.temporary);assert.match(save.notice,/temporary/)
 const {g}=scene(k);g.runGold=50;g.wave=3;g.kills=48;await g.victory()
 assert(save.data.gold>=50);assert.equal(save.data.unlocked,2);assert.equal(save.data.stats.battles,1)
 const total=save.data.gold;g.pendingSettlement=null;await g.settleBattle('victory',noop)
 assert.equal(save.data.gold,total);assert.equal(save.data.stats.battles,1)
 assert(await save.transact(a=>k.C.buyEquipment(a,'militiaBow')));assert.equal(save.data.gold,total-80)
 Object.assign(s,old);await save.recover();assert(!save.temporary);same(s,total-80)
 assert.equal(disk(s).equipment.owned.join(','),'militiaBow')
 }
 results.offline='read denial and write denial allow temporary victory, idempotent retry, equipment and durable recovery'
}
async function migrate(){
 for(let opened of [12,13]){
 const k=context(),s=k.localStorage,Save=k.T.Save;
 seed(s,{gold:740,ruler:'queen',unlocked:opened,stars:Object.fromEntries(Array.from({length:12},(_,i)=>[i,3]))});await Save.load()
 assert.equal(Save.data.unlocked,13);assert.equal(disk(s).unlocked,13)
 for(let item of ['stolenCrown','usurperMantle',null]){
 const {g}=scene(k,{stage:12});g.wave=k.C.STAGES[12].waves;g.runGold=3;g.kills=1;g.legacy.foes.usurper={kills:1,encounters:1}
 const receipt=await g.victory()
 assert.equal(receipt.legacy.loot[0]?.id||null,item)
 }
 assert.equal(disk(s).equipment.owned.join(','),'stolenCrown,usurperMantle')
 }
 for(let n of [1,2]){
 const k=context(),s=k.localStorage
 seed(s,{...root,stars:{12:2},unlocked:14,recentBattles:Array.from({length:n},(_,i)=>({id:'old-'+i,result:{win:true,legacy:{stats:{foes:{usurper:{kills:1}}}}}}))})
 await k.T.Save.load();const rev=disk(s)._gwRevision;await k.T.Save.load();assert.equal(disk(s)._gwRevision,rev)
 assert.equal(disk(s).equipment.owned.join(','),n===2?'stolenCrown,usurperMantle':'stolenCrown')
 }
 results.loot='old and fresh win Crown then Mantle, third win no duplicates, old receipts repaired once'
}
async function pictures(){
 const k=context(),{T}=k,failures=[]
 let broken=true,loaded=new Set()
 const reject=reason=>failures.push(reason);process.on('unhandledRejection',reject)
 try{
  k.ctx.Image=class{set src(value){queueMicrotask(()=>broken?this.onerror?.():this.onload?.())}}
  const textures={exists:key=>loaded.has(key),addImage(key){loaded.add(key)}}
  const menu=new T.Menu();let restart=0,rebuild=0
  Object.assign(menu,{input:{enabled:true},textures,scene:{restart:()=>restart++}})
  await menu.setRuler('queen');assert(menu.input.enabled);assert.equal(restart,1)
  const a=new T.Armory();Object.assign(a,{tab:'wardrobe',textures,scene:{isActive:()=>true},buildWardrobe:()=>rebuild++})
  await a.loadWardrobe();assert.equal(rebuild,1)
  broken=false;await a.loadWardrobe();assert.equal(rebuild,2);assert.equal(loaded.size,5)
  const known=[...loaded].find(k=>k.includes('summer'));assert(known);loaded.delete(known)
  broken=true;await a.loadWardrobe();assert.equal(rebuild,3);assert.equal(loaded.size,4)
  broken=false;await a.loadWardrobe();assert.equal(rebuild,4);assert(loaded.has(known))
  await new Promise(ok=>setImmediate(ok));assert.equal(failures.length,0)
 }finally{process.off('unhandledRejection',reject)}
 results.portraits='selection after all errors, wardrobe with 0, 4 and 5 portraits, reloading recovered keys'
}
;(async()=>{for(const f of [recovery,ordering,unavailable,migrate,pictures])await f();console.log(JSON.stringify(results,null,2))})().catch(e=>{console.error(e);process.exitCode=1})
