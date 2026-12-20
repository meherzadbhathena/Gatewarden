// node structures.cjs /path/to/extracted/desktop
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
for(const tower of [false,true]){
 const g=arena(7);
 g.hero.x=g.heroTargetX=970;
 if(tower)g.buildTower();
 const e=g.foe('brute',430,652);
 g.placeTrap(430,700);let first,last,max=0;
 for(let i=0;i<110&&!e.dead;i++){
   g.run(1);
   if(e.trapT>0){
    const snap={tick:i+1,x:Math.round(e.x),y:Math.round(e.y),holdRemaining:+e.trapT.toFixed(3),siege:!!e.siegeT};
    first??=snap; last=snap;
    max=Math.max(max,Math.abs(e.x-first.x));
   }
 }
 console.log('Spike hold',JSON.stringify({tower,first,last,maxSideways:Math.round(max)}));
}
for(const kind of ['grunt','runner','brute'])for(const mode of ['barricade','tower']){
 const g=arena(7),p=mode==='tower';
 if(p)g.buildTower();else g.placeBarricade(187,960);
 const t=p?g.towers[0]:g.barricades[0];
 const e=g.foe(kind,187,913);
 g.hero.x=g.heroTargetX=970;
 let frames=new Set(),n=0,total=0,walk=0;
 const walking=new Set([...(e.anim.smoothWalk||[]),...e.anim.walk]);
 for(let tick=0;tick<260&&n<120&&!e.dead;tick++){
   const hp=t.hp;
   g.run(1);
   if(e.y<(p?936:934))continue;
   total+=hp-t.hp;
   frames.add(+e.s.frame.name);
   if(walking.has(+e.s.frame.name))walk++;
   n++;
 }
 console.log('Object attack',JSON.stringify({kind,mode,n,damage:+total.toFixed(2),frames:[...frames],walk,state:e.state}));
}
