// Test the displayed frame and its texture, not just the requested animation mode.
const assert=require('node:assert/strict'),{context}=require('./audit-core.cjs'),{scene}=require('./audit-scenes.cjs');
const k=context(),{T,C}=k;
function create(key,build){
 const [_,ruler,outfit]=key.split('_'),stage=outfit==='base2'?4:outfit==='base3'?8:0;
 T.Save.reset();Object.assign(T.Save.data,{seenTutorial:true,unlocked:17});
 if(build>=2)T.Save.data.armory={rate:10};
 if(build===3){T.Save.data.mastery={[ruler]:1620};T.Save.data.equipment={owned:['swiftBow'],equipped:{[ruler]:{weapon:'swiftBow'}}}}
 const {g}=scene(k,{stage,outfit:outfit.startsWith('base')?'base':outfit,ruler});
 delete g.applyHeroLook;delete g.animateDirectionalQueen;g.applyHeroLook();
 assert.equal(g.heroAnim.url,T.sheets[key].url);
 g.pendingPicks=0;g.modal=null;g.setBattlePaused(false);g.startWave();g.spawnList=[];g.enemies=[];
 if(build)for(let i=0;i<5;i++)g.applyCard('rapid');
 return g;
}
function verify(g){
 const d=g.heroAnim;
 assert.equal(g.hero.texture.key,'anim:'+d.url);
 assert.equal(g.heroPoseMode,'shoot-'+g.queenVisualAim);
 const seq=g.queenVisualAim==='forward'?d.aimForward:g.queenVisualAim==='left'?d.aimLeft:d.aimRight;
 assert.equal(+g.hero.frame.name,seq[12]);
}
let num=0,walks=0,shots=0;
for(const key of Object.keys(T.sheets).filter(s=>/^hero_(queen|king)_/.test(s))){
 for(let hz of [30,45,60,90,120])for(let build=0;build<4;build++){
  const g=create(key,build),h=g.hero;
  for(let i=0;i<hz;i++)g.updateHero(1/hz);
  g.fireCd=0;h.x=g.heroTargetX=g.queenPreviousX=540;
  g.spawn('grunt',{x:540,y:680});
  let active=new Set(),previous=-1;
  for(let j=0;j<hz*10;j++){
    g.t=(j+1)/hz;
    let prev=g.volleys;
    g.updateHero(1/hz);
    if(prev!==g.volleys){verify(g);shots++;if(previous>=0)assert(active.size>=2);active.clear();previous=j}
    active.add(h.frame.name);
  }
  assert.equal(g.volleys,[18,36,72,87][build]);num++;
 }
 const g=create(key,0),a=g.heroAnim;
 g.hero.x=g.heroTargetX=g.queenPreviousX=220;
 let steps=0;
 for(let i=0;i<45;i++){
  g.heroTargetX=Math.min(840,220+(i+1)*620/12);
  g.updateHero(1/60);
  if(g.heroPoseMode==='walk-right'&&g.hero.x<840)steps++;
  if(g.hero.texture.key==='anim:'+a.url)assert(+g.hero.frame.name<184||+g.hero.frame.name>203||!a.turnOnExtra);
 }
 assert(steps,'no step '+key);walks++;
 g.heroCharmT=2;g.heroShotT=4;
 let charm=new Set();
 for(let i=0;i<63;i++){
  g.updateHero(1/60);
  if(g.heroPoseMode==='smitten'){assert.equal(g.hero.texture.key,'anim:'+a.smittenUrl);charm.add(+g.hero.frame.name)}
 }
 assert.equal(charm.size,6);
 g.heroCharmT=0;g.dropCoins(440,600,3);
 g.sendRulerForCoins(g.fieldCoins[0]);
 let out=new Set(),back=new Set();
 for(let i=0;i<240&&g.heroOut;i++){
  g.updateHero(1/60);
  if(g.heroPoseMode==='run-out')out.add(+g.hero.frame.name);
  if(g.heroPoseMode==='run-home')back.add(+g.hero.frame.name);
 }
 assert.equal(out.size,4);assert.equal(back.size,4);assert.equal(g.heroOut,null);
 assert.equal(g.hero.y,g.heroBaseY);
 g.spawn('grunt',{x:840,y:710});
 g.fireCd=0;g.heroCharmT=2;
 let moving=0;
 for(let i=0;i<110;i++){
  g.heroTargetX=Math.min(840,440+i*8);
  const before=g.volleys;
  g.updateHero(1/60);
  if(g.volleys!==before){verify(g);moving++}
 }
 assert(moving>0);
}
console.log('Ruler animation tests passed',{num,walks,shots});
