// Regressions for damaged art loads, Lab streaming, masking and silent audio interruptions.
// Run from qa with the same disposable game.txt used by the primary runner.
const fs=require('node:fs'), assert=require('node:assert/strict'), {EventEmitter}=require('node:events');
const source=fs.readFileSync('audit-core.cjs','utf8')
  .replace('navigator:{},','navigator:{maxTouchPoints:touch},location:{search:"?test=1"},localStorage,')
  .replace('getElementById:()=>null','createElement:()=>({getContext:()=>({getParameter:()=>cap,getExtension:()=>null})}),getElementById:()=>null')
  .replace('Boot:Dr','static:$t,manifest:GW_ART,profile:GW_MEDIA,atlas:GW_QUEEN_ATLAS_URLS,lookup:Tr,Boot:Dr');
function mode(touch,cap){
 const module={exports:{}};eval(source);
 const {ctx,C,T}=module.exports.context();
 const fail=new Set(),loaded=new Map(),calls=new Map();
 const scene=new T.Game(),load=new EventEmitter(),events=new EventEmitter();
 const dims=require('./imgs.json'), compact=require('./manifest.json');
 for(const k in T.manifest)T.manifest[k]=k;
 function add(k,p){
   calls.set(k,(calls.get(k)||0)+1);
   if(fail.has(k)){load.emit('loaderror',{key:k});return;}
   const match=p.match(/^compact\/(.+)\.webp$/);
   const [w,h]=match?compact[match[1]]||[]:[dims[p]?.w,dims[p]?.h];
   assert.ok(w&&h,p);
   loaded.set(k,4*w*h);
 }
 Object.assign(load,{image:add,atlas:add,spritesheet:add,isLoading:()=>false,start:()=>load.emit('complete')});
 Object.assign(scene,{events,textureMemory:()=>Math.round([...loaded.values()].reduce((a,b)=>a+b,0)/1048576),
  load,children:{list:[]},textures:{getTextureKeys:()=>[...loaded.keys()],exists:k=>loaded.has(k),remove:k=>loaded.delete(k)},
  game:{renderer:{gl:cap>=4096}},add:{text:()=>({setOrigin(){return this}})}});
 T.Boot.prototype.preload.call(scene);
 for(const [k,w,h]of T.static)if(!loaded.has(k))loaded.set(k,4*w*h);
 T.Save.data.ruler='queen';T.Save.data.outfit='base';
 return {T,C,ctx,fail,loaded,calls,scene,load,events};
}
async function check(touch,cap){
 const {ctx,T,C,scene:g,fail,loaded,calls,events,load}=mode(touch,cap);
 const base=g.textureMemory(),peak={entry:0,lab:0};
 for(let stage=0;stage<17;stage++){
  g.init({mode:'campaign',stage});g.preload();load.emit('complete');
  peak.entry=Math.max(peak.entry,g.textureMemory());
  const group=stage===12?['usurper']:stage===16?['maiden','wench','courtesan','succubus']:[];
  for(const id of group){
   const key='en_'+id+'_3',a=T.sheets[key];
   assert.ok(loaded.has(key),'Missing standby art '+key);
   loaded.delete('anim:'+a.url);
   assert.equal(T.lookup(g,key)?.url,a.tornUrl);
   loaded.delete('anim:'+a.tornUrl);
   assert.equal(C.labSequences(g,id,3)[0].name,'Static artwork');
  }
  if(stage===16){
   const marks=[...g.gwRulerMarks.keys()];
   assert.ok(marks.length>0&&!marks.some(k=>loaded.has(k)));
   ctx.loadRulerMarks(g);ctx.loadRulerMarks(g);
   assert.ok(marks.every(k=>loaded.has(k)));
  }
  events.emit('shutdown');assert.equal(g.textureMemory(),base);
 }
 const key='en_succubus_3',a=T.sheets[key],body='anim:'+a.url;
 fail.add(body);fail.add('anim:'+a.tornUrl);
 g.init({mode:'campaign',stage:16});g.preload();load.emit('complete');
 const changed=[];
 const sprite={scene:g,setTexture(t){changed.push(t);return this},setOrigin(){return this}};
 g.enemies=[{s:sprite,fallbackArt:key,def:C.ENEMIES.succubus,hp:10,maxHp:10}];
 const before=calls.get(body);
 fail.clear();ctx.retryCombatArt(g);ctx.retryCombatArt(g);
 assert.deepEqual(changed,[body]);assert.equal(calls.get(body),before+1);
 g.enemies=[];events.emit('shutdown');
 const runner=T.sheets.en_runner_3;
 loaded.set('anim:'+runner.url,0);
 const r={...sprite,texture:{key:'missing'},setScale(){return this},setPosition(){return this},setRotation(){return this},setFrame(){return this}};
 for(const state of ['climb','dagger','walk'])g.animateRogueBattlement({state,s:r,stepDistance:2,climbProgress:.5,lunge:.5,x:100,y:100,walkPh:1},runner,1,.02);
 assert.deepEqual(changed.slice(-3),Array(3).fill('anim:'+runner.url));loaded.delete('anim:'+runner.url);
 g.init({mode:'sandbox',lab:{tier:1}});g.preload();load.emit('complete');
 assert.ok(g.sandbox);peak.lab=g.textureMemory();
 assert.equal([...loaded.keys()].filter(k=>k.endsWith('_full')).length,1);
 const labCount=loaded.size;
 for(const ruler of ['queen','king'])for(const look of ['base1','base2','base3','summer','leather','ball','battle']){
    const tier=look.startsWith('base')?+look[4]:1;
    g.outfit=look.startsWith('base')?'base':look;
    g.gwLabPreviews.clear();ctx.retireLabFiles(g);
    await ctx.streamLabFiles(g,ctx.labFiles(g,ruler,tier,true),()=>true,keys=>g.gwLabPreviews=keys);
    const clips=C.labSequences(g,ruler,tier),s=clips.find(x=>x.name==='smitten');
    assert.ok(s,ruler+' / '+look);assert.equal(s.key,'anim:sprites/smitten/'+ruler+'-'+look+'.webp');
    assert.equal(s.fps,9);assert.equal(s.frames.length,6);
    assert.equal(clips.find(x=>x.name==='walkRight').key,'anim:'+T.sheets['hero_'+ruler+'_'+look].url);
    assert.ok(loaded.size<=labCount+3,'Unbounded Lab previews');
 }
 for(const id of ['bat','runner','usurper','maiden']){
    g.gwLabPreviews.clear();ctx.retireLabFiles(g);
    await ctx.streamLabFiles(g,ctx.labFiles(g,id,3,true),()=>true,keys=>g.gwLabPreviews=keys);
    assert.ok(C.labSequences(g,id,3).some(x=>x.name==='walk'),id);
 }
 g.gwLabPreviews.clear();ctx.retireLabFiles(g);
 assert.equal(loaded.size,labCount);
 events.emit('shutdown');assert.equal(g.textureMemory(),base);
 const limits=touch?[275,160]:cap>=8000?[750,240]:[450,240];
 assert.ok(peak.entry<=limits[0]&&peak.lab<=limits[1], JSON.stringify(peak));
 console.log('Painted fallbacks, retry, 14 smitten clips and Lab cleanup passed', {touch,cap,preloadMiB:peak});
}
function silhouettes(){
 const {T,ctx}=require('./audit-core.cjs').context(),{sprite}=require('./audit-scenes.cjs');
 const src='gw-map:medal-empress',dark='gw-mystery:'+src;
 const keys=new Set([src]),drawn=[];
 const canvas={drawImage(){},fillRect(){assert.equal(this.globalCompositeOperation,'source-in')}};
 ctx.document.createElement=()=>({getContext:()=>canvas});
 const t={exists:k=>keys.has(k),get:()=>({getSourceImage:()=>({width:64,height:64})}),addCanvas:k=>keys.add(k)};
 const m={textures:t,add:{graphics:()=>sprite(),text:()=>sprite(),image:(x,y,k)=>{drawn.push(k);return sprite(x,y,k)}}};
 const draw=won=>T.Map.prototype.captiveMedal.call(m,sprite(),'empress',won,0,0,50,true);
 draw(false);draw(true);assert.deepEqual(drawn,[dark,src]);
 keys.delete(dark);ctx.document.createElement=()=>({getContext:()=>null});draw(false);
 assert.deepEqual(drawn,[dark,src]);console.log('Locked map silhouette, revealed medal and unavailable-mask fallback passed');
}
async function silent(){
 const {T}=require('./audit-core.cjs').context();
 class Silent {
  constructor(){this.state='interrupted';this.resumes=0;this.currentTime=0;Silent.last=this}
  createGain(){return {gain:{value:0,setTargetAtTime(){},cancelScheduledValues(){}},connect(){return this}}}
  createDynamicsCompressor(){return {threshold:{},knee:{},ratio:{},attack:{},release:{},connect(){}}}
  resume(){this.resumes++;if(this.reject)return Promise.reject(Error('interrupted'));this.state='running';return Promise.resolve()}
  decodeAudioData(){return Promise.resolve({})}
 }
 const api=T.audio(()=>({sound:false,music:false}),k=>k,{AudioContext:Silent,document:{hidden:false,addEventListener(){}},fetch:async()=>({ok:true,arrayBuffer:async()=>null})});
 assert.equal(await api.unlock(),true);assert.equal(await api.unlock(),true);
 const c=Silent.last;assert.equal(c.resumes,1);c.state='suspended';assert.equal(await api.unlock(),true);assert.equal(c.resumes,2);
 c.state='interrupted';c.reject=true;assert.equal(await api.unlock(),false);
 c.reject=false;assert.equal(await api.unlock(),true);assert.equal(api.debug().effectsEnabled,false);assert.equal(api.debug().musicEnabled,false);
 console.log('Silent interruption, failed resume, retry and preserved mute passed');
}
(async()=>{for(const [touch,cap]of [[1,2048],[0,4096],[0,8192]])await check(touch,cap);silhouettes();await silent()})()
.catch(e=>{console.error(e);process.exitCode=1});
