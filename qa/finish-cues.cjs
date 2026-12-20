// A30. Use qa/run.cjs with the shipped stripped source. Tests do not require
// a native canvas library. Rasterise the actual submitted paths at phone scale.
'use strict';
const assert=require('node:assert/strict');
const {context}=require('./audit-core.cjs'),{scene}=require('./audit-scenes.cjs');
const kit=context(),{T}=kit;
T.Save.reset();Object.assign(T.Save.data,{seenTutorial:true,unlocked:17});
const {g}=scene(kit,{stage:12});
g.modal=null;g.pendingPicks=0;g.setBattlePaused(false);
const model=()=>({
  polygons:[],clear(){this.polygons=[];return this},
  fillStyle(color){this.color=color;return this},fillPoints(points){this.polygons.push({color:this.color,points});return this},
  setPosition(x,y){this.x=x;this.y=y;return this},setScale(x,y){this.k=x;return this},setRotation(a){this.rotation=a;return this},
  createGeometryMask(){return {destroy(){this.destroyed=true}}},destroy(){this.destroyed=true}
});
g.make={graphics:model};
function inside(points,x,y) {
  let hit=false;
  for(let i=0,j=points.length-1;i<points.length;j=i++){
    const a=points[i],b=points[j];
    if((a.y>y)!==(b.y>y)&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)hit=!hit;
  }
  return hit;
}
function ink(shapes,z,screenWidth){
  const k=screenWidth/1080;
  const xy=shapes.flatMap(o=>Array.from(o.points));
  const xs=xy.map(p=>p.x*k),ys=xy.map(p=>p.y*z*k);
  assert(xs.every(x=>x>=0&&x<=screenWidth));
  const colors=new Set();
  let pixels=0;
  for(let x=Math.floor(Math.min(...xs));x<=Math.max(...xs);x++){
    for(let y=Math.floor(Math.min(...ys));y<=Math.max(...ys);y++){
      const hit=shapes.findLast(o=>inside(o.points,(x+.5)/k,(y+.5)/z/k));
      if(hit){pixels++;colors.add(hit.color)}
    }
  }
  assert(colors.size>=4,'Both bright fringe and dark central tear remain');
  return pixels;
}
const cast=['usurper','courtesan','maiden','wench','succubus'];
let poses=0,minInk=Infinity,cutFrames=0;
for(const type of cast)for(const tier of [1,2,3]){
  g.tier=tier;g.spawn(type,{x:540,y:860});const e=g.enemies.at(-1);
  const s=e.s,a=e.anim,boss=e.def.boss;
  const p=boss?80:48,clipped=['usurper','courtesan'].includes(type);
  Object.assign(s,{originX:a.ox,originY:a.oy,displayWidth:a.fw,displayHeight:a.fh,
    setMask(m){this.mask=m;return this},clearMask(){this.mask=null;return this}});
  const active=[...new Set([...a.walk,...(a.act||[]),...(a.idle||[]),...Object.values(a.bossClips||{}).flatMap(b=>b.frames)])];
  assert.equal(active.length,({courtesan:30,wench:32,maiden:32,succubus:66,usurper:70})[type],type);
  g.t=2;s.setFrame(1);g.tearCostume(e);assert(e.torn);assert.equal(s.frame.name,1);
  assert(s.texture.key.includes('_'+tier+'_torn'));
  const key=s.texture.key;
  for(const [width,z,scale] of [[320,.717,.57],[360,1,1],[390,1.278,1]]){
    g.fieldZoom=z;g.bossDrawScale=scale;g.t=e.tornAt+10;
    for(const idx of [...active,...active.map(i=>i+p)]){
      s.setFrame(idx);
      const shape=model();g.reducedEffects=true;g.drawTornHem(shape,e);
      assert(shape.polygons.length>=4,'Persistent marker without transient scraps');
      assert.equal(s.frame.name,idx);assert.equal(s.texture.key,key);
      if(idx===active[0]){
        const area=ink(shape.polygons,z,width);minInk=Math.min(minInk,area);
        assert(area>105,'At least 106 visible pixels even on short screens');
        g.t+=3;const next=model();g.drawTornHem(next,e);
        assert.deepEqual(next.polygons,shape.polygons,'Still when motion is reduced');
        g.reducedEffects=false;g.t=e.tornAt+.1;
        const burst=model();g.drawTornHem(burst,e);assert(burst.polygons.length>shape.polygons.length);
        g.t=e.tornAt+10;
      }
      if(clipped){
        const stencil=s.gwRippedPanel.stencil,path=stencil.polygons[0].points;
        assert.equal(stencil.y,g.fieldY(s.y));
        assert.equal(stencil.k,boss?scale:1);
        const pixel=(x,y)=>inside(path,(x-a.ox)*a.fw,(y-a.oy)*a.fh);
        for(const x of [.40,.5,.6,.75])for(const y of [.1,.4,.7,.93])assert(pixel(x,y),'No clipping through body or feet');
        assert(!pixel(.19,.9),'Open notch below hem');assert(pixel(.19,.24),'Shoulders intact');
        cutFrames++;
      }else assert(!s.mask);
      poses++;
    }
  }
  if(clipped){
    const {stencil,mask}=s.gwRippedPanel;
    const layer={mask,clearMask:s.clearMask};g.wearActors.set(s,{wear:layer});
    g.clearRippedPanel(s);assert(!s.mask&&!layer.mask&&mask.destroyed&&stencil.destroyed);
    g.wearActors.delete(s);
  }
  g.enemies=[];
}
console.log('A30 passed',poses,'projected poses,',cutFrames,'ripped outlines,',minInk,'minimum marker pixels.');
