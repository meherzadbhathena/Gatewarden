const {fresh,play}=require('./real.cjs')
async function career(seed,style){
let k=fresh(seed),{T}=k;Object.assign(k,{style,noTaps:!['aim','react'].includes(style),height:1920});T.Save.data.ruler='queen';await T.Save.persist()
const shop=new T.Armory();Object.assign(shop,{input:{enabled:true},rows:[],tab:'upgrades',refresh:()=>{}})
for(let n=1;n<=17;n++){
for(let i=0;i<70;i++){
 let opts=T.armory.filter(d=>T.Save.level(d.id)<d.max&&T.armoryCost(d,T.Save.level(d.id))<=T.Save.data.gold).sort((a,b)=>T.armoryCost(a,T.Save.level(a.id))-T.armoryCost(b,T.Save.level(b.id)))
 if(!opts.length)break;await shop.buy(opts[0])}
 let prior=T.Save.data.gold;let mast={...T.Save.data.mastery}
 k.seed=seed*1000+n;
 let r=play(k,n,{build:'bow',every:['aim','react'].includes(style)?5:30,delay:style==='rough'})
 if(r.win&&!T.Save.data.stars[n-1])throw Error('failed progression')
 console.log(JSON.stringify({...r,prior,mast,attempt:seed}))
 if(!r.win)break
}}
;(async()=>{for(let seed=1;seed<=4;seed++)await career(seed,process.argv[2])})()
