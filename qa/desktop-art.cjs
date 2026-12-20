'use strict';
// Check the reviewed fall artwork and verify decoding when the QA canvas is available.
const fs=require('node:fs'),hash=require('node:crypto'),assert=require('node:assert/strict'),path=require('node:path');
const expected=require('./desktop-art.json'),base=path.resolve(__dirname,'..');
for (const [file,digest] of Object.entries(expected)){
 const actual=hash.createHash('sha256').update(fs.readFileSync(path.join(base,file))).digest('hex');
 assert.equal(actual,digest,'Sheet changed since visual review: '+file);
}
let lib;try{lib=require('@napi-rs/canvas')}catch{}
const types=['dancer','runner','archer','grunt','enchantress','icewitch','temptress','cupid','burglar','fatale','whip','boss'];
async function check(){
 if(!lib){console.log('Verified reviewed sheet hashes. Optional decoded-pixel check requires @napi-rs/canvas.');return}
 let count=0;
 for(const p of ['assets','compact'])for(const foe of types)for(const tier of [1,2,3]){
   const file=w=>path.join(base,p,'sprites',w,'en_'+foe+'_'+tier+'_fall.webp'+(p==='compact'?'.webp':''));
   const [actor,wear]=await Promise.all(['','wear'].map(k=>lib.loadImage(file(k))));
   const w=actor.width,h=actor.height;
   assert.equal(w,wear.width*2);assert.equal(h,wear.height*2);
   const s=lib.createCanvas(w,h),c=s.getContext('2d');
   c.drawImage(actor,0,0);const a=c.getImageData(0,0,w,h).data;
   c.clearRect(0,0,w,h);c.drawImage(wear,0,0,w,h);const b=c.getImageData(0,0,w,h).data;
   if(foe==='runner'&&tier===3){
     for(const [x,y] of p==='assets'?[[175,157],[191,156],[149,100]]:[[65,58],[71,58],[55,37]])assert(a[(y*w+x)*4+3]>205,'Rogue transparent defect');
   }
   for(let row=0;row<3;row++)for(let col=0;col<4;col++){
     let n=0,m=0,bottom=-1,spill=0;
     for(let y=0;y<h/3;y++)for(let x=0;x<w/4;x++){
       const addr=((y+row*h/3)*w+x+col*w/4)*4+3;
       if(a[addr]>96){n++;bottom=y}
       m+=b[addr];if(a[addr]<32)spill+=b[addr];
     }
     assert(n>0 && m>0,file('')+' empty frame or missing wear');
     if(['dancer','runner','archer'].includes(foe)){
       assert(Math.abs(bottom-(p==='assets'?266:99))<=1,foe+' incorrect footing');
       assert(spill/m<.035,foe+' misaligned marks');
     }
     count++;
   }
 }
 assert.equal(count,864);
 console.log('W41–W43 · 864 decoded pose and mark pairs. Repaired Rogue alpha, footing, marks and reviewed tier sheets verified. Warlord sheets unchanged.');
}
check().catch(e=>{console.error(e);process.exitCode=1});
