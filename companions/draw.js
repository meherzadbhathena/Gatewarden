const canvas=document.getElementById('field'),ctx=canvas.getContext('2d',{alpha:false});
ctx.scale(2,2);
const img={};
const loading=Promise.all(Object.entries(media).map(([name,path])=>new Promise((res,rej)=>{
 const im=new Image();img[name]=im;im.onload=res;im.onerror=()=>rej(name);im.src=path;
})));
function ellipse(x,y,rx,ry,fill,stroke,width=1){
 ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);
 if(fill){ctx.fillStyle=fill;ctx.fill()}
 if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}
}
function path(points,stroke,w=1,fill=null){
 ctx.beginPath();for(let i=0;i<points.length;i+=2)i?ctx.lineTo(points[i],points[i+1]):ctx.moveTo(...points.slice(0,2));
 if(fill){ctx.fillStyle=fill;ctx.fill()}
 if(stroke){ctx.lineWidth=w;ctx.strokeStyle=stroke;ctx.stroke()}
}
function label(s,x,y,c,sz=12,font='Arial'){
 ctx.font='bold '+sz+'px '+font;ctx.textAlign='center';ctx.fillStyle=c;ctx.lineWidth=3;ctx.strokeStyle='#100b1699';ctx.strokeText(s,x,y);ctx.fillText(s,x,y);
}
function unit(name,frame,x,y,height,flip=false){
 let sh=img[name];
 const [cols,rows]=({grunt:[12,2],archer:[12,3],runner:[12,2],royal_guard:[8,7]})[name]||[10,sh.width===950?16:8];
 const w=sh.width/cols,h=sh.height/rows,b=height*w/h;
 ctx.save();ctx.translate(x,y);if(flip)ctx.scale(-1,1);
 ctx.drawImage(sh,frame%cols*w+.5,Math.floor(frame/cols)*h+.5,w-1,h-1,-b/2,-height*.947,b,height);ctx.restore();
}
function health(x,y,n,w,color){
 x=clampTo(x,w/2+2,398-w/2);y=Math.max(5,y);
 ctx.fillStyle='#161220df';ctx.fillRect(x-w/2-1,y-1,w+2,5);
 ctx.fillStyle=color;ctx.fillRect(x-w/2,y,w*clampTo(n,0,1),3)
}
function drawFrame(g){
 const {hero:h,q,time:t}=g;
 const map=img['map'+g.arena],phase=Math.floor(t*11);
 ctx.drawImage(map,0,0,map.width,map.width*1.21,0,0,400,484);
 const shade=ctx.createLinearGradient(0,0,0,465);
 shade.addColorStop(0,'#12112270');shade.addColorStop(.25,'#120e1a1a');shade.addColorStop(.99,'#12091950');
 ctx.fillStyle=shade;ctx.fillRect(0,0,400,480);
 if(g.drain){
   const x=g.drain.x;ctx.fillStyle='#e21b7990';ctx.fillRect(x-54,25,108,418);
   ctx.strokeStyle='#ffabd3';ctx.strokeRect(x-54,25,108,418);
   label(g.drain.t.toFixed(1),x,335,'#fff',18)
 }
 ctx.drawImage(img['royal-battlement'],0,389,400,112);
 if(g.shield){
  ctx.fillStyle='#58cdff42';ctx.fillRect(0,386,400,42);path([0,386,400,386],'#91f9ff',3);
  for(let n=0;n<10;n++)path([40*n,386,40*n+20,401,40*n+40,386],'#baf2ff92',1)
 }
 if(!g.down&&q.id==='succubus')ellipse(q.x,q.y,82,82,'#eb45b825','#fb88d780');
 for(const c of g.coins)ctx.drawImage(img.gold,c.x-7,c.y-7,14,14);
 for(const e of g.enemies){
  const y=e.y,sz=e.boss?92:e.type==='runner'?46:53;
  const active=e===g.focus;
  ellipse(e.x,e.y,sz*.29,sz*.067,'#0008',active?'#ffdc94':e.boss?'#ff877c':null,1.8);
  if(e.flash>0)ctx.globalAlpha=.54;
  let frame=e.attack>0?12+clampTo(Math.floor((.56-e.attack)*17),0,9):e.freeze?2:((phase+e.id*3)%12);
  if(e.boss&&e.attack>.1)frame+=12;
  unit(e.art,frame,e.x,y,sz);
  ctx.globalAlpha=1;
  if(e.freeze||e.aegis)ellipse(e.x,y-sz*.43,sz*.34,sz*.5,e.freeze?'#96ebff61':'#be78ed42',e.freeze?'#a1efff':'#d6a8ff');
  const color=e.charm?'#ff8ded':e.freeze||e.slow?'#95e7ff':'#ff867a';
  health(e.x,y-sz*.93,e.hp/e.max,e.boss?60:26,color);
  if(active||e.charm||e.freeze||e.slow)label(e.charm?'♥':e.freeze||e.slow?'❄':'▼',e.x,y-sz*.93-3,active?'#ffeb92':color,13);
 }
 for(const b of g.guards){
  let x=b.x;
  path([x-11,373,x-11,317],'#ffe6af',1.8);
  path([x-11,315,x+12,318,x+4,324,x+12,330,x-11,328],'#feca6c',1,'#b93c28');
  unit('royal_guard',b.cd>.42?19+Math.floor((.94-b.cd)*19):11+phase%8,x,379,49);
 }
 if(!g.down){
  let flying=q.id==='succubus'||q.id==='vampire',y=q.y+(flying?Math.sin(t*4)*3-9:0);
  let sz=81, attacking=q.attack>0,active=!!q.target;
  const stand=q.id==='empress'||q.id==='pirate';
  const f=attacking?(stand?24:12)+clampTo(Math.floor((.4-q.attack)*29),0,11):active&&!stand?phase%12:Math.floor(t*1.5)%2;
  ellipse(q.x,q.y,24,6,'#092e33ac',FRIEND,1.7);
  if(flying)for(let a=0;a<5;a++){const k=t*3+a*1.26;ellipse(q.x+Math.cos(k)*21,y-20+Math.sin(k)*12,2,2,q.color)}
  unit(q.id,f,q.x,y,sz,q.face<0);
  health(q.x,y-sz*.90,q.hp/100,41,FRIEND);
  label('◆',q.x,y-sz*.9-2,FRIEND,11);
 }
 // Rear-facing king with separate right and left walk frames.
 const king=img['king-base1-directional'],moving=h.moving;
 const frames=[[175,258],[348,433],[437,522],[525,611],[614,696],[437,522]],pair=frames[Math.floor(h.anim*13)%6];
 const sx=moving?pair[0]:0,sw=moving?pair[1]-pair[0]:85;
 ctx.save();ctx.translate(h.x,h.y+1);if(moving&&h.dx<0)ctx.scale(-1,1);
 ellipse(0,0,18,4,'#1118','#ffd77d',1.5);
 ctx.drawImage(king,sx,0,sw,151,-sw*.225,-63,sw*.45,66);ctx.restore();
 if(g.frost>0)ellipse(h.x,h.y-30,22,35,'#9adde85b','#e2fdff');
 for(const b of g.shots){
  ctx.save();ctx.translate(b.x,b.y);ctx.rotate(b.a);
  const color=b.color;
  if(['barrage','spear','arrow','hostile','ice'].includes(b.kind)){
    path([-18,0,1,0],color,b.kind==='barrage'?3:1.5);path([3,0,-4,3,-3,0,-4,-3],null,0,color)
  }else if(b.kind==='bat'){
    path([-7,-10,0,-6,4,-10,3,-2,7,0,3,2,4,10,0,6,-7,10,-3,0,-7,-10],color,1,'#310f2b')
  }else if(b.kind==='heart'){
    label('♥',0,2,color,15)
  }else{
    path([-16,0,0,0],color+'80',4);ellipse(0,0,5,5,b.kind==='cannon'?'#2b2437':color,'#ffecd9',1)
  }
  ctx.restore()
 }
 for(const f of g.fx){
  let k=f.life/f.ttl;ctx.globalAlpha=k;
  if(f.txt)label(f.txt,f.x,f.y-24*(1-k),f.color,14);
  else{
    const r=Math.max(1,f.radius*(1-k*k));
    if(f.kind==='axe'||f.kind==='sword'){
      ctx.beginPath();ctx.arc(f.x,f.y,r,2.3,5.7);ctx.lineWidth=5*k;ctx.strokeStyle=f.color;ctx.stroke();
    }else{
      ellipse(f.x,f.y,r,r,f.color+'21',f.color,Math.max(1,k*3));
      if(f.radius>=30)for(let i=0;i<10;i++){
        const a=.628*i;path([f.x+Math.cos(a)*r*.7,f.y+Math.sin(a)*r*.7,f.x+Math.cos(a)*r,f.y+Math.sin(a)*r],f.color,2);
      }
    }
  }
  ctx.globalAlpha=1
 }
 if(g.toastTimer>0){
  ctx.globalAlpha=Math.min(1,g.toastTimer*3);
  ctx.font='bold 15px Georgia';let l=ctx.measureText(g.toast).width+35;
  ctx.fillStyle='#14101bed';ctx.fillRect(200-l/2,33,l,32);
  path([200-l/2,65,200+l/2,65],'#efc580',1.5);
  label(g.toast,200,54,'#fff1c5',15,'Georgia');ctx.globalAlpha=1;
 }
 const gradient=ctx.createLinearGradient(0,431,0,500);gradient.addColorStop(0,'#10101b00');gradient.addColorStop(.5,'#10101bee');gradient.addColorStop(1,'#10101b');
 ctx.fillStyle=gradient;ctx.fillRect(0,431,400,69);
 for(const [x,key,n,c] of [[72,'Wall',g.wall,'#f3bc70'],[200,'King',h.hp,FRIEND],[328,g.down?'Recovery':nameOf(q.id).short,g.down?20-g.down:q.hp,g.down?'#bcaedf':q.color]]){
   label(key+'   '+(g.down&&x===328?Math.ceil(g.down)+'s':Math.max(0,Math.ceil(n))),x,472,'#fff3df',12);
   health(x,480,n/(g.down&&x===328?20:100),106,c)
 }
}

