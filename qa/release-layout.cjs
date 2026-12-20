'use strict';
// D24–25. Resize a card without deselecting it, then fill every Market row.
const fs=require('node:fs'),assert=require('node:assert/strict'),{EventEmitter}=require('node:events');
process.chdir(__dirname);
const temp=!fs.existsSync('game.txt');
if(temp){fs.writeFileSync('game.txt',['systems','phaser-platform','game'].map(x=>fs.readFileSync('../'+x+'.js','utf8')).join('\n').replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset'),{flag:'wx'});process.on('exit',()=>fs.unlinkSync('game.txt'));}
const harness=fs.readFileSync('ra-controls.cjs','utf8').split('function snapshot(g)')[0];
const {play}=Function('require',harness+'\nreturn {play}')(require);
const s=play({width:1920,height:1080}),{g,d}=s;
const {sprite}=require('./audit-scenes.cjs');
g.scale=Object.assign(new EventEmitter(),g.scale);
g.events=new EventEmitter();
const original=g.add;let width=607.5;
g.game.canvas.getBoundingClientRect=()=>({width,height:width*1920/1080,top:0,left:0});
g.add=new Proxy({},{get:(_,key)=>(...args)=>{
 const obj=original[key](...args);obj.active=true;if(key==='text'){
   obj.fs=parseFloat(args[3].fontSize);obj.width=Math.min(obj.fs*obj.text.length*.52,args[3].wordWrap?.width||9999);obj.height=obj.fs*1.2;
 }return obj;
}});
g.modal='cards';g.pendingPicks=1;g.cardRoot=sprite();g.starterChoice=false;
g.openUpgradeCard(g.treeBranches()[0],0,'power',false);
const open=()=>g.upgradeCardView,learn=()=>g.keyboardControls.entries.get(open().list.find(o=>o.name==='upgrade:learn')).button;
const rank=()=>open().list.find(o=>o.text?.startsWith('RANK')).fs;
g.keyboardControls.sync(true);assert(!learn().disabled&&!learn().hidden);learn().focus();
const old=open(),picks=g.pendingPicks,oldSize=rank();
for(const w of [371.25,440,607.5,371.25]){
 width=w;g.scale.emit('resize');g.scale.emit('resize');g.events.emit('postupdate');
 assert(rank()*width/1080>=14);assert.equal(g.pendingPicks,picks);assert.equal(d.activeElement,learn());
 assert.equal(g.scale.listenerCount('resize'),1);assert.equal(g.events.listenerCount('postupdate'),0);
}
assert.notEqual(old,open());assert(rank()>oldSize);
g.scale.emit('resize');open().destroy();g.upgradeCardView=null;
assert.equal(g.scale.listenerCount('resize'),0);assert.equal(g.events.listenerCount('postupdate'),0);
console.log('D24 · Four resize cycles retained the selected card, pending point and Learn focus. No resize callbacks remained after closing.');
g.modal=null;g.setBattlePaused(false);g.buildTower();g.openMarket();
for(const tab of ['defences','troops','supplies']){
 g.marketTab=tab;g.drawMarket();
 const items=g.marketItems().filter(i=>i.tab===tab);
 if(tab==='defences')assert.equal(items.length,7);
 for(const i of items){
  const b=g.marketRoot.list.find(b=>b.name==='market:'+i.id),desc=g.marketRoot.list.find(t=>t.text===(i.why||i.desc));
  assert(b&&desc);assert(b.y<desc.y&&desc.y+desc.height/2<g.H);
  assert(desc.fs*width/1080>=13);
 }
}
g.closeMarket();s.advance(15);s.ctx.window.matchMedia=()=>({matches:true});g.openPause();
const lines=g.pauseRoot.list.filter(t=>t.fs&&/move|recall|focus|market/i.test(t.text));
assert.equal(lines.length,4);for(const t of lines)assert(t.fs*width/1080>=13);
console.log('D25 · All three Market tabs, seven-item defence list and four lines of pause shortcuts fit a 1024 × 660 window.');
