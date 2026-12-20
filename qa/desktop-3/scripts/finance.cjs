// Usage: node finance.cjs /path/to/extracted/game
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
const primary='CapacitorStorage.gatewarden_save_v1',backup='gatewarden_save_v1';
async function tamper(field,prev,bad,initial){
 const {a}=await pair({gold:700,outfit:'base',owned:['base','leather'],armory:{dmg:4},...initial});
 const s=a.localStorage,r1=JSON.parse(s.getItem(primary)),r2=JSON.parse(JSON.stringify(r1));
 r2._gwRevision++;r2[field]=bad;
 s.setItem(primary,JSON.stringify(r2));
 const k=context();k.ctx.window.localStorage=s;await k.T.Save.load();
 const seen=k.T.Save.data;
 const result={field,backupBefore:r1[field],primaryBad:bad,after:seen[field],status:k.T.Save.notice,quarantine:!!s.getItem(primary+'.quarantine'),newBackup:JSON.parse(s.getItem(backup))[field]};
 if(field==='owned'){
   const arm=uiScene(k.T.Armory);arm.init({tab:'wardrobe'});arm.refresh=noop;
   await arm.buyOutfit(k.T.outfits.find(o=>o.id==='leather'));
   result.afterBuy=k.T.Save.data.gold;
 }
 console.log(JSON.stringify(result));
}
(async()=>{
 await tamper('owned',null,['base','leatheX']);
 await tamper('armory',null,{dmX:4});
 await tamper('throne',null,4,{throne:2});
 await tamper('legacy',null,{claims:{'0':{flawless:'yes'}},foes:{}},{legacy:{claims:{'0':{flawless:true}},foes:{}}});
})().catch(e=>console.error(e.stack)).finally(()=>fs.readFileSync=read)
