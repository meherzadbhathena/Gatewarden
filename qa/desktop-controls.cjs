// Standalone: node qa/desktop-controls.cjs. Also works inside qa/run.cjs.
const assert=require('node:assert/strict'),fs=require('node:fs');
process.chdir(__dirname);
const standalone=!fs.existsSync('game.txt');
if(standalone){
  const source=['systems','phaser-platform','game'].map(x=>fs.readFileSync('../'+x+'.js','utf8')).join('\n');
  fs.writeFileSync('game.txt',source.replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset'),{flag:'wx'});
}
try{
const fixture=fs.readFileSync('ra-controls.cjs','utf8').split('function snapshot(g)')[0];
const {play,exercise,key,nav,engine}=Function('require',fixture+'\nreturn {play,exercise,key,nav,engine}')(require);
function battle(opts={width:1440,height:900}){
  const s=play(opts),{g}=s;
  g.spawnList=[{t:999,type:'grunt'}];g.enemies=[];g.fieldCoins=[];
  assert(g.waveActive&&!g.paused&&!g.modal);
  function point(type,x,y,id=1,more={}){
    const p={id,identifier:id+706,wasTouch:id!==0,button:0,x,y:g.fieldY(y),isDown:!type.startsWith('pointerup'),...more};
    g.input.emit(type,p,[]);
  }
  const down=(...args)=>point('pointerdown',...args),move=(...args)=>point('pointermove',...args),up=(...args)=>point('pointerup',...args);
  const tap=(x,y,id,more)=>{down(x,y,id);up(x,y,id,more)};
  function foe(type='grunt',x=540,y=640){
    g.spawn(type,{x,y});const e=g.enemies.at(-1);
    if(type==='runner')e.state='infiltrate';
    return e;
  }
  return {...s,foe,down,up,move,tap,point};
}
{
  const {g,foe,down,up,move,tap,point}=battle({width:390,height:844});
  const r=foe('runner',535,g.heroBaseY),y=r.y-80;
  down(320,420);tap(r.x,y,2);up(320,420);
  assert.equal(g.manualTarget,r);assert.equal(g.heroTargetX,g.hero.x);g.lockInfiltrator(null);
  down(320,420);move(393,420);
  const x=g.heroTargetX;
  tap(r.x,y,2,{wasCanceled:true});assert(!g.manualTarget&&g.drag);
  down(r.x,y,2);point('pointerupoutside',r.x,y,2);up(r.x,y,2);
  assert(!g.manualTarget&&g.drag);
  down(r.x,y,2);move(810,y,2);up(r.x,y,2);assert(!g.manualTarget);
  tap(r.x,y,2);assert.equal(g.manualTarget,r);assert.equal(g.drag.id,1);
  assert.equal(g.heroTargetX,x);move(510,420);assert(g.heroTargetX>x);
  g.lockInfiltrator(null);
  down(r.x,y,2);up(510,420);up(r.x,y,2);assert.equal(g.manualTarget,r);
  assert(!g.drag&&!g.fieldTap);
}
{
  const {g,foe,down,up,tap}=battle(),r=foe('runner',535,g.heroBaseY);
  down(r.x,r.y-80,0,{button:2});up(r.x,r.y-80,0,{button:2});
  assert(!g.manualTarget);
  g.moveKeys.D.isDown=true;g.updateKeyboardMovement();
  down(r.x,r.y-80,0);g.updateKeyboardMovement();up(r.x,r.y-80,0);
  assert.equal(g.manualTarget,r);
  g.moveKeys.D.isDown=false;g.updateKeyboardMovement();assert.equal(g.heroTargetX,g.hero.x);
  const b=foe();g.issueBattleCommand('focus');tap(b.x,b.y-75,0);g.updateCommandHud();
  assert.equal(g.manualTarget,null);assert.equal(g.focusTarget,b);
  assert.equal(g.pickTarget(540,true),b);assert.equal(g.pickTarget(540,false,true),b);
  assert.match(g.commandAlert.text,/in lane/i);
  tap(r.x,r.y-80,0);assert.equal(g.focusTarget,null);assert.equal(g.pickTarget(540,true),r);
}
console.log('W01 W03 · Independent thumb, cancelled/outside taps, mouse during keyboard movement, latest order on both bows');
{
  const s=battle(),{g,foe,tap}=s,r=foe('runner',535,g.heroBaseY);
  g.addRoyalGuard();const guard=g.royalGuards[0];
  for(const x of [125,341,540,719.25,955]){
    g.issueBattleCommand('post');tap(x,g.wallTop);assert.equal(guard.postX,x);
    g.issueBattleCommand('post');key(s,'F');assert.equal(guard.postX,null);
    g.issueBattleCommand('post');tap(x,g.wallTop);g.issueBattleCommand('post');
    for(let i=0;i<8;i++){key(s,'DOWN');if(g.keyAimTarget===x)break;}
    assert.equal(g.keyAimTarget,x);assert.match(g.keyboardControls.live.textContent,/Resume patrol/);
    key(s,'F');assert.equal(guard.postX,null);
  }
  g.issueBattleCommand('post');key(s,'DOWN');g.hurtDefender(guard,200);
  assert.equal(g.commandAim,null);assert.equal(g.keyAimTarget,null);
  const post=g.keyboardControls.entries.get(g.commandButtons.post).button;
  assert(post.disabled);assert(!/cancel/i.test(post.textContent));
  tap(r.x,r.y-80);assert.equal(g.manualTarget,r);
}
console.log('W02 W04 · Final guard cancellation and direct F or cycle-to-release at five positions');
for(const panel of [null,'pause','market','cards']){
  const s=battle(),{g,down,move,up,advance}=s;
  if(panel==='pause')g.openPause();
  if(panel==='market')s.use('battle:market');
  if(panel==='cards')s.use('battle:upgrade');
  if(!panel){
    g.moveKeys.RIGHT.isDown=true;g.updateKeyboardMovement();down(330,510);move(600,510);down(410,630,2);
    assert(g.drag&&g.fieldTap);
  }
  const t=g.t;
  g.game.events.emit('blur');advance(30);
  assert(g.paused&&!g.drag&&!g.fieldTap&&!g.keyboardMoving&&!g.moveKeys.RIGHT.isDown);
  assert.equal(g.heroTargetX,g.hero.x);assert.equal(g.t,t);assert.equal(g.modal,panel||'pause');
  up(410,630,2);up(600,510);key(s,'ESC');g.closePause();assert(g.paused);
  g.game.events.emit('apppause');g.game.events.emit('focus');key(s,'ESC');assert(g.paused);
  g.game.events.emit('appresume');advance(2);assert(g.paused);assert.equal(g.t,t);
  assert.equal(g.modal,panel||'pause');
  if(panel&&panel!=='pause'){key(s,'ESC');advance(15);assert.equal(g.modal,'pause');assert.equal(g.t,t);}
  s.use('pause:resume');assert(!g.paused&&g.t>t);
}
console.log('W05 · Visible blur stops combat, clears held input and waits for manual resume across four panel states');
for(const via of ['mouse','keyboard'])for(const edge of [120,960]){
  const s=battle(),{g,use}=s;
  g.runGold=200;g.supplies=0;use('battle:market');use('market:tab:defences');use('market:barricade');
  const [ghost,entry]=s.controls().find(([,e])=>e.button.textContent.startsWith('Place barricade'));
  if(via==='keyboard'){
    for(let i=0;i<12;i++)nav(s,edge===120?'ArrowLeft':'ArrowRight');
    assert.equal(ghost.x,edge);assert(g.keyboardControls.live.textContent.startsWith('Column '+edge/60+','));
    entry.button.click();
  }else{
    const shade=g.trapAimRoot.list[0],p={id:0,x:edge===120?4:1076,y:ghost.y,wasTouch:false};
    shade.emit('pointermove',p);assert.equal(ghost.x,edge);
    shade.emit('pointerdown',p);shade.emit('pointerup',p);
  }
  assert.equal(g.barricades[0].x,edge);assert.equal(g.runGold,165);
}
console.log('W06 · Both barricade edges agree across mouse, keyboard, speech and payment');
for(const opts of [{width:1440,height:900},{width:390,height:844,top:47,bottom:34},{width:320,height:568,bottom:34}]){
  const s=battle(opts),{g,foe,C,tap}=s;
  const e=foe('grunt',540,4);g.powerState=C.newPowerState(['mark','healing']);g.castPower('mark');
  const ready=()=>assert(g.powerState.aiming&&!g.powerState.target&&C.powerReady(g.powerState,'mark'));
  key(s,'DOWN');key(s,'F');ready();tap(e.x,e.y);ready();assert(!g.markEnemy(e));assert(!g.focusEligible(e));
  e.y=g.worldY(g.L.top+158);key(s,'DOWN');key(s,'F');ready();
  e.y=540;key(s,'DOWN');assert.equal(g.keyAimTarget,e);
  e.y=4;key(s,'F');ready();e.y=540;key(s,'DOWN');
  g.enemies=[];key(s,'F');ready();
  const b=foe('grunt',90,630);tap(b.x,b.y-80);assert.equal(g.powerState.target,b);assert.equal(g.powerState.cooldowns.mark,18);
}
{
  const s=battle(),{g,foe}=s;const e=foe('grunt',90,630);
  g.issueBattleCommand('focus');const hints=[];g.toast=(msg,c,x)=>hints.push({msg,x});
  key(s,'DOWN');e.x=990;key(s,'DOWN');
  assert.equal(hints.length,2);
  for(const {msg,x} of hints){assert.equal(x,540);assert(msg.includes(e.def.name)&&msg.endsWith('F to select'));}
}
for(const slot of [0,1]){
  const s=battle(),{g,C}=s;
  g.powerState=C.newPowerState(slot?['healing','mark']:['mark','healing']);
  const begin=engine.lastIndexOf('update:function(',engine.indexOf('this.emit(a.ANY_KEY_DOWN,i)'));
  const end=engine.indexOf(',resetKeys:function',begin);
  const processKeys=Function('p','a','return ('+engine.slice(begin+7,end)+')')({49:'ONE',50:'TWO'},{KEY_DOWN:'keydown-',ANY_KEY_DOWN:'keydown'});
  const k=g.input.keyboard;k.isActive=()=>true;k.keys={};k.manager={queue:[]};
  for(let i=0;i<5;i++){
    k.manager.queue=[{type:'keydown',keyCode:49+slot,timeStamp:1000+i*380,repeat:i>0&&i<4}];
    processKeys.call(k);assert.equal(g.powerState.aiming,i<4);
  }
}
console.log('W07 W08 W09 · No hidden or vanished targets, no repeated casts in either slot, centered edge hints');
{
  const s=exercise({seen:true}),{g,use,advance}=s;advance(15);
  use('tree:tab1');use('tree:ally');use('upgrade:learn');
  const buttons=()=>s.controls().map(([,e])=>e.button);
  const slots=()=>buttons().filter(b=>'aria-pressed' in b.attrs);
  assert.equal(slots().length,6);
  slots().forEach((b,i)=>assert.match(b.attrs['aria-label'],new RegExp('Slot '+(i+1)+'.*Empty')));
  assert.equal(slots().filter(b=>b.attrs['aria-pressed']==='true')[0].textContent,'2');
  use('3');assert.deepEqual(slots().filter(b=>b.attrs['aria-pressed']==='true').map(b=>b.textContent),['3']);
  const confirm=buttons().find(b=>b.attrs['aria-label']?.includes('Deploy archer to slot 3'));
  assert(confirm);assert.match(g.keyboardControls.live.textContent,/Slot 3 selected/);
  confirm.click();assert.equal(g.allies[0].x,450);
  advance(15);g.waveActive=false;assert(g.openArcherDeployment('arrange'));
  assert(buttons().some(b=>/Slot 3.*Archer.*HP/.test(b.attrs['aria-label'])));
}
console.log('W10 · Aria position, occupant HP, selected state, announcement and deployment destination');
{
  const {g}=battle();
  for(const x of [95,540,980])for(const y of [480,800,1200])for(const chill of [0,.95,12]){
    g.hero.x=540;g.heroChillT=chill;g.dropCoins(x,y,13,false);
    const c=g.fieldCoins[0],gold=g.runGold;
    g.previewOrCollect(c,true);const hint=Number(g.coinPeek.label.match(/~([\d.]+)s/)[1]);
    assert.equal(g.runGold,gold);assert.equal(g.hero.x,540);assert.equal(g.heroChillT,chill);
    assert(g.confirmCoinTrip(c));let n=0;
    while(g.heroOut&&n<500){g.updateHeroOut(1/60);n++;}
    assert(!g.heroOut&&g.hero.y===g.heroBaseY);
    assert(Math.abs(hint-n/60)<=.050001);assert.equal(g.runGold,gold+13);
  }
}
console.log('W49 · 27 short, long, diagonal, chilled and thawing trips agree to the displayed tenth');
} finally {
  if(standalone)fs.unlinkSync('game.txt');
}
