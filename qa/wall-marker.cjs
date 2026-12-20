// Wall cue visibility and progress. Run standalone or under qa/run.cjs.
'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
process.chdir(__dirname);
if(!fs.existsSync('game.txt')){
  const source=['systems','phaser-platform','game'].map(x=>fs.readFileSync('../'+x+'.js','utf8')).join('\n');
  fs.writeFileSync('game.txt',source.replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset'),{flag:'wx'});
  process.on('exit',()=>fs.unlinkSync('game.txt'));
}
const k=require('./audit-core.cjs').context(),{scene}=require('./audit-scenes.cjs');
const {g}=scene(k,{stage:6});
function observe(){
  const shapes=[];
  let color=0,stroke=0;
  const add=(x,y,w,h)=>{
    shapes.push({x,y,w,h,color,stroke});
    return paint;
  };
  const paint={
    fillStyle(c){color=c;stroke=0;return this},
    lineStyle(width,c){color=c;stroke=width;return this},
    fillRoundedRect:add,strokeRoundedRect:add,fillRect:add,
    fillTriangle(x1,y1,x2,y2,x3,y3){
      const x=Math.min(x1,x2,x3),y=Math.min(y1,y2,y3);
      return add(x,y,Math.max(x1,x2,x3)-x,Math.max(y1,y2,y3)-y);
    }
  };
  const snapshot=JSON.stringify(g.siegeMark);
  g.drawSiegeMark(paint);
  assert.equal(JSON.stringify(g.siegeMark),snapshot,'Drawing must not advance the objective');
  return shapes;
}
let views=0;
for(const zoom of [.5,.7,.85,1,1.28,1.5])for(const lane of [218,540,862]){
  g.fieldZoom=zoom;
  const timer=[],hold=[];
  for(const part of [0,.25,.5,.75]){
    const m=g.siegeMark={x:lane,radius:96,left:5*(1-part),duration:5,age:.4*part,hold:.4};
    const shapes=observe();
    assert(shapes.length>6);
    for(const s of shapes){
      assert(s.x-s.stroke/2>=lane-m.radius&&s.x+s.w+s.stroke/2<=lane+m.radius,'Lane boundaries');
      assert(s.y-s.stroke/2>g.wallTop+24,'Warning intrudes on the strike');
      assert(s.y+s.h+s.stroke/2<g.wallTop+100,'Warning intrudes on defender bars');
    }
    const rail=shapes[0];
    assert.equal(rail.x+rail.w/2,lane);assert.equal(rail.w,m.radius*2);
    const total=c=>shapes.filter(s=>s.color===c&&s.h<12).reduce((n,s)=>n+s.w,0);
    timer.push(total(0xffc267));hold.push(total(0x9ff1d4));
    views++;
  }
  assert(timer.every((v,i)=>i===0||timer[i-1]>v),'Countdown shrinks');
  assert(hold.every((v,i)=>i===0||hold[i-1]<v),'Guard progress grows');
}
console.log('Wall cue · '+views+' views. All rails match their lane and clear both the attack and defender health bars.');
