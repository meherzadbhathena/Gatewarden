'use strict';
// B08. Inspect the real labels without extra packages. With Canvas, also measure
// each visible text object after its final fit and the scale to the CSS window.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {execFileSync}=require('node:child_process');
const read=fs.readFileSync;
const source=['systems','phaser-platform','game'].map(name=>read(path.join(__dirname,'..',name+'.js'),'utf8'))
 .join('\n').replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset');
const fixture=read(path.join(__dirname,'desktop-menus.cjs'),'utf8').split('async function run(){')[0];
const {boot,uiScene,flush}=Function('require',fixture+'\nreturn {boot,uiScene,flush};')(require);
(async()=>{
 const drawn=[];
 try{
   fs.readFileSync=(p,...a)=>p==='game.txt'?source:read(p,...a);
   const a=await boot({gold:1250,unlocked:17,stars:{4:3}});
   const measure=cls=>{
     const s=uiScene(cls),add=s.add;
     s.add=new Proxy({},{get:(_,k)=>(...args)=>{
       const o=add[k](...args);
       if(k==='text')drawn.push({o,px:parseFloat(args[3].fontSize)});
       return o;
     }});
     return s;
   };
   const arm=measure(a.T.Armory);arm.init({tab:'upgrades'});arm.create();await flush();
   arm.showTab('wardrobe');await flush();arm.showTab('castle');await flush();
   const map=measure(a.T.Map);map.create();map.selectWave(4);
   const body=drawn.filter(t=>t.o.text);
   assert(body.length>120,body.length);
   for(const re of [/Fortune seek.*\n35% Legendary/,/^GOLD$/,/^LEVEL /,/^EQUIPPED$/,/^LOCKED$/,/waves · /,/^Campaign$/,/^FORTIFICATION /])assert(body.some(t=>re.test(t.o.text)),re.toString());
   for(const t of body)assert(t.px*660/1920>=12,'Small source text '+t.o.text);
   console.log('B08 · Checked '+body.length+' menu labels, including two-line bonuses and the wave picker.');
 }finally{fs.readFileSync=read;}
 try{require.resolve('@napi-rs/canvas');}catch{console.log('Optional Phaser font measurements require @napi-rs/canvas.');return;}
 const result=execFileSync(process.execPath,[path.join(__dirname,'desktop-4/render.cjs'),path.resolve(__dirname,'..')],{encoding:'utf8',timeout:105000});
 const scenes=result.split('\n').filter(l=>l.startsWith('{')).map(l=>JSON.parse(l));
 assert.equal(scenes.length,14);
 assert(scenes.every(s=>s.min>=12&&!s.clashes.length&&!s.outside.length));
 console.log('B08 · Phaser measured '+scenes.reduce((n,s)=>n+s.n,0)+' labels across 14 views at 1024 × 660. Smallest '+Math.min(...scenes.map(s=>s.min))+' CSS pixels.');
})().catch(e=>{console.error(e);process.exitCode=1});
