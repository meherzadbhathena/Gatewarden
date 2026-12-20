const {fresh,play}=require('./more.cjs')
let b=process.argv[2]
for(let ruler of ['queen','king'])for(let mode of ['counter','repair','both','base'])for(let h of [1760,1920,2340]){
 let k=fresh(4);Object.assign(k,{trial:true,height:h,counter:['counter','both'].includes(mode),style:'target'});
 Object.assign(k.T.Save.data,{unlocked:17,stars:{16:3},armory:{dmg:10,rate:10,wall:10,start:2}})
 let r=play(k,17,{build:b,market:['repair','both'].includes(mode),ruler})
 console.log(JSON.stringify({...r,mode}))
}
