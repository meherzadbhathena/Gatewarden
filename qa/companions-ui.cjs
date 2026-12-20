'use strict';
// Simulated UI exercises the real scripts and event handlers. No browser or third-party modules required.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..');
const source=fs.readFileSync(path.join(root,'Companions.html'),'utf8');
const scripts=Array.from(source.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g));
const handlers={};
class Control {
  constructor(){
    this.children=[];this.sub={};this.classList={toggle(){}};this.style={setProperty(){}};
  }
  get firstElementChild(){return this.children[0]}
  get lastElementChild(){return this.children.at(-1)}
  append(node){this.children.push(node)}
  replaceChildren(){this.children=[]}
  querySelector(q){return this.sub[q]??=new Control()}
  getContext(){return new Proxy({},{get:(_,key)=>key==='measureText'?()=>({width:110}):key==='createLinearGradient'?()=>({addColorStop(){}}):()=>{}})}
  setPointerCapture(){}
  getBoundingClientRect(){return {left:0,top:0,width:400,height:500}}
  focus(){}
  setAttribute(){}
  click(){if(!this.disabled)this.onclick()}
}
const saved=new Map([['campaign','unchanged']]);
async function boot(from=false){
 const elements=new Map(Array.from(source.matchAll(/ id="([^"]+)"/g),m=>[m[1],new Control()]));
 const get=id=>{assert(elements.has(id),'Missing control '+id);return elements.get(id)};
 const window={scrollTo(){},addEventListener:(name,f)=>handlers[name]=f};
 const document={getElementById:get,documentElement:new Control(),addEventListener(){},createElement:()=>new Control()};
 class Image{
  set src(p){
    assert(fs.existsSync(path.join(root,p)),p);this.width=950;this.height=2000;this.onload()
  }
 }
 const localStorage={getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v)};
 const location={search:from?'?from=court':'',hash:from?'#boss,vampire,pirate,missing':''};
 const sandbox=vm.createContext({console,window,document,location,Image,URLSearchParams,localStorage,performance,requestAnimationFrame(){}});
 for(const [,file,inline] of scripts){
   vm.runInContext(file?fs.readFileSync(path.join(root,file),'utf8'):inline,sandbox,{filename:file||'Companions.html'})
 }
 await vm.runInContext('loading',sandbox);
 const evaluate=expr=>vm.runInContext(expr,sandbox);
 assert(evaluate('ready'));
 return {get,evaluate}
}
(async()=>{
 const {get,evaluate}=await boot();
 const select=i=>get('roster').children[i].click(),choose=i=>get('choices').children[i].click();
 const profile=()=>JSON.parse(evaluate('JSON.stringify(profile)'));
 const finishWin=()=>{
   evaluate(`
   for(let i=0;i<7200&&!run.ended;i++){
    if(i%21===0){
      const target=run.enemies.filter(e=>!e.charm).sort((a,b)=>b.y-a.y)[0];
      if(target){run.drive=target.x;for(let k of buttons)cast(run,k)}
    }
    stepRun(run,1/60);
    if(i%300===0)paint()
   }
   if(!run.ended||!run.win)throw Error('Expected a victory');
   finish();`)
 };
 assert.deepEqual(profile().owned,['boss']);
 for(let i=0;i<6;i++){
   select(i);get('practice').click();choose(0);
   assert.equal(evaluate('run.q.id===COURT[selected].id&&run.practice'),true);
   const field=get('field');
   field.onpointerdown({pointerId:12,clientX:70,clientY:350});
   field.onpointermove({pointerId:12,clientX:280,clientY:350});
   field.onpointerup({pointerId:12,clientX:280,clientY:350});
   assert.equal(evaluate('run.drive'),280);
   evaluate('stepRun(run,1/60);run.charge=100;paint()');
   get('ult').click();assert.equal(evaluate('run.ultUses'),1);
   get('pause').click();assert(!evaluate('playing'));choose(0);assert(evaluate('playing'));
   if(i===0){finishWin();choose(1)}else{handlers.blur();choose(2)}
   assert.equal(profile().wins,0);assert.deepEqual(profile().owned,['boss'])
 }
 select(1);get('enter').click();choose(0);finishWin();
 assert.deepEqual(profile().owned,['boss','vampire']);
 assert.equal(profile().shards.boss,5);choose(0);assert.equal(profile().active,'vampire');
 get('pass').click();choose(0);assert(profile().pass);
 select(2);get('enter').click();choose(0);finishWin();choose(1);
 // Two 133-gold wins cross the 250-gold threshold. The pass gives 10 plus 5 from gold.
 assert.equal(profile().gold,16);assert.equal(profile().shards.vampire,15);assert.equal(evaluate('rankOf("vampire")'),2);
 get('pass').click();choose(0);assert(!profile().pass);assert.equal(profile().shards.vampire,15);
 const prev=profile();const reload=await boot();assert.deepEqual(JSON.parse(reload.evaluate('JSON.stringify(profile)')),prev);
 saved.delete('gatewarden.companion-playtest.v1');
 const pre=await boot(true);assert.deepEqual(Array.from(pre.evaluate('profile.owned')),['boss','vampire','pirate']);
 assert.equal(saved.get('campaign'),'unchanged');assert.equal(saved.size,2);
 console.log('All six practice deployments, drag, ultimates, pause, victories, pass, rank, reload, campaign import and save isolation passed.');
})().catch(e=>{console.error(e);process.exitCode=1});

