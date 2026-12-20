// node rogue-lock.cjs /path/to/extracted/desktop
'use strict';
const path=require('node:path'),fs=require('node:fs');
const base=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const dir=fs.mkdtempSync(path.join(__dirname,'run-'));
const prev=process.cwd();process.chdir(dir);
process.on('exit',()=>{process.chdir(prev);fs.rmSync(dir,{recursive:true,force:true})});
const modules=['systems','phaser-platform','game'].map(x=>fs.readFileSync(path.join(base,x+'.js'),'utf8'));
fs.writeFileSync('game.txt',modules.join('\n').replace(/data:[-a-zA-Z0-9/.+]+;base64,[A-Za-z0-9+/=]+/g,'inlineasset'));
const K=require(path.join(base,'qa','audit-core.cjs')).context();
const {scene}=require(path.join(base,'qa','audit-scenes.cjs')),{C,T}=K;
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
for(const purchase of [65,78]){
 const g=arena(7);g.hero.x=g.heroTargetX=305;
 const e=g.foe('runner',200,1355);
 g.runGold=100;g.run(30);g.dropCoins(305,480,5);g.sendRulerForCoins(g.fieldCoins[0]);g.run(purchase-30);
 if(e.dead){console.log('died on climb',purchase); continue}
 console.log('recruited',purchase,e.state,e.y,e.hp,g.hero.x);
 g.buyMarketItem(g.marketItems().find(m=>m.id==='archer'));
 const a=g.allies[0];
 if(purchase<78)g.run(78-purchase);
 let windups=0,blanks=0,observed=[];
 for(let i=0;i<117 && !e.dead;i++){
  const state=e.state;
  g.run(1);
  if(state==='dagger'&&e.state!=='dagger')blanks++;
  if(state!=='dagger'&&e.state==='dagger'){
    windups++;
    observed.push([i+1,Math.round(e.x),a.x,Math.round(g.hero.y),e.defenderTarget===g.hero?'away':'archer']);
  }
 }
 console.log(JSON.stringify({purchase,windups,blanks,observed,rogueDamage:e.maxHp-e.hp,archerDamage:a.maxHp-a.hp,heroDamage:g.heroMaxHp-g.heroHp}));
}
