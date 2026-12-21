'use strict';
// Standalone or via run.cjs. Exercise the real menu bindings, not just the model.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {context,noop}=require('./audit-core.cjs'),{sprite}=require('./audit-scenes.cjs');
function loadKit(){
  const read=fs.readFileSync;
  const source=['systems','phaser-platform','game'].map(n=>read(path.join(__dirname,'..',n+'.js'),'utf8'))
    .join('\n').replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset');
  try{fs.readFileSync=(p,...args)=>p==='game.txt'?source:read(p,...args);return context();}
  finally{fs.readFileSync=read;}
}
const {T,ctx}=loadKit(),ids=['boss','vampire','pirate','empress','usurper','succubus'];
const stages=ids.map(id=>T.stages.findIndex(st=>st.boss===id));
assert(stages.every(i=>i>=0));
const firstLine='Give me back my blade and face me properly.';
function open({height=1920,top=0,bottom=0,reduced=false,missing=[],won=6,seen=[],throne=0,ruler='queen',look='outfit',panel=false}={}){
  const s=new T.Menu(),queue=[],objects=[],writes=[],sounds=[];
  let now=0,loaded;
  Object.assign(T.Save.data,{ruler,unlocked:17,reducedEffects:reduced,throne,throneLook:look,outfit:'base',
    stars:Object.fromEntries(stages.slice(0,won).map(i=>[i,3])),courtSeen:[...seen],sound:false,music:false,vibrate:false});
  T.Save.persist=()=>writes.push([...T.Save.data.courtSeen]);
  T.Sfx.play=k=>sounds.push(k);
  const delay=(ms,f)=>{
    const event={at:now+ms,f,remove(){this.dead=true;}};
    queue.push(event);return event;
  };
  const advance=to=>{
    assert(to>=now);
    for(;;){
      queue.sort((a,b)=>a.at-b.at);
      if(!queue.length||queue[0].at>to)break;
      const e=queue.shift();now=e.at;if(!e.dead)e.f();
    }
    now=to;
  };
  const add=kind=>(x,y,k,frame)=>{
    const obj=sprite(x,y,k,frame);objects.push(obj);obj.active=true;
    if(kind==='text'){obj.type='Text';obj.setText(k);}
    obj.setAlpha=a=>{obj.alpha=a;return obj;};
    obj.addAt=(o,i)=>{obj.list.splice(i,0,o);o.parentContainer=obj;return obj;};
    obj.add=items=>{for(const item of [].concat(items))obj.addAt(item,obj.list.length);return obj;};
    obj.destroy=()=>{
      obj.active=false;obj.scene=null;
      for(const child of [...obj.list])child.destroy();
      if(obj.parentContainer)obj.parentContainer.list=obj.parentContainer.list.filter(x=>x!==obj);
    };
    return obj;
  };
  // Keep the action and enabled predicate created by bindGameButton.
  ctx.addKeyboardControl=(scene,obj,label,choose,enabled)=>{
    obj.labelForKeyboard=typeof label==='function'?label:()=>label;
    obj.activate=()=>{assert(enabled());choose();};
  };
  const unit=(height-top-bottom)/1680;
  Object.assign(s,{L:{H:height,top,bottom},M:{h:x=>x*unit,y:x=>top+x*unit},input:{enabled:true},courtLights:noop,
    keyboardControls:{live:{}},textures:{exists:k=>!missing.includes(k),get:()=>({getSourceImage:()=>({height:955,width:636})})},
    load:{image:noop,spritesheet:noop,once:(_,fn)=>{loaded=fn;},start:()=>loaded()},
    add:new Proxy({},{get:(_,kind)=>add(kind)}),time:{delayedCall:delay},tweens:{
      add(cfg){
        const targets=[].concat(cfg.targets);
        const event=delay((cfg.delay||0)+cfg.duration*(cfg.yoyo?2:1),()=>{
          for(const o of targets)if(typeof cfg.alpha==='number'&&!cfg.yoyo)o.setAlpha(cfg.alpha);
          cfg.onComplete?.();
        });
        event.targets=targets;return event;
      },
      killTweensOf(obj){for(const e of queue)if(e.targets?.includes(obj))e.remove();}
    }});
  s.showCourt({throne:panel});
  const live=()=>objects.filter(o=>o.active&&o.visible);
  const control=name=>live().find(o=>o.labelForKeyboard?.()===name);
  const press=name=>{
    const obj=control(name);assert(obj,'Missing control '+name);
    obj.emit('pointerdown',{id:17});obj.emit('pointerup',{id:17});
  };
  const dialogue=()=>live().find(o=>o.name==='court:dialogue')?.list.at(-1)?.text;
  const tribute=()=>live().find(o=>o.text?.includes('Excludes Crown Trials'))?.text;
  const shown=()=>live().filter(o=>String(o.texture.key).startsWith('gw-court:ri-')&&o.alpha===1).length;
  return {s,advance,live,control,press,dialogue,tribute,shown,writes,sounds};
}
function allShown(f){
  assert.equal(f.shown(),6);assert.equal(f.s.courtArriving,false);
  assert.equal(f.control('Show all'),undefined);
  assert.deepEqual([...T.Save.data.courtSeen],ids);
  assert.equal(f.live().filter(o=>o.texture.key==='gw-court:binding').length,1);
  assert.match(f.tribute(),/\+30% gold.*Excludes Crown Trials/);
}
{
  const f=open({reduced:true});allShown(f);
  assert.deepEqual(f.writes,[ids]);assert.equal(f.dialogue(),undefined);
  f.press('Royal Throne');assert(f.s.thronePanel);f.press('Close');
  f.control('Warlord Queen').activate();assert.equal(f.dialogue(),firstLine);
  f.advance(30000);assert.equal(f.dialogue(),undefined);
  assert(!f.sounds.includes('victory'));assert.equal(f.writes.length,1);
}
for(const at of [0,400,1000,4600,21500]){
  const f=open();assert.match(f.tribute(),/\+30% gold.*Excludes Crown Trials/);
  f.advance(at);assert(f.s.courtArriving);
  if(at===1000){assert.equal(f.dialogue(),firstLine);assert.equal(f.shown(),1);}
  if(at===400)f.control('Show all').activate();else f.press('Show all');
  allShown(f);assert.equal(f.dialogue(),undefined);
  const count=f.writes.length,sounds=f.sounds.length;
  f.advance(30000);allShown(f);assert.equal(f.dialogue(),undefined);
  assert.equal(f.writes.length,count);assert.equal(f.sounds.length,sounds);
  f.press('Warlord Queen');assert.equal(f.dialogue(),firstLine);
  f.press('Warlord Queen');assert.match(f.dialogue(),/warbands/);
  f.press('Royal Throne');assert(f.s.thronePanel);
}
for(const at of [0,500,1100]){
  const f=open();f.advance(at);f.control('Royal Throne').activate();
  assert(f.s.thronePanel);allShown(f);
  f.advance(30000);assert.equal(f.dialogue(),undefined);assert(f.s.thronePanel);
}
{
  const f=open({panel:true});assert(f.s.thronePanel);allShown(f);
  const natural=open();natural.advance(22050);allShown(natural);
  assert.equal(natural.writes.length,6);assert.equal(natural.sounds.filter(k=>k==='victory').length,6);
  const interrupted=open();interrupted.advance(400);interrupted.press('Back');
  assert.equal(interrupted.s.court,null);interrupted.s.showCourt();interrupted.advance(1000);
  assert.equal(interrupted.writes.length,0);interrupted.press('Show all');allShown(interrupted);
}
for(const [throne,pct] of [30,36,42,48].entries()){
  const f=open({throne});assert(f.tribute().includes('+'+pct+'%'));
  f.advance(26000);assert(f.tribute().includes('+'+pct+'%'));
}
assert.match(open({won:3,throne:2,seen:['boss']}).tribute(),/\+21%/);
assert.match(open({won:0}).tribute(),/\+5% gold per captive.*Crown Trials/);
// A visit to the companion playtest must neither grant locked bosses nor mutate campaign progress.
for(const won of [0,2,6]){
  const f=open({won,reduced:true}),visits=[];
  ctx.window.location={assign:url=>visits.push(url)};
  const before=JSON.stringify(T.Save.data),writes=f.writes.length;
  if(won===2)f.control('Companions').activate();
  else f.press('Companions');
  assert.equal(visits.length,0);
  assert.equal(f.s.thronePanel.companionId,'boss');
  if(won===0){
    assert(!f.control('Deploy'));
    assert(f.live().some(o=>o.text?.includes('Defeat her in Stage 5')));
  }else assert(f.control('Deploy'));
  f.press('Practice');
  assert.deepEqual(visits,['Companions.html?from=court#'+ids.slice(0,won).join(',')]);
  assert.equal(JSON.stringify(T.Save.data),before);
  assert.equal(f.writes.length,writes);
}
for(const [ruler,look,key,missing] of [
  ['queen','outfit','gw-court:qi-purple',['gw-court:room']],
  ['king','outfit','gw-court:qt-k-base3',['gw-court:room']],
  ['queen','emerald','gw-court:qr-emerald',['gw-court:room']],
  ['queen','outfit','gw-court:qt-purple',['gw-court:qi-purple']],
  ['queen','outfit','pt_hero_queen_base3',['gw-court:qi-purple','gw-court:qt-purple']],
  ['queen','outfit','pt_hero_queen_base3',['gw-court:room','gw-court:qi-purple','gw-court:qt-purple']]
]){
  const f=open({ruler,look,throne:3,missing,reduced:true});
  assert.equal(!!f.live().find(o=>o.name==='court:backdrop'),missing.includes('gw-court:room'));
  assert.equal(f.control('Address court').texture.key,key);
  f.press('Address court');assert(f.dialogue());assert.equal(f.shown(),6);
}
for(const missing of [['gw-court:ri-boss'],['gw-court:face-boss'],['gw-court:ri-boss','gw-court:boss']]){
  const f=open({missing,reduced:true});f.press('Warlord Queen');assert.equal(f.dialogue(),firstLine);
}
console.log('W44, W45, W47 passed. Checked full and Reduced reveals, skip, replay, throne access, tribute and missing Court layers.');

// Every deployed action stays inside the portrait safe area. The Court
// underneath must not compete with any of those tap targets.
for(const [height,top,bottom] of [[1760,230,120],[1920,0,0],[2400,163,94]]){
  const f=open({height,top,bottom,won:6});
  f.press('Companions');
  assert.equal(f.s.courtArriving,false);
  const panel=f.s.thronePanel;
  const buttons=panel.list.filter(item=>item.labelForKeyboard&&item.visible);
  assert.equal(buttons.length,9);
  for(const [i,b] of buttons.entries()){
    assert(b.x-b.width/2>=0&&b.x+b.width/2<=1080);
    assert(b.y-b.height/2>=top&&b.y+b.height/2<=height-bottom);
    for(const c of buttons.slice(0,i)){
      assert(Math.abs(b.x-c.x)>=(b.width+c.width)/2 || Math.abs(b.y-c.y)>=(b.height+c.height)/2);
    }
  }
  f.press('Close');assert(!f.s.thronePanel&&f.s.court);
  f.press('Back');assert(!f.s.court);
}

// Real pointer and keyboard bindings, simulated transactions. Verify that
// missing artwork does not block deployment or leave old tabs authoritative.
(async()=>{
  const f=open({won:2,reduced:true,missing:['gw-court:face-vampire']});
  const original=T.Save.transact;
  const wait=()=>new Promise(resolve=>setImmediate(resolve));
  let transactions=0;
  T.Save.transact=async change=>{transactions++;return change(T.Save.data);};
  try{
    T.Save.data.companions={deployed:null,shards:{vampire:10}};
    f.press('Companions');
    const pick=id=>f.live().find(o=>o.name==='court:companion:'+id).activate();
    f.press('Back');
    assert(f.s.court&&f.s.thronePanel);
    pick('pirate');
    assert(!f.control('Deploy'));
    assert(f.live().some(o=>o.text?.includes('Defeat her in Stage 10')));
    pick('vampire');
    assert.match(f.s.keyboardControls.live.textContent,/Rank 2 .*10 \/ 30 shards/);
    f.press('Deploy');f.press('Deploy');await wait();
    assert.equal(transactions,1);
    assert.equal(T.Save.data.companions.deployed,'vampire');
    assert.match(f.s.keyboardControls.live.textContent,/Deployed .*Vampire Countess/);
    assert(!f.control('Deploy'));
    f.control('No companion').activate();await wait();
    assert.equal(T.Save.data.companions.deployed,null);
    assert.equal(T.Save.data.companions.shards.vampire,10);
    // Another tab wins between our last repaint and the transaction.
    T.Save.transact=async change=>{
      T.Save.data.companions.deployed='boss';
      return change(T.Save.data);
    };
    f.press('Deploy');await wait();
    assert.equal(T.Save.data.companions.deployed,'boss');
    assert.match(f.s.keyboardControls.live.textContent,/Could not save/);
    f.s.court.refreshAccount();
    assert.match(f.s.keyboardControls.live.textContent,/Deployed .*Warlord Queen/);
    T.Save.data.stars[stages[2]]=1;
    f.s.court.refreshAccount();
    assert.equal(f.s.thronePanel.companionId,'vampire');
    pick('pirate');assert(f.control('Deploy'));
    f.s.onBack();assert(!f.s.thronePanel&&f.s.court);
    f.press('Royal Throne');assert(f.s.thronePanel);
    console.log('Companions picker passed locked, deployed, undeployed, rank and stale-save checks.');
  }finally{T.Save.transact=original;}
})().catch(e=>{console.error(e);process.exitCode=1;});
