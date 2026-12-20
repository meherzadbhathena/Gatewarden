const fs=require('node:fs'),path=require('node:path');
const src=path.resolve(process.argv[2]??'.');
const source=['systems','phaser-platform','game'].map(x=>fs.readFileSync(path.join(src,x+'.js'),'utf8')).join('\n').replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset');
const orig=fs.readFileSync;fs.readFileSync=(p,...a)=>p==='game.txt'?source:orig(p,...a);
const {context}=require(path.join(src,'qa/audit-core.cjs'));
const {C,T,ctx}=context();
const {createCanvas,loadImage}=require('@napi-rs/canvas');
const out=path.resolve(process.argv[3]||'.'),w=158,h=176, names=Object.keys(T.sheets).filter(n=>/^en_.+_1$/.test(n));
fs.mkdirSync(out,{recursive:true});
async function sheet(tier){
 const grid=createCanvas(w*8,h*Math.ceil(names.length/4)),p=grid.getContext('2d');p.fillStyle='#213447';p.fillRect(0,0,grid.width,grid.height);
 for(const [i,n] of names.entries()){
 const a=T.sheets[n.slice(0,-1)+tier];if(!a)continue;
 const pic=await loadImage(path.join(src,'assets',a.url)),fall=a.fallGround?await loadImage(path.join(src,'assets',a.defeatUrl)):null;
 const x=(i%4)*w*2,y=Math.floor(i/4)*h;
 const start=a.walk?.[0]??0;
 const end=a.bossClips?.a?.frames?.[a.bossClips.a.release]??a.act?.[a.release]??a.attack?.[6]??a.shoot?.[6]??a.walk?.[5]??0;
 const s=Math.min(143/a.fh,150/a.fw),cols=pic.width/a.fw;
 const draw=(img,f,x,fw,fh,cols)=>p.drawImage(img,(f%cols)*fw,Math.floor(f/cols)*fh,fw,fh,x+(w-fw*s)/2,y+148-fh*s,fw*s,fh*s)
 draw(pic,start,x,a.fw,a.fh,cols);draw(pic,end,x+w,a.fw,a.fh,cols);
 p.fillStyle='#dfc897';p.font='14px sans-serif';p.fillText(n.slice(0,-1)+tier+'     '+start+' / '+end,x+36,y+166);
 }
 fs.writeFileSync(path.join(out,'roster-'+tier+'.jpg'),grid.toBuffer('image/jpeg',91));
}
(async()=>{for(const tier of [1,2,3])await sheet(tier);console.log(names.length,'enemy types per tier');})().catch(e=>{console.error(e);process.exitCode=1})
