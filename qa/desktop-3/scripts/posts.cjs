'use strict';
const fs=require('fs'),path=require('path'),{createRequire}=require('module');
const root=path.resolve(process.argv[2]||'.'),qa=path.join(root,'qa'),req=createRequire(path.join(qa,'qa.cjs'));
const source=['systems','phaser-platform','game'].map(k=>fs.readFileSync(path.join(root,k+'.js'),'utf8')).join('\n').replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset');
const base=fs.readFileSync;
fs.readFileSync=(p,...r)=>p==='game.txt'?source:base(p,...r);
process.chdir(qa);
const {battle,key}=Function('require','fs','assert',fs.readFileSync('release-input.cjs','utf8').split('// Run the shipped')[0].split('try{').at(-1)+';return {battle,key}')(req,fs,require('assert'));
for(const delay of [0,24,60])for(const x of [275,450,955]){
const s=battle(),{g}=s;g.cardLv.reinforcements=1;g.addRoyalGuard();g.addRoyalGuard();g.updateCommandHud();
key(s,'W');s.tap(125,g.wallTop);s.advance(delay);
const state=()=>g.royalGuards.map(a=>({x:Math.round(a.x),post:a.postX}));
const before=state();key(s,'W');s.tap(x,g.wallTop);
console.log(JSON.stringify({delay,x,before,after:state()}));
}
