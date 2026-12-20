const {C,ctx}=require('./audit-core.cjs').context(),assert=require('node:assert/strict'),fs=require('fs')
let rows=[]
for(let i=0;i<17;i++){
 let stage=C.STAGES[i], fresh=stage.pool.filter(t=>!C.STAGES[i-1]?.pool.includes(t))
 for(let w=1;w<=stage.waves;w++){
 let x={num:i+1,w,stage:stage.name,newTypes:fresh,atStart:0,atFirst3:0,total:0,count:0,secs:0,meanFirst:0,types:0,names:{},boss:stage.boss}
 for(let j=0;j<300;j++){
 let wave=C.buildWave({stageIndex:i,wave:w}),plan=C.planWaveFormations(wave.list,{stageIndex:i,wave:w}),a=plan.list
 assert.equal(a.length,wave.list.length)
 assert(a.every((e,k)=>C.ENEMIES[e.type]&&(!k||e.t>=a[k-1].t)))
 assert.deepEqual([...a.map(e=>e.type)].sort(),[...wave.list.map(e=>e.type)].sort())
 assert.equal(a.filter(e=>C.ENEMIES[e.type].boss).length,stage.boss&&stage.waves===w?1:0)
 x.names[plan.name]=(x.names[plan.name]||0)+1
 x.total++;x.count+=a.length;x.types+=new Set(a.map(e=>e.type)).size;x.secs+=a.at(-1).t
 if(w===1&&fresh.length){let n=a.findIndex(e=>fresh.includes(e.type));assert(n>=0);x.atStart+=n===0;x.atFirst3+=n<3;x.meanFirst+=a[n].t}
 }
 rows.push(x)
}}
fs.writeFileSync('waves.json',JSON.stringify(rows))
