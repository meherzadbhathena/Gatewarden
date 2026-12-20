'use strict';
// Requires the same disposable game.txt as save-tests.cjs. All writes are simulated.
const assert=require('node:assert/strict');
const {context}=require('./audit-core.cjs');
const {scene}=require('./audit-scenes.cjs');
const P='CapacitorStorage.gatewarden_save_v1',B='gatewarden_save_v1',Q=P+'.quarantine';
const json=(storage,k=P)=>JSON.parse(storage.getItem(k));
const raw=s=>[P,B].map(k=>[k,s.getItem(k)]);
const healthy=(extra={})=>({gold:740,unlocked:5,ruler:'queen',stars:{0:3,1:1,2:3,3:3},
  equipment:{owned:['militiaBow'],equipped:{queen:{weapon:'militiaBow'}}},
  armory:{dmg:6},mastery:{queen:100},_gwRevision:8,...extra});
function seed(s,a,b=a){
  s.setItem(P,JSON.stringify(a));s.setItem(B,JSON.stringify(b));
}
function pair(s){
  assert.equal(s.getItem(P),s.getItem(B));return json(s);
}
async function boot(s){
  const k=context();
  if(s)k.ctx.window.localStorage=s;
  await k.T.Save.load();
  return k;
}
function overlay(k){
  let panel=null;
  k.ctx.document={
    getElementById:id=>id==='gw-save-status'?panel:null,hidden:false,
    createElement:tag=>({tag,children:[],setAttribute(){},append(n){this.children.push(n);},remove(){panel=null;}}),
    body:{append(n){panel=n;}}
  };
  return label=>panel?.children.find(n=>n.textContent===label);
}
async function cold(){
  const changes=[
    {}, {gold:0,unlocked:0,stars:{},equipment:{},_gwRevision:8}, healthy({unlocked:0}),
    healthy({equipment:{owned:null,equipped:{}}}),healthy({armory:{dmg:'oops'}}),
    healthy({mastery:{queen:null}}),healthy({equipment:{},armory:undefined,mastery:undefined}),
    healthy({stars:{1:4}}),healthy({equipment:{owned:[],equipped:{queen:{weapon:'militiaBow'}}}})
  ];
  for(const candidate of changes){
    const k=context(),s=k.localStorage,a=k.T.Save;
    seed(s,candidate,healthy());const original=raw(s);await a.load();
    const v=pair(s);assert(!a.temporary);assert.equal(v.gold,740);assert.equal(v.unlocked,5);
    assert.equal(v.armory.dmg,6);assert.equal(v.equipment.owned[0],'militiaBow');
    assert.deepEqual(json(s,Q).records,original);
    const after=raw(s);await a.load();assert.deepEqual(raw(s),after);
  }
  {
    const k=context(),a=k.T.Save,s=k.localStorage,legacy=healthy({_gwRevision:undefined});
    seed(s,{gold:0,unlocked:1,stars:{}},legacy);
    await a.load();assert.equal(pair(s).gold,740);
    const v=json(s);s.setItem(P,JSON.stringify({...v,armory:undefined}));
    a.refresh();a.data.sound=false;assert(await a.persist());
    assert.equal(pair(s).armory.dmg,6);assert.equal(pair(s).sound,false);
  }
  // Equally complete, genuinely incompatible records require an explicit choice.
  for(const other of [true,false]){
    const k=context(),a=k.T.Save,s=k.localStorage,find=overlay(k);
    seed(s,healthy({gold:200}),healthy());const before=raw(s);
    await a.load();assert(a.temporary);assert.match(a.notice,/disagree/);
    assert.deepEqual(raw(s),before);
    a.data.vibrate=false;await a.persist();assert.deepEqual(raw(s),before);
    await find(other?'Use other and reload':'Keep this session').onclick();
    assert.equal(pair(s).gold,other?740:200);assert.equal(pair(s).vibrate,other);
    assert.deepEqual(json(s,Q).records,before);assert(!a.temporary);
  }
  console.log('RA-01 nested damage, sparse legacy, exact quarantine, ambiguous tie choices and cold relaunch passed');
}
async function competing(){
  const k=await boot(),a=k.T.Save,s=k.localStorage;
  a.data.gold=500;assert(await a.persist());
  const write=s.setItem;
  s.setItem=(key,value)=>{if(key===B)throw Error('quota');write(key,value);};
  for(let i=0;i<4;i++){
    a.data.music=!a.data.music;assert(await a.persist());assert.match(a.notice,/backup could not be verified/);
  }
  s.setItem=write;s.removeItem(P);a.refresh();assert(a.temporary);
  const second=await boot(s);assert(await second.T.Save.transact(x=>second.C.buyEquipment(x,'militiaBow')));
  const before=raw(s);assert.equal(await a.recover(),false);assert.deepEqual(raw(s),before);
  assert.equal(pair(s).gold,420);assert.deepEqual(pair(s).equipment.owned,['militiaBow']);
  assert(a.temporary);assert.match(a.notice,/changed/);
  // Same revision but changed bytes must also block Restore.
  const b=context(),s2=b.localStorage;
  seed(s2,healthy());await b.T.Save.load();
  seed(s2,healthy({_gwRevision:4}));b.T.Save.refresh();
  seed(s2,healthy({_gwRevision:4,gold:655}));
  assert.equal(await b.T.Save.recover(),false);assert.equal(pair(s2).gold,655);
  console.log('RA-02 failed backup warning, delayed second-tab purchase and same-revision change preserved');
}
async function queued(){
  const k=context(),a=k.T.Save,s=k.localStorage;
  seed(s,healthy());s.setItem(P,'{');let release;
  k.ctx.navigator.locks={request:(_key,fn)=>new Promise((resolve,reject)=>{release=()=>{try{resolve(fn());}catch(error){reject(error);}};})};
  const loading=a.load();assert(release);s.setItem(B,'{');release();await loading;
  assert(a.temporary);assert.match(a.notice,/temporary/);assert.doesNotMatch(a.notice,/repaired|up to date/);
  assert.equal(a.data.gold,740);delete k.ctx.navigator.locks;
  assert(await a.recover());assert.equal(pair(s).gold,740);assert(!a.temporary);
  // A storage adapter that silently ignores writes must not pass as healthy.
  const set=s.setItem;
  s.setItem=(key,value)=>{if(key!==B)set(key,value);};
  a.data.vibrate=false;assert(await a.persist());assert.match(a.notice,/backup could not be verified/);
  s.setItem=set;assert(await a.recover());assert.equal(pair(s).vibrate,false);
  s.setItem=(key,value)=>{if(key!==P)set(key,value);};
  assert.equal(await a.transact(v=>{v.gold+=50;return true;}),false);
  assert.equal(pair(s).gold,740);assert.match(a.notice,/could not be saved/);
  console.log('RA-03 queued repair race, explicit recovery and silent write failures passed');
}
async function dismissed(){
  const k=context(),s=k.localStorage,a=k.T.Save,find=overlay(k);
  seed(s,healthy());const write=s.setItem;
  s.setItem=()=>{throw Error('read only');};
  await a.load();assert(a.temporary);await find('Dismiss').onclick();
  assert(a.hasAlert);assert(find('Unsaved'));await find('Unsaved').onclick();assert(find('Retry save'));
  await find('Dismiss').onclick();s.setItem=write;
  const {g}=scene(k);g.wave=k.C.STAGES[0].waves;g.runGold=80;
  const receipt=await g.victory();assert(receipt.win);assert(!a.temporary);
  const saved=pair(s);assert.equal(saved.stats.battles,1);assert.equal(saved.gold,a.data.gold);assert(saved.gold>820);
  g.pendingSettlement=null;await g.settleBattle('victory',()=>{});
  const reopened=await boot(s);assert.equal(reopened.T.Save.data.gold,saved.gold);assert.equal(pair(s).stats.battles,1);
  console.log('RA-04 dismissal, persistent retry, victory, idempotent replay and cold reload passed at',saved.gold,'gold');
}
async function reverse(){
  for(const name of ['music','vibrate','sound','ruler','reducedEffects']){
    const k=await boot(),a=k.T.Save,s=k.localStorage,write=s.setItem;
    a.data.ruler='queen';a.data.reducedEffects=false;assert(await a.persist());
    const original=a.data[name],change=name==='ruler'?'king':!original;
    s.setItem=(key,value)=>{if(key===P)throw Error('read only');write(key,value);};
    a.data[name]=change;assert.equal(await a.persist(),false);a.refresh();s.setItem=write;
    a.data[name]=original;assert(await a.persist());assert.equal(pair(s)[name],original);
    const reopened=await boot(s);assert.equal(reopened.T.Save.data[name],original);
  }
  console.log('RA-05 all five preference reversals survived restart');
}
(async()=>{for(const test of [cold,competing,queued,dismissed,reverse])await test();})().catch(e=>{console.error(e);process.exitCode=1;});
