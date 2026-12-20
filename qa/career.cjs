const {fresh,play}=require('./sim.cjs'),fs=require('fs')
async function go(seed,mode){
const K=fresh(seed),T=K.T;T.Save.data.ruler='queen';await T.Save.persist()
const shop=new T.Armory();Object.assign(shop,{input:{enabled:true},rows:[],tab:'upgrades',refresh:()=>{}})
for(let n=1;n<=17;n++){
for(let attempt=1;attempt<=4;attempt++){
for(let i=0;i<70;i++){
let opts=T.armory.filter(d=>T.Save.level(d.id)<d.max&&T.armoryCost(d,T.Save.level(d.id))<=T.Save.data.gold).sort((a,b)=>T.armoryCost(a,T.Save.level(a.id))-T.armoryCost(b,T.Save.level(b.id)))
if(!opts.length)break;await shop.buy(opts[0])}
let r=play(K,n,{build:mode==='garrison'?'garrison':'bow',every:mode==='slow'?24:5,delay:mode==='slow',legend:false})
let a=T.Save.data
if(r.win&&!a.stars[n-1])throw Error('no stars')
fs.appendFileSync('career'+seed+'.jsonl',JSON.stringify({...r,mode,attempt,seed,mastery:{...a.mastery}})+'\n')
if(r.win)break;if(attempt===4)return
}}}
;(async()=>{for(let mode of ['bow','slow','garrison'])await go(+process.argv[2],mode)})()
