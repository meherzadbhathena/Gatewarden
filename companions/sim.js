const clampTo=(x,a,b)=>Math.min(b,Math.max(a,x));
const mapNames=['Crow Hill','Broken Bridge','Raven Gate',"Usurper’s Camp",'The Stolen Throne','Moonlit Ruins'];
const nameOf=id=>COURT.find(d=>d.id===id);
const NEUTRAL='#ffe499', KING='#ffffce', FRIEND='#86fad3';
function createRun(id,arena,practice,rank){
 const q=makeQueen(id),hero={x:200,y:428,hp:100,max:100,cd:0,dx:0,moving:false,anim:0};
 const g={q,hero,rank,practice,arena,time:0,enemies:[],guards:[],shots:[],fx:[],coins:[],focus:null,gold:0,kills:0,ultUses:0,guardKills:0,queenDamage:0,healing:0,wall:100,down:0,charge:65,volley:0,repair:0,shield:0,drive:200,lastWave:0,toast:'',toastTimer:0,ended:false};
 let serial=0;
 g.flash=(s,t=1.8)=>{g.toast=s;g.toastTimer=t};
 g.text=(x,y,txt,color)=>g.fx.push({x,y,txt,color,life:.87,ttl:.87});
 g.pulse=(x,y,radius,color,kind)=>g.fx.push({x,y,radius,color,kind,life:.51,ttl:.51});
 g.heal=n=>{let a=Math.min(n,hero.max-hero.hp);if(a>0){hero.hp+=a;g.healing+=a;g.text(hero.x,hero.y-55,'+'+Math.ceil(a),FRIEND)}};
 g.spawnGuard=(x,seconds)=>g.guards.push({x,y:373,cd:0,life:seconds});
 g.earn=n=>{g.gold+=n};
 g.collectAll=()=>{let n=0;for(const c of g.coins)n+=c.v;g.earn(n);g.coins=[];return n};
 g.hit=(e,n,color)=>{
   if(!e||e.dead||n<=0)return;
   if(e.aegis>0)n*=.5;
   if(color!==KING)g.queenDamage+=Math.min(e.hp,n);
   e.hp-=n;e.flash=.085;
   if(e.hp>0)return;
   e.dead=true;g.kills++;
   g.coins.push({x:e.x,y:e.y-8,v:e.boss?25:3,t:g.time});
   g.charge=Math.min(100,g.charge+1.3);
   if(g.focus===e)g.focus=null;
   g.pulse(e.x,e.y-20,e.boss?62:20,color||NEUTRAL,'fall');
   if(!g.down)queenKill(g,e);
 };
 g.bolt=(x,y,e,color,damage,kind)=>{if(!e||e.dead)return;g.shots.push({x,y,e,color,damage,kind,foe:false,v:kind==='arrow'?610:425})};
 g.spawn=(type,x,y=13)=>{
   const boss=type==='boss',elite=COURT[arena];
   let [hp,v]=boss?[390+arena*12,19]:type==='archer'?[55,30]:type==='runner'?[41,47]:[68,29];
   g.enemies.push({id:++serial,boss,type,art:boss?elite.id:type,x,y,hp,max:hp,v,dead:false,slow:0,freeze:0,charm:0,cd:1,cast:4.2,flash:0,attack:0,aegis:0});
 };
 g.queue=[];
 for(let i=0;i<36;i++){
   const w=Math.floor(i/12),j=i%12;
   const x=[67,283,181,328,110,239,45,296,154,355,98,224][(j+5*w)%12];
   g.queue.push({at:w*15+j*.91,x,type:(j===4||j===9)?'archer':(j===2||j===6||j===11)?'runner':'grunt'});
 }
 g.queue.push({at:32.4,x:200,type:'boss'});g.queue.sort((a,b)=>a.at-b.at);
 return g;
}
function cast(g,k){
 if(g.ended)return;
 if(k==='ult'){
   if(g.down>0||g.charge<100)return;
   if(queenUlt(g)===false){g.flash('Wait for a target');return}
   g.charge=0;g.ultUses++;g.flash(nameOf(g.q.id).ult);sfx('ult');
 }else if(k==='volley'&&g.volley<=0){
   const targets=g.enemies.filter(e=>!e.dead&&!e.charm&&e.y>10).sort((a,b)=>b.y-a.y).slice(0,7);
   if(!targets.length){g.flash('Wait for a target');return}
   for(let e of targets)g.bolt(g.hero.x,g.hero.y-42,e,KING,37,'barrage');
   g.volley=15;g.flash('Royal Barrage');sfx('volley');
 }else if(k==='repair'&&g.repair<=0){
   g.shield=4.5;g.repair=21;g.flash('Castle Shield');g.pulse(200,398,188,'#82e3ff','shield');sfx('shield');
 }
}
function bossSkill(g,e){
 const c=COURT[g.arena].color;
 switch(g.arena){
 case 0:
   for(let x of [95,300])g.spawn('runner',x,e.y*.6);
   g.flash('Rally flags · reinforcements');break;
 case 1:
   g.hero.hp-=7;e.hp=Math.min(e.max,e.hp+22);g.text(e.x,e.y-80,'+22',c);
   g.flash('Blood drain · ruler −7');break;
 case 2: g.shots.push({x:e.x,y:e.y-30,foe:true,color:'#ffaf65',e:{x:e.x,y:414},damage:16,wall:true,v:135,kind:'cannon'});g.flash('Cannon shot · shield the gate');break;
 case 3: g.frost=2.4;g.flash('Frost nova · bow slowed');break;
 case 4: e.aegis=2.5;g.flash('Royal Aegis · half damage');break;
 case 5: g.drain={x:g.hero.x,t:2.3};g.flash('Dodge the pink lane',1.3);break;
 }
 e.attack=.56;g.pulse(e.x,e.y-30,52,c,'cast');e.cast=6;
}
function stepRun(g,dt){
 if(g.ended)return;
 const {hero:h,q}=g;
 g.time+=dt;
 for(let key of ['toastTimer','repair','volley','shield','down','frost'])if(g[key]>0)g[key]=Math.max(0,g[key]-dt);
 if(g.drain&&(g.drain.t-=dt)<=0){if(Math.abs(h.x-g.drain.x)<54){h.hp-=18;g.text(h.x,350,'−18','#ffa594')}g.drain=null}
 if(!g.down&&q.hp<=0){q.hp=100;g.pulse(q.x,q.y,40,FRIEND,'heal');g.flash('Companion returns in 20s');g.down=20}
 let wave=Math.min(3,Math.floor(g.time/15)+1);
 if(wave!==g.lastWave){
  if(g.lastWave)g.collectAll();
  g.lastWave=wave;g.flash(wave===3?COURT[g.arena].name+' approaches':'Wave '+wave+' of 3');
 }
 while(g.queue.length&&g.queue[0].at<=g.time){const a=g.queue.shift();g.spawn(a.type,a.x,24)}
 let dx=clampTo(g.drive-h.x,-295*dt,295*dt);h.x+=dx;h.moving=Math.abs(dx)>.15;if(h.moving){h.anim+=dt;h.dx=dx}
 h.cd-=dt;
 if(h.cd<=0){
   let enemy=g.focus&&!g.focus.dead&&!g.focus.charm&&Math.abs(g.focus.x-h.x)<90+(395-g.focus.y)*.37?g.focus:g.enemies.filter(e=>!e.dead&&!e.charm&&Math.abs(e.x-h.x)<47+(395-e.y)*.19).sort((a,b)=>b.y-a.y)[0];
   if(enemy&&Math.abs(enemy.x-h.x)<90+(395-enemy.y)*.37){
     g.bolt(h.x,h.y-44,enemy,KING,20,'arrow');h.cd=g.frost>0?.89:.54;
   }
 }
 for(let e of g.enemies){
  if(e.dead)continue;
  for(let k of ['slow','freeze','charm','flash','attack','aegis'])e[k]=Math.max(0,e[k]-dt);
  if(e.freeze>0)continue;
  const t=dt*(e.slow>0?.5:1);
  e.cd-=t;
  if(e.charm>0){
    let enemy=g.enemies.filter(a=>!a.dead&&a!==e&&!a.charm).sort((a,b)=>Math.hypot(a.x-e.x,a.y-e.y)-Math.hypot(b.x-e.x,b.y-e.y))[0];
    if(enemy&&e.cd<=0){g.bolt(e.x,e.y-25,enemy,'#f89dff',11,'heart');e.cd=1.05;e.attack=.48}
    continue;
  }
  if(e.boss&&e.y>68&&(e.cast-=t)<=0)bossSkill(g,e);
  const ranged=e.type==='archer',line=ranged?255:e.boss?367:391;
  if(e.y<line){e.y=Math.min(line,e.y+e.v*t);continue}
  if(e.cd>0)continue;
  e.attack=.52;
  const near=!g.down&&Math.hypot(e.x-q.x,e.y-q.y)<61;
  if(ranged){let target=(!g.down&&e.id%2===1)?q:h;
    g.shots.push({x:e.x,y:e.y-30,foe:true,color:'#ff966f',damage:8,e:target,v:132,kind:'hostile'});
  }else if(near){q.hp-=e.boss?16:7;g.text(q.x,q.y-54,e.boss?'−16':'−7','#ff9988')}
  else if(!g.shield){g.wall-=e.boss?13:5;g.pulse(e.x,398,18,'#ff9067','smash')}
  e.cd=ranged?2.6:e.boss?1.65:1.55;
 }
 if(!g.down){g.charge=Math.min(100,g.charge+dt*3.6);queenStep(g,dt)}
 for(let s of g.guards){
  s.life-=dt;s.cd-=dt;
  let a=g.enemies.filter(e=>!e.dead&&!e.charm&&Math.abs(e.x-s.x)<92&&e.y>136).sort((a,b)=>b.y-a.y)[0];
  if(a&&s.cd<=0){s.cd=.94;g.bolt(s.x,s.y-32,a,FRIEND,!g.down&&q.id==='boss'?13.8:12,'spear')}
 }
 g.guards=g.guards.filter(s=>s.life>0);
 for(let b of g.shots){
  if(b.e.dead){b.done=true;continue}
  const tx=b.e.x,ty=b.e.y-(b.wall?16:b.e.boss?41:24),l=Math.hypot(tx-b.x,ty-b.y);
  b.a=Math.atan2(ty-b.y,tx-b.x);
  if(l<b.v*dt+1){
    if(!b.foe)g.hit(b.e,b.damage,b.color);
    else if(b.wall){if(!g.shield)g.wall-=b.damage}
    else if(b.e!==q||!g.down){b.e.hp-=b.damage;g.text(tx,ty-20,'−'+b.damage,'#ffaf91')}
    g.pulse(tx,ty,b.wall?30:8,b.color,'hit');b.done=true;
  }else{b.x+=Math.cos(b.a)*dt*b.v;b.y+=Math.sin(b.a)*dt*b.v}
 }
 g.shots=g.shots.filter(b=>!b.done);
 g.enemies=g.enemies.filter(e=>!e.dead);
 g.fx=g.fx.filter(f=>(f.life-=dt)>0);
 if(g.wall<=0||h.hp<=0){g.ended=true;g.win=false}
 else if(!g.queue.length&&!g.enemies.length&&!g.shots.some(b=>b.foe)){g.collectAll();g.ended=true;g.win=true}
}

