const fs=require('node:fs'),path=require('node:path');
const src=path.resolve(process.argv[2]);
const source=['systems','phaser-platform','game'].map(x=>fs.readFileSync(path.join(src,x+'.js'),'utf8')).join('\n').replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset');
const orig=fs.readFileSync;fs.readFileSync=(p,...a)=>p==='game.txt'?source:orig(p,...a);
const {fresh,play}=require(path.join(src,'qa/replay/real.cjs'));
const builds=['archers','bow','mixed','siege','garrison','burst'];
for (let hz of [30,60]) for(let num=1;num<=17;num++)for(let ruler of ['queen','king']){
 const k=fresh(300+hz*10+num);const lv=hz===30?6:3;Object.assign(k.T.Save.data,{unlocked:17,armory:{dmg:lv,rate:lv,wall:lv},ruler}); k.style='react';
 const build=builds[(num+(ruler==='king'?3:0)+(hz===30?0:2))%6];
 let row=play(k,num,{ruler,hz,build,market:true,every:hz/6,legend:hz===60});console.log(JSON.stringify({hz,...row}))
}
// Rerun with permanent upgrades suppressed, one Trial per stage and ruler.
for(const num of Array.from({length:17},(_,i)=>i+1))for(const ruler of ['queen','king']){
 const k=fresh(2000+num);Object.assign(k.T.Save.data,{unlocked:17,stars:{[num-1]:3},armory:{},ruler});k.style='react';k.trial=true;k.seed=5000+num;
 const build=['bow','garrison','siege'][(num+(ruler==='queen'?1:0))%3];
 const row=play(k,num,{ruler,hz:60,build,market:true,every:10,legend:true});console.log(JSON.stringify({hz:60,...row}));
}
