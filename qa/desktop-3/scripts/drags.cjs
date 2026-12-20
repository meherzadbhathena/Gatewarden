'use strict';
// Give the extracted desktop folder as argument 1.
const fs=require('fs'),path=require('path'),{createRequire}=require('module');
const root=path.resolve(process.argv[2]||'.'),qa=path.join(root,'qa'),req=createRequire(path.join(qa,'qa.cjs'));
const source=['systems','phaser-platform','game'].map(k=>fs.readFileSync(path.join(root,k+'.js'),'utf8')).join('\n').replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset');
const base=fs.readFileSync;
fs.readFileSync=(p,...r)=>p==='game.txt'?source:base(p,...r);
const {arena,EventEmitter}=Function('require',fs.readFileSync(path.join(qa,'release-bosses.cjs'),'utf8').split('// Keyboard release')[0]+';return {arena,EventEmitter}')(req);
for(const [dx,dy,button] of [[-230,0,0],[-230,310,0],[230,310,0],[-230,0,1],[-230,0,2]]){
 const {g:p}=arena(17,null,true),{g,foe,step}=arena(17,null,true);
 p.input=new EventEmitter();p.input.keyboard=new EventEmitter();p.events=new EventEmitter();p.keyboardControls={live:{}};
 delete p.showBossIntro;p.showBossIntro(()=>{});
 const surface=p.bossIntro.list.find(o=>o.listeners?.pointerdown?.length);
 g.input=new EventEmitter();g.input.keyboard=new EventEmitter();delete g.setupInput; g.setupInput();
 const q=foe('succubus').challenge,hp=g.heroHp,wall=g.wallHp;
 const event=i=>({id:0,x:540+i*dx/15,y:surface.y+i*dy/15,button,isDown:i<15,wasTouch:false});
 surface.emit('pointerdown',event(0));g.input.emit('pointerdown',event(0),[]);
 for(let i=1;i<=350&&!q.done;i++){
   if(i<=15)for(const f of [p,g])f.input.emit(i===15?'pointerup':'pointermove',event(i));
   step();p.events.emit('update',i*1000/60,1000/60);
 }
 for(let i=1;i<=20&&!p.drainPractice.success;i++)p.events.emit("update",i*1000/60,1000/60);
 console.log({dx,dy,button,practiceX:p.drainPractice.x,battleX:g.hero.x,practiceSuccess:p.drainPractice.success,outcome:g.bossEvents[0].outcome,heroHPcost:hp-g.heroHp,wallHPcost:Math.round(wall-g.wallHp)});
}
