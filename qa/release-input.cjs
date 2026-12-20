// Standalone: node qa/release-input.cjs. Also runs under qa/run.cjs.
const fs=require('node:fs'),assert=require('node:assert/strict');
process.chdir(__dirname);
const standalone=!fs.existsSync('game.txt');
if(standalone){
  const source=['systems','phaser-platform','game'].map(x=>fs.readFileSync('../'+x+'.js','utf8')).join('\n');
  fs.writeFileSync('game.txt',source.replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset'),{flag:'wx'});
}
try{
  const fixture=fs.readFileSync('ra-controls.cjs','utf8').split('function snapshot(g)')[0];
  const {play,key,engine}=Function('require',fixture+'\nreturn {play,key,engine}')(require);
  function battle(opts={width:1440,height:900}){
    const s=play(opts),{g,C}=s;
    g.spawnList=[{t:999,type:'grunt'}];g.enemies=[];g.fieldCoins=[];
    g.powerState=C.newPowerState(['mark','castleShield']);
    assert(g.waveActive&&!g.paused&&!g.modal);
    s.foe=(x,y)=>{g.spawn('grunt',{x,y:g.worldY(y)});return g.enemies.at(-1)};
    s.tap=(x,y,touch=false)=>{
      const p={id:touch?1:0,wasTouch:touch,x,y:g.fieldY(y),button:0};
      g.input.emit('pointerdown',p,[]);g.input.emit('pointerup',p,[]);
    };
    return s;
  }

  // Run the shipped KeyboardPlugin.update against the accumulating manager queue.
  const begin=engine.lastIndexOf('update:function(',engine.indexOf('this.emit(a.ANY_KEY_DOWN,i)'));
  const end=engine.indexOf(',resetKeys:function',begin);
  assert(begin>=0&&end>begin);
  const update=Function('p','a','return ('+engine.slice(begin+7,end)+')')(
    {27:'ESC',40:'DOWN',49:'ONE',68:'D',81:'Q'},{KEY_DOWN:'keydown-',ANY_KEY_DOWN:'keydown',KEY_UP:'keyup-',ANY_KEY_UP:'keyup'});
  for(const separate of [false,true]){
    const s=battle(),{g}=s,k=g.input.keyboard;
    k.isActive=()=>true;k.keys={};k.manager={queue:[]};
    let stamp=1000;
    const fire=(keyCode,type='keydown')=>{
      if(separate)k.manager.queue=[];
      k.manager.queue.push({type,keyCode,timeStamp:stamp++,repeat:false});
      update.call(k);
    };
    let esc=0,mark=0;
    k.on('keydown-ESC',()=>esc++);k.on('keydown-ONE',()=>mark++);
    fire(27);fire(27,'keyup');fire(68);update.call(k);
    assert.equal(esc,1);assert(g.paused&&g.modal==='pause');
    g.closePause();k.manager.queue=[];
    const enemy=s.foe(540,620);
    fire(49);fire(49,'keyup');fire(40);update.call(k);
    assert.equal(mark,1);assert(g.powerState.aiming);assert.equal(g.keyAimTarget,enemy);
    // A second genuine key press in the same frame must still toggle off.
    fire(49);assert.equal(mark,2);assert(!g.powerState.aiming);
  }
  console.log('D01 · Esc and Mark execute once per physical event, together or across frames');

  for(const control of ['mouse','touch','keyboard']){
    const s=battle(),{g}=s;g.runGold=200;g.supplies=0;s.use('battle:market');
    const [guard,entry]=s.controls().find(([o])=>o.name==='market:guard');
    function click(down,up,touch=false){
      for(const [type,button] of [['pointerdown',down],['pointerup',up]]){
        const p={x:guard.x,y:guard.y,id:touch?1:0,wasTouch:touch,button};
        guard.emit(type,p);g.input.emit(type,p,[guard]);
      }
    }
    for(const pair of [[1,1],[2,2],[2,0],[0,2],[0,1],[1,0],[3,3],[4,4]]){
      click(...pair);assert.equal(g.runGold,200);assert.equal(g.royalGuards.length,0);
    }
    if(control==='keyboard')entry.button.click();else click(0,0,control==='touch');
    assert.equal(g.runGold,165);assert.equal(g.royalGuards.length,1);
  }
  console.log('D02 · Auxiliary and mismatched releases never buy, primary, touch and keyboard still buy');

  {
    const s=battle(),{g}=s;
    const modifiers=[{ctrlKey:true},{altKey:true},{metaKey:true},{isComposing:true},
      {target:{tagName:'INPUT'}},{target:{tagName:'SELECT'}},{target:{tagName:'TEXTAREA'}},{target:{isContentEditable:true}}];
    const blocked=code=>{for(const ev of modifiers)g.input.keyboard.emit('keydown-'+code,ev);};
    g.dropCoins(450,760,12,false);
    for(const code of ['G','ONE','TWO','ESC','Q','U','M'])blocked(code);
    assert(!g.coinPeek&&!g.powerState.aiming&&!g.powerState.cooldowns.castleShield&&!g.commandAim&&!g.paused&&!g.modal);
    for(const originalEvent of modifiers){
      Object.assign(g.moveKeys.D,{isDown:true,originalEvent});g.updateKeyboardMovement();
      assert(!g.keyboardMoving);assert.equal(g.heroTargetX,g.hero.x);
    }
    g.moveKeys.D.isDown=false;
    key(s,'G');assert(g.coinPeek);blocked('F');assert(g.coinPeek&&!g.heroOut);
    key(s,'F');assert.equal(g.heroOut.phase,'out');
    blocked('R');assert.equal(g.heroOut.phase,'out');key(s,'R');assert.equal(g.heroOut.phase,'back');
    key(s,'TWO');assert.equal(g.powerState.cooldowns.castleShield,30);
  }
  console.log('D03 · Browser shortcuts, composition and editable fields leave powers, travel and movement alone');

  for(const dir of ['A','D','LEFT','RIGHT']){
    const s=battle(),{g}=s;g.addRoyalGuard();g.updateCommandHud();
    const foe=s.foe(540,850);
    g.moveKeys[dir].isDown=true;g.updateKeyboardMovement();
    key(s,'Q');s.advance(1);assert.equal(g.commandAim,'focus');
    key(s,'DOWN');s.advance(1);key(s,'F');assert.equal(g.focusTarget,foe);
    key(s,'W');s.advance(1);assert.equal(g.commandAim,'post');
    key(s,'DOWN');s.advance(1);key(s,'F');assert.equal(g.royalGuards[0].postX,125);
    key(s,'W');key(s,'ESC');assert(!g.commandAim&&!g.paused);
    key(s,'W');key(s,'W');assert(!g.commandAim);
  }
  console.log('D04 · Aim, confirm and cancel work during movement in both directions');

  for(const touch of [false,true]){
    const s=battle(),{g}=s;g.addRoyalGuard();g.updateCommandHud();
    for(const x of [0,40,59,60,125,955,1020,1021,1040,1080]){
      key(s,'W');s.tap(x,g.wallTop,touch);assert.equal(g.royalGuards[0].postX,x<540?125:955);
      key(s,'W');s.tap(x,g.wallTop,touch);assert.equal(g.royalGuards[0].postX,null);
    }
  }
  console.log('D05 · Repeating a mouse or touch placement at either boundary restores patrol');

  for(const via of ['keyboard','pointer','other guard']){
    const s=battle(),{g}=s;
    g.cardLv.reinforcements=1;g.addRoyalGuard();g.addRoyalGuard();g.updateCommandHud();
    for(const x of [125,955]){key(s,'W');s.tap(x,g.wallTop);}
    const left=g.royalGuards.find(u=>u.postX===125),right=g.royalGuards.find(u=>u.postX===955);
    assert(left&&right);
    const p={id:0,button:0,x:40,y:g.fieldY(g.wallTop)};
    key(s,'W');
    if(via==='pointer')g.input.emit('pointerdown',p,[]);
    else {key(s,'DOWN');assert.match(g.keyboardControls.live.textContent,/Resume patrol at 125/);}
    g.hurtDefender(via==='other guard'?right:left,200);
    if(via==='pointer')g.input.emit('pointerup',p,[]);else key(s,'F');
    assert.equal(g.commandAim,null);
    assert.equal(g.royalGuards[0].postX,via==='other guard'?null:955);
  }
  console.log('D05 · A defeated guard cannot transfer an unfinished release to a survivor');

  for(const opts of [{width:1440,height:900},{width:390,height:844,top:47,bottom:34}]){
    const s=battle(opts),{g,C}=s;
    const left=s.foe(180,g.L.top+201),right=s.foe(900,g.L.top+201);
    assert(g.marketBtn.visible&&g.upgradeBtn.visible);
    key(s,'ONE');key(s,'DOWN');key(s,'F');
    assert(g.powerState.aiming&&C.powerReady(g.powerState,'mark')&&!g.keyAimTarget);
    assert(!g.focusEligible(left)&&!g.focusEligible(right));
    assert(!g.selectPowerTarget(left.x,left.y));assert(!g.markEnemy(right));
    g.upgradeBtn.setVisible(false);key(s,'DOWN');assert.equal(g.keyAimTarget,right);
    g.upgradeBtn.setVisible(true);key(s,'F');assert(C.powerReady(g.powerState,'mark'));
    left.x=540;key(s,'DOWN');assert.equal(g.keyAimTarget,left);
    left.x=180;key(s,'F');assert(C.powerReady(g.powerState,'mark'));
    g.marketBtn.setY(g.L.top+307);left.y=g.worldY(g.L.top+307);assert(!g.visibleTarget(left));
    left.y=g.worldY(g.L.top+430);key(s,'DOWN');key(s,'F');
    assert.equal(g.powerState.target,left);assert.equal(g.powerState.cooldowns.mark,18);
  }
  console.log('D06 · Mark skips HUD buttons and rechecks the projected position before spending cooldown');

  for(const x of [180,900]){
    const s=battle(),{g}=s;
    const foe=s.foe(x,160);
    key(s,'Q');key(s,'DOWN');key(s,'F');assert.equal(g.focusTarget,foe);
    const other=s.foe(x,830);
    foe.y=g.worldY(201);g.updateBattleCommands(1/60);g.updateCommandHud();
    assert(!g.focusEligible(foe));assert.equal(g.focusTarget,foe);
    assert.equal(g.commandButtons.focus.label.text,'Clear Focus');
    assert.equal(g.pickTarget(x,true),foe);assert.equal(g.pickTarget(x,false,true),foe);
    foe.y=g.worldY(290);g.updateBattleCommands(1/60);assert.equal(g.focusTarget,foe);
    foe.y=g.worldY(201);key(s,'Q');assert.equal(g.focusTarget,null);
    assert.equal(g.pickTarget(x,true),other);
    foe.y=g.worldY(290);assert(g.focusEnemy(foe));foe.dead=true;g.updateBattleCommands(1/60);
    assert.equal(g.focusTarget,null);
  }
  console.log('D06 · Confirmed Focus survives temporary HUD cover and ends on manual cancellation or death');
}finally{if(standalone)fs.unlinkSync('game.txt');}
