const fs=require('fs'),{fresh,play}=require('./sim.cjs')
let [build,count='6',levels='0,6',stages='17,12,13,15,16,11,5,1',policy='active']=process.argv.slice(2);
for(let n of stages.split(',').map(Number))for(let lv of levels.split(',').map(Number))for(let i=1;i<=Number(count);i++){
 if(lv&&n<6)continue;
 let k=fresh(i);Object.assign(k.T.Save.data,{unlocked:17,armory:{dmg:lv,rate:lv,wall:lv}})
 let r=play(k,n,{build,passive:policy==='idle',every:policy==='slow'?30:5,delay:policy==='slow'})
 console.log(JSON.stringify({...r,lv,seed:i,policy}))
}
