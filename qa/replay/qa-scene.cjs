const {context,noop}=require('./audit-core.cjs');
const assert=require('node:assert/strict');
function sprite(x=0,y=0,key='',frame=0){
 const s={removeAll(){this.list=[];return this},x,y,texture:{key},frame:{name:frame},displayHeight:240,displayWidth:180,height:240,width:180,visible:true,scaleX:1,scaleY:1,alpha:1,rotation:0,scene:true,list:[],listeners:{},on(n,fn){(this.listeners[n]||=[]).push(fn);return this},emit(n,...args){for(const f of this.listeners[n]||[])f(...args);return this},setName(n){this.name=n;return this},setPosition(x,y){this.x=x;this.y=y;return this},setTexture(k,f=0){this.texture={key:k};this.frame={name:f};return this},setFrame(f){this.frame={name:f};return this},setVisible(v){this.visible=v;return this},setScale(x,y=x){this.scaleX=x;this.scaleY=y;return this},setDisplaySize(x,y){this.displayWidth=x;this.displayHeight=y;return this},setSize(x,y){this.width=x;this.height=y;return this},setText(v){this.text=String(v);return this},add(v){this.list.push(...(Array.isArray(v)?v:[v]));return this},destroy(){this.scene=null},getWorldTransformMatrix(){return {transformPoint:(x,y)=>({x:this.x+x,y:this.y+y})}}};
 return new Proxy(s,{get(t,n,r){if(n in t)return Reflect.get(t,n,r);if(typeof n==='string'&&/^(set|clear|fill|line|stroke|begin|close|moveTo|generate|arc$|on$|once$|explode$)/.test(n))return ()=>r;return undefined}});
}
function scene(kit,{stage=0,mode='campaign',wave=1,ruler='queen',outfit='base'}={}){
 const {C,T}=kit;
 let clock=0;const timers=new Set();
 const schedule=(cfg,counter=false)=>{let key={paused:false,start:clock+(cfg.delay||0)/1000,elapsed:0,duration:Math.max(.00001,(cfg.duration||1)/1000),cfg,counter, pause(){this.paused=true},resume(){this.paused=false},isDestroyed(){return !timers.has(this)},isRemoved(){return !timers.has(this)},getValue(){return Math.min(1,this.elapsed/this.duration)}};timers.add(key);return key};
 const tick=dt=>{clock+=dt;for(const q of [...timers]){if(q.paused||q.start>clock)continue;q.elapsed+=dt;if(q.cfg.onUpdate)q.cfg.onUpdate(q);if(q.elapsed+1e-8>=q.duration){timers.delete(q);for(const t of [].concat(q.cfg.targets||[])){for(const k of ['x','y','alpha','scaleX','scaleY','angle']){const v=q.cfg[k];if(typeof v==='number')t[k]=v;else if(typeof v?.to==='number')t[k]=v.to}}q.cfg.onComplete?.(q)}}};
 const g=new C.GameScene();T.Save.data.ruler=ruler;T.Save.data.outfit=outfit;
 const tex={has:()=>true,add:noop,getSourceImage:()=>({width:1080,height:1080})};
 const ctx2d=new Proxy({createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]??noop});
 const textures={exists:()=>true,get:()=>tex,remove:noop,createCanvas:(key,w,h)=>({key,getContext:()=>ctx2d,refresh:noop})};
 const events={on:noop,off:noop,once:noop};
 Object.assign(g,{scale:{width:1080,height:kit.height||1920},textures,game:{events,loop:{actualFps:60}},events,input:{enabled:true},cameras:{main:{fadeIn:noop,fadeOut:noop,flash:noop,shake:noop,once:noop}},time:{delayedCall:(d,f)=>schedule({duration:d,onComplete:f})},add:new Proxy({},{get:(o,k)=>(x,y,z,f)=>sprite(x,y,z,f)}),tweens:{add:schedule,addCounter:cfg=>schedule(cfg,true),killTweensOf:noop},scene:{start:noop,restart:noop}});
 for(const name of ['showBossIntro','bossEntrance','bossCard','renderBattleFrame','healGlow','makeHud','makeFx','setupInput','drawFiringLanes','makeAtmosphere','updateCastleSiege','refreshCastleAppearance','toast','fxBurst','updateHud','banner','updateFoeNotice','updateAtmosphere','drawBattlePolish','drawBars','drawBreachArt','drawSirenArt','drawWarlordArt','drawPowerArt','updateBattleWearArt','updateImpactArt','updateDefenderHitArt','clearDefenderHitLean','drawCommandArt','updateCommandHud','addImpact','rememberBattleWear','dmgNumber','maybeShowTutorial','showTacticalBreak','combatShake','combatFlash','applyHeroLook','animateDirectionalQueen','animateHero','updateDefenderFalls','queueDefenderFall','setHeroPose','startDefenderHitArt','updateBarrageButton'])g[name]=noop;
 g.makeHud=function(){this.goldUi={set:noop,bump:noop,iconWorld:()=>({x:720,y:65})};this.songText=sprite();};
 g.openCardPick=function(){this.modal='cards';this.setBattlePaused(true)};
 g.showResult=function(result){this.result=result;this.modal='result'};
 g.init({mode,stage,startWave:wave,trial:!!kit.trial,seed:kit.seed});
 if(mode==='sandbox'){
  const open=C.DeveloperLab.prototype.open;
  C.DeveloperLab.prototype.open=function(){this.s.setBattlePaused(true);this.s.modal='lab';};
  try{g.create()}finally{C.DeveloperLab.prototype.open=open;}
  g.modal=null;g.setBattlePaused(false);
 }else g.create();
 assert(!g.stageStartFailed,"Unexpected failure during battle setup");return {g,tick};
}
module.exports={scene,sprite};
if(require.main===module){const K=context();const {g,tick}=scene(K);console.log('made',g.modal,g.wallHp,g.heroHp);g.pendingPicks=0;g.modal=null;g.setBattlePaused(false);for(let i=0;i<600;i++){tick(1/30);g.update(0,1000/30);}console.log(g.wave,g.enemies.length,g.kills)}
