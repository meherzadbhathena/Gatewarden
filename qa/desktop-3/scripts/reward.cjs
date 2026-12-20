// Usage: node reward.cjs /path/to/extracted/game
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{createRequire}=require('node:module'),{EventEmitter}=require('node:events');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..')),qa=path.join(root,'qa'),req=createRequire(path.join(qa,'audit-core.cjs'));
const read=fs.readFileSync;
const src=['systems','phaser-platform','game'].map(x=>read(path.join(root,x+'.js'),'utf8')).join('\n').replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset').replace('return GameScene;','globalThis.art={battleLoadingArt,resultArtUrl,victoryArtUrl,gearArtUrl,lootArtUrl,masteryArtUrl,codexFaceUrl,defeatArtUrl,rulerDefeatArtUrl,artSrc}; return GameScene;');
fs.readFileSync=(p,...args)=>p==='game.txt'?src:read(p,...args);
const fixture=read(path.join(qa,'desktop-menus.cjs'),'utf8').split('async function run(){')[0];
const {boot,uiScene,menuControl,flush,controls,text}=Function('require',fixture+'\nreturn {boot,uiScene,menuControl,flush,controls,text};')(req),{scene,sprite}=req('./audit-scenes.cjs'),{context,noop}=req('./audit-core.cjs');
async function pair(opts={}){
 const a=await boot({gold:40,courtSeen:[],reducedEffects:true,stars:{0:3},unlocked:2,powers:['barrage','healing'],...opts});
 const b=context();b.ctx.window.localStorage=a.localStorage;await b.T.Save.load();
 const win=new EventEmitter();
 Object.assign(a.ctx.window,{addEventListener:win.on.bind(win),removeEventListener:win.off.bind(win)});
 const tab=cls=>{const s=uiScene(cls);s.events=new EventEmitter();return s;};
 const change=async(fields,kind='storage')=>{
   assert(await b.T.Save.transact(account=>{Object.assign(account,fields);return true;}));
   if(kind)win.emit(kind,{type:kind,key:'gatewarden_save_v1'});
 };
 return {a,b,win,change,tab};
}
async function rewards(){
 let checks=0;const {a}=await pair({unlocked:17,stars:{}});
 for(let stage=0;stage<17;stage++){
  const {g}=scene(a,{stage});g.wave=g.stage.waves;
  if(g.stage.boss)g.legacy.foes[g.stage.boss]={kills:1,encounters:1,tiers:[g.tier]};
  g.wardHits=99;
  for(const [fraction,stars] of [[1,3],[.7,3],[.699,2],[.35,2],[.349,1]]){
   g.heroHp=g.heroMaxHp*fraction;g.wallHp=g.wallMax*fraction;const current=structuredClone(a.T.Save.data),raw=current.gold;
   const r=g.battleReceipt(current,'victory');
   assert.equal(r.stars,stars,'Stage '+(stage+1)+' at '+fraction);
   assert.equal(current.gold-raw,g.runGold+r.bonus+r.legacy.reward+(r.record?.prize||0));
   assert.equal(current.stars[stage],stars);assert(r.firstClear);checks++;
   if(g.stage.boss){
    const second=g.battleReceipt(current,'victory');const third=g.battleReceipt(current,'victory');
    assert.equal(r.legacy.loot.length,1);assert.equal(second.legacy.loot.length,1);assert.notEqual(second.legacy.loot[0].id,r.legacy.loot[0].id);
    assert.equal(third.legacy.loot.length,0);assert.equal(second.legacy.reward,0);assert.equal(third.legacy.reward,0);
   }
  }
 }
 console.log('Verified',checks,'synthetic settlements across 17 campaign stages. Required intercepts supplied. Stage gold, stars, first clear, boss loot sequence and no duplicate objective rewards checked.');
}
rewards().catch(e=>console.log(e.stack)).finally(()=>fs.readFileSync=read)
