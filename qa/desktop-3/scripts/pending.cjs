// Usage: node pending.cjs /path/to/extracted/game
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
function hold(a){
 let release;
 a.ctx.navigator.locks={request:(_,fn)=>new Promise((accept,reject)=>{release=()=>{try{accept(fn());}catch(e){reject(e);}}})};
 return async()=>{delete a.ctx.navigator.locks;release();await flush();};
}
async function menuFor(a,tab){
 const m=tab(a.T.Menu);m.sys={settings:{}};
 for(const key of ['makeHero','drawBackdrop','drawSettings','loadMenuArt','courtLights','courtBadgeFor'])m[key]=noop;
 m.menuCard=()=>({});m.create({});return m;
}
async function equipment(){
 const {a,tab}=await pair({gold:100});
 const menu=await menuFor(a,tab),panel=()=>a.ui.showEquipment(menu),bow=p=>p.main.all().find(o=>o.dataset.focusKey==='gear-militiaBow');
 const first=panel(),unlock=hold(a),buy=bow(first).click();first.close();const reopened=panel();await unlock();await buy;await flush();
 console.log('Equipment reopened before lock settled',JSON.stringify({wallet:menu.walletText.text,subtitle:reopened.subtitle.textContent,bow:bow(reopened).textContent,actualGold:a.T.Save.data.gold,owned:a.T.Save.data.equipment.owned}));
 reopened.close();const refreshed=panel();console.log('Equipment reopened again',JSON.stringify({subtitle:refreshed.subtitle.textContent,bow:bow(refreshed).textContent}));
}
async function leave(){
 const {a,tab}=await pair({gold:500});
 const arm=tab(a.T.Armory);arm.init({tab:'upgrades'});arm.create();
 const unlock=hold(a),p=arm.buy(a.T.armory.find(o=>o.id==='dmg'));arm.back();arm.events.emit('shutdown');arm.scene.isActive=()=>false;
 const menu=await menuFor(a,tab);await unlock();await p;await flush();
 console.log('Returned to menu before lock settled',JSON.stringify({shown:menu.walletText.text,actualGold:a.T.Save.data.gold,armory:a.T.Save.data.armory}));
}
(async()=>{for(const f of [equipment,leave])try{await f()}catch(e){console.log(e.stack)}})().finally(()=>fs.readFileSync=read);
