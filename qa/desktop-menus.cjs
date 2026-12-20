// Desktop menu regressions. Simulate the panel DOM and Phaser controls against the same
// concatenated game.txt as the rest of the suite. The click mock deliberately fires
// handlers even for inert ancestors to test the controls' own guard.
const assert=require('node:assert/strict');
const {context,noop}=require('./audit-core.cjs');
const {scene,sprite}=require('./audit-scenes.cjs');
function documentForTest(){
  const doc={};
  class Element{
    constructor(tag){Object.assign(this,{tag,children:[],attrs:{},dataset:{},events:{},style:{setProperty:noop},classList:{add:noop},textContent:'',value:'',scrollTop:0});}
    get childNodes(){return [...this.children]} append(...nodes){for(const node of nodes){if(node.parent)node.parent.children=node.parent.children.filter(c=>c!==node);node.parent=this;this.children.push(node);}}
    contains(node){return node===this||this.children.some(c=>c.contains(node));}
    get isConnected(){return doc.body.contains(this);}
    remove(){if(this.contains(doc.activeElement))doc.activeElement=doc.body;if(this.parent)this.parent.children=this.parent.children.filter(c=>c!==this);this.parent=null;}
    replaceChildren(){for(const node of [...this.children])node.remove();}
    set innerHTML(_){for(const tag of ['style','eyebrow','h2','subtitle','main','footer']){const node=new Element(['style','h2','main','footer'].includes(tag)?tag:'div');node.className=tag;this.append(node);}}
    setAttribute(k,v){this.attrs[k]=v;}
    addEventListener(k,v){(this.events[k]||=[]).push(v);}
    getClientRects(){return this.isConnected&&!this.hidden?[1]:[];}
    focus(){if(this.isConnected&&!this.disabled)doc.activeElement=this;}
    getContext(){return null;}
    all(){return this.children.flatMap(n=>[n,...n.all()]);}
    querySelectorAll(s){return this.all().filter(el=>s.split(',').some(raw=>{const q=raw.trim();
      if(q==='[data-focus-key]')return !!el.dataset.focusKey;
      if(q.startsWith('.'))return el.className===q.slice(1);
      if(q==='[aria-modal="true"]')return el.attrs['aria-modal']==='true';
      if(q.includes('[tabindex'))return false;
      return el.tag===q.split(':')[0]&&(!q.includes('disabled')||!el.disabled);
    }));}
    querySelector(s){return this.querySelectorAll(s)[0]||null;}
    click(){if(!this.disabled){return Promise.all((this.events.click||[]).map(fn=>fn()));}}
  }
  doc.body=new Element('body');doc.activeElement=doc.body;doc.createElement=t=>new Element(t);
  doc.querySelectorAll=s=>doc.body.querySelectorAll(s);doc.querySelector=s=>doc.body.querySelector(s);
  doc.getElementById=id=>doc.body.all().find(el=>el.id===id);doc.addEventListener=doc.removeEventListener=noop;
  return doc;
}
function uiScene(Cls){
 let g=new Cls(),events={on:noop,once:noop,off:noop},restarts=0;
 Object.assign(g,{scale:{width:1080,height:1920},events,game:{events,canvas:{getBoundingClientRect:()=>({width:600,height:960,left:0,top:0})}},textures:{exists:()=>true,get:()=>({getSourceImage:()=>({height:840,width:560})})},tweens:{add:noop},input:{enabled:true},cameras:{main:{fadeIn:noop,fadeOut:noop,once:(n,fn)=>fn()}},scene:{isActive:()=>true,start:noop,restart:()=>g.restarts=(g.restarts||0)+1}});
 g.add=new Proxy({},{get:(_,n)=>(x,y,v)=>{const s=sprite(x,y,v);s.type=n==='text'?'Text':n;s.text=String(v??'');s.add=function(list){for(const item of [].concat(list)){item.parentContainer=this;this.list.push(item);}return this;};return s}});return g;
}
const text=node=>node.all().map(e=>e.textContent).filter(Boolean).join('\n');
const find=(root,pattern)=>root.all().find(e=>e.tag==='button'&&pattern.test(e.textContent));
const flush=()=>new Promise(resolve=>setImmediate(resolve));
async function boot(data={}){
  const kit=context();kit.ctx.document=documentForTest();kit.ui=kit.ctx.window.__gwLegacyUI;
  Object.assign(kit.T.Save.data,{ruler:'queen',seenTutorial:true,gold:1000},data);
  await kit.T.Save.persist();
  return kit;
}
function controls(scene){
  scene.keyboardControls.sync(true);
  return [...scene.keyboardControls.entries].filter(([,e])=>!e.button.hidden).map(([o,e])=>[o.name,e.button]);
}
function menuControl(scene,name){
  const button=controls(scene).find(([key])=>key===name)?.[1];
  assert(button,'Missing menu control '+name);return button;
}
function report(kit,g,r){return kit.C.GameScene.prototype.showResult.call(g,r);}
async function guide(g){
  g.modal='pause';g.showUpgradeGuide();
  const p=g.legacyPanel;await find(p.main,/^All upgrades$/).click();
  const copy=text(p.main);p.close();return copy;
}
async function run(){
  {
    const k=await boot({powers:['frostStorm','healing'],seenTutorial:false});
    const m=uiScene(k.T.Map);m.create();m.selectWave(0);
    assert(m.wavePicker,'Missing Royal Barrage should show planning even for a new player');
    assert.match(menuControl(m,'wave:1').textContent,/requires Royal Barrage/);
    const warn=m.wavePicker.list.find(s=>/Equip Royal Barrage/.test(s.text));assert(warn?.visible);
    const p=k.ui.showLegacyObjectives(m,0);
    assert.match(text(p.main),/Royal Barrage is not equipped/);
    await find(p.main,/Choose Royal powers/).click();
    const picker=m.legacyPanel;const slot=picker.main.all().find(e=>e.dataset.powerSlot==='0');
    slot.value='barrage';await slot.onchange();picker.close();
    assert(!warn.visible);assert.doesNotMatch(menuControl(m,'wave:1').textContent,/requires Royal Barrage/);
    k.T.Save.data.seenTutorial=true;await k.T.Save.persist();
    const {g}=scene(k);Object.assign(g,{waveActive:true,paused:false,modal:null,barrageCharge:100});
    assert(g.castBarrage());assert(!g.castBarrage());assert.equal(g.legacy.barrages,1);
    const obj=k.C.objectiveProgress(0,k.C.legacySnapshot(g),true).find(o=>o.id==='royal-power');
    assert(obj.complete);assert.equal(obj.progress,'1 / 1 uses');
    const live=k.ui.showLegacyObjectives(g,0,true);assert.doesNotMatch(text(live.main),/not equipped/);live.close();
    console.log('W21 preflight links to the picker, refreshes the warning and counts one cast');
  }
  {
    const k=await boot({stars:{0:3,1:3},unlocked:3});
    const {g,tick}=scene(k,{stage:2});
    Object.assign(g,{pendingPicks:1,modal:'cards',cardRoot:sprite(),hasStartedWave:true,waveActive:true,
      goldNodeId:null,fortuneId:null,runGold:500,rewardRandom:()=>.999});
    g.setBattlePaused(true);g.learnTreeNode('power',false,false,true);tick(.5);
    assert(g.buyMarketItem(g.marketItems().find(it=>it.id==='training')));
    Object.assign(g,{modal:'cards',cardRoot:sprite()});g.setBattlePaused(true);
    g.learnTreeNode('rapid',false,false);tick(.5);
    assert.equal(g.queuedRank.id,'power');assert.match(g.queuedRankText(),/Sharp Tips rank 2/);
    const level=()=>{g.spawn('grunt',{x:540,y:510});g.xp=g.xpNeed-1;g.damage(g.enemies.at(-1),1000,{arrow:true});};
    level();assert.equal(g.upgradeLevel('power'),2);assert.equal(g.pendingPicks,0);assert(!g.queuedRank);
    level();assert.equal(g.upgradeLevel('power'),2);assert.equal(g.pendingPicks,1);
    g.applyCard('catapult');g.queuedRank={id:'catapult',from:1};
    assert(g.buyMarketItem(g.marketItems().find(i=>i.id==='catapult')));assert(!g.queuedRank);
    console.log('W26 training preserves an unrelated order, a regular level spends once and buying the same rank cancels it');
  }
  {
    const k=await boot({stars:{0:3},unlocked:2,armory:{dmg:4,rate:2},powers:['mark','castleShield']});
    const m=uiScene(k.T.Map);m.create();m.selectWave(0);
    assert.match(menuControl(m,'stage:trial').textContent,/Royal Barrage and Healing Light/);
    const p=k.ui.showAbilities(m);assert.match(text(p.main),/Crown Trials always use Royal Barrage and Healing Light/);p.close();
    const proto=k.C.GameScene.prototype,init=proto.init;
    let trial;
    try{proto.init=function(data){init.call(this,{...data,trial:true});};trial=scene(k).g;}
    finally{proto.init=init;}
    assert(trial.crownTrial);assert.equal(trial.st.dmg,22);assert.equal(trial.powerState.equipped.join(','),'barrage,healing');
    const guideCopy=await guide(trial);
    assert.match(guideCopy,/Disabled for this Trial\nSaved Armory ranks · Yew Bows 4, Fletchers 2/);
    assert.doesNotMatch(guideCopy,/Yew Bows · Rank|Fletchers · Rank/);
    const campaign=scene(k).g;
    assert.equal(campaign.powerState.equipped.join(','),'mark,castleShield');
    k.T.Save.data.armory.dmg=6;
    assert.match(await guide(campaign),/Yew Bows · Rank 4/);
    console.log('W27 W28 Trial bonuses, forced powers and campaign entry ranks');
  }
  {
    for(const bow of ['heartstringBow','swiftBow']){
      const k=await boot({mastery:{queen:1620},equipment:{owned:[bow],equipped:{queen:{weapon:bow}}}});
      const {g}=scene(k);
      g.spawn('grunt',{x:540,y:500});g.applyCard('fire');g.volley(540,1000,g.enemies[0]);
      g.applyDirectArrowEffects(g.enemies[0],g.arrows[0],540,500);
      const preview=g.upgradePreview(g.treeNode('fire'),{lvl:0,max:3});
      assert(preview.includes(g.enemies[0].burnDps.toFixed(2)));assert.match(preview,/before gear and mastery/);
      assert.equal(g.enemies[0].burnDps.toFixed(2),'6.60');
    }
    const k=await boot(),{g}=scene(k);
    const names=async()=>{const summary=await guide(g),market=summary.slice(summary.indexOf('\nMarket\n'));for(const it of g.marketItems())assert(market.includes(it.name),it.name);return market;};
    const before=await names();assert.match(before,/Flaming Tower Arrows/);assert.match(before,/Build an Archer Tower first/);
    assert(!g.marketItems().some(x=>x.id==='towerFire'));
    g.buildTower();g.upgradeTowerArrows('fire');
    const after=await names();assert.match(after,/Flaming Tower Arrows ✓/);assert.doesNotMatch(after,/Build an Archer Tower first/);
    console.log('W29 W30 two bow previews, actual burn and the Market before and after building a tower');
  }
  {
    const k=await boot({stars:Object.fromEntries(Array.from({length:11},(_,i)=>[i,1])),unlocked:12});
    const m=uiScene(k.T.Map);m.create();assert.equal(m.mapPage,0);
    k.T.Save.data.stars[11]=3;k.T.Save.data.unlocked=13;await k.T.Save.persist();
    m.create();assert.equal(m.mapPage,1);assert.equal(k.ctx.document.activeElement,menuControl(m,'stage:13'));
    m.mapPage=0;m.create();assert.equal(m.mapPage,0);
    console.log('W31 new chapter receives focus without overriding ordinary browsing');
  }
  {
    for(const ruler of ['king','queen']){
      const other=ruler==='king'?'queen':'king';
      const equipment={owned:['militiaBow','swiftBow'],equipped:{[ruler]:{weapon:'militiaBow'},[other]:{weapon:'swiftBow'},archer:{weapon:'militiaBow'}}};
      const k=await boot({ruler,equipment});const {g}=scene(k,{ruler});
      const rp=report(k,g,g.battleReceipt(k.T.Save.data,'victory'));const copy=text(rp.main);
      assert(copy.includes(ruler+' Militia Longbow'));assert(copy.includes('archer Militia Longbow'));
      assert(!copy.includes('Swiftwood Bow'));rp.close();
      const gear=k.ui.showEquipment(g);
      const names=gear.main.all().filter(n=>n.dataset.action).map(n=>n.attrs['aria-label']);
      assert(names.every(name=>name&&name.includes(k.C.EQUIPMENT_ROLES[ruler])));assert.equal(new Set(names).size,names.length);
      assert(names.some(name=>name.startsWith('Unequip Militia Longbow')));assert(names.some(name=>name.startsWith('Equip Swiftwood Bow')));
      gear.close();
    }
    const k=await boot();const arm=uiScene(k.T.Armory);arm.init({tab:'castle'});arm.create();
    assert.match(menuControl(arm,'buy:castle').textContent,/Upgrade Stone Walls\s+·\s+40 gold$/);
    arm.showTab('upgrades');
    for(const def of k.T.armory){
      const label=menuControl(arm,'buy:'+def.id).textContent;assert(label.includes(def.name),label);assert.equal(label.match(/gold/g)?.length,1);
    }
    const gear=k.ui.showEquipment(arm);
    assert.equal(gear.main.all().find(n=>n.dataset.focusKey==='gear-militiaBow').attrs['aria-label'],'Buy Militia Longbow for Queen · 80 gold');gear.close();
    for(let i=0;i<k.C.POWERS.length;i+=2){
      const pair=k.C.POWERS.slice(i,i+2);k.T.Save.data.powers=pair.map(d=>d.id);
      const pick=k.ui.showAbilities(arm);
      pair.forEach((d,slot)=>{
        const card=pick.main.all().find(n=>n.dataset.power===d.id);
        assert(text(card).includes('Slot '+(slot+1)+' · '+(d.cooldown?d.cooldown+'s cooldown':'Charge-based')));
      });pick.close();
    }
    console.log('W32 W33 W34 both rulers, defender equipment, every slotted power, accessible Armory and gear actions');
  }
  {
    const k=await boot({stars:{0:3,1:3,2:3,3:3,4:3},unlocked:6});
    const {g}=scene(k,{stage:4});g.wave=g.stage.waves;g.legacy.foes.boss={encounters:1,kills:1,tiers:[2]};g.over=true;
    const r=g.battleReceipt(k.T.Save.data,'victory');assert(r.legacy.loot.length);
    let advances=0;g.goStage=()=>advances++;
    for(const key of ['Enter','Escape',' ']){
      const p=report(k,g,r);await flush();
      const doc=k.ctx.document,loot=doc.getElementById('gw-loot-reveal');
      assert(p.root.inert&&loot.contains(doc.activeElement));const next=find(p.footer,/Next stage/);
      await next.click();assert.equal(advances,0);
      function press(key,shiftKey=false){
        let blocked=false;
        for(const fn of loot.events.keydown)fn({key,shiftKey,preventDefault(){blocked=true;},stopPropagation:noop});
        assert(blocked);
      }
      for(const shift of [false,true]){press('Tab',shift);assert(loot.contains(doc.activeElement));}
      press(key);assert(!p.root.inert);assert(!loot.isConnected);assert(p.footer.contains(doc.activeElement));
      if(key===' '){await next.click();assert.equal(advances,1);}else p.close();
    }
    console.log('W46 simulated Tab, Shift+Tab, Enter, Escape, Space, inert report controls and focus restoration');
  }
}
run().catch(e=>{console.error(e);process.exitCode=1;});
