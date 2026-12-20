// node next/fight/probe/combat-deep.cjs [path-to-build]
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
for(const y of [1080,1250,1300]){
 const g=arena(7),e=g.foe('grunt',540,y);
 g.dropCoins(540,920,5,false);g.sendRulerForCoins(g.fieldCoins[0]);
 const move=g.stepCoinTrip.bind(g);
 let crossed=0,overlaps=0,last=e.y-g.hero.y,closest=Infinity;
 g.stepCoinTrip=(...args)=>{
   const home=move(...args),d=e.y-g.hero.y,dx=e.x-g.hero.x;
   if(last*d<0)crossed++;
   if(!home&&Math.abs(dx)<=85&&Math.abs(d)<=70)overlaps++;
   closest=Math.min(closest,Math.hypot(dx,d));last=d;return home;
 };
 for(let i=0;i<480&&g.heroOut;i++)g.run(1);
 console.log('Coin trip',JSON.stringify({y,crossed,overlaps,closest:+closest.toFixed(1),damage:g.heroMaxHp-g.heroHp}));
}
for(const x of [187,455]){
 const g=arena(7);g.hero.x=g.heroTargetX=970;g.buildTower();
 const e=g.foe('brute',x,610),before=e.amazon.hp,old=g.add.image;
 let arrow,hit;
 g.add=new Proxy(g.add,{get:(target,k)=>k==='image'?(...args)=>{const s=old(...args);if(args[2]==='arrow')arrow=s;return s}:target[k]});
 const damage=g.damage.bind(g);
 g.damage=(actor,n,options)=>{
   if(options.source==='tower')hit={actorX:Math.round(actor.x),arrowX:Math.round(arrow.x),gap:Math.round(Math.hypot(actor.x-arrow.x,actor.y-actor.def.hitY-arrow.y))};
   return damage(actor,n,options);
 };
 for(let i=0;i<90&&!hit;i++)g.run(1);
 console.log('Tower shot',JSON.stringify({x,...hit,shieldLost:before-e.amazon.hp}));
}
for(const frost of [false,true]){
 const g=arena(12);g.applyCard('ally',275);g.applyCard('rapid');g.applyCard('rapid');
 if(frost)g.applyCard('frost');
 const a=g.allies[0];g.foe('grunt',90,200);g.run(100);
 g.spawn('empress',{x:540,y:680,encounter:true});const e=g.enemies.at(-1);
 g.foe('grunt',275,290);const q=e.challenge,shots=[],shoot=g.shootArrow.bind(g);
 g.shootArrow=(x,y,angle,o)=>{
   if(o.ally)shots.push({secondsLeft:+q.left.toFixed(3),frozen:a.frozenT>0,hint:g.bossAlertText});
   return shoot(x,y,angle,o);
 };
 for(let i=0;i<300&&!q.done;i++)g.run(1);
 console.log('Empress',JSON.stringify({frost,shots,seconds:+(g.t-100/60).toFixed(3),outcome:q.event.outcome}));
}
{
 const g=arena(12);g.applyCard('ally',275);g.foe('grunt',90,200);g.run(100);
 g.spawn('empress',{x:540,y:680,encounter:true});
 const e=g.enemies.at(-1);g.foe('whip',275,g.wallTop+22);g.run(87);
 console.log('Empress after loss',JSON.stringify({remainingArchers:g.allies.length,lost:g.legacy.lost.archer,secondsLeft:+e.challenge.left.toFixed(3),hint:g.bossAlertText}));
}
