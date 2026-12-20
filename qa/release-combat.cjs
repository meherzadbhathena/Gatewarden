// Run on its own with node qa/release-combat.cjs or from the release suite.
'use strict';
const fs=require('fs'),assert=require('node:assert/strict');
process.chdir(__dirname);
if (!fs.existsSync('game.txt')) {
 const source=['systems','phaser-platform','game'].map(x=>fs.readFileSync('../'+x+'.js','utf8')).join('\n');
 fs.writeFileSync('game.txt',source.replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset'),{flag:'wx'});
 process.on('exit',()=>fs.unlinkSync('game.txt'));
}
const K=require('./audit-core.cjs').context(),{scene}=require('./audit-scenes.cjs'),{C,T}=K;
function arena(stage,schedule=false){
 T.Save.reset();Object.assign(T.Save.data,{unlocked:17,seenTutorial:true});
 const init=C.GameScene.prototype.init;
 C.GameScene.prototype.init=function(data){return init.call(this,{...data,seed:5})};
 const {g,tick}=scene(K,{stage:stage-1});C.GameScene.prototype.init=init;
 g.modal=null;g.pendingPicks=0;g.setBattlePaused(false);
 g.prepareTierArt=()=>{};g.startWave();if(!schedule)g.spawnList=[];
 g.heroAnim=T.sheets[g.heroTex()];g.hero.displayHeight=g.heroAnim.fh;
 let frame=0;
 g.run=n=>{while(n-->0){tick(1/60);g.update(++frame*1000/60,1000/60)}};
 g.foe=(type,x,y)=>{g.spawn(type,{x,y});return g.enemies.at(-1)};
 g.post=()=>{g.applyCard('royalGuard');g.issueBattleCommand('post');g.selectCommandTarget(550,g.wallTop);return g.royalGuards[0]};
 return g;
}
const dt=1/60, near=(a,b)=>assert(Math.abs(a-b)<1e-6,a+' != '+b);
function advance(g,n){
  for(let i=0;i<n;i++)for(const t of [...g.battleTweens])t.advance(dt*1000);
}
function fly(g,n=50){for(let i=0;i<n;i++)g.updateArrows(dt);}
function upgrade(g,...ids){
  g.setBattlePaused(true);
  for(const id of ids){const level=g.upgradeLevel(id);g.applyCard(id);assert.equal(g.upgradeLevel(id),level+1,id);}
  g.setBattlePaused(false);
}
for(const side of [-1,1])for(const count of [1,2,3,4]){
  const g=arena(17);g.buildTower();if(side>0)g.buildTower();
  const t=g.towers.at(-1),actors=[];
  for(let i=0;i<count;i++)actors.push(g.foe('brute',t.x-side*(60+i*10),t.y-100));
  g.run(300);
  const pair=actors.filter(e=>e.siegeT===t);
  assert.equal(pair.length,Math.min(2,count));
  assert.equal(new Set(pair.map(e=>e.siegeSide)).size,pair.length);
  for(const e of pair){
    assert(Math.abs(e.x-t.x)<=63);assert.equal(e.y,t.y-24);
  }
  for(const e of actors.slice(2))assert(e.y>t.y);
  const hp=t.hp;g.run(60);
  near(hp-t.hp,24*pair.length);
  g.run(1440);assert(!g.towers.includes(t));
  assert(actors.every(e=>e.siegeT!==t));
}
{
  const g=arena(17,true);g.buildTower();const t=g.towers[0];
  let pairSeen=false,stuck=0;
  for(let i=0;i<1800&&!g.over&&t.hp>0;i++){
    const hp=t.hp;g.run(1);
    const pair=g.enemies.filter(e=>e.siegeT===t&&e.y===t.y-24&&!e.dead);
    if(pair.length===2)pairSeen=true;
    stuck=pair.length===2&&hp===t.hp?stuck+1:0;
    assert(stuck<60);
  }
  assert(pairSeen);
}
console.log('D08 · One to four Amazons at each tower, two attack positions, overflow, destruction and a scheduled wave.');

for(const ally of [false,true])for(const rank of [0,1]){
  const g=arena(16),e=g.foe('grunt',540,530);e.hp=e.maxHp=1000;
  upgrade(g,'rapid','rapid');
  if(rank)upgrade(g,'fire','frost');
  const shoot=()=>g.shootArrow(540,1160,-Math.PI/2,{ally,dmg:g.st.dmg});
  shoot();fly(g,3);
  upgrade(g,'power','fire','frost');
  let trails=0;g.fxFire={emitParticleAt(){trails++}};
  fly(g);near(e.burnDps,rank?6.6:0);near(e.slowMul,rank?.6:1);
  assert.equal(trails>0,!!rank&&!ally);
  shoot();fly(g);near(e.burnDps,rank?14.3:8.25);near(e.slowMul,rank?.5:.6);
}
{
  // One piercing arrow. A new upgrade between contacts leaves both hits plain.
  // A mark on the second enemy, however, takes effect immediately.
  const g=arena(16),front=g.foe('grunt',540,900),rear=g.foe('grunt',540,520);
  g.powerState=C.newPowerState(['mark','castleShield']);
  upgrade(g,'rapid','rapid','pierce');
  const damage=g.st.dmg,hp=rear.hp;
  g.volley(540,1150,front);fly(g,14);
  assert(front.hp<front.maxHp&&rear.hp===hp&&g.arrows[0].passed===1);
  upgrade(g,'fire','frost','power','crit','executioner');
  assert(g.castPower('mark')&&g.markEnemy(rear));
  fly(g);
  near(hp-rear.hp,Math.round(damage*1.2*1.3));
  assert.equal(rear.burnT,0);assert.equal(rear.slowT,0);
  assert.equal(g.legacy.arrowHits,1);
}
for(const blast of [false,true]){
  const g=arena(16),nearby=g.foe('grunt',654,530);nearby.hp=nearby.maxHp=1000;
  upgrade(g,'rapid','rapid','frost','pierce','bomb','fire');
  function shoot(){
    const e=g.foe('grunt',540,530);e.hp=1;e.slowT=1;
    g.volleys=blast?4:0;g.volley(540,1150,e);fly(g,3);return e;
  }
  const first=shoot();upgrade(g,'glacial','phoenix');fly(g);
  assert(first.dead);assert.equal(nearby.burnT,0);
  near(1000-nearby.hp,blast?Math.round(g.st.dmg*1.8):0);
  const hp=nearby.hp,second=shoot();fly(g);assert(second.dead);
  assert.equal(nearby.burnT,blast?3:0);
  assert(hp-nearby.hp>(blast?Math.round(g.st.dmg*1.8):0));
}
{
  const g=arena(13);g.spawn('usurper',{x:450,y:680,encounter:true});
  const e=g.enemies[0];e.challenge.done=true;upgrade(g,'ally','rapid');
  const a=g.allies[0];advance(g,24);a.x=a.s.x=450;
  const fire=()=>{a.cd=0;g.updateAllies(dt);assert(g.arrows[0].ally);};
  fire();const hp=e.hp;upgrade(g,'battalion');fly(g);
  const first=hp-e.hp,after=e.hp;near(first,Math.round(g.st.dmg*.82-e.armor));
  fire();fly(g);near(after-e.hp,first+Math.round(e.maxHp*.025));
}
for(const painted of [false,true])for(const elapsed of [3,32]){
  const g=arena(13);g.spawn('usurper',{x:540,y:680,encounter:true});
  const e=g.enemies[0];e.challenge.done=true;e.state='shoot';
  const flank=g.foe('grunt',800,e.y-e.def.hitY+110);flank.hp=flank.maxHp=1000;
  upgrade(g,'rapid','rapid','catapult','bomb');
  if(!painted)g.catapultSprite.setTexture('catapult');
  const launch=()=>{g.catCd=0;g.updateCatapult(dt);assert(g.battleFlights.size);};
  const hp=e.hp;
  launch();advance(g,elapsed);upgrade(g,'siege','power','catapult');advance(g,80);
  near(hp-e.hp,72);assert.equal(flank.hp,1000);assert(!flank.evoStagger);
  const after=e.hp;launch();advance(g,80);
  near(after-e.hp,Math.round(27.5*4.4)+Math.round(e.maxHp*.14));
  assert(flank.hp<1000&&flank.evoStagger>0);
}
console.log('D09 · Fire, frost, trails, Glacial, Phoenix, Battalion and Siege Master affect only subsequent shots, including wind-up.');
for(const storm of [false,true])for(const winter of [false,true])for(const type of ['brute','grunt','vampire','boss']){
  const boss=!!C.ENEMIES[type].boss;
  const factor=storm?.5:winter?(boss?.85:.7):1;
  for(const what of ['wall','barricade','tower']){
    if(type==='boss'&&what==='tower')continue; // Warlord follows her fixed campaign lane.
    const g=arena(type==='vampire'?17:7);
    g.powerState=C.newPowerState(['frostStorm','castleShield']);
    if(winter)upgrade(g,'lgWinter');
    if(storm)assert(g.castPower('frostStorm'));
    let t,e;
    if(what==='wall'){e=g.foe(type,185,g.wallTop+22);g.arrive(e);}
    if(what==='barricade'){e=g.foe(type,185,904);g.placeBarricade(185,930);t=g.barricades[0];}
    if(what==='tower'){e=g.foe(type,187,934);g.buildTower();t=g.towers[0];}
    const hp=t?t.hp:g.wallHp;g.run(180);
    near(g.movementSlow(e),factor);
    const loss=hp-(t?t.hp:g.wallHp);
    if(what==='tower')near(loss,3*Math.max(10,e.def.dps)*1.5*(boss?2:1)*factor);
    if(what==='barricade')near(loss,3*Math.max(6,e.def.dps)*(boss?2:1)*factor);
    if(what==='wall'&&type==='brute')near(loss,factor===1?50:25);
    if(type==='vampire'){near(e.batT,0);g.run(1);near(e.batT,7);} // Unscaled summon timer still cycles.
  }
}
console.log('D10 · Frost Storm, Eternal Winter and both together on structure strikes. Special attack clocks stay independent.');

for(const guarded of [false,true])for(let travel=0;travel<=6;travel++){
  const g=arena(3),hp=g.heroHp,guard=guarded&&g.post(),e=g.foe('archer',540,680);
  g.dropCoins(540,540,5,false);g.fireHuntressBolt(e);g.run(52-travel);
  if(travel)assert(g.sendRulerForCoins(g.fieldCoins[0]));
  g.run(travel);
  assert.equal(g.battleFlights.size,0);
  assert.equal(g.onWall(g.hero),travel===0);
  if(guarded){assert.equal(guard.mode,'hold');assert(guard.interceptT>0);}
  assert.equal(hp-g.heroHp,!travel&&!guarded?8:0);
}
{
  // A departing ruler must not screen another defender on the walkway.
  const g=arena(3);g.addAlly(450);
  const a=g.allies[0],hp=a.hp;
  g.hero.x=g.heroTargetX=480;g.dropCoins(480,540,5,false);
  g.fireHuntressBolt(g.foe('archer',480,680));g.run(49);
  g.sendRulerForCoins(g.fieldCoins[0]);g.run(3);
  assert.equal(g.heroHp,g.heroMaxHp);assert.equal(hp-a.hp,8);
}
console.log('D11 · Fixed Huntress shots check the wall at impact. Travel ticks 0–6 with and without a guard, plus an archer behind the ruler.');

for(const lvl of [0,1,2,3])for(const phase of [2,3])for(const attacking of [false,true]){
  const g=arena(5),e=g.foe('boss',540,g.wallTop+22),guard=g.post();
  upgrade(g,'guard');for(let n=0;n<lvl;n++)upgrade(g,'shieldMastery');
  for(let i=0;i<4;i++)g.updateRoyalGuards(dt);
  assert.equal(guard.mode,'hold');
  if(attacking)guard.mode='attack';
  const before=guard.hp,ruler=g.heroHp,wall=g.wallHp,amount=phase===2?10:14;
  e.warlord.phase=phase;g.beginWarlordAttack(e);g.warlordStrike(e);g.warlordStrike(e);
  const expected=attacking?amount:Math.round(amount*(60-10*lvl)/100);
  assert.equal(before-guard.hp,expected);assert.equal(ruler-g.heroHp,amount);
  assert.equal(wall-g.wallHp,Math.round(e.dmg*.55));
  assert.equal(guard.reaction,attacking?'hit':'block');
  assert.match(g.treeNode('shieldMastery').desc(),/axe sweeps/);
  assert.match(g.upgradePreview(g.treeNode('shieldMastery'),{lvl,max:3}),/axe sweep/);
}
console.log('D12 · Sweep block at 40–70%, phases 2 and 3. A guard mid-swing takes full damage. Ruler and wall damage stay unchanged.');
