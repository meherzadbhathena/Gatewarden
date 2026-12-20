// Standalone: node qa/fourth-input.cjs. Also runs under qa/run.cjs.
const fs=require('node:fs'),assert=require('node:assert/strict');
process.chdir(__dirname);
const standalone=!fs.existsSync('game.txt');
if(standalone){
  const source=['systems','phaser-platform','game'].map(x=>fs.readFileSync('../'+x+'.js','utf8')).join('\n');
  fs.writeFileSync('game.txt',source.replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset'),{flag:'wx'});
}
try{
 const {arena,EventEmitter}=Function('require',fs.readFileSync('release-bosses.cjs','utf8').split('// Keyboard release')[0]+';return {arena,EventEmitter}')(require);
 const {battle,key}=Function('require','fs','assert',fs.readFileSync('release-input.cjs','utf8').split('// Run the shipped')[0].split('try{').at(-1)+';return {battle,key}')(require,fs,assert);

 function drag({dx=230,dy=0,button=0,touch=false,change='',skipMoves=false,safe=false}){
  const {g:p}=arena(17,null,true),{g,foe,step}=arena(17,null,true);
  p.input=new EventEmitter();p.input.keyboard=new EventEmitter();p.events=new EventEmitter();p.keyboardControls={live:{}};
  p.game.canvas=g.game.canvas={getBoundingClientRect:()=>({width:360})};
  delete p.showBossIntro;p.showBossIntro(()=>{});
  const surface=p.bossIntro.list.find(o=>o.listeners?.pointerdown?.length);
  g.input=new EventEmitter();g.input.keyboard=new EventEmitter();delete g.setupInput;g.setupInput();
  const q=foe('succubus').challenge,hp=g.heroHp,wall=g.wallHp;
  const event=i=>({id:touch?1:0,identifier:touch?4:undefined,x:540+i*dx/15,y:surface.y+i*dy/15,
   button,buttons:i===15?0:[1,4,2][button],isDown:i<15,wasTouch:touch});
  surface.emit('pointerdown',event(0));g.input.emit('pointerdown',event(0),[]);
  for(let i=1;i<=350&&!q.done;i++){
   if(i<=15){
    for(const f of [p,g]){
     if(change==='mask'&&i===1)f.input.emit('pointermove',{...event(i),buttons:3});
     if(change==='press'&&i===1)f.input.emit('pointerdown',{...event(i),button:2,buttons:3},[]);
     if(touch&&i===1)f.input.emit('pointermove',{...event(i),id:2,identifier:5,x:80});
     if(i===15)f.input.emit('pointerup',{...event(i),button:change==='release'?2:button,wasCanceled:change==='cancel'});
     else if(!skipMoves)f.input.emit('pointermove',event(i));
    }
   }
   assert.equal(p.drainPractice.target,g.heroTargetX,'different horizontal target');
   step();p.events.emit('update',i*1000/60,1000/60);
   assert.equal(p.drainPractice.x,g.hero.x,'different movement on tick '+i);
  }
  for(let i=1;i<=20&&!p.drainPractice.success;i++)p.events.emit('update',i*1000/60,1000/60);
  assert.equal(p.drainPractice.success,safe);assert.equal(g.bossEvents[0].outcome,safe?'interrupted':'released');
  assert.equal(hp-g.heroHp,safe?0:8);assert.equal(Math.round(wall-g.wallHp),safe?0:63);
  assert.equal(g.hero.x,safe?540+dx*1.15:540);
  p.dismissIntro();
  for(const type of ['pointerup','pointerdown','pointermove','pointerupoutside','gameout','gwcancelpress'])assert.equal(p.input.listenerCount(type),0);
 }
 for(const dx of [-230,230]){
   for(const touch of [false,true]){
    drag({dx,touch,safe:true});drag({dx,touch,dy:140,safe:true});drag({dx,touch,dy:310});
    drag({dx,touch,skipMoves:true,safe:true});drag({dx,touch,skipMoves:true,change:'cancel'});
   }
   for(const button of [1,2])drag({dx,button});
   for(const change of ['mask','press','release'])drag({dx,change,skipMoves:change==='release'});
 }
 drag({dx:7});drag({dx:28,touch:true});
 console.log('B01 · 32 matched Stage 17 drags. Left, right, angle, release-only, primary, touch slop, cancellation and button changes agree with battle.');

 function setup(){
   const s=battle(),g=s.g;
   g.cardLv.reinforcements=1;g.addRoyalGuard();g.addRoyalGuard();g.updateCommandHud();
   s.post=x=>{key(s,'W');s.tap(x,g.wallTop);};
   s.posts=()=>Array.from(g.royalGuards,u=>u.postX).filter(x=>x!=null).sort((a,b)=>a-b);
   return s;
 }
 for(const wait of [0,24,60])for(const x of [275,450,955]){
   const s=setup();s.post(125);s.advance(wait);s.post(x);
   assert.deepEqual(s.posts(),[125,x]);s.post(125);assert.deepEqual(s.posts(),[x]);
   key(s,'W');key(s,'F');assert.deepEqual(s.posts(),[]);
 }
 for(const byKey of [false,true]){
   const s=setup(),{g}=s;s.post(125);s.post(955);key(s,'W');
   const first=g.royalGuards.find(a=>a.postX===125),other=g.royalGuards.find(a=>a.postX===955);
   first.x=900;other.x=450;
   if(byKey){
     for(let n=0;n<3;n++)key(s,'DOWN');
     assert.equal(g.keyAimTarget,450);
     assert.match(g.keyboardControls.live.textContent,/Move post 125 → 450/);
     key(s,'F');
   }else{
     g.input.emit('pointermove',{id:0,x:450,y:g.fieldY(g.wallTop),isDown:false,button:0,buttons:0});
     g.updateCommandHud();assert.equal(g.commandAlert.text,'Move post 125 → 450');
     s.tap(450,g.wallTop);
   }
   assert.equal(first.postX,450);assert.equal(other.postX,955);
   assert.equal(g.keyboardControls.live.textContent,'Post moved to 450');
 }
 {
   const s=setup(),{g}=s;s.post(125);key(s,'W');key(s,'DOWN');key(s,'DOWN');
   assert.match(g.keyboardControls.live.textContent,/Post guard at 275/);
   g.hurtDefender(g.royalGuards.find(o=>o.postX==null),200);
   key(s,'F');assert.deepEqual(s.posts(),[125]);
 }
 console.log('B07 · Two nearby posts remain distinct at three delays. Keyboard and mouse preview the same move. Resume patrol and losing a guard leave the other sentry in place.');
}finally{if(standalone)fs.unlinkSync('game.txt');}
