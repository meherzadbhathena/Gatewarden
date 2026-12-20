// Art audit A05/A15/A16/A29. Run via the existing disposable QA source loader.
const {context}=require('./audit-core.cjs'), {scene}=require('./audit-scenes.cjs');
const assert=require('node:assert/strict'), {EventEmitter}=require('node:events');
function ready() {
  const kit=context(), {g}=scene(kit);
  Object.assign(g,{modal:null,pendingPicks:0,conditionIcons:[]});
  g.setBattlePaused(false);
  return {kit,g};
}
const cues=g=>Array.from(g.conditionIcons).filter(s=>s.visible).map(s=>s.texture.key.replace('gw-condition-',''));
{
  const {g}=ready();
  g.addAlly(275);const a=g.allies[0];a.joining=false;
  const cases=[[{},[]],[{asleep:true},['sleep']],[{frozenT:2},['frost']],[{defectT:3},['turned']],
    [{charmT:1},['charm']],[{asleep:true,frozenT:2,defectT:3,charmT:1},['sleep','frost','turned','charm']]];
  for(const reduced of [false,true]) {
    g.setReducedEffects(reduced);
    for(const [props,expected] of cases){
      Object.assign(a,{asleep:false,frozenT:0,defectT:0,charmT:0},props);
      g.drawConditionArt();
      assert.deepEqual(cues(g),expected);
    }
  }
  a.hp=0;g.drawConditionArt();assert.deepEqual(cues(g),[]);
  g.buildTower();const t=g.towers[0];
  for(const [load,expected] of [[{fire:true},['fire']],[{frost:true},['frost']],[{fire:true,frost:true},['fire','frost']]]){
    g.towerArrows=load;g.dressTower(t);g.drawConditionArt();
    assert.deepEqual(cues(g),expected);
  }
  assert.equal(g.conditionIcons.length,4,'Reuse existing markers');
  g.setReducedEffects(false);g.drawConditionArt();
  for(let i=0;i<10;i++){
    const tower=g.towers[0],glow=tower.glow;
    g.destroyTower(tower);assert.equal(glow.scene,null);
    assert.equal([...g.battleTweens].some(x=>x.target===glow),false);
    g.drawConditionArt();assert.deepEqual(cues(g),[]);
    if(i<9)g.buildTower();
  }
}
for(const reduced of [false,true]){
  const {g}=ready();
  g.setReducedEffects(reduced);g.startWave();g.spawnList=[];g.spawn('grunt',{x:440,y:480});
  const e=g.enemies[0];e.hp=e.maxHp=9999;e.speed=0;
  let fills=0;e.s.setTintFill=function(){fills++;return this};
  g.applyBurn(e,60,3,'magic');
  for(let i=0;i<180;i++){
    g.t+=1/60;g.updateEnemies(1/60);g.drawConditionArt();
    assert(!cues(g).includes('strike'),'No repeated hit pulses while burning');
    if(i===60)assert(cues(g).includes('fire'));
  }
  assert.equal(fills,0);assert.equal(Math.round(e.hp),9819);
  g.damage(e,10,{source:'ruler'});g.updateEnemies(1/60);g.drawConditionArt();
  assert.equal(cues(g).includes('strike'),!reduced);assert.equal(fills,0);
  g.setReducedEffects(true);assert(!cues(g).includes('strike'));
}
{
  const {g}=ready();
  g.textures.get=()=>({frameTotal:9});
  g.setBattlePaused(true);
  assert(g.playFx('gw-fx-heal',150,210,{fps:14}));
  const tw=Array.from(g.battleTweens).at(-1), fx=tw.target;
  assert.equal(g.battleFlights.has(tw),false);
  tw.advance(400);assert.equal(fx.frame.name,0);
  g.setBattlePaused(false);tw.advance(230);assert.equal(fx.frame.name,3);
  g.setBattlePaused(true);tw.advance(600);assert.equal(fx.frame.name,3);
  g.setBattlePaused(false);tw.advance(430);assert.equal(fx.scene,null);assert(!g.battleTweens.has(tw));
}
{
  const {kit,g}=ready();
  const {T,ctx}=kit;
  const load=g.load=new EventEmitter(),events=g.events=new EventEmitter(), seen=new Set();
  const keys=[g.heroTex(),'ally_1','royal_guard'].map(k=>'anim:'+T.sheets[k].url);
  g.textures.exists=k=>!keys.includes(k)||seen.has(k);
  ctx.ownBattleMedia(g);
  for(const key of keys){
    const url=key.substring(5);g.gwFileMap.set(key,{key,url,w:170,h:240});
    load.emit('loaderror',{key});
  }
  const add=k=>seen.add(k);
  Object.assign(load,{isLoading:()=>false,start:()=>load.emit('complete'),image:add,atlas:add,spritesheet:add});
  delete g.applyHeroLook;g.applyHeroLook();g.addAlly(275);g.addRoyalGuard();
  const ally=g.allies[0],guard=g.royalGuards[0];
  assert(!g.heroAnim&&!ally.anim);assert.equal(guard.s.texture.key,'royal_guard_icon');
  const clocks=[g.fireCd,ally.cd,guard.time];
  ctx.retryCombatArt(g);
  assert.deepEqual([g.hero,ally.s,guard.s].map(s=>s.texture.key),keys);
  assert.deepEqual([g.fireCd,ally.cd,guard.time],clocks);
  g.hero.setFrame(21);ally.s.setFrame(2);guard.s.setFrame(5);
  load.emit('complete');g.restoreBattleLooks();
  assert.deepEqual([g.hero,ally.s,guard.s].map(s=>s.frame.name),[21,2,5]);
  events.emit('shutdown');
}
console.log('A05/A15/A16/A29 status cues, burn and hit feedback, effect pause, tower cleanup, defender retries passed');
