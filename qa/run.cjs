const fs=require('node:fs'),{execFileSync}=require('node:child_process');
process.chdir(__dirname);
const source=['systems','phaser-platform','game'].map(x=>fs.readFileSync('../'+x+'.js','utf8')).join('\n');
fs.writeFileSync('game.txt',source.replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset'),{flag:'wx'});
try{
 for(let name of ['save-tests','regress-combat','test-economy','test-economy-integrated','test-encounters','test-pauses','test-real','ux-key','ux-newprobe','ux-safe','ux-onboarding','media-tests','waves','ra-campaign','ra-coins','ra-combat','ra-controls','ra-media','ra-saves','ra-trials','motion-effects','motion-gallery','motion-interface','motion-opponents','motion-rulers','motion-signals','motion-sprites','finish-archer','finish-cues','finish-falls','finish-icons','finish-king','finish-lanes','desktop-controls','desktop-menus','desktop-saves','desktop-combat','desktop-late','desktop-court','desktop-cards','desktop-art','release-art','release-bosses','release-combat','release-fades','release-input','release-layout','release-menus','release-saves','third-ally','third-arrange','third-boss','third-field','third-release','fourth-boss','fourth-field','fourth-input','fourth-saves','fourth-strike','fourth-sync','fourth-type','wall-amazon-compare','wall-poses','wall-marker','companion-saves','companion-combat','companion-art','companion-hud']){
  console.log('\nRunning',name);
  execFileSync(process.execPath,[name+'.cjs'],{stdio:'inherit'});
 }
 console.log('All 68 checks complete.');
 if(process.argv.includes('--balance')){
   function run(file,args,out){let fd=fs.openSync(out,'w');try{execFileSync(process.execPath,[file+'.cjs',...args],{stdio:['ignore',fd,'inherit']});}finally{fs.closeSync(fd);}}
   for(const f of ['fire','full','l3'])run(f,[],f+'.jsonl');
   for(const b of ['garrison','siege','bow'])run('batch',[b,'16','0,6','17'],b+'.jsonl');
   for(const n of ['1','2','3','4']){let f='career'+n+'.jsonl';if(fs.existsSync(f))throw Error('Move older '+f+' before collecting extra careers');execFileSync(process.execPath,['career.cjs',n],{stdio:'inherit'});}
 }
}finally{fs.unlinkSync('game.txt');}
