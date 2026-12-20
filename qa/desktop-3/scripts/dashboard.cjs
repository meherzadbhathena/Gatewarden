// Usage: node dashboard.cjs /path/to/extracted/game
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
async function main(){
 const {a,b,change,tab,win}=await pair();
 const menu=tab(a.T.Menu);menu.sys={settings:{}};menu.drawBackdrop=menu.loadMenuArt=noop;
 const painted=[];
 const add=menu.add;menu.add=new Proxy({},{get(_,k){return (...args)=>{const o=add[k](...args);o.addAt=(v,i)=>o.list.splice(i,0,v);painted.push(o);return o;}}});
 menu.textures.exists=key=>key!=='gw_painted_field';menu.create({});await flush();
 const observe=()=>({
   visible:painted.filter(o=>o.type==='Text'&&(/^(The Queen|The King)|campaign stars|cleared|^Mastery rank/.test(o.text))).map(o=>o.text),
   portrait:menu.hero.texture.key,coins:menu.walletText.text,role:a.T.Save.data.ruler,selected:menu.summary.role,
   savedStars:a.T.Save.data.stars,restarts:menu.restarts||0});
 console.log('Menu before storage update',JSON.stringify(observe()));
 await change({gold:200,ruler:'king',stars:{0:3,1:3},unlocked:3,mastery:{king:120},bestWave:8});win.emit('focus',{type:'focus'});await flush();
 console.log('Menu on focus',JSON.stringify(observe()));
 const queen=menuControl(menu,'menu:queen');await queen.click();await flush();
 console.log('Menu after choosing Queen',JSON.stringify(observe()));
 console.log('Ruler loaded by combat',scene(a,{ruler:a.T.Save.data.ruler}).g.ruler);
}
async function power(){
 const {a,b,tab,change,win}=await pair(),m=tab(a.T.Map);m.create();m.selectWave(0);
 const p=a.ui.showAbilities(m);
 const vals=()=>p.main.all().filter(o=>o.tag==='select').map(o=>o.value);
 await change({powers:['castleShield','frostStorm']});win.emit('focus',{type:'focus'});await flush();
 console.log('Power picker open',JSON.stringify({display:vals(),disk:b.T.Save.data.powers}));
 p.close();m.events.emit('postupdate');await flush();m.launchStage(0,1);
 console.log('Actual loadout after Done',JSON.stringify(scene(a).g.powerState.equipped));
}
async function art(){
 const {a}=await pair(),{T,C}=a,A=a.ctx.art;
 const files=new Set(),track=v=>{if(v)files.add(A.artSrc(v));};
 for(let i=0;i<T.stages.length;i++)track(A.battleLoadingArt('campaign',i).url);
 for(const role of ['queen','king'])for(const look of ['base','battle','ball','summer','leather'])for(const tier of [1,2,3]){
  track(A.victoryArtUrl(role,look,tier));track(A.rulerDefeatArtUrl(role,look,tier));
 }
 for(const d of C.EQUIPMENT){track(A.gearArtUrl(d.id));if(!d.cost)track(A.lootArtUrl(d.id));}
 for(const type of Object.keys(C.ENEMIES)){
  if(C.ENEMIES[type].noIntro)continue;
  track(A.codexFaceUrl(type));track(A.resultArtUrl({finalSource:type},{win:false}));
 }
 console.log('Artwork',JSON.stringify({urls:files.size,missing:[...files].filter(f=>!fs.existsSync(path.resolve(root,f))),kingDefeat:A.rulerDefeatArtUrl('king','base',1)}));
}
(async()=>{for(const fn of [main,power,art])try{await fn()}catch(e){console.error(e.stack.slice(0,750))}})().finally(()=>fs.readFileSync=read)
