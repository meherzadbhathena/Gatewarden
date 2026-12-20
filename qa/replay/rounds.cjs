const {play,fresh}=require('./real.cjs')
const [group,move='bow']=process.argv.slice(2)
function sim(num,seed,lv,build,style,every=5,ht=1920,trial=false,ruler='queen'){
 const K=fresh(seed)
 K.seed=seed+125924
 K.height=ht;K.style=style;K.trial=trial
 K.noTaps=['rough','notap','sweep'].includes(style)
 Object.assign(K.T.Save.data,{unlocked:17,stars:Object.fromEntries(Array.from({length:17},(_,i)=>[i,3])),armory:{dmg:lv,rate:lv,wall:lv,start:lv===10?2:0}})
 let row=play(K,num,{build,every,delay:style==='rough',passive:style==='idle',ruler,endless:num===0})
 console.log(JSON.stringify({...row,lv,every,group}))
}
if(group==='trials')for(let h of [1920,1760,2340])for(let n of [17,13,12,10,8,5,16,15,14,11,9,7,6,4,3,2,1])sim(n,1,10,move,'target',5,h,true)
if(group==='sweep')for(let seed=1;seed<=6;seed++)for(let n of [1,5,10,13,17])for(let lv of n<6?[0]:[6,10])sim(n,seed,lv,move,'sweep',30)
if(group==='idle')for(let seed=1;seed<=4;seed++)for(let n of [1,3,5,10,13,17])for(let lv of [0,10])sim(n,seed,lv,move,'idle',30)
if(group==='pressure')for(let seed=1;seed<=6;seed++)for(let n of [1,5,10,13,17])for(let lv of n<6?[0]:[6,10])sim(n,seed,lv,move,'rough',30)
if(group==='endless') for(let i=1;i<=2;i++)for(let lv of [0,10])sim(0,i,lv,move,'target',10)
