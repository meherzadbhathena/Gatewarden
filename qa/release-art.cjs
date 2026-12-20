'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('crypto');
const index=require('./desktop-art.json');
let lab;try{lab=require('@napi-rs/canvas')}catch{}
let count=0,peak=0;
async function check(who,tier,small) {
 const file=(wear=false)=>(small?'compact/':'assets/')+'sprites/'+(wear?'wear/':'')+'en_'+who+'_'+tier+'_fall.webp'+(small?'.webp':'');
 const load=wear=>{const key=file(wear),raw=fs.readFileSync(path.join(__dirname,'..',key));
  assert.equal(crypto.createHash('sha256').update(raw).digest('hex'),index[key],key);
  if(lab)return lab.loadImage(raw);
 };
 const [im,m]=await Promise.all([load(false),load(true)]);
 if(!lab)return;
 let w=im.width/4,h=im.height/3,k=w/352;assert.equal(h,320*k);assert.equal(im.width,2*m.width);
 const cv=lab.createCanvas(w,h),c=cv.getContext('2d');
 function frame(img,i){c.clearRect(0,0,w,h);c.drawImage(img,-i%4*w,-Math.floor(i/4)*h,w*4,h*3);return c.getImageData(0,0,w,h).data;}
 const alpha=(pixels,x1,y1,x2,y2)=>{
  let mass=0;for(let x=Math.floor(x1*k);x<Math.ceil(x2*k);x++)for(let y=Math.floor(y1*k);y<Math.ceil(y2*k);y++)
   mass+=pixels[(y*w+x)*4+3]/255;
  return mass/(k*k)
 };
 const changed=who==='runner'?[3,4]:who==='whip'?[2,3]:[7,8,9,10,11];
 for(const i of changed){
  const a=frame(im,i),marks=frame(m,i);
  let floor=-1,covered=0,spill=0;
  for(let p=3;p<a.length;p+=4){
    if(a[p]>=96)floor=Math.floor(p/4/w);
    covered+=marks[p];if(a[p]<32)spill+=marks[p];
  }
  const key=file()+' '+i;
  assert(Math.abs(floor-(small?99:266))<=1,key+' floor '+floor);
  assert(covered>0&&spill/covered<.035,key+' layer alignment '+spill/covered);
  peak=Math.max(peak,spill/covered);
  if(who==='runner')assert(alpha(a,77,i===3?227:245,105,i===3?252:263)>44,key+' missing blade');
  if(who==='whip'){
   // Head remains on the right of the feet in both intermediate poses.
   assert(alpha(a,180,83,258,165)>900,key+' head');
   assert(alpha(a,76,211,152,267)>650,key+' boots');
  }
  if(who==='cupid'){
   // Require gold on the right at the level of the floor.
   let gold=0;
   for(let x=Math.floor(220*k);x<285*k;x++)for(let y=Math.floor(250*k);y<266*k;y++){
    let p=(y*w+x)*4;if(a[p+3]>60&&a[p]>a[p+1]+21&&a[p+1]>a[p+2]+18)gold++;
   }
   assert(gold/(k*k)>32,key+' missing bow');
  }
  count++;
 }
}
(async()=>{
 for(const who of ['runner','whip','cupid'])for(const t of [1,2,3])for(const small of [false,true])await check(who,t,small);
 if(lab)assert.equal(count,54);
 console.log('D28–D30 · 36 actor and wear files verified against review hashes.'+(lab?' Checked '+count+' changed frames for placement, props, ground and wear. Maximum spill '+(peak*100).toFixed(2)+'%.':' Pixel tests require @napi-rs/canvas.'));
})().catch(e=>{console.error(e);process.exitCode=1});
