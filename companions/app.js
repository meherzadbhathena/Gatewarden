const byId=id=>document.getElementById(id);
const display=byId('court'),battle=byId('battle'),modal=byId('modal');
const storageKey='gatewarden.companion-playtest.v1';
const fromCourt=new URLSearchParams(location.search).get('from')==='court';
const baseSave=()=>({owned:['boss'],shards:Object.fromEntries(COURT.map(q=>[q.id,0])),active:'boss',pass:false,wins:0,gold:0});
let profile=baseSave(),run=null,selected=0,playing=false,last=0,cursor=null,keys=new Set(),escapeAction=null,audioContext=null,previousFocus=null;
const indexOf=id=>COURT.findIndex(q=>q.id===id);
function save(){
 try{localStorage.setItem(storageKey,JSON.stringify(profile))}
 catch{byId('storage').textContent='Storage off · Progress lasts for this session'}
}
try{
 const d=JSON.parse(localStorage.getItem(storageKey));
 if(d&&Array.isArray(d.owned)){
   profile.owned=COURT.filter(q=>q.id==='boss'||d.owned.includes(q.id)).map(q=>q.id);
   for(let q of COURT)profile.shards[q.id]=clampTo(Math.floor(Number(d.shards?.[q.id]))||0,0,30);
   if(profile.owned.includes(d.active))profile.active=d.active;
   profile.pass=d.pass===true;
   profile.wins=clampTo(Math.floor(Number(d.wins))||0,0,999999);
   profile.gold=clampTo(Math.floor(Number(d.gold))||0,0,9999999)
 }
}catch{}
function importCourt(){
 if(!fromCourt)return;
 for(let id of location.hash.slice(1).split(','))if(indexOf(id)>=0&&!profile.owned.includes(id))profile.owned.push(id)
}
importCourt();save();selected=indexOf(profile.active);
const rankOf=id=>(profile.shards[id]||0)>=30?3:(profile.shards[id]||0)>=10?2:1;
const buttons=['volley','ult','repair'];
function sfx(event){
 if(!audioContext)return;
 const notes=({shield:[294,392],volley:[290,440],ult:[330,494,660],won:[330,392,494,660],lost:[330,294,247]})[event]||[];
 notes.forEach((f,i)=>{
  let a=audioContext,o=a.createOscillator(),env=a.createGain(),start=a.currentTime+i*.095;
  o.type='sine';o.frequency.value=f;env.gain.setValueAtTime(.0001,start);env.gain.exponentialRampToValueAtTime(.047,start+.012);env.gain.exponentialRampToValueAtTime(.0001,start+.52);o.connect(env);env.connect(a.destination);o.start(start);o.stop(start+.6)
 });
}
function closePopup(){
 modal.hidden=true;display.inert=false;battle.inert=false;escapeAction=null;
 if(previousFocus?.isConnected)previousFocus.focus({preventScroll:true})
}
function popup(kicker,title,body,options){
 if(modal.hidden)previousFocus=document.activeElement;
 byId('kicker').textContent=kicker;byId('heading').textContent=title;byId('copy').innerHTML=body;
 let list=byId('choices');list.replaceChildren();modal.hidden=false;display.inert=true;battle.inert=true;
 options.forEach(([text,fn],i)=>{let b=document.createElement('button');b.className=i?'soft':'primary';b.textContent=text;b.onclick=()=>{closePopup();fn?.()};list.append(b)});
 escapeAction=()=>list.lastElementChild.click();list.firstElementChild.focus({preventScroll:true})
}
const glyphs=[
 'M3 3l5 1 12 12-4 4L4 8z M11 19l8-8M18 18l4 4',
 'M12 2L4 6v5q0 7 8 11 8-4 8-11V6z M8 12h8M12 8v8',
 'M12 2l2.4 7.3L22 12l-7.6 2.6L12 22l-2.6-7.4L2 12l7.4-2.7z'
];
function skill(i,title,desc){
 return '<div class="skill"><div class="sym"><svg viewBox="0 0 24 24" width="19" height="19" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="'+glyphs[i]+'"/></svg></div><div><strong>'+title+'</strong>'+(i===2?'<small>Ultimate</small>':'')+'<p>'+desc+'</p></div></div>'
}
function nextArena(){
 const missing=COURT.findIndex(d=>!profile.owned.includes(d.id));
 if(missing>=0)return missing;
 const n=profile.wins%6;return n===selected?(n+1)%6:n;
}
function showRoster(){
 for(let [i,d] of COURT.entries()){
  const b=byId('roster').children[i],owned=profile.owned.includes(d.id);
  b.className='member'+(owned?' owned':'');b.setAttribute('aria-pressed',i===selected);
  const status=owned?'Rank '+rankOf(d.id):'Stage '+d.unlock;
  b.querySelector('small').textContent=status;b.setAttribute('aria-label',d.name+' · '+(owned?'Recruited · ':'Locked · ')+status)
 }
 const d=COURT[selected],owned=profile.owned.includes(d.id),rank=rankOf(d.id),n=profile.shards[d.id]||0;
 const arena=owned?nextArena():selected;
 byId('count').textContent=profile.owned.length+' / 6 recruited';
 byId('pass').textContent=profile.pass?'Pass active':'Court Pass';
 byId('origin').textContent='◆  '+mapNames[selected]+'  ◆';
 byId('role').textContent=d.role+'  ·  '+(owned?'Recruited':'Rival');
 byId('name').textContent=d.name;
 byId('level').innerHTML=owned?'<span class="pips"><b>'+'★'.repeat(rank)+'<i>'+'☆'.repeat(3-rank)+'</i></b></span> '+(rank===3?'Max rank':n+' / '+(rank===2?30:10)+' shards'):'Stage '+d.unlock+' · '+mapNames[selected];
 byId('full').src=media['p-'+d.id];
 byId('kit').innerHTML=skill(0,'Attack',d.basic)+skill(1,'Passive',d.passive)+skill(2,d.ult,d.description);
 byId('stage').innerHTML=owned?'Next rival &nbsp; <b>'+COURT[arena].name+'</b> · '+mapNames[arena]:'Defeat her alongside <b>'+nameOf(profile.active).name+'</b> to recruit her.';
 document.documentElement.style.setProperty('--accent',d.color);
 byId('enter').textContent=owned?'Deploy  ›':'Challenge  ›';
 byId('enter').onclick=()=>launch(profile.active,arena,false);
 byId('practice').onclick=()=>launch(d.id,0,true);
 if(fromCourt)byId('storage').innerHTML='<a style="color:var(--gold)" href="Gatewarden.html">Return to Gatewarden</a>';
}
function help(){
 popup('Field guide','Lead the defence',
 '<p>This playtest starts after Crow Hill. The Warlord Queen has joined your court. Select her, then <b>Deploy</b> to face the next rival, or pick any rival and <b>Challenge</b> her.</p>'+
 '<p>Drag left or right to move the King. His bow fires automatically. <b>Tap a foe</b> to focus on it. Tap again to clear. Protect both the King and the wall through three waves.</p>'+
 '<p><b>Royal Barrage</b> hits up to seven enemies. <b>Castle Shield</b> protects the wall for 4.5 seconds. Tap the middle portrait at 100% to use your companion’s ultimate. A fallen companion returns after 20 seconds.</p>'+
 '<p>Use ← → or A and D to move, 1 / 2 / 3 for abilities and Esc to pause. Practice always uses Crow Hill at rank 1 and saves no rewards.</p>'+
 '<p>Each victory recruits the defeated rival and earns shards for the deployed queen. This playtest uses a separate browser save. It cannot change your main campaign.</p>',[['Return to court'],['Reset playtest…',resetAsk]])
}
function resetAsk(){
 popup('Playtest save','Reset progress?','<p>Clear your playtest recruits, shards and pass setting. The Warlord Queen '+(fromCourt?'and your original campaign recruits ':'')+'will remain available.</p>',[['Reset playtest',()=>{profile=baseSave();importCourt();selected=0;save();showRoster()}],['Cancel']])
}
function pass(){
 popup('Simulated offer · No charge','Court Pass',
 '<p>Try a proposed <b>US$4.99 monthly pass</b> by switching on its benefits for this playtest. No checkout, billing or automatic renewal.</p><div class="prize">Free &nbsp; · &nbsp; 5 shards per victory<br>Pass &nbsp; · &nbsp; 10 shards per victory</div>'+
 '<p>Shards go to your deployed queen. She gains 10% basic attack damage at 10 shards and 20% total at 30. Turning the pass off keeps every rank.</p>'+
 '<p>Every 250 gold automatically adds 5 shards for the deployed companion. Gold and shard rewards stop at maximum rank. Practice gives no rewards.</p><p>Banked gold &nbsp; <b>'+profile.gold+' / 250</b> &nbsp; · &nbsp; Wins &nbsp; <b>'+profile.wins+'</b></p>',
 [[profile.pass?'Turn off test pass':'Try pass for free',()=>{profile.pass=!profile.pass;save();showRoster()}],['Back']])
}
let ready=false;
function launch(id,arena,practice){
 if(!ready){popup('Artwork','Loading the court','<p>Wait until the artwork is ready and try again.</p>',[['Close']]);return}
 let d=nameOf(id);const a=COURT[arena];
 document.documentElement.style.setProperty('--accent',d.color);
 try{const AC=window.AudioContext||window.webkitAudioContext;if(AC){audioContext??=new AC();audioContext.resume().catch(()=>{})}}catch{}
 run=createRun(id,arena,practice,practice?1:rankOf(id));
 display.hidden=true;battle.hidden=false;window.scrollTo(0,0);keys.clear();cursor=null;
 byId('face').src=media['p-'+id];byId('ult').querySelector('strong').textContent=d.ult;byId('location').textContent=mapNames[arena];
 paint();
 popup(practice?'Practice · No rewards':'Recruitment battle',a.name,
 '<p>Hold <b>'+mapNames[arena]+'</b> for three waves with '+d.name+'. Drag to aim the King’s automatic bow. Tap a foe to focus fire.</p><div class="prize"><b>'+d.ult+'</b> · Tap the centre portrait at 100%.<br>'+d.description+'</div><p>'+['Clear the Warlord’s reinforcements before they reach the gate.','Focus on the Countess before she drains the King’s health.','Time Castle Shield to block the Pirate Queen’s cannonballs.','Use Royal Barrage when the Empress slows your bow.','Clear troops while the Usurper shields herself.','Move out of the Succubus’s pink lane before the timer expires.'][arena]+'</p>',
 [['Begin battle',resume],['Return to court',leave]])
}
function leave(){playing=false;run=null;keys.clear();battle.hidden=true;display.hidden=false;showRoster();window.scrollTo(0,0)}
function resume(){if(!run||run.ended)return;last=performance.now();playing=true;keys.clear();cursor=null}
function pause(){
 if(!playing)return;
 playing=false;let g=run,d=nameOf(g.q.id);
 popup('Wave '+g.lastWave+' of 3','Battle paused','<p><b>'+d.ult+'</b> · '+d.description+'</p><p>Move with a drag or the arrow keys. Tap an enemy to focus fire. Use the outer powers for damage and wall protection.</p>',
 [['Resume',resume],['Retry battle',()=>launch(g.q.id,g.arena,g.practice)],['Leave for court',leave]]);
 escapeAction=()=>{closePopup();resume()}
}
function finish(){
 const g=run;playing=false;sfx(g.win?'won':'lost');
 let rival=COURT[g.arena],id=g.q.id,d=nameOf(id),won=g.win&&!g.practice,joined=won&&!profile.owned.includes(rival.id);
 let summary='';
 if(won){
   if(joined)profile.owned.push(rival.id);
   profile.wins++;let rank=rankOf(id),previous=profile.shards[id]||0;
   if(rank<3){
    profile.gold+=g.gold;const extra=Math.floor(profile.gold/250)*5;profile.gold%=250;
    let change=Math.min(30-previous,(profile.pass?10:5)+extra);
    profile.shards[id]=previous+change;
    summary='<div class="prize">+'+change+' '+d.short+' shards'+(extra?' · includes gold bonus':'')+'<br>'+(rankOf(id)>rank?'Rank '+rankOf(id)+' reached!':profile.shards[id]+' / '+(rank===1?10:30)+' toward next rank')+' · '+profile.gold+' / 250 gold</div>';
   }else summary='<p>'+d.name+' has reached maximum rank.</p>';
   save();
 }
 let recap='<div class="stat"><div><b>'+g.kills+'</b>Defeated</div><div><b>'+g.ultUses+'</b>Ultimates</div><div><b>'+g.gold+'</b>Gold found</div></div>';
 let message=joined?rival.name+' has sworn allegiance. She is yours to deploy in future battles.':g.win?'You held the wall against '+rival.name+'.':g.wall<=0?'The wall fell. Keep the King moving and shield the gate when enemies gather.':'The King fell. Focus archers early to protect him.';
 let options=[];
 if(joined)options.push(['View '+rival.short,()=>{selected=g.arena;profile.active=rival.id;save();leave()}]);
 if(!g.win||g.practice)options.push(['Retry',()=>launch(id,g.arena,g.practice)]);
 options.push(['Return to court',leave]);
 popup(g.practice?'Practice · No rewards':mapNames[g.arena],joined?'Queen recruited':g.win?'Victory':'Defeat','<p>'+message+'</p>'+recap+summary,options)
}
function paint(){
 const g=run;drawFrame(g);
 byId('wave').textContent=(g.practice?'Practice · ':'')+'Wave '+(g.lastWave||1)+' / 3';
 byId('money').textContent=g.gold;
 for(const id of buttons){
   const b=byId(id),u=id==='ult',cd=u?g.down:g[id];
   const status=cd>0?Math.ceil(cd)+'s':u&&g.charge<100?Math.floor(g.charge)+'%':'Ready';
   b.classList.toggle('ready',status==='Ready');b.disabled=status!=='Ready';
   const label=b.querySelector('small');if(label.textContent!==status)label.textContent=status;
   if(u)b.querySelector('i').style.width=g.charge+'%';
 }
}
let carry=0;
function tick(now){
 if(playing&&run){
  const g=run;carry+=Math.min(.12,Math.max(0,(now-last)/1000));last=now;
  const dir=Number(keys.has('ArrowRight')||keys.has('d'))-Number(keys.has('ArrowLeft')||keys.has('a'));
  while(carry>=1/60&&!g.ended){if(dir)g.drive=clampTo(g.hero.x+dir*9,25,375);stepRun(g,1/60);carry-=1/60}
  paint();if(g.ended){carry=0;finish()}
 }
 requestAnimationFrame(tick)
}
function point(event){
 let r=canvas.getBoundingClientRect();return {x:clampTo((event.clientX-r.left)*400/r.width,21,379),y:(event.clientY-r.top)*500/r.height}
}
canvas.onpointerdown=e=>{
 if(!playing||cursor)return;
 canvas.setPointerCapture(e.pointerId);cursor={...point(e),id:e.pointerId,drag:false}
};
canvas.onpointermove=e=>{
 if(!playing||cursor?.id!==e.pointerId)return;
 let p=point(e);if(cursor.drag||Math.abs(p.x-cursor.x)>5){cursor.drag=true;run.drive=p.x}
};
canvas.onpointercancel=()=>cursor=null;
canvas.onpointerup=e=>{
 if(!playing||cursor?.id!==e.pointerId)return;
 const p=point(e);
 if(!cursor.drag){
   let target=run.enemies.filter(f=>!f.dead&&!f.charm&&Math.abs(f.x-p.x)<(f.boss?35:23)&&p.y>f.y-(f.boss?85:55)&&p.y<f.y+12).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0];
   run.focus=target&&target!==run.focus?target:null;run.drive=target?target.x:p.x;
 }
 cursor=null;
};
window.addEventListener('keydown',e=>{
 const k=e.key.length===1?e.key.toLowerCase():e.key;
 if(k==='Escape'&&!e.repeat){if(playing)pause();else escapeAction?.();return}
 if(!playing)return;
 if(['ArrowLeft','ArrowRight','a','d'].includes(k)){keys.add(k);e.preventDefault()}
 if(['1','2','3'].includes(k)&&!e.repeat)cast(run,buttons[Number(k)-1]);
});
window.addEventListener('keyup',e=>keys.delete(e.key.length===1?e.key.toLowerCase():e.key));
window.addEventListener('blur',pause);document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
for(const k of buttons)byId(k).onclick=()=>{if(playing)cast(run,k)};
byId('pause').onclick=pause;byId('help').onclick=help;byId('pass').onclick=pass;
document.documentElement.style.setProperty('--room','url("'+media.room+'")');
byId('coins').src=media.gold;
for(const [i,d] of COURT.entries()){
 let b=document.createElement('button');b.style.setProperty('--tone',d.color+'99');
 b.innerHTML='<img class="head" alt=""><span><strong>'+d.short+'</strong><small></small></span>';
 b.querySelector('img').src=media['p-'+d.id];b.onclick=()=>{
   selected=i;if(profile.owned.includes(d.id)){profile.active=d.id;save()}showRoster()
 };byId('roster').append(b)
}
showRoster();loading.then(()=>{ready=true;requestAnimationFrame(tick)}).catch(n=>popup('Missing artwork','Cannot start the battle','<p>Extract the complete game folder and keep the assets and compact directories beside this page. Missing image: '+n+'.</p>',[['Close']]))

