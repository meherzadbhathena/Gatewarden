const path=require('node:path'),fs=require('node:fs'),sharp=require('sharp'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||'.'),data=[],issues=[];
const out=path.resolve(process.argv[3]||'.');fs.mkdirSync(out,{recursive:true});
const files=['assets','compact'].flatMap(p=>fs.readdirSync(path.join(root,p),{recursive:true}).map(f=>p+'/'+f).filter(f=>/\.(webp|jpe?g|png)$/i.test(f))).sort();
sharp.concurrency(2);sharp.cache(false);
async function scan(f){
 const raw=fs.readFileSync(path.join(root,f)),h=crypto.createHash('sha256').update(raw).digest('hex');
 const im=sharp(raw,{failOn:'error'});const m=await im.metadata();const {width:w,height:y}=m;
 // Decode every row, including the alpha channel. Check the bounds of occupied pixels.
 const p=await im.ensureAlpha().raw().toBuffer({resolveWithObject:true});
 const pixels=p.data,k=p.info.channels;let n=0;
 for(let j=k-1;j<pixels.length;j+=k)n+=Number(pixels[j]>40);
 if(!n)issues.push([f,'empty']);
 if(f.startsWith('compact/')&&(w>2048||y>2048))issues.push([f,'oversized compact',w,y]);
 data.push([f,w,y,m.format,Math.round(n/(w*y)*1000)/10,h]);
}
(async()=>{
 for(let i=0;i<files.length;i+=2)await Promise.all(files.slice(i,i+2).map(scan));
 fs.writeFileSync(path.join(out,'images.csv'),['Asset,Width,Height,Codec,Occupied percentage,SHA256',...data.sort().map(r=>r.join(','))].join('\n')+'\n');
 console.log('Decoded',data.length,'full',data.filter(f=>f[0].startsWith('assets/')).length,'compact',data.filter(f=>f[0].startsWith('compact/')).length,'empty or oversize',issues.length);
 console.log(JSON.stringify(issues));
})().catch(e=>{console.error(e);process.exitCode=1})
