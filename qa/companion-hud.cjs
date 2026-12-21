// Simulated Phaser touch, keyboard mirror and safe-area checks. Run with node qa/companion-hud.cjs.
const assert=require('node:assert/strict'),fs=require('node:fs');
process.chdir(__dirname);
const standalone=!fs.existsSync('game.txt');
if(standalone){
  const source=['systems','phaser-platform','game'].map(x=>fs.readFileSync('../'+x+'.js','utf8')).join('\n');
  fs.writeFileSync('game.txt',source.replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset'),{flag:'wx'});
}
try{
  const fixture=fs.readFileSync('ra-controls.cjs','utf8').split('function snapshot(g)')[0];
  const {play,key,layout}=Function('require',fixture+'\nreturn {play,key,layout}')(require);
  for(const opts of [{width:320,height:568,bottom:34},{width:390,height:844,top:47,bottom:34},{width:1440,height:900}]){
    const s=play(opts),{g,C}=s;
    g.updateBarrageButton=C.GameScene.prototype.updateBarrageButton;
    assert.equal(g.companionHud,null);
    const powers=g.powerState.equipped.slice();
    const q=g.companion={id:'boss',hp:73,maxHp:100,charge:100,down:0,rank:2};
    g.makeBarrageButton();
    const {c,portrait,status}=g.companionHud;
    assert.equal(portrait.texture.key,'gw-court:face-boss');
    assert.equal(portrait.frame.name,3);
    const [left,right]=g.powerButtons.map(b=>b.c);
    assert.equal(left.x+left.width/2+16,c.x-c.width/2);
    assert.equal(right.x-right.width/2-16,c.x+c.width/2);
    assert.equal(c.y,g.H-g.L.bottom-235);
    assert.equal(c.height,116);
    layout(s);
    const button=g.keyboardControls.entries.get(c).button;
    assert.match(button.textContent,/War Cry/);
    assert.equal(button.attrs['aria-keyshortcuts'],'3');
    let casts=0;
    g.castCompanion=()=>{casts++;q.charge=0;return true};
    const touch={id:2,wasTouch:true,x:c.x,y:c.y,identifier:708};
    const press=()=>{c.emit('pointerdown',touch);g.input.emit('pointerdown',touch,[c])};
    const release=(extra={})=>{const p={...touch,...extra};c.emit('pointerup',p);g.input.emit('pointerup',p,[c])};
    press();release({wasCanceled:true});
    press();release({id:3});c.emit('pointerupoutside',touch);
    press();g.input.emit('gwcancelpress');release();
    assert.equal(casts,0);assert(!g.drag&&!g.fieldTap);
    for(const [o,k,v] of [
      [q,'down',1.2],[q,'hp',0],[q,'charge',99],[g,'commandAim','focus'],[g.powerState,'aiming',true],
      [g,'over',true],[g,'paused',true],[g,'waveActive',false],[g,'modal','market'],[g,'tutorial',{}],
      [g.input,'enabled',false],[g,'appSuspended',true],[g,'siegeReveal',true],[c,'visible',false]
    ]){
      const old=o[k];o[k]=v;
      g.updateBarrageButton();g.keyboardControls.sync(true);
      assert(button.disabled,k);
      if(k==='down')assert.equal(status.text,'2s');
      press();release();button.click();key(s,'THREE');
      assert.equal(casts,0,k);o[k]=old;
    }
    const e={x:c.x,y:g.worldY(c.y),def:{boss:false}};
    g.enemies=[e];assert(!g.visibleTarget(e));
    const rearm=()=>{q.charge=100;g.updateBarrageButton();g.keyboardControls.sync(true);assert.equal(status.text,'GO')};
    const held={id:1,identifier:707,wasTouch:true,x:330,y:610,isDown:true};
    g.input.emit('pointerdown',held,[]);g.input.emit('pointermove',{...held,x:410});
    assert(g.drag.moved);
    const x=g.heroTargetX;
    rearm();press();release();assert.equal(casts,1);assert.equal(status.text,'0%');
    assert.equal(g.drag.id,1);assert.equal(g.heroTargetX,x);assert(!g.fieldTap);
    g.input.emit('pointerup',{...held,x:410,isDown:false});
    key(s,'THREE');assert.equal(casts,1);
    rearm();g.input.keyboard.emit('keydown-THREE',{repeat:true});assert.equal(casts,1);
    key(s,'THREE');assert.equal(casts,2);
    rearm();button.click();assert.equal(casts,3);
    const fired=[];g.castPower=id=>fired.push(id);key(s,'ONE');key(s,'TWO');
    assert.deepEqual(fired,[...powers]);
    g.textures.exists=()=>false;g.makeBarrageButton();
    assert.equal(g.companionHud.portrait.text,'Warlord');
    g.companion=null;g.makeBarrageButton();
    assert(!g.keyboardControls.entries.has(c));assert.equal(g.companionHud,null);
    assert.deepEqual(Array.from(g.powerButtons,b=>[b.c.x,b.c.width]),[[282,488],[798,488]]);
    key(s,'THREE');assert.equal(casts,3);
  }
  console.log('Companion HUD · three screen sizes, hitboxes, state guards, mirrored controls, touch ownership, keyboard and cleanup passed.');
}finally{if(standalone)fs.unlinkSync('game.txt');}
