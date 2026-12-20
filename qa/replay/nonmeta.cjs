const {fresh,play}=require('./real.cjs')
for(const build of ['siege','garrison','bow'])for(const num of [12,13,15,16,17])for(const seed of [1,2,3,4]){
 let k=fresh(seed);
 Object.assign(k.T.Save.data,{unlocked:17})
 Object.assign(k,{seed:1000*seed+num,style:'react',height:1920})
 console.log(JSON.stringify(play(k,num,{market:true,build})))
}
