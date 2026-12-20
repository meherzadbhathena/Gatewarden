// The second audit used a stripped copy, just as the parent regression suite does.
const fs=require('node:fs'),{execFileSync}=require('node:child_process');
process.chdir(__dirname);
const source=['systems','phaser-platform','game'].map(x=>fs.readFileSync('../../'+x+'.js','utf8')).join('\n');
fs.writeFileSync('game.txt',source.replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset'),{flag:'wx'});
let total=0
function run(name,args,expected){
 const output=execFileSync(process.execPath,args.split(' '),{encoding:'utf8'});
 const rows=output.trim().split('\n').map(JSON.parse);total+=rows.length
 fs.writeFileSync(name+'.jsonl',output)
 const wins=rows.filter(x=>x.win).length,stars=rows.filter(x=>x.stars===3).length,crests=rows.filter(x=>x.record?.crest).length
 console.log(name,rows.length,'expected at most',expected,'wins',wins,'3 stars',stars,'crests',crests)
}
try{
 for(const [interval,h]of [[30,1920],[24,1920],[36,1920],[30,1760],[30,2340]])run('gesture-'+interval+'-'+h,'noaim.cjs sweep '+interval+' '+h,68);
 for(const kind of ['aim','react'])run('career-'+kind,'long.cjs '+kind,68);
 for(const b of ['bow','garrison','siege']){
   run('trials-'+b,'rounds.cjs trials '+b,51);run('compare-'+b,'compare.cjs '+b,24)
 }
 run('nonmeta','nonmeta.cjs',60);
 console.log('Total stage traces',total)
}finally{fs.unlinkSync('game.txt')}
