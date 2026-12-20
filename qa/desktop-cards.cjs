// All branch details, narrow canvas and large desktop. Count layout using actual
// canvas glyph widths if @napi-rs/canvas is installed, conservative advances otherwise.
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');
process.chdir(__dirname);
const alone=!fs.existsSync('game.txt');
if(alone){
 const raw=['systems','phaser-platform','game'].map(x=>fs.readFileSync('../'+x+'.js','utf8')).join('\n');
 fs.writeFileSync('game.txt',raw.replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset'),{flag:'wx'});
}
try{
 const fixture=fs.readFileSync('ra-controls.cjs','utf8').split('function snapshot(g)')[0];
 const {play,key}=Function('require',fixture+'\nreturn {play,key}')(require);
 const {sprite}=require('./audit-scenes.cjs');
 let ctx;try{ctx=require('@napi-rs/canvas').createCanvas(1,1).getContext('2d')}catch{}
 function words(obj,str,style){
   const n=parseFloat(style.fontSize),max=style.wordWrap?.width??Infinity;
   if(ctx)ctx.font=style.fontStyle+' '+style.fontSize+' Arial, sans-serif';
   const width=s=>ctx?ctx.measureText(s).width:n*.59*s.length;
   const lines=[];
   for(let p of String(str).split('\n')){
     let row='';
     for(const word of p.split(' ')){
       if(row&&width(row+' '+word)>max){lines.push(row);row=word}
       else row+=(row?' ':'')+word;
     }
     lines.push(row);
   }
   obj.width=Math.ceil(Math.max(...lines.map(width)));obj.height=Math.ceil(lines.length*(n*1.24+2));obj.n=n;
 }
 let checked=0,smallest=100;
 for(const [width,height] of [[320,568],[390,844],[1024,660],[1280,720],[1440,900],[1920,1080],[2560,1440]]){
   const s=play({width,height}),{g}=s;
   const old=g.add,css=g.game.canvas.getBoundingClientRect().width/1080;
   g.add=new Proxy({},{get:(_,id)=>(...args)=>{
     const o=old[id](...args);if(id==='text')words(o,args[2],args[3]);return o;
   }});
   g.pendingPicks=1;g.modal='cards';g.cardRoot=sprite();g.starterChoice=false;
   const check=(b,t,id,legend=false)=>{
     g.openUpgradeCard(b,t,id,legend);
     const c=g.upgradeCardView,items=c.list.filter(o=>o.n&&o.y>g.H*.15);
     const by=c.list.find(o=>o.name==='upgrade:back').y-63;
     assert(items.length>=3,id+' missing rendered labels');
     for(let i=1;i<items.length;i++){
       const label=items[i],bottom=label.y+label.height;
       smallest=Math.min(smallest,label.n*css);
       assert(label.n*css>=14-1e-4,JSON.stringify([width,id,label.text,label.n*css]));
       assert(label.width<=915,id+' exceeds max line width');
       assert(bottom<=(items[i+1]?.y??by)+.1,JSON.stringify([width,id,bottom,by,label.text]));
     }
     checked++;
   };
   for(const b of g.treeBranches())b.tiers.forEach((group,t)=>group.forEach(id=>check(b,t,id)));
   for(const card of s.C.CARDS)if(card.legendary)check(null,0,card.id,true);
 }
 console.log('W35',checked,'upgrade card layouts.',smallest.toFixed(1),'CSS px minimum in fixture.',ctx?'Measured glyph widths.':'Estimated glyph widths.');
 for(const code of ['Q','W','E','U','M']){
   const s=play({width:1440,height:900}),g=s.g;
   g.addRoyalGuard();g.updateCommandHud();s.advance(2);
   for(const ev of [{repeat:true},{ctrlKey:true},{metaKey:true},{target:{tagName:'INPUT'}}]){
     g.input.keyboard.emit('keydown-'+code,ev);assert(!g.modal&&!g.commandAim);
   }
   key(s,code);
   if(code==='Q')assert.equal(g.commandAim,'focus');
   if(code==='W')assert.equal(g.commandAim,'post');
   if(code==='E')assert(!g.commandAim&&!g.modal);
   if(code==='U')assert.equal(g.modal,'cards');
   if(code==='M')assert.equal(g.modal,'market');
   const prev=g.modal;g.modal='pause';key(s,code);assert.equal(g.modal,'pause');g.modal=prev;
 }
 console.log('Desktop command keys respect modifiers, repeat, input elements, disabled controls and modals.');
}finally{if(alone)fs.unlinkSync('game.txt')}
