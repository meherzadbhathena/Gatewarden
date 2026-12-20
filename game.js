var O=1080,k={dmg:22,rate:1.7,arrowSpeed:1750,spreadDeg:7,coneDeg:45},A=.5,j={grunt:{name:`Bandit Belle`,tex:`en_grunt`,hp:34,speed:85,dps:6,gold:1,xp:1,r:36,hitY:110,cost:1},runner:{name:`Rogue`,tex:`en_runner`,hp:20,speed:150,dps:5,gold:1,xp:1,r:34,hitY:110,cost:1},archer:{name:`Huntress`,tex:`en_archer`,hp:44,speed:75,dps:0,gold:2,xp:2,r:36,hitY:110,cost:2,ranged:{stop:430,dmg:9,cd:2.4}},seductress:{name:`Seductress`,tex:`en_seductress`,hp:46,speed:80,dps:0,gold:3,xp:3,r:36,hitY:110,cost:3,charm:{stop:540,cd:4.4}},siren:{name:`Siren`,tex:`en_siren`,hp:80,speed:62,dps:0,gold:4,xp:4,r:36,hitY:110,cost:4,song:{stop:760,prepare:.8,sing:3.6,recover:.8,rest:1.1,interrupted:1,pulse:.65}},brute:{name:`Amazon`,tex:`en_brute`,hp:160,speed:50,dps:16,gold:3,xp:3,r:46,hitY:133,cost:4,armor:4},boss:{name:`Warlord Queen`,tex:`en_boss`,hp:1800,speed:34,dps:28,gold:60,xp:20,r:90,hitY:207,cost:0,boss:!0},dancer:{name:`Veil Dancer`,tex:`en_dancer`,hp:40,speed:95,dps:7,gold:2,xp:2,r:36,hitY:110,cost:2,dodge:.35,weave:90},enchantress:{name:`Enchantress`,tex:`en_enchantress`,hp:60,speed:70,dps:0,gold:3,xp:3,r:36,hitY:110,cost:3,shield:{stop:600,cd:4,radius:300,share:.5,max:3}},icewitch:{name:`Ice Witch`,tex:`en_icewitch`,hp:55,speed:70,dps:0,gold:3,xp:3,r:36,hitY:110,cost:3,freeze:{stop:560,cd:6,secs:3.5}},burglar:{name:`Cat Burglar`,tex:`en_burglar`,hp:30,speed:135,dps:0,gold:4,xp:2,r:34,hitY:110,cost:2,steal:.15},temptress:{name:`Temptress`,tex:`en_temptress`,hp:70,speed:70,dps:0,gold:4,xp:4,r:36,hitY:110,cost:4,lure:{stop:520,cd:3}},cupid:{name:`Lady Cupid`,tex:`en_cupid`,hp:45,speed:80,dps:0,gold:3,xp:3,r:36,hitY:110,cost:3,love:{stop:480,cd:6,secs:5,dmg:5}},fatale:{name:`Femme Fatale`,tex:`en_fatale`,hp:40,speed:110,dps:9,gold:3,xp:3,r:36,hitY:110,cost:3,knockout:!0},whip:{name:`Whip Mistress`,tex:`en_whip`,hp:90,speed:70,dps:12,gold:4,xp:4,r:36,hitY:110,cost:4,yank:{cd:9}},vampire:{name:`Vampire Countess`,tex:`en_vampire`,hp:1900,speed:30,dps:30,gold:80,xp:25,r:90,hitY:207,cost:0,boss:!0,drain:3,bats:{cd:7,n:3}},pirate:{name:`Pirate Queen`,tex:`en_pirate`,hp:1800,speed:32,dps:20,gold:90,xp:28,r:90,hitY:207,cost:0,boss:!0,cannon:{stop:640,cd:4.2,dmg:22}},empress:{name:`Ice Empress`,tex:`en_empress`,hp:1900,speed:28,dps:36,gold:120,xp:32,r:90,hitY:207,cost:0,boss:!0,nova:{cd:9,secs:2},maidens:{cd:12,n:2}},bat:{name:`Bat`,tex:`bat`,hp:14,speed:230,dps:0,gold:0,xp:0,r:26,hitY:30,cost:0,kamikaze:8,minion:!0,noIntro:!0,noTier:!0}};function M(e){return e.ranged?.stop??e.charm?.stop??e.song?.stop??e.shield?.stop??e.freeze?.stop??e.lure?.stop??e.love?.stop??e.cannon?.stop??e.bribe?.stop??e.steam?.stop??e.mug?.stop??e.command?.stop??null}var N={grunt:{title:`Bandit Belle`,color:9262372,text:`Charges your wall and bashes it with her cudgel.`},runner:{title:`The Rogue`,color:4854924,text:`Climbs the wall to attack defenders. Tap a Rogue on the wall to target her.`},archer:{title:`The Huntress`,color:3046706,text:`Fires crossbow bolts straight down. Move your ruler out of the marked lane.`},seductress:{title:`The Seductress`,color:0xc2185b,text:`Blows kisses that charm your archers. Charmed archers stop shooting.`},brute:{title:`The Amazon`,color:0xc58b2a,text:`Break her physical shield with arrows. Exposed Amazons advance and thrust faster.`},siren:{title:`The Siren`,color:35195,text:`Her song slows bow fire. Critical hits interrupt her singing!`},boss:{title:`The Warlord Queen`,color:0xb71c1c,text:`Three phases. Watch the axe wind-up and dodge the red sweep warning.`},dancer:{title:`The Veil Dancer`,color:0xc62828,text:`Twirls and weaves as she comes, dodging about a third of your arrows.`},enchantress:{title:`The Enchantress`,color:6174129,text:`Casts glowing shields on the villainesses around her. Take her out first.`},icewitch:{title:`The Ice Witch`,color:166097,text:`Freezes one of your archers solid for a few seconds.`},burglar:{title:`The Cat Burglar`,color:2503224,text:`Sneaks to the gate and steals your gold. Catch her as she flees to get it back.`},temptress:{title:`The Temptress`,color:3046706,text:`Lures an archer off your wall and walks her away. Shoot her before she escapes.`},cupid:{title:`Lady Cupid`,color:0xec407a,text:`Her love arrows make an archer turn and shoot your own wall for a while.`},fatale:{title:`The Femme Fatale`,color:1381653,text:`Slips up to the wall and kisses an archer to sleep for the rest of the wave.`},whip:{title:`The Whip Mistress`,color:0xc62828,text:`Cracks her whip and yanks your archers off the wall for good.`},vampire:{title:`The Vampire Countess`,color:4849664,text:`Drains your wall to heal herself and sends bats over the battlements.`},pirate:{title:`The Pirate Queen`,color:9247772,text:`Stands back and fires cannonballs that smash your wall.`},empress:{title:`The Ice Empress`,color:161725,text:`Frost novas freeze your archers. Wounded, she summons Ice Witches to her side.`}},P={siren:320,seductress:220,enchantress:260,temptress:240,cupid:200,icewitch:220,burglar:120};function F({stageIndex:e=0,wave:t=1,endless:n=!1}){return n?t>=16?3:t>=8?2:1:e>=8?3:e>=4?2:1}function I({stageIndex:e=0,wave:t=1,endless:n=!1}){return n?Math.min(2.2,1+(t-1)*.05):1+e*.09}var L=e=>Math.min(5.5,2.4*e),R=e=>Math.min(.25,.12*e),z=[{id:`multishot`,name:`Multishot`,icon:`ic_multishot`,max:4,color:4367861,desc:()=>`+1 arrow every volley`},{id:`rapid`,name:`Rapid Fire`,icon:`ic_rapid`,max:5,color:2541274,desc:()=>`+22% fire rate`},{id:`power`,name:`Sharp Tips`,icon:`ic_power`,max:5,color:9479342,desc:()=>`+25% arrow damage`},{id:`pierce`,name:`Piercing`,icon:`ic_pierce`,max:3,color:0xef5350,desc:()=>`Pierce +1 foe
+12% damage`},{id:`fire`,name:`Fire Arrows`,icon:`ic_fire`,max:3,color:0xff7043,desc:e=>e===0?`Hits set enemies
ablaze`:`Fire burns hotter`},{id:`frost`,name:`Frost Arrows`,icon:`ic_frost`,max:3,color:5227511,desc:e=>e===0?`Slows foes 40%.
Every 4th hit freezes`:`Stronger chill
(+10% slow)`},{id:`crit`,name:`Eagle Eye`,icon:`ic_crit`,max:4,color:0xe53935,desc:()=>`+12% chance to
crit for 2x damage`},{id:`masonry`,name:`Masonry`,icon:`ic_masonry`,max:5,color:0x9e9e9e,desc:()=>`+25% wall HP, repair
40%, +5% each wave`},{id:`ally`,name:`Call Archer`,icon:`ic_ally`,max:4,color:6732650,desc:()=>`Cover a fixed lane for 82% of your arrow damage. A patrolling guard boosts it to 120% with one pierce.`},{id:`catapult`,name:`Catapult`,icon:`ic_catapult`,max:3,color:9268835,desc:e=>e===0?`Hits groups for 3.25× arrow damage every 5.5s`:`Faster, heavier
boulders`},{id:`bomb`,name:`Blast Arrows`,icon:`ic_bomb`,max:3,color:5533306,desc:(e=0)=>`Every ${H(V(Math.min(e+1,3)))} volley fires a 180% blast. It can crit on impact and stops at the first foe, even with Phantom.`}],B={id:`feast`,name:`Royal Feast`,icon:`ic_feast`,max:99,color:0xffb74d,desc:()=>`Repair 35% of wall
and +25 gold`};function V(e){return Math.max(2,6-e)}function H(e){return e===2?`2nd`:e===3?`3rd`:`${e}th`}var U=[`grunt`,`runner`,`archer`,`seductress`,`brute`,`siren`,`dancer`,`temptress`,`enchantress`,`icewitch`,`cupid`,`burglar`,`fatale`,`whip`],ee=[{name:`Meadow Road`,waves:3,pool:[`grunt`],mult:1},{name:`Miller's Ford`,waves:3,pool:[`grunt`,`runner`],mult:1.15},{name:`Old Orchard`,waves:4,pool:[`grunt`,`runner`,`archer`,`seductress`],mult:1.32},{name:`Burnt Farmstead`,waves:4,pool:[`grunt`,`runner`,`archer`,`seductress`,`brute`],mult:1.55},{name:`Crow Hill`,waves:4,pool:[`grunt`,`runner`,`archer`,`seductress`,`brute`],mult:1.82,boss:`boss`},{name:`Misty Fen`,waves:5,pool:[`grunt`,`runner`,`archer`,`seductress`,`brute`,`siren`],mult:2.15},{name:`Wolfwood`,waves:5,pool:[`grunt`,`runner`,`archer`,`seductress`,`brute`,`siren`,`dancer`,`temptress`],mult:2.6},{name:`Broken Bridge`,waves:5,pool:[`grunt`,`runner`,`archer`,`seductress`,`brute`,`siren`,`dancer`,`temptress`,`enchantress`],mult:3.45,boss:`vampire`},{name:`Ashen Fields`,waves:5,pool:[`grunt`,`runner`,`archer`,`seductress`,`brute`,`siren`,`dancer`,`temptress`,`enchantress`,`icewitch`,`cupid`],mult:4.15},{name:`Raven Gate`,waves:6,pool:[`grunt`,`runner`,`archer`,`seductress`,`brute`,`siren`,`dancer`,`temptress`,`enchantress`,`icewitch`,`cupid`,`burglar`],mult:4.6,boss:`pirate`},{name:`Iron Pass`,waves:6,pool:U,mult:5.3},{name:`Usurper's Camp`,waves:6,pool:U,mult:5.9,boss:`empress`}],te=[{id:`dmg`,name:`Yew Bows`,icon:`ic_power`,max:10,base:40,growth:1.45,desc:`+10% arrow damage`},{id:`rate`,name:`Fletchers`,icon:`ic_rapid`,max:10,base:40,growth:1.45,desc:`+10% fire rate`},{id:`wall`,name:`Stone Walls`,icon:`ic_tower`,max:10,base:40,growth:1.45,desc:`+15% wall HP`},{id:`gold`,name:`Tax Office`,icon:`ic_coin`,max:10,base:60,growth:1.5,desc:`+10% gold earned`},{id:`start`,name:`War Chest`,icon:`ic_chest`,max:2,base:300,growth:3,desc:`+1 free upgrade card at
the start of each battle`},{id:`reroll`,name:`Royal Seer`,icon:`ic_seer`,max:3,base:150,growth:2,desc:`+1 card reroll
per battle`}];function ne(e,t){const premium=e.max>=10?1+Math.max(0,t-5)*.18:1;return Math.round(e.base*e.growth**+t*premium/5)*5}function re(e){return Math.round(4+e*3+e*e*.3)}var ie={grunt:5,runner:3,archer:2,seductress:1.4,brute:1.4,siren:.9,dancer:1.6,temptress:.7,enchantress:.8,icewitch:.8,cupid:.7,burglar:1,fatale:.8,whip:.7},ae={siren:2,seductress:3,enchantress:2,icewitch:2,temptress:1,cupid:2,burglar:3,fatale:2,whip:1};function oe({stageIndex:e=0,wave:t=1,endless:n=!1,rnd:r=Math.random}){let i,a,o,s=!1;if(n)i=[`grunt`],t>=2&&i.push(`runner`),t>=3&&i.push(`archer`),t>=4&&i.push(`seductress`),t>=5&&i.push(`brute`),t>=7&&i.push(`siren`),t>=8&&i.push(`dancer`,`temptress`),t>=9&&i.push(`enchantress`),t>=11&&i.push(`icewitch`,`cupid`),t>=12&&i.push(`burglar`),t>=13&&i.push(`fatale`,`whip`),a=10+t*6,o=1.14**(t-1),s=t%5==0&&[`boss`,`vampire`,`pirate`,`empress`][(t/5-1)%4];else{let n=ee[e];i=n.pool,a=8+e*1.5+t*(4+e*.9),o=n.mult*(.6+(t-1)*.14),s=n.boss&&t===n.waves?n.boss:!1}let c=Math.max(.32,1.15-t*.07-(n?t*.01:e*.04)),l=[],u=.5,d=0,f=i.reduce((e,t)=>e+ie[t],0);for(;d<a;){let e=r()*f,t=i[0];for(let n of i)if(e-=ie[n],e<=0){t=n;break}ae[t]&&l.filter(e=>e.type===t).length>=ae[t]&&(t=`grunt`);let n=[`grunt`,`runner`,`dancer`].includes(t)&&r()<.25?3:1;for(let e=0;e<n&&d<a;e++)l.push({type:t,t:u+e*.12}),d+=j[t].cost;u+=c*(n>1?1.8:1)*(.75+r()*.5)}if(s){let e=l[Math.floor(l.length*.4)]?.t??1;l.push({type:s,t:e}),l.sort((e,t)=>e.t-t.t)}return{list:l,hpMult:o,boss:s}}var se=`modulepreload`,ce=function(e,t){return new URL(e,t).href},le={},ue={},de=function(e){return e.pathname.endsWith(`.css`)},W=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},fe=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return new URL(e,document.baseURI)}r=o(t.map(t=>{t=ce(t,n);let r=s(t),i=de(r);return W(le,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?ue[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:se,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete ue[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(ue[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},pe={async get({key}){return {value:window.localStorage.getItem('CapacitorStorage.'+key)}},async set({key,value}){window.localStorage.setItem('CapacitorStorage.'+key,value)},async remove({key}){window.localStorage.removeItem('CapacitorStorage.'+key)}},me;(function(e){e.Heavy=`HEAVY`,e.Medium=`MEDIUM`,e.Light=`LIGHT`})(me||={});var he;(function(e){e.Success=`SUCCESS`,e.Warning=`WARNING`,e.Error=`ERROR`})(he||={});var ge={async impact({style}){if(navigator.vibrate)navigator.vibrate(style===`HEAVY`?61:style===`MEDIUM`?43:20)}},G=`#3a2415`,_e=1.14,ve=1.2,ye=[`#f6c9a0`,`#e8b58a`,`#c68c5f`,`#f3d1b5`],K=(e=3)=>`stroke="${G}" stroke-width="${e}" stroke-linejoin="round" stroke-linecap="round"`,q=(e,t,n=5)=>`<path d="${e}" fill="none" stroke="${G}" stroke-width="${n+3.4}" stroke-linecap="round" stroke-linejoin="round"/><path d="${e}" fill="none" stroke="${t}" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round"/>`,be=`<ellipse cx="50" cy="161" rx="21" ry="4.5" fill="rgba(0,0,0,0.28)"/>`,xe=`M34.5 96 Q33.5 112 37 124 Q38 140 39.5 154 L45 154 Q46 140 46.5 124 Q49.5 110 50 96 Z`,Se=`M50 96 Q50.5 110 53.5 124 Q54 140 55 154 L60.5 154 Q62 140 63 124 Q66.5 112 65.5 96 Z`,Ce=(e,t)=>`<path d="M36 ${e} L48 ${e} Q46.6 140 46 153 L48.5 159 L37 159 L39 153 Q37.5 140 36 ${e} Z" fill="${t}" ${K(2.4)}/>
  <path d="M36.4 ${e+3} L47.8 ${e+3}" stroke="rgba(255,255,255,0.25)" stroke-width="2"/>`,we=(e,t)=>`<path d="M52 ${e} L64 ${e} Q62.5 140 61 153 L63 159 L51.5 159 L54 153 Q53 140 52 ${e} Z" fill="${t}" ${K(2.4)}/>
  <path d="M52.2 ${e+3} L63.6 ${e+3}" stroke="rgba(255,255,255,0.25)" stroke-width="2"/>`,Te={1:`M37.5 57 Q50 60.5 62.5 57 Q66.5 62 64.5 69 Q60 76 57 81 Q57 85 58.5 88 L41.5 88 Q43 85 43 81 Q40 76 35.5 69 Q33.5 62 37.5 57 Z`,2:`M36.5 62.5 Q43 57.5 50 64 Q57 57.5 63.5 62.5 Q66 66 64.5 69 Q60 76 57 81 Q57 85 58.5 88 L41.5 88 Q43 85 43 81 Q40 76 35.5 69 Q34 66 36.5 62.5 Z`,3:`M36.5 63 Q43 58 50 65 Q57 58 63.5 63 Q66.2 67 64.3 70.5 Q57 74.5 50 73 Q43 74.5 35.7 70.5 Q33.8 67 36.5 63 Z`},Ee=`M43 84 L57 84 Q65 88 67 96`,De=`M37 55 Q50 50.5 63 55 Q66.5 62 64.5 69 Q60 76 57 81 Q57 85 58.5 89 L41.5 89 Q43 85 43 81 Q40 76 35.5 69 Q33.5 62 37 55 Z`;function Oe({eye:e=`#5d4037`,shade:t=`#b0789a`,lips:n=`#c2185b`,wink:r=!1,mask:i=``}){let a=(e,t)=>`<path d="M${e} 34.4 L${e+t*1.9} 32.8 M${e-+t} 33.3 L${e-t*.2} 31.6" stroke="${G}" stroke-width="1.2" stroke-linecap="round"/>`,o=r?`<path d="M51.5 34.6 Q54.5 36.6 57.5 34.6" fill="none" stroke="${G}" stroke-width="1.5" stroke-linecap="round"/>${a(57.5,1)}`:`<path d="M51.5 34.5 Q54.5 32 57.5 34.5 Q54.5 36.3 51.5 34.5 Z" fill="#fff" stroke="${G}" stroke-width="0.9"/>
       <circle cx="54.4" cy="34.4" r="1.45" fill="${e}"/><circle cx="54.9" cy="33.9" r="0.45" fill="#fff"/>${a(57.5,1)}`;return`
  <path d="M42.3 34 Q45.5 30.6 48.7 34 Q45.5 32.4 42.3 34 Z M51.3 34 Q54.5 30.6 57.7 34 Q54.5 32.4 51.3 34 Z" fill="${t}" opacity="0.75"/>
  ${i}
  <path d="M42.5 34.5 Q45.5 32 48.5 34.5 Q45.5 36.3 42.5 34.5 Z" fill="#fff" stroke="${G}" stroke-width="0.9"/>
  <circle cx="45.6" cy="34.4" r="1.45" fill="${e}"/><circle cx="46.1" cy="33.9" r="0.45" fill="#fff"/>
  ${a(42.5,-1)}
  ${o}
  <path d="M41.8 30.6 Q45.3 28.4 48.6 30.1 M51.4 30.1 Q54.7 28.4 58.2 30.6" fill="none" stroke="${G}" stroke-width="1.4" stroke-linecap="round"/>
  <path d="M50.2 36 Q51 38.2 49.6 38.6" fill="none" stroke="#c98a62" stroke-width="0.9" stroke-linecap="round"/>
  <ellipse cx="43.6" cy="38.6" rx="2.4" ry="1.3" fill="#f48fb1" opacity="0.5"/>
  <ellipse cx="56.4" cy="38.6" rx="2.4" ry="1.3" fill="#f48fb1" opacity="0.5"/>
  <path d="M46.4 40.9 Q48.3 39.5 50 40.3 Q51.8 39.4 53.8 40.6 Q50.6 43.8 46.4 40.9 Z" fill="${n}" stroke="${G}" stroke-width="0.8"/>
  <path d="M48.6 41.6 Q49.6 41.2 50.4 41.5" stroke="#fff" stroke-width="0.6" opacity="0.6"/>`}
function gwQueenBodice(svg, portrait) {
  const cx=portrait?100:50, cy=portrait?162:66, radius=portrait?44:18;
  function fit(x,y) {
    const w=Math.max(0,1-Math.pow((y-cy)/radius,2));
    return [(cx+(x-cx)*(1+.58*w*w)).toFixed(2),(y+radius*.21*w*w).toFixed(2)];
  }
  return svg.replace(/ d="([^"]+)"/g,(attr,d)=>{
    // These garments use absolute paths. Keep relative decorative embroidery in its own space.
    if(/[^MLCQTZ0-9.,+\s-]/.test(d))return attr;
    return ' d="'+d.replace(/(-?\d*\.?\d+)[ ,]+(-?\d*\.?\d+)/g,(_,x,y)=>fit(+x,+y).join(' '))+'"';
  }).replace(/cx="([.\d]+)" cy="([.\d]+)"/g,(_,x,y)=>{
    const [nx,ny]=fit(+x,+y);return 'cx="'+nx+'" cy="'+ny+'"';
  });
}
function ke(e){let t=e.tier,n=e.skin,r=e.hem?e.hem[t-1]:[128,116,106][t-1],i=e.bootTop?e.bootTop[t-1]:[127,119,111][t-1],a=e.hairLen??0,o=e.noShadow?``:be;o+=`<g transform="translate(50 0) scale(${_e} 1) translate(-50 0)">`,e.back&&(o+=e.back),o+=`<path d="M34 30 Q31 6 50 6 Q69 6 66 30 Q70 52 ${70+a} ${80+a*2} Q59 ${88+a} 50 ${81+a} Q41 ${88+a} ${30-a} ${80+a*2} Q30 52 34 30 Z" fill="${e.hair}" ${K()}/>
    <path d="M37 34 Q35 52 36 70 M63 34 Q65 52 64 70" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="1.6" stroke-linecap="round"/>`,o+=`<path d="${xe}" fill="${n}" ${K(2.4)}/><path d="${Se}" fill="${n}" ${K(2.4)}/>`,e.fishnet&&t===3&&(o+=`<path d="${xe}" fill="url(#net)" opacity="0.5"/><path d="${Se}" fill="url(#net)" opacity="0.5"/>`),o+=Ce(i,e.boot)+we(i,e.boot),e.skirtFn?o+=e.skirtFn(t,r):o+=`<path d="${Ee} Q69 ${r-6} 70 ${r} Q50 ${r+5} 30 ${r} Q31 ${r-6} 33 96 Q35 88 43 84 Z" fill="${e.skirt}" ${K()}/>
    <path d="M36 ${r-4} Q50 ${r+1} 64 ${r-4}" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="2.2"/>`,e.afterSkirt&&(o+=e.afterSkirt(t,r)),o+=`<path d="M46 43 L54 43 L55 55 Q50 57 45 55 Z" fill="${n}" ${K(2.4)}/>`,o+=`<path d="${De}" fill="${n}" ${K(2.6)}/>`,t===3&&(o+=`<path d="M50 79.2 Q50.6 80.4 50 81.2" stroke="#b97b55" stroke-width="1" fill="none"/>`);let s=e.topFn?e.topFn(t):`<path d="${Te[t]}" fill="${e.top}" ${K(2.6)}/>`;return o+=e.queenFit?gwQueenBodice(s,false):s,t===1&&!e.noSleeves&&(o+=`<ellipse cx="37.2" cy="57.5" rx="5" ry="4.2" fill="${e.sleeve||e.top}" ${K(2.2)}/><ellipse cx="62.8" cy="57.5" rx="5" ry="4.2" fill="${e.sleeve||e.top}" ${K(2.2)}/>`),o+=`<path d="M37.5 66.5 Q42 72 48 70 M62.5 66.5 Q58 72 52 70" fill="none" stroke="rgba(0,0,0,0.2)" stroke-width="1.5" stroke-linecap="round"/>`,t>=2&&!e.noCleave&&(o+=`<path d="M50 ${t===2?64.4:65.4} Q49.5 ${t===2?66.5:67.5} 50 ${t===2?68.2:69}" fill="none" stroke="rgba(0,0,0,0.3)" stroke-width="1"/>`),e.belt&&(o+=`<path d="M42.6 83.5 Q50 85.5 57.4 83.5 L59.5 88.5 Q50 91 40.5 88.5 Z" fill="${e.belt}" ${K(1.8)}/><rect x="48" y="84.8" width="4" height="4" rx="0.8" fill="#f6c431" ${K(1)}/>`),e.necklace&&(o+=e.necklace),o+=e.arms??q(`M37.5 57 Q27 72 37.5 88`,n)+q(`M62.5 57 Q70 70 70 84`,n)+`<circle cx="37.5" cy="88" r="2.8" fill="${n}" ${K(1.8)}/><circle cx="70" cy="84.5" r="2.8" fill="${n}" ${K(1.8)}/>`,e.gear&&(o+=e.gear),o+=`</g>`,o+=`<g transform="translate(50 33) scale(${ve}) translate(-50 -33)">`,o+=`<ellipse cx="50" cy="33" rx="11" ry="12.5" fill="${n}" ${K(2.6)}/>`,o+=Oe(e.face||{}),o+=e.bangs??`<path d="M39 33 Q37 19 50 19.5 Q63 19 61 33 Q59 26 52 24.5 Q46 27 41 27.5 Q39.5 30 39 33 Z" fill="${e.hair}" ${K(2.2)}/>`,e.hat&&(o+=e.hat),o+=`</g>`,e.front&&(o+=e.front),`<defs><pattern id="net" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 L3 0 M0 0 L0 3" stroke="${G}" stroke-width="0.5"/></pattern></defs>`+o}var Ae=e=>ke({tier:e,skin:ye[0],hair:`#b5532a`,hairLen:1,top:`#8d5524`,sleeve:`#f3e5c0`,skirt:`#5d4037`,boot:`#4e342e`,belt:`#3e2723`,face:{eye:`#2e7d32`,shade:`#a1887f`,lips:`#d32f2f`},topFn:e=>`<path d="${Te[e]}" fill="#8d5524" ${K(2.6)}/>
    <path d="M47 ${e===3?68:70} L53 ${e===3?72:74} M53 ${e===3?68:70} L47 ${e===3?72:74} M47 ${e===3?72:76} L53 76" stroke="#f3e5c0" stroke-width="1.2"/>`,skirtFn:(e,t)=>`<path d="${Ee} Q69 ${t-6} 70 ${t} L64 ${t-3} L60 ${t+2} L55 ${t-2} L50 ${t+3} L45 ${t-2} L40 ${t+2} L36 ${t-3} L30 ${t} Q31 ${t-6} 33 96 Q35 88 43 84 Z" fill="#5d4037" ${K()}/>`,arms:q(`M37.5 57 Q27 72 37.5 88`,ye[0])+q(`M62.5 57 Q71 68 73 80`,ye[0])+q(`M73 84 L80 48`,`#8d5524`,4.5)+`<ellipse cx="81" cy="43" rx="6" ry="8.5" fill="#9c6331" ${K(2.4)}/><circle cx="79" cy="41" r="1.1" fill="${G}"/><circle cx="83" cy="46" r="1.1" fill="${G}"/><circle cx="37.5" cy="88" r="2.8" fill="${ye[0]}" ${K(1.8)}/><circle cx="73.5" cy="81" r="3" fill="${ye[0]}" ${K(1.8)}/>`,hat:`<path d="M38.4 27 Q50 13 61.6 27 Q50 21.5 38.4 27 Z" fill="#e53935" ${K(2.2)}/><path d="M61 25 L67 28 L63 31 Z" fill="#e53935" ${K(1.8)}/>
    <circle cx="44" cy="22" r="1" fill="#fff"/><circle cx="52" cy="19.5" r="1" fill="#fff"/><circle cx="57" cy="23" r="1" fill="#fff"/>
    <circle cx="38.5" cy="40" r="1.8" fill="none" stroke="#f6c431" stroke-width="1.2"/><circle cx="61.5" cy="40" r="1.8" fill="none" stroke="#f6c431" stroke-width="1.2"/>`}),je=e=>ke({tier:e,skin:ye[3],hair:`#263238`,top:`#37474f`,boot:`#212121`,belt:`#6a1b9a`,hem:[114,106,100],bootTop:[118,111,104],face:{eye:`#7b1fa2`,shade:`#6a1b9a`,lips:`#8e244d`,mask:`<path d="M40.3 33.2 Q45.5 29 50 32.5 Q54.5 29 59.7 33.2 Q58.3 37.6 54.6 36.8 Q50 34.6 45.4 36.8 Q41.7 37.6 40.3 33.2 Z" fill="#4a148c" stroke="${G}" stroke-width="1.2"/>`},back:`<path d="M58 16 Q80 18 76 44 Q74 60 82 70 Q68 64 68 46 Q68 26 56 22 Z" fill="#263238" ${K(2.4)}/>
    <path d="M26 86 L62 54 L74 52 L66 64 L30 92 Z" fill="#263238" ${K(2.2)}/>`,skirtFn:(e,t)=>`<path d="${Ee} L64.5 ${t} L52.5 ${t} L50 ${t-9} L47.5 ${t} L35.5 ${t} L33 96 Q35 88 43 84 Z" fill="#37474f" ${K()}/>`,arms:q(`M37.5 57 Q31 71 31.5 84`,ye[3])+q(`M62.5 57 Q69 71 68.5 84`,ye[3])+`<path d="M29.8 84 L33.2 84 L31.5 66 Z" fill="#cfd8dc" ${K(1.8)}/><path d="M28.5 84 L34.5 84" ${K(2.4)}/><path d="M66.8 84 L70.2 84 L68.5 66 Z" fill="#cfd8dc" ${K(1.8)}/><path d="M65.5 84 L71.5 84" ${K(2.4)}/><circle cx="31.5" cy="86" r="2.8" fill="${ye[3]}" ${K(1.8)}/><circle cx="68.5" cy="86" r="2.8" fill="${ye[3]}" ${K(1.8)}/>`,fishnet:!0,bangs:`<path d="M39 33 Q36.5 18 50 18.5 Q62 18 61 30 Q57 23 49 24 Q43 26 39 33 Z" fill="#263238" ${K(2.2)}/>`}),Me=e=>ke({tier:e,skin:ye[1],hair:`#f2c14e`,hairLen:2,top:`#2e7d32`,skirt:`#795548`,boot:`#6d4c41`,belt:`#4e342e`,face:{eye:`#1565c0`,shade:`#7cb342`,lips:`#d84315`},back:`<rect x="24" y="44" width="9" height="36" rx="3" fill="#6d4c41" ${K(2.2)} transform="rotate(-20 28 62)"/>
    <path d="M27 44 L29 34 L31 44 M33 46 L36 36 L37 47" fill="#eceff1" ${K(1.6)}/>`,afterSkirt:(e,t)=>`<path d="M34 ${t-2} L34 ${t+5} M39 ${t} L39 ${t+6} M44 ${t+1} L44 ${t+7} M50 ${t+2} L50 ${t+8} M56 ${t+1} L56 ${t+7} M61 ${t} L61 ${t+6} M66 ${t-2} L66 ${t+5}" stroke="#795548" stroke-width="1.6"/>`,arms:q(`M37.5 57 Q27 72 37.5 88`,ye[1])+q(`M62.5 57 Q71 70 76 80`,ye[1])+`<path d="M77 40 Q95 80 77 120" fill="none" stroke="${G}" stroke-width="6.5" stroke-linecap="round"/><path d="M77 40 Q95 80 77 120" fill="none" stroke="#a0683a" stroke-width="3.6" stroke-linecap="round"/><path d="M77 40 L77 120" stroke="#f7f2e2" stroke-width="1"/><circle cx="37.5" cy="88" r="2.8" fill="${ye[1]}" ${K(1.8)}/><circle cx="78" cy="80" r="3" fill="${ye[1]}" ${K(1.8)}/>`,hat:`<path d="M60 22 Q70 8 66 2 Q62 12 58 20 Z" fill="#e53935" ${K(1.6)}/><path d="M38 45 Q34 60 38 74" fill="none" stroke="#f2c14e" stroke-width="5" stroke-linecap="round"/><path d="M38 45 Q34 60 38 74" fill="none" stroke="${G}" stroke-width="1" stroke-dasharray="2 3"/>`}),Ne=e=>ke({tier:e,skin:ye[2],hair:`#3e2723`,hairLen:1,boot:`#c58b2a`,noSleeves:!0,face:{eye:`#4e342e`,shade:`#8d6e63`,lips:`#b71c1c`},topFn:e=>`<path d="${Te[e]}" fill="#c58b2a" ${K(2.6)}/>
    <path d="${Te[e]}" fill="none" stroke="#ffe08a" stroke-width="1.2" transform="translate(0 1.5) scale(1 0.985)" opacity="0.6"/>
    ${e===1?`<path d="M44 74 L56 74 M45 79 L55 79 M50 70 L50 84" stroke="#8a5a12" stroke-width="1.3"/><ellipse cx="37" cy="57" rx="6.5" ry="4.5" fill="#c58b2a" ${K(2.2)}/><ellipse cx="63" cy="57" rx="6.5" ry="4.5" fill="#c58b2a" ${K(2.2)}/>`:``}`,skirtFn:(e,t)=>{let n=``;for(let e=0;e<7;e++){let r=32+e*5.2;n+=`<path d="M${r+1} 86 L${r+5.5} 86 L${r+5} ${t} L${r+.5} ${t} Z" fill="${e%2?`#8d6e63`:`#a1887f`}" ${K(1.6)}/>`}return n+`<path d="M42.5 83 L57.5 83 Q64 86 66 91 L34 91 Q36 86 42.5 83 Z" fill="#c58b2a" ${K(2)}/>`},arms:q(`M37.5 57 Q28 71 26 86`,ye[2],5.6)+q(`M62.5 57 Q71 70 72 84`,ye[2],5.6)+q(`M72 150 L72 22`,`#8d5524`,3.4)+`<path d="M72 6 L76.5 22 L67.5 22 Z" fill="#cfd8dc" ${K(2)}/><circle cx="72" cy="84" r="3" fill="${ye[2]}" ${K(1.8)}/>`,gear:`<circle cx="25" cy="92" r="16" fill="#c58b2a" ${K(2.8)}/><circle cx="25" cy="92" r="12.5" fill="none" stroke="#8a5a12" stroke-width="1.6"/>
    <path d="M25 83 L27.5 89.5 L34 90 L29 94 L30.5 100.5 L25 97 L19.5 100.5 L21 94 L16 90 L22.5 89.5 Z" fill="#ffe08a" ${K(1.2)}/>`,hat:`<path d="M38.6 30 Q38 16 50 16 Q62 16 61.4 30 L57 30 Q56 22 50 22 Q44 22 43 30 Z" fill="#c58b2a" ${K(2.2)}/>
    <path d="M40 18 Q50 -4 60 18 Q50 10 40 18 Z" fill="#e53935" ${K(2)}/>`,bangs:``}),Pe=e=>{let t=[132,116,101][e-1],n=ye[3];return ke({tier:e,skin:n,hair:`#5a1036`,hairLen:3,boot:`#1a1a1a`,noSleeves:!0,bootTop:[150,148,146],face:{eye:`#6a1b9a`,shade:`#ad1457`,lips:`#b0003a`,wink:!0},topFn:e=>`<path d="${Te[e===1?2:e]}" fill="#c2185b" ${K(2.6)}/>
      ${e===1?`<path d="M40 61 L41 54 M60 61 L59 54" stroke="#c2185b" stroke-width="2.2"/>`:``}`,skirtFn:()=>`<path d="${Ee} Q64 125 67 153 Q50 157 33 153 Q36 125 33 96 Q35 88 43 84 Z" fill="#c2185b" ${K()}/>
      <path d="M45 90 Q44 125 42 152 M55 92 Q57 120 60 150" fill="none" stroke="#880e4f" stroke-width="1.6"/>
      <clipPath id="slit"><path d="M52.5 ${t} L68 ${t+6} L68 162 L54 162 Z"/></clipPath>
      <g clip-path="url(#slit)"><path d="${Se}" fill="${n}" ${K(2.4)}/>${we(148,`#1a1a1a`)}</g>
      <path d="M52.5 ${t} Q53.5 ${(t+154)/2} 54 154" fill="none" ${K(2)}/>`,necklace:`<path d="M45.6 48 Q50 50.5 54.4 48" fill="none" stroke="#1a1a1a" stroke-width="2.2"/><circle cx="50" cy="50.6" r="1.4" fill="#e91e63" ${K(.8)}/>`,arms:q(`M37.5 57 Q27 72 37.5 88`,n)+q(`M31.8 71 Q30.5 80 37.5 88`,`#1a1a1a`,5)+q(`M62.5 57 Q73 62 64 47`,n)+q(`M68.5 58 Q69.5 52 64 47`,`#1a1a1a`,5)+`<circle cx="37.5" cy="88" r="2.8" fill="#1a1a1a" ${K(1.8)}/><circle cx="63.5" cy="46.5" r="2.8" fill="#1a1a1a" ${K(1.8)}/>
       <path d="M70 41 Q70 37.5 73 38.5 Q76 37.5 76 41 Q76 44 73 46.5 Q70 44 70 41 Z" fill="#ff4081" ${K(1.2)}/>`,hat:`<path d="M38.5 24 Q41 20 44 23 Q47 20 49 24 Q47 28 43.8 30 Q40.5 28 38.5 24 Z" fill="#ff4081" ${K(1.2)}/>`,bangs:`<path d="M39 34 Q36 18 50 18.5 Q63 18.5 61 34 Q60 25 54 22 Q50 28 42 28 Q40 31 39 34 Z" fill="#5a1036" ${K(2.2)}/>`})},Fe=e=>{let t=ye[0];return ke({tier:e,skin:t,hair:`#26a69a`,hairLen:4,boot:`#80cbc4`,noSleeves:!0,hem:[148,132,112],bootTop:[150,150,150],face:{eye:`#00897b`,shade:`#4dd0e1`,lips:`#ec407a`},topFn:e=>e===3?`<path d="M37.6 65.5 Q42.5 57.5 49.6 66.2 Q43.5 72 37.6 65.5 Z" fill="#ffccbc" ${K(2)}/><path d="M62.4 65.5 Q57.5 57.5 50.4 66.2 Q56.5 72 62.4 65.5 Z" fill="#ffccbc" ${K(2)}/>
       <path d="M40 66 L44 61 M43.5 67.5 L45.5 61.5 M47 67.8 L47 62.5 M60 66 L56 61 M56.5 67.5 L54.5 61.5 M53 67.8 L53 62.5" stroke="#e08a6d" stroke-width="0.9"/>`:`<path d="${Te[e]}" fill="#4db6ac" ${K(2.6)}/>
       <path d="M40 ${e===1?64:67} Q45 ${e===1?62:64} 49.5 ${e===1?66:69} M50.5 ${e===1?66:69} Q55 ${e===1?62:64} 60 ${e===1?64:67}" fill="none" stroke="#ffccbc" stroke-width="3.2" stroke-linecap="round"/>
       <path d="M42 74 Q44 72 46 74 Q48 72 50 74 Q52 72 54 74 Q56 72 58 74 M43 79 Q45 77 47 79 Q49 77 51 79 Q53 77 55 79 Q57 77 58 79" fill="none" stroke="#00897b" stroke-width="0.9"/>`,skirtFn:(e,t)=>`<path d="${Ee} Q66 ${t-16} 71 ${t+4} L63 ${t} L58 ${t+4} Q50 ${t} 42 ${t+4} L37 ${t} L29 ${t+4} Q34 ${t-16} 33 96 Q35 88 43 84 Z" fill="#00897b" ${K()}/>
      <path d="M43 94 Q45 92 47 94 Q49 92 51 94 Q53 92 55 94 Q57 92 58 95 M41 104 Q43 102 45 104 Q47 102 49 104 Q51 102 53 104 Q55 102 57 104 Q59 102 60 105" fill="none" stroke="#4db6ac" stroke-width="1"/>`,necklace:`<path d="M45 48.5 Q50 52 55 48.5" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="0.1 2.2" stroke-linecap="round"/>`,arms:q(`M37.5 57 Q27 72 37.5 88`,t)+q(`M62.5 57 Q70 66 68 77`,t)+`<path d="M63 92 Q58 72 64 66 L65 70 Q63 79 67 89 L75 89 Q79 79 77 70 L78 66 Q84 72 79 92 Z" fill="#f6c431" ${K(2)}/>
       <path d="M67.5 70 L67.5 88 M71 69 L71 88 M74.5 70 L74.5 88" stroke="#fff8e1" stroke-width="0.8"/>
       <circle cx="37.5" cy="88" r="2.8" fill="${t}" ${K(1.8)}/><circle cx="68" cy="78" r="2.8" fill="${t}" ${K(1.8)}/>`,hat:`<path d="M57 21 L58.5 17 L60 21 L64 21.3 L60.8 23.6 L62 27.5 L58.5 25.2 L55 27.5 L56.2 23.6 L53 21.3 Z" fill="#ff8a65" ${K(1.1)}/>`})},Ie=e=>{let t=ye[0];return ke({tier:e,skin:t,hair:`#e65100`,hairLen:3,boot:`#263238`,noSleeves:!0,hem:[130,118,108],bootTop:[124,116,108],face:{eye:`#ffb300`,shade:`#4a148c`,lips:`#8b0000`},back:`<path d="M33 54 Q50 47 67 54 L84 158 Q50 166 16 158 Z" fill="#b71c1c" ${K()}/><path d="M37 60 Q50 54 63 60 L76 150 Q50 156 24 150 Z" fill="#d32f2f"/>`,topFn:e=>`<path d="${Te[e]}" fill="#455a64" ${K(2.6)}/>
      <path d="${Te[e].split(` Q`)[0]} Q43.5 ${e===1?60:59} 50 ${e===1?60.5:64.5}" fill="none" stroke="#f6c431" stroke-width="1.6"/>
      <path d="M44 ${e===3?72:76} L56 ${e===3?72:76}" stroke="#f6c431" stroke-width="1.4"/>
      <ellipse cx="36.5" cy="56.5" rx="6.5" ry="4.6" fill="#37474f" ${K(2.2)}/><ellipse cx="63.5" cy="56.5" rx="6.5" ry="4.6" fill="#37474f" ${K(2.2)}/>
      <path d="M31 55 L28 50 M36 53 L35 48 M64 53 L65 48 M69 55 L72 50" stroke="#cfd8dc" stroke-width="2" stroke-linecap="round"/>`,skirtFn:(e,t)=>{let n=``;for(let e=0;e<5;e++){let r=32+e*7.2;n+=`<path d="M${r} 87 L${r+7.5} 87 L${r+7} ${t} Q${r+3.5} ${t+3} ${r+.5} ${t} Z" fill="${e%2?`#37474f`:`#455a64`}" ${K(1.8)}/>`}return n+`<path d="M42.5 83 L57.5 83 Q64 86 66 91 L34 91 Q36 86 42.5 83 Z" fill="#263238" ${K(2)}/>`},belt:`#263238`,arms:q(`M37.5 57 Q27 72 37.5 88`,t)+q(`M62.5 57 Q71 70 72 82`,t)+q(`M73 156 L73 22`,`#6d4c41`,3.6)+`<path d="M73 26 Q94 14 92 46 Q84 38 73 42 Z" fill="#cfd8dc" ${K(2.4)}/><path d="M73 26 Q52 14 54 46 Q62 38 73 42 Z" fill="#cfd8dc" ${K(2.4)}/>
       <circle cx="37.5" cy="88" r="2.8" fill="${t}" ${K(1.8)}/><circle cx="72.5" cy="82.5" r="3" fill="${t}" ${K(1.8)}/>`,hat:`<path d="M40 25 Q24 20 21 3 Q31 13 43 19 Z" fill="#fff8e1" ${K(2)}/><path d="M60 25 Q76 20 79 3 Q69 13 57 19 Z" fill="#fff8e1" ${K(2)}/>
      <path d="M39 26 L39 18 L43.5 22 L46.8 15 L50 21 L53.2 15 L56.5 22 L61 18 L61 26 Q50 23.5 39 26 Z" fill="#f6c431" ${K(1.8)}/>
      <circle cx="50" cy="23.2" r="1.6" fill="#e53935"/>`})},Le=(e,t,n)=>`<circle cx="${e}" cy="${t}" r="2.8" fill="${n}" ${K(1.8)}/>`,Re=e=>q(`M37.5 57 Q27 72 37.5 88`,e)+Le(37.5,88,e),ze=(e,t)=>e.map(([e,n])=>`<circle cx="${e}" cy="${n}" r="1.1" fill="${t}"/>`).join(``),Be=e=>{let t=ye[1];return ke({tier:e,skin:t,hair:`#1a1a1a`,hairLen:4,top:`#c62828`,skirt:`#e53935`,boot:`#f6c431`,belt:`#f6c431`,noSleeves:!0,hem:[148,132,112],bootTop:[151,151,151],face:{eye:`#5d4037`,shade:`#ffb300`,lips:`#c2185b`},afterSkirt:(e,t)=>`<path d="M48 90 L46 ${t} M56 92 L59 ${t-2}" stroke="#b71c1c" stroke-width="1.4"/>`+ze([[40,91],[45,92.5],[50,93],[55,92.5],[60,91]],`#fff59d`),arms:q(`M37.5 57 Q24 44 24 22`,t)+q(`M62.5 57 Q76 44 76 22`,t)+`<path d="M24 22 Q50 -14 76 22" fill="none" stroke="${G}" stroke-width="7" stroke-linecap="round"/><path d="M24 22 Q50 -14 76 22" fill="none" stroke="#ffb74d" stroke-width="4.4" stroke-linecap="round"/>`+Le(24,22,t)+Le(76,22,t),hat:`<path d="M39 24 Q50 19.5 61 24" fill="none" stroke="#f6c431" stroke-width="1.8"/>`+ze([[42,24],[46,25.6],[50,26.2],[54,25.6],[58,24]],`#f6c431`)})},Ve=e=>{let t=ye[0];return ke({tier:e,skin:t,hair:`#b39ddb`,hairLen:3,top:`#5e35b1`,sleeve:`#d1c4e9`,skirt:`#4527a0`,boot:`#311b92`,belt:`#d1c4e9`,face:{eye:`#7e57c2`,shade:`#9575cd`,lips:`#ad1457`},afterSkirt:(e,t)=>ze([[38,t-8],[46,t-14],[55,t-10],[62,t-6],[50,t-22]],`#fff59d`),arms:Re(t)+q(`M62.5 57 Q70 70 70 84`,t)+q(`M70 150 L70 28`,`#6d4c41`,3.2)+`<circle cx="70" cy="22" r="9" fill="#e1bee7" opacity="0.5"/><path d="M70 12 L75 22 L70 32 L65 22 Z" fill="#ce93d8" ${K(1.8)}/>`+Le(70,84,t),hat:`<path d="M50 20 L51.4 23 L54.6 23.2 L52.1 25.2 L53 28.4 L50 26.6 L47 28.4 L47.9 25.2 L45.4 23.2 L48.6 23 Z" fill="#fff59d" ${K(.9)}/>`})},He=e=>{let t=`#fbe3d6`;return ke({tier:e,skin:t,hair:`#eceff1`,hairLen:3,top:`#4fc3f7`,sleeve:`#e1f5fe`,skirt:`#0288d1`,boot:`#b3e5fc`,belt:`#e1f5fe`,face:{eye:`#4fc3f7`,shade:`#81d4fa`,lips:`#5c6bc0`},afterSkirt:(e,t)=>`<path d="M40 ${t-10} l4 0 m-2 -2 l0 4 M58 ${t-14} l4 0 m-2 -2 l0 4 M50 ${t-22} l4 0 m-2 -2 l0 4" stroke="#e1f5fe" stroke-width="1.2"/>`,arms:Re(t)+q(`M62.5 57 Q72 66 72 78`,t)+q(`M72 78 L80 50`,`#b3e5fc`,2.6)+`<path d="M80 42 L80 56 M73 49 L87 49 M75 44 L85 54 M85 44 L75 54" stroke="#e1f5fe" stroke-width="2" stroke-linecap="round"/>`+Le(72,78,t),hat:`<path d="M30 25 Q50 17 70 25 Q50 31 30 25 Z" fill="#01579b" ${K(2)}/><path d="M39 23 L58 6 L62 22 Z" fill="#0277bd" ${K(2)}/>`})},Ue=e=>ke({tier:e,skin:ye[3],hair:`#212121`,hairLen:1,top:`#263238`,boot:`#111111`,belt:`#424242`,hem:[114,106,100],bootTop:[116,110,104],face:{eye:`#ffb300`,shade:`#424242`,lips:`#ad1457`,mask:`<path d="M40.3 33.2 Q45.5 29 50 32.5 Q54.5 29 59.7 33.2 Q58.3 37.6 54.6 36.8 Q50 34.6 45.4 36.8 Q41.7 37.6 40.3 33.2 Z" fill="#111" stroke="${G}" stroke-width="1.2"/>`},back:`<path d="M58 42 Q84 30 86 56 Q84 72 66 66 Z" fill="#a1887f" ${K(2.2)}/><path d="M74 48 l0 12 M71 51 q3 -3 6 0 q-6 3 0 6 q-3 3 -6 0" fill="none" stroke="#f6c431" stroke-width="1.3"/>`,skirtFn:(e,t)=>`<path d="${Ee} L64.5 ${t} L52.5 ${t} L50 ${t-9} L47.5 ${t} L35.5 ${t} L33 96 Q35 88 43 84 Z" fill="#263238" ${K()}/>`,hat:`<path d="M40 22 L42 11 L47.5 19 Z M60 22 L58 11 L52.5 19 Z" fill="#111" ${K(1.6)}/>`}),We=e=>{let t=ye[0];return ke({tier:e,skin:t,hair:`#c62828`,hairLen:4,top:`#2e7d32`,sleeve:`#a5d6a7`,skirt:`#1b5e20`,boot:`#f6c431`,belt:`#f6c431`,hem:[150,132,112],bootTop:[151,151,151],face:{eye:`#2e7d32`,shade:`#43a047`,lips:`#c2185b`},necklace:`<path d="M45.6 48 Q50 50.5 54.4 48" fill="none" stroke="#f6c431" stroke-width="2"/><circle cx="50" cy="50.6" r="1.4" fill="#43a047" ${K(.8)}/>`,arms:Re(t)+q(`M62.5 57 Q74 58 83 50`,t)+`<circle cx="84" cy="49" r="3" fill="${t}" ${K(1.8)}/><path d="M86 47 Q89 44 87 42" fill="none" stroke="${G}" stroke-width="1.4"/>`})},Ge=e=>{let t=`#fde0cf`,n=e=>`<path d="M${50+e*14} 52 Q${50+e*34} 34 ${50+e*40} 50 Q${50+e*33} 52 ${50+e*36} 60 Q${50+e*28} 60 ${50+e*30} 68 Q${50+e*20} 64 ${50+e*12} 60 Z" fill="#ffffff" ${K(2)}/>`;return ke({tier:e,skin:t,hair:`#f48fb1`,hairLen:2,top:`#fce4ec`,sleeve:`#ffffff`,skirt:`#f8bbd0`,boot:`#f06292`,belt:`#ec407a`,face:{eye:`#ec407a`,shade:`#f48fb1`,lips:`#e91e63`},back:n(-1)+n(1),arms:Re(t)+q(`M62.5 57 Q71 70 76 80`,t)+`<path d="M77 44 Q93 80 77 116" fill="none" stroke="${G}" stroke-width="6.5" stroke-linecap="round"/><path d="M77 44 Q93 80 77 116" fill="none" stroke="#ec407a" stroke-width="3.6" stroke-linecap="round"/><path d="M77 44 L77 116" stroke="#fff" stroke-width="1"/>`+Le(78,80,t),hat:`<path d="M57 22 C57 19 60 19 60.5 21 C61 19 64 19 64 22 C64 24.5 61 26.5 60.5 27 C60 26.5 57 24.5 57 22 Z" fill="#ff4081" ${K(1)}/>`})},Ke=e=>{let t=ye[3];return ke({tier:e,skin:t,hair:`#111111`,hairLen:-2,top:`#111111`,skirt:`#111111`,boot:`#b71c1c`,noSleeves:!0,belt:`#d50000`,hem:[146,128,108],bootTop:[150,150,150],face:{eye:`#2e2e2e`,shade:`#4a4a4a`,lips:`#d50000`},afterSkirt:(e,t)=>`<path d="M56 ${Math.max(100,t-30)} L60 ${t}" stroke="#d50000" stroke-width="1.6"/>`,arms:Re(`#111`)+q(`M62.5 57 Q70 70 70 84`,t)+q(`M66.6 70 Q69.5 77 70 84`,`#111`,5)+`<rect x="67" y="76" width="6" height="8" rx="1.6" fill="#f48fb1" ${K(1.2)}/><rect x="68.5" y="73.5" width="3" height="3" fill="#f6c431" ${K(.8)}/>`,bangs:`<path d="M38.5 32 Q37 18 50 18 Q63 18 61.5 32 L61 27.5 Q50 25 39 27.5 Z" fill="#111111" ${K(2.2)}/>`})},qe=e=>{let t=ye[3];return ke({tier:e,skin:t,hair:`#8d2c2c`,hairLen:1,boot:`#111111`,belt:`#c62828`,noSleeves:!0,hem:[114,106,100],bootTop:[116,108,102],face:{eye:`#6d4c41`,shade:`#8d6e63`,lips:`#b71c1c`},back:`<path d="M38 60 L31 122 L45 110 Z M62 60 L69 122 L55 110 Z" fill="#c62828" ${K(2)}/>`,topFn:e=>`<path d="${Te[e]}" fill="#1a1a1a" ${K(2.6)}/><path d="M47 ${e===3?68:70} L53 ${e===3?72:74} M53 ${e===3?68:70} L47 ${e===3?72:74}" stroke="#e53935" stroke-width="1.2"/>
      <path d="M36 56 Q40 54 44 58 L41 ${e===3?74:82} Q37 70 36 56 Z M64 56 Q60 54 56 58 L59 ${e===3?74:82} Q63 70 64 56 Z" fill="#c62828" ${K(1.8)}/>`,skirtFn:(e,t)=>`<path d="${Ee} L64.5 ${t} L52.5 ${t} L50 ${t-8} L47.5 ${t} L35.5 ${t} L33 96 Q35 88 43 84 Z" fill="#212121" ${K()}/>`,arms:q(`M37.5 57 Q27 72 37.5 88`,`#c62828`)+Le(37.5,88,t)+q(`M62.5 57 Q70 70 70 84`,`#c62828`)+Le(70,84.5,t)+`<path d="M70 86 Q92 96 84 120 Q78 140 94 152" fill="none" stroke="${G}" stroke-width="3.6" stroke-linecap="round"/><path d="M70 86 Q92 96 84 120 Q78 140 94 152" fill="none" stroke="#6d4c41" stroke-width="2" stroke-linecap="round"/>`,hat:`<path d="M42 21 L58 21 L57 7 L43 7 Z" fill="#111" ${K(1.8)}/><path d="M43 17 L57 17" stroke="#c62828" stroke-width="2.4"/><path d="M38 21.5 L62 21.5" ${K(2.6)}/>`})},Je=e=>{let t=`#f1e4ea`;return ke({tier:e,skin:t,hair:`#1a1a1a`,hairLen:3,top:`#7f0000`,sleeve:`#111111`,skirt:`#4a0000`,boot:`#111111`,belt:`#111111`,hem:[140,124,110],bootTop:[134,120,110],face:{eye:`#d50000`,shade:`#6a1b9a`,lips:`#8b0000`},back:`<path d="M33 54 Q50 47 67 54 L84 158 Q50 166 16 158 Z" fill="#141414" ${K()}/><path d="M38 60 Q50 55 62 60 L75 150 Q50 156 25 150 Z" fill="#8b0000"/>
      <path d="M36 54 L24 26 L44 46 Z M64 54 L76 26 L56 46 Z" fill="#141414" ${K(2)}/>`,necklace:`<path d="M45 48 Q50 51 55 48" fill="none" stroke="#141414" stroke-width="2.4"/><circle cx="50" cy="51.5" r="1.6" fill="#d50000" ${K(.8)}/>`,arms:Re(t)+q(`M62.5 57 Q72 62 76 52`,t)+Le(76,51,t),hat:`<path d="M42 21 Q50 13 58 21 Q50 17.5 42 21 Z" fill="#141414" ${K(1.4)}/><circle cx="50" cy="17.6" r="1.4" fill="#d50000"/>`})},Ye=e=>{let t=ye[1];return ke({tier:e,skin:t,hair:`#6d4c41`,hairLen:3,boot:`#3e2723`,belt:`#c62828`,noSleeves:!0,skirt:`#8d1c1c`,face:{eye:`#5d4037`,shade:`#a1887f`,lips:`#c62828`},topFn:e=>`<path d="${Te[e]}" fill="#212121" ${K(2.6)}/><path d="M47 70 L53 74 M53 70 L47 74" stroke="#f6c431" stroke-width="1.2"/>
      <ellipse cx="36.5" cy="58" rx="6" ry="5" fill="#fafafa" ${K(2)}/><ellipse cx="63.5" cy="58" rx="6" ry="5" fill="#fafafa" ${K(2)}/>`,arms:Re(t)+q(`M62.5 57 Q70 70 70 84`,t)+`<path d="M70 84 Q88 72 86 42" fill="none" stroke="${G}" stroke-width="5" stroke-linecap="round"/><path d="M70 84 Q88 72 86 42" fill="none" stroke="#cfd8dc" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M66 82 Q70 88 75 83" fill="none" stroke="#f6c431" stroke-width="2.2"/>`+Le(70,84.5,t),hat:`<path d="M30 25 Q50 8 70 25 Q60 20 50 22 Q40 20 30 25 Z" fill="#212121" ${K(2)}/><path d="M33 24 Q50 11 67 24" fill="none" stroke="#f6c431" stroke-width="1.2"/><path d="M60 14 Q70 2 76 6 Q70 10 64 16 Z" fill="#e53935" ${K(1.2)}/>`})},Xe=e=>{let t=`#f8e9ef`;return ke({tier:e,skin:t,hair:`#e3f2fd`,hairLen:4,top:`#e1f5fe`,sleeve:`#ffffff`,skirt:`#4fc3f7`,boot:`#e1f5fe`,belt:`#81d4fa`,hem:[150,132,114],bootTop:[151,151,151],face:{eye:`#29b6f6`,shade:`#90caf9`,lips:`#5c6bc0`},back:`<path d="M33 54 Q50 47 67 54 L84 158 Q50 166 16 158 Z" fill="#81d4fa" ${K()}/><path d="M38 60 Q50 55 62 60 L75 150 Q50 156 25 150 Z" fill="#b3e5fc"/>
      <path d="M20 150 L24 138 L28 150 M72 150 L76 138 L80 150" fill="#e1f5fe" ${K(1.2)}/>`,necklace:`<path d="M35 56 Q50 46 65 56 L64 60 Q50 51 36 60 Z" fill="#ffffff" ${K(1.6)}/>`,arms:Re(t)+q(`M62.5 57 Q70 70 70 84`,t)+q(`M72 150 L72 28`,`#b3e5fc`,3.2)+`<path d="M72 14 L74.5 24 L84 26 L74.5 28 L72 38 L69.5 28 L60 26 L69.5 24 Z" fill="#e1f5fe" ${K(1.6)}/>`+Le(71,84.5,t),hat:`<path d="M38 24 L36 7 L43 16 L50 3 L57 16 L64 7 L62 24 Q50 20 38 24 Z" fill="#b3e5fc" ${K(1.8)}/>`})},Ze=`<path d="M50 30 Q32 2 4 12 Q14 20 10 32 Q22 26 30 40 Q40 30 50 34 Z M50 30 Q68 2 96 12 Q86 20 90 32 Q78 26 70 40 Q60 30 50 34 Z" fill="#3a2350" ${K(2.4)}/>
  <ellipse cx="50" cy="34" rx="10" ry="12" fill="#4a2c66" ${K(2.4)}/><path d="M43 24 L42 16 L47 22 M57 24 L58 16 L53 22" fill="#4a2c66" ${K(1.6)}/>
  <circle cx="46" cy="32" r="2" fill="#ff1744"/><circle cx="54" cy="32" r="2" fill="#ff1744"/>`,Qe=`<path d="M30 52 Q4 34 8 18 Q12 4 26 8 Q30 10 30 16 Q30 10 34 8 Q48 4 52 18 Q56 34 30 52 Z" fill="#ff4081" stroke="${G}" stroke-width="4" stroke-linejoin="round"/>
  <ellipse cx="18" cy="18" rx="5" ry="3.4" fill="#ffc1e3" transform="rotate(-30 18 18)"/>`,$e=`<path d="M22 44 L22 10 L46 4 L46 36" fill="none" stroke="${G}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M22 44 L22 10 L46 4 L46 36" fill="none" stroke="#e0f7fa" stroke-width="2.4" stroke-linejoin="round"/>
  <ellipse cx="16" cy="45" rx="8" ry="6" fill="#e0f7fa" stroke="${G}" stroke-width="3" transform="rotate(-20 16 45)"/>
  <ellipse cx="40" cy="38" rx="8" ry="6" fill="#e0f7fa" stroke="${G}" stroke-width="3" transform="rotate(-20 40 38)"/>`,et={grunt:Ae,runner:je,archer:Me,brute:Ne,seductress:Pe,siren:Fe,boss:Ie,dancer:Be,enchantress:Ve,icewitch:He,burglar:Ue,temptress:We,cupid:Ge,fatale:Ke,whip:qe,vampire:Je,pirate:Ye,empress:Xe},tt={brute:[181,286],boss:[283,445],vampire:[283,445],pirate:[283,445],empress:[283,445]},nt=[];for(let[e,t]of Object.entries(et)){let[n,r]=tt[e]||[151,238];for(let i=1;i<=3;i++)nt.push([`en_${e}_${i}`,n,r,`-4 0 108 170`,t(i)])}nt.push([`heart`,46,44,`0 0 60 58`,Qe]),nt.push([`bat`,90,54,`0 0 100 60`,Ze]),nt.push([`note`,40,42,`0 0 56 56`,$e]);var rt=`0 -34 100 204`,it=`#f6c9a0`,at=`#e3ad84`,ot=`
  <path d="M24 5 Q50 -27 76 5" fill="none" stroke="${G}" stroke-width="7.5" stroke-linecap="round"/>
  <path d="M24 5 Q50 -27 76 5" fill="none" stroke="#b5733a" stroke-width="4.2" stroke-linecap="round"/>
  <path d="M27 1 Q50 -23 73 1" fill="none" stroke="#d9995a" stroke-width="1.2" stroke-linecap="round"/>
  <path d="M24 5 L76 5" stroke="#f7f2e2" stroke-width="1.3"/>
  <path d="M50 9 L50 -20" stroke="${G}" stroke-width="4.4" stroke-linecap="round"/>
  <path d="M50 9 L50 -20" stroke="#c98b4f" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M50 -31 L55 -19 L45 -19 Z" fill="#dfe6ea" ${K(2)}/>
  <path d="M50 2 L45 12 L50 8 Z M50 2 L55 12 L50 8 Z" fill="#e53935" ${K(1.6)}/>`,st=(e=0)=>`
  <path d="M40 ${21+e} L39.4 ${11.5+e} L44.6 ${15.6+e} L50 ${8.5+e} L55.4 ${15.6+e} L60.6 ${11.5+e} L60 ${21+e} Q50 ${18.6+e} 40 ${21+e} Z" fill="#f6c431" ${K(1.9)}/>
  <path d="M41.5 ${18.4+e} Q50 ${16.6+e} 58.5 ${18.4+e}" fill="none" stroke="#c98f12" stroke-width="1.1"/>
  <circle cx="50" cy="${15.5+e}" r="1.6" fill="#e53935" ${K(.7)}/>
  <circle cx="44.5" cy="${17.6+e}" r="1" fill="#42a5f5"/><circle cx="55.5" cy="${17.6+e}" r="1" fill="#42a5f5"/>`,ct=(e,t)=>`<path d="M34 54 Q50 48 66 54 L82 158 Q50 166 18 158 Z" fill="${e}" ${K()}/>
  <path d="M38 60 Q50 55 62 60 L75 150 Q50 156 25 150 Z" fill="${t}"/>`,lt=`<path d="M33 54.5 Q50 47.5 67 54.5 L66.5 59 Q50 53 33.5 59 Z" fill="#fafafa" ${K(1.6)}/>
  <circle cx="40" cy="55" r="0.8" fill="${G}"/><circle cx="50" cy="52.5" r="0.8" fill="${G}"/><circle cx="60" cy="55" r="0.8" fill="${G}"/>`,ut=(e,t)=>q(`M37.5 57 Q24 36 25 7`,e,5)+q(`M62.5 57 Q76 36 75 7`,e,5)+(t?q(`M23.6 28 Q23 17 25 7`,t,5)+q(`M76.4 28 Q77 17 75 7`,t,5):``)+ot+`<circle cx="25" cy="6" r="3" fill="${t||e}" ${K(1.8)}/><circle cx="75" cy="6" r="3" fill="${t||e}" ${K(1.8)}/>`,dt={eye:`#1565c0`,shade:`#7986cb`,lips:`#c2185b`},ft=e=>ke({queenFit:true,tier:e,skin:it,hair:`#f2c14e`,hairLen:3,top:`#1e63b8`,sleeve:`#f6c431`,skirt:`#1a4f99`,boot:`#2b2b2b`,belt:`#c9a227`,hem:[140,118,106],bootTop:[132,119,111],face:dt,back:ct(`#c62828`,`#e53935`)+lt,topFn:e=>`<path d="${Te[e]}" fill="#1e63b8" ${K(2.6)}/><path d="${Te[e].split(` Q`)[0]} Q${e===1?`50 60.5 62.5 57`:`43 58 50 64.5 Q57 58 63.5 62.5`}" fill="none" stroke="#f6c431" stroke-width="1.6"/>`,arms:ut(it),hat:st()}),pt=(e,t,n)=>()=>`<path d="M43 84 L57 84 Q65 88 67 96 Q64 125 67 153 Q50 157 33 153 Q36 125 33 96 Q35 88 43 84 Z" fill="${e}" ${K()}/>
  <path d="M45 90 Q44 125 42 152" fill="none" stroke="${t}" stroke-width="1.6"/>
  <clipPath id="qslit"><path d="M52.5 ${n} L68 ${n+6} L68 162 L54 162 Z"/></clipPath>
  <g clip-path="url(#qslit)"><path d="${Se}" fill="${it}" ${K(2.4)}/>${we(146,`#f6c431`)}</g>
  <path d="M52.5 ${n} Q53.5 ${(n+154)/2} 54 154" fill="none" ${K(2)}/>`,mt={summer:()=>ke({queenFit:true,tier:3,skin:it,hair:`#f2c14e`,hairLen:3,boot:`#c8a27a`,hem:[108,108,108],bootTop:[151,151,151],face:dt,noSleeves:!0,topFn:()=>`<path d="M40 62 L47 46.5 M60 62 L53 46.5" stroke="${G}" stroke-width="3.4" stroke-linecap="round"/><path d="M40 62 L47 46.5 M60 62 L53 46.5" stroke="#ff7043" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M36.5 63 Q43 58 50 65 Q57 58 63.5 63 Q65 67 63.5 71 Q50 74 36.5 71 Q35 67 36.5 63 Z" fill="#ff7043" ${K(2.4)}/>
      <circle cx="42" cy="66" r="1.2" fill="#fff59d"/><circle cx="57" cy="66.5" r="1.2" fill="#fff59d"/><circle cx="50" cy="70" r="1.2" fill="#fff59d"/>`,skirtFn:()=>`<path d="M43 86 L57 86 Q65 89 67 97 Q69 104 69 109 Q60 112 53 106 L49 96 L46 109 Q38 112 31 109 Q31 104 33 97 Q35 89 43 86 Z" fill="#26c6da" ${K()}/>
      <circle cx="60" cy="90" r="3" fill="#26c6da" ${K(1.6)}/><path d="M60 92 L62 101 M60 92 L57 100" stroke="#26c6da" stroke-width="2.2"/>
      <circle cx="40" cy="99" r="1.4" fill="#fff"/><circle cx="62" cy="102" r="1.4" fill="#fff"/><circle cx="36" cy="105" r="1.2" fill="#ffeb3b"/>`,arms:ut(it),hat:st()+`<circle cx="38.5" cy="28" r="3.4" fill="#ff4081" ${K(1)}/><circle cx="38.5" cy="28" r="1.2" fill="#ffeb3b"/>`}),leather:()=>ke({queenFit:true,tier:2,skin:it,hair:`#f2c14e`,hairLen:3,boot:`#1a1a1a`,hem:[105,105,105],bootTop:[107,107,107],face:{...dt,lips:`#8e244d`},noSleeves:!0,topFn:()=>`<path d="${Te[2]}" fill="#212121" ${K(2.6)}/>
      <path d="M47 68 L53 72 M53 68 L47 72 M47 73 L53 77 M53 73 L47 77 M47 78 L53 82 M53 78 L47 82" stroke="#e53935" stroke-width="1"/>`,skirtFn:(e,t)=>`<path d="M43 84 L57 84 Q65 88 67 96 Q68.5 101 69 ${t} Q50 ${t+4} 31 ${t} Q31.5 101 33 96 Q35 88 43 84 Z" fill="#2b2b2b" ${K()}/>
      <path d="M36 ${t-3} Q50 ${t+1} 64 ${t-3}" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="1.6"/>`,necklace:`<path d="M45.6 48 Q50 50.5 54.4 48" fill="none" stroke="#1a1a1a" stroke-width="2.2"/><circle cx="50" cy="50.6" r="1.3" fill="#f6c431"/>`,arms:ut(it,`#1a1a1a`),hat:st()}),ball:()=>ke({queenFit:true,tier:2,skin:it,hair:`#f2c14e`,hairLen:4,boot:`#f6c431`,bootTop:[148,148,148],face:{...dt,lips:`#ad1457`},noSleeves:!0,topFn:()=>`<path d="${Te[2]}" fill="#6a1b9a" ${K(2.6)}/><path d="M36.5 62.5 Q43 57.5 50 64 Q57 57.5 63.5 62.5" fill="none" stroke="#f6c431" stroke-width="1.6"/>`,skirtFn:pt(`#6a1b9a`,`#4a148c`,100),necklace:`<path d="M45 48.5 Q50 53 55 48.5" fill="none" stroke="#f6c431" stroke-width="1.2"/><circle cx="50" cy="52.6" r="1.8" fill="#4fc3f7" ${K(.8)}/>`,arms:ut(it,`#f3e5f5`),hat:st()}),battle:()=>ke({queenFit:true,tier:3,skin:it,hair:`#f2c14e`,hairLen:3,boot:`#e0a82e`,hem:[104,104,104],bootTop:[120,120,120],face:dt,noSleeves:!0,back:ct(`#c62828`,`#e53935`),topFn:()=>`<path d="${Te[3]}" fill="#e0a82e" ${K(2.6)}/>
      <path d="M38.5 65.5 Q43 61.5 48.5 66.5 M61.5 65.5 Q57 61.5 51.5 66.5" fill="none" stroke="#fff1b8" stroke-width="1.2"/>
      <circle cx="40" cy="69" r="0.9" fill="${G}"/><circle cx="60" cy="69" r="0.9" fill="${G}"/>
      <ellipse cx="36.5" cy="56.5" rx="6.5" ry="4.6" fill="#e0a82e" ${K(2.2)}/><ellipse cx="63.5" cy="56.5" rx="6.5" ry="4.6" fill="#e0a82e" ${K(2.2)}/>`,skirtFn:(e,t)=>{let n=``;for(let e=0;e<7;e++){let r=32+e*5.2;n+=`<path d="M${r+1} 87 L${r+5.5} 87 L${r+5} ${t} L${r+.5} ${t} Z" fill="${e%2?`#8d6e63`:`#e0a82e`}" ${K(1.5)}/>`}return n+`<path d="M42.5 83 L57.5 83 Q64 86 66 91 L34 91 Q36 86 42.5 83 Z" fill="#c58b2a" ${K(2)}/>`},arms:ut(it),hat:st()})},ht=(e,t)=>`<path d="M36.4 ${e} L47.2 ${e} L46.6 153 L48.6 159 L36.4 159 L38 153 Z" fill="${t}" ${K(2.4)}/>
  <path d="M52.8 ${e} L63.6 ${e} L62 153 L63.6 159 L51.4 159 L53.4 153 Z" fill="${t}" ${K(2.4)}/>
  <path d="M36.8 ${e+3} L46.9 ${e+3} M53.1 ${e+3} L63.2 ${e+3}" stroke="rgba(255,255,255,0.25)" stroke-width="2"/>`,gt=`M31 56 Q50 50 69 56 Q71 66 65.5 75 Q60.5 84 61 92 L39 92 Q39.5 84 34.5 75 Q29 66 31 56 Z`,_t=`M31 56 Q40 52.5 46 55 L49 92 L39 92 Q39.5 84 34.5 75 Q29 66 31 56 Z`,vt=`M69 56 Q60 52.5 54 55 L51 92 L61 92 Q60.5 84 65.5 75 Q71 66 69 56 Z`,yt=`<path d="M37 92 Q35 124 38.5 155 L46 155 Q47 124 49.6 99 Z" fill="${at}" ${K(2.4)}/><path d="M63 92 Q65 124 61.5 155 L54 155 Q53 124 50.4 99 Z" fill="${at}" ${K(2.4)}/>`;function bt(e){let t=at,n=`<ellipse cx="50" cy="161" rx="24" ry="5" fill="rgba(0,0,0,0.28)"/><g transform="translate(50 0) scale(1.08 1) translate(-50 0)">`;e.cape&&(n+=ct(e.cape,e.capeD||e.cape)),n+=e.legs??`<path d="M36.5 91 Q34.5 124 38 155 L46.5 155 Q47.5 124 50 100 Q52.5 124 53.5 155 L62 155 Q65.5 124 63.5 91 Z" fill="${e.pants}" ${K(2.6)}/>`,n+=ht(e.bootTop??128,e.boot),e.overLegs&&(n+=e.overLegs),n+=`<path d="M44.5 42 L55.5 42 L56.5 55 Q50 58 43.5 55 Z" fill="${t}" ${K(2.4)}/>`,n+=`<path d="${gt}" fill="${t}" ${K(2.6)}/>
    <path d="M36.5 63.5 Q43.5 71 49.6 66.8 M63.5 63.5 Q56.5 71 50.4 66.8" fill="none" stroke="#b5764e" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M50 70 L50 89 M45 75.6 Q50 76.6 55 75.6 M45.5 81.6 Q50 82.6 54.5 81.6" fill="none" stroke="#c0835b" stroke-width="1.2" stroke-linecap="round"/>
    <path d="M39 59 Q42 57 45 58.5" stroke="#fff" stroke-width="1.4" opacity="0.35" fill="none"/>`,e.shirt&&(n+=e.shirt),e.belt!==!1&&(n+=`<path d="M38.8 88 Q50 90 61.2 88 L61.5 93 Q50 95 38.5 93 Z" fill="${e.belt||`#4e342e`}" ${K(1.8)}/><rect x="47.5" y="88.6" width="5" height="4.6" rx="1" fill="#f6c431" ${K(1)}/>`),e.chest&&(n+=e.chest);let r=e.sleeve||t;return n+=q(`M33 59 Q19 37 25 7`,r,7.5)+q(`M67 59 Q81 37 75 7`,r,7.5),e.sleeve&&(n+=q(`M22.4 31 Q22 18 25 7`,t,6.4)+q(`M77.6 31 Q78 18 75 7`,t,6.4)),e.bracers&&(n+=q(`M22.6 24 Q22.6 18 24 13`,e.bracers,7)+q(`M77.4 24 Q77.4 18 76 13`,e.bracers,7)),n+=ot+`<circle cx="25" cy="6" r="3.6" fill="${t}" ${K(1.8)}/><circle cx="75" cy="6" r="3.6" fill="${t}" ${K(1.8)}/>`,e.shoulders&&(n+=e.shoulders),n+=`</g><g transform="translate(50 33) scale(1.16) translate(-50 -33)">`,n+=`<ellipse cx="38.6" cy="33" rx="2" ry="3" fill="${t}" ${K(1.6)}/><ellipse cx="61.4" cy="33" rx="2" ry="3" fill="${t}" ${K(1.6)}/>
    <path d="M38.8 30 Q38.5 18 50 18 Q61.5 18 61.2 30 Q61.5 40 57 44 Q53.5 47 50 47 Q46.5 47 43 44 Q38.5 40 38.8 30 Z" fill="${t}" ${K(2.6)}/>
    <path d="M40.6 37 Q42.5 45.8 50 46.4 Q57.5 45.8 59.4 37 Q56 43.4 50 43.8 Q44 43.4 40.6 37 Z" fill="#5d4037" opacity="0.2"/>
    <path d="M42.5 33.8 Q45.5 32 48.5 33.8 Q45.5 35.3 42.5 33.8 Z M51.5 33.8 Q54.5 32 57.5 33.8 Q54.5 35.3 51.5 33.8 Z" fill="#fff" stroke="${G}" stroke-width="0.9"/>
    <circle cx="45.5" cy="33.7" r="1.35" fill="#3e2723"/><circle cx="54.5" cy="33.7" r="1.35" fill="#3e2723"/>
    <circle cx="45.9" cy="33.2" r="0.4" fill="#fff"/><circle cx="54.9" cy="33.2" r="0.4" fill="#fff"/>
    <path d="M41.6 30.4 Q45 28.4 48.7 29.6 M51.3 29.6 Q55 28.4 58.4 30.4" fill="none" stroke="${G}" stroke-width="2.1" stroke-linecap="round"/>
    <path d="M50.4 34.5 Q51.6 38 49.4 38.6" fill="none" stroke="#b5764e" stroke-width="1.1" stroke-linecap="round"/>
    <path d="M46.2 41 Q50 42.8 54.2 40.2" fill="none" stroke="${G}" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M38.6 31 Q37 16.5 50 16 Q63 16.5 61.4 31 Q60 23.5 56 22.5 Q50 25 44 22.5 Q40 24 38.6 31 Z" fill="${e.hair||`#3e2723`}" ${K(2.2)}/>`,n+=st(-2),n+=`</g>`,e.front&&(n+=e.front),n}var xt=e=>bt({pants:`#263238`,boot:`#5d4037`,cape:`#c62828`,capeD:`#e53935`,shirt:e===1?`<path d="${gt}" fill="#1e63b8" ${K(2.6)}/><path d="M45.5 55.5 L50 63 L54.5 55.5 Z" fill="${at}" ${K(1.4)}/>
       <path d="M45.5 55.5 L50 63 L54.5 55.5" fill="none" stroke="#f6c431" stroke-width="1.4"/><path d="M50 63 L50 88" stroke="#1a4f99" stroke-width="1.4"/>`:e===2?`<path d="${_t}" fill="#f5f0e6" ${K(2.4)}/><path d="${vt}" fill="#f5f0e6" ${K(2.4)}/>
         <path d="M37 66 Q40 74 41 84 M63 66 Q60 74 59 84" stroke="#d6cdbd" stroke-width="1.2" fill="none"/>`:``,sleeve:e===1?`#1e63b8`:e===2?`#f5f0e6`:null,bracers:e===3?`#6d4c41`:null,front:lt.replace(`M33 54.5`,`M31 54.5`).replace(`L66.5 59`,`L68.5 59`).replace(`L67 54.5`,`L69 54.5`).replace(`33.5 59`,`31.5 59`)}),St={summer:()=>bt({legs:yt,boot:`#c8a27a`,bootTop:151,belt:!1,overLegs:`<path d="M36.5 90 L63.5 90 L65.5 113 L52.5 113 L50 102 L47.5 113 L34.5 113 Z" fill="#26c6da" ${K(2.4)}/>
      <circle cx="41" cy="100" r="2.2" fill="#ff4081"/><circle cx="58" cy="106" r="2.2" fill="#ffeb3b"/><circle cx="44" cy="108" r="1.5" fill="#fff"/><circle cx="60" cy="96" r="1.5" fill="#fff"/>`,chest:(()=>{let e=``,t=[`#ff4081`,`#ffeb3b`,`#ff7043`,`#ffffff`];for(let n=0;n<=10;n++){let r=38+n*2.4,i=56+Math.sin(n/10*Math.PI)*10;e+=`<circle cx="${r.toFixed(1)}" cy="${i.toFixed(1)}" r="2.1" fill="${t[n%4]}" ${K(.8)}/>`}return e})()}),leather:()=>bt({pants:`#1c1c1c`,boot:`#111111`,bracers:`#2b2b2b`,belt:`#111111`,shirt:`<path d="${_t}" fill="#2b2b2b" ${K(2.4)}/><path d="${vt}" fill="#2b2b2b" ${K(2.4)}/>
      <circle cx="44" cy="62" r="0.8" fill="#cfd8dc"/><circle cx="45.5" cy="74" r="0.8" fill="#cfd8dc"/><circle cx="56" cy="62" r="0.8" fill="#cfd8dc"/><circle cx="54.5" cy="74" r="0.8" fill="#cfd8dc"/>`}),ball:()=>bt({pants:`#1c1c1c`,boot:`#3e2723`,sleeve:`#fff8e1`,shirt:`<path d="${_t}" fill="#fff8e1" ${K(2.4)}/><path d="${vt}" fill="#fff8e1" ${K(2.4)}/>`,chest:`<path d="M33 60 L63 92 L59 95 L31 65 Z" fill="#c62828" ${K(2)}/><circle cx="61" cy="93" r="2.6" fill="#f6c431" ${K(1)}/>`,cape:`#4a148c`,capeD:`#6a1b9a`}),battle:()=>bt({legs:yt,boot:`#e0a82e`,bootTop:122,cape:`#c62828`,capeD:`#e53935`,bracers:`#e0a82e`,overLegs:(()=>{let e=``;for(let t=0;t<6;t++){let n=36+t*4.8;e+=`<path d="M${n} 92 L${n+4.6} 92 L${n+4.2} 117 L${n+.4} 117 Z" fill="${t%2?`#8d6e63`:`#a1887f`}" ${K(1.5)}/>`}return e})(),chest:`<path d="M33 58 L59 92 M67 58 L41 92" stroke="${G}" stroke-width="4.4" stroke-linecap="round"/><path d="M33 58 L59 92 M67 58 L41 92" stroke="#6d4c41" stroke-width="2.6" stroke-linecap="round"/><circle cx="50" cy="73.5" r="2.6" fill="#f6c431" ${K(1)}/>`,shoulders:`<ellipse cx="31" cy="57" rx="8" ry="6" fill="#e0a82e" ${K(2.2)}/><ellipse cx="69" cy="57" rx="8" ry="6" fill="#e0a82e" ${K(2.2)}/>
      <path d="M26 55 Q31 52 36 55 M64 55 Q69 52 74 55" fill="none" stroke="#fff1b8" stroke-width="1.2"/>`})},Ct=e=>ke({tier:e,skin:`#e8b58a`,hair:`#8d4a24`,hairLen:1,top:`#1b5e20`,sleeve:`#a5d6a7`,skirt:`#33691e`,boot:`#5d4037`,belt:`#3e2723`,face:{eye:`#2e7d32`,shade:`#81c784`,lips:`#e57373`},arms:ut(`#e8b58a`),hat:`<path d="M38.6 25 Q50 19 61.4 25 L61 28 Q50 22.5 39 28 Z" fill="#2e7d32" ${K(1.4)}/><path d="M60 24 Q68 12 64 6 Q61 15 58 22 Z" fill="#fdd835" ${K(1.3)}/>`}),wt={};for(let e=1;e<=3;e++)wt[`hero_queen_base${e}`]=ft(e),wt[`hero_king_base${e}`]=xt(e),wt[`ally_${e}`]=Ct(e);for(let e of Object.keys(mt))wt[`hero_queen_${e}`]=mt[e]();for(let e of Object.keys(St))wt[`hero_king_${e}`]=St[e]();var Tt=Object.entries(wt).map(([e,t])=>e.startsWith(`ally`)?[e,116,237,rt,t]:[e,150,306,rt,t]),Et=[{id:`base`,name:`Royal Regalia`,cost:0,desc:`Gets bolder as you conquer
(stages 5 and 9)`},{id:`summer`,name:`Summer Festival`,cost:300,desc:`Sun, flowers and very little else`},{id:`leather`,name:`Midnight Leather`,cost:500,desc:`Black leather for night raids`},{id:`ball`,name:`Royal Ball`,cost:700,desc:`Silk, gold and a daring cut`},{id:`battle`,name:`Gilded Battle Armour`,cost:900,desc:`Gold plate where it counts`}];function Dt(e,t,n){return t===`base`?`hero_${e}_base${n}`:`hero_${e}_${t}`}var Ot=`#3a2415`,kt=`#f3c48a`,At=(e,t,n,r)=>`<ellipse cx="${e}" cy="${t}" rx="${n}" ry="${r}" fill="rgba(0,0,0,0.28)"/>`,J=(e=3)=>`stroke="${Ot}" stroke-width="${e}" stroke-linejoin="round" stroke-linecap="round"`,jt=(e,t,n=7)=>`<path d="${e}" fill="none" stroke="${Ot}" stroke-width="${n+4}" stroke-linecap="round" stroke-linejoin="round"/><path d="${e}" fill="none" stroke="${t}" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round"/>`,Mt=(e,t,n,r=`#e53935`)=>`
  <path d="M${e} ${t+n} L${e} ${t+12}" stroke="${Ot}" stroke-width="6" stroke-linecap="round"/>
  <path d="M${e} ${t+n} L${e} ${t+12}" stroke="#c98b4f" stroke-width="3" stroke-linecap="round"/>
  <path d="M${e} ${t} L${e+7} ${t+15} L${e-7} ${t+15} Z" fill="#dfe6ea" ${J(2.5)}/>
  <path d="M${e} ${t+n-14} L${e-7} ${t+n+2} L${e} ${t+n-3} Z" fill="${r}" ${J(2)}/>
  <path d="M${e} ${t+n-14} L${e+7} ${t+n+2} L${e} ${t+n-3} Z" fill="${r}" ${J(2)}/>`,Nt=(e,t,n,r)=>{let i=``;for(let a=0;a<10;a++){let o=-Math.PI/2+a*Math.PI/5,s=a%2==0?n:r;i+=`${a===0?`M`:`L`}${(e+Math.cos(o)*s).toFixed(1)} ${(t+Math.sin(o)*s).toFixed(1)} `}return i+`Z`};`${At(50,113,30,7)}${J()}${J()}${J()}${Mt(50,0,46)}${jt(`M33 66 Q26 50 38 40`,`#1e63b8`,8)}${jt(`M67 66 Q74 50 62 44`,`#1e63b8`,8)}${J(2.5)}${J(2.5)}${J(2.5)}${J(2.5)}${J(2.5)}${J()}${J()}`,`${At(50,103,24,6)}${J()}${J()}${J()}${Mt(50,6,40,`#fdd835`)}${jt(`M36 64 Q30 50 40 42`,`#6d4c41`,7)}${jt(`M64 64 Q70 52 60 46`,`#6d4c41`,7)}${J(2.5)}${J(2.5)}${J()}`;var Pt=Mt(10,2,92),Ft=Mt(10,2,70,`#8e24aa`),It=`
  <circle cx="30" cy="30" r="26" fill="#8a8a8a" ${J(4)}/>
  <ellipse cx="22" cy="21" rx="8" ry="5" fill="#b0b0b0"/>
  <circle cx="38" cy="36" r="5" fill="#6e6e6e"/><circle cx="24" cy="40" r="3" fill="#6e6e6e"/>`,Lt=`
  <circle cx="25" cy="25" r="21" fill="#f6c431" stroke="#8a5a00" stroke-width="4"/>
  <circle cx="25" cy="25" r="14" fill="none" stroke="#e0a400" stroke-width="2.5"/>
  <path d="M17 29 L17 19 L21 23 L25 16 L29 23 L33 19 L33 29 Z" fill="#e0a400"/>
  <ellipse cx="18" cy="15" rx="5" ry="3" fill="#fff6c8" opacity="0.8"/>`,Rt=`<path d="${Nt(50,54,44,20)}" fill="#ffd54f" ${J(5)}/>
  <path d="M38 36 L44 28" stroke="#fff8d0" stroke-width="5" stroke-linecap="round"/>`,zt=`<path d="${Nt(50,54,44,20)}" fill="#5b4636" ${J(5)}/>`,Bt=`
  <path d="M18 30 Q18 6 30 6 Q42 6 42 30" fill="none" ${J(10)}/>
  <path d="M18 30 Q18 6 30 6 Q42 6 42 30" fill="none" stroke="#b0bec5" stroke-width="5"/>
  <rect x="10" y="28" width="40" height="30" rx="6" fill="#f6c431" ${J(3.5)}/>
  <circle cx="30" cy="41" r="4" fill="${Ot}"/><rect x="28" y="42" width="4" height="9" fill="${Ot}"/>`,Vt=`
  <rect x="10" y="18" width="40" height="38" fill="#9e9e9e" ${J(3.5)}/>
  <path d="M8 6 L18 6 L18 14 L26 14 L26 6 L34 6 L34 14 L42 14 L42 6 L52 6 L52 20 L8 20 Z" fill="#bdbdbd" ${J(3.5)}/>
  <path d="M22 56 L22 42 Q30 32 38 42 L38 56 Z" fill="#6d4c41" ${J(3)}/>`,Ht=`
  ${At(60,130,40,8)}
  <path d="M52 132 L54 84 L66 84 L68 132 Z" fill="#7b4a26" ${J()}/>
  <circle cx="38" cy="74" r="28" fill="#2e7d32" ${J()}/>
  <circle cx="82" cy="74" r="28" fill="#2e7d32" ${J()}/>
  <circle cx="60" cy="46" r="34" fill="#388e3c" ${J()}/>
  <circle cx="60" cy="80" r="26" fill="#2e7d32"/>
  <circle cx="48" cy="38" r="12" fill="#66bb6a" opacity="0.7"/>
  <circle cx="30" cy="66" r="7" fill="#66bb6a" opacity="0.6"/>`,Ut=`
  ${At(50,132,30,6)}
  <rect x="44" y="108" width="12" height="24" fill="#7b4a26" ${J()}/>
  <path d="M50 4 L84 60 L68 60 L92 112 L8 112 L32 60 L16 60 Z" fill="#1b7a3a" ${J()}/>
  <path d="M50 14 L70 50 L56 48 Z" fill="#4caf50" opacity="0.7"/>`,Wt=`
  ${At(55,76,44,7)}
  <circle cx="30" cy="54" r="22" fill="#43a047" ${J()}/>
  <circle cx="80" cy="54" r="22" fill="#43a047" ${J()}/>
  <circle cx="55" cy="42" r="28" fill="#4caf50" ${J()}/>
  <circle cx="55" cy="60" r="20" fill="#43a047"/>
  <circle cx="45" cy="32" r="8" fill="#81c784" opacity="0.8"/>
  <circle cx="72" cy="50" r="4" fill="#e53935"/><circle cx="36" cy="58" r="4" fill="#e53935"/>`,Gt=`
  ${At(45,54,38,6)}
  <path d="M8 52 Q6 26 30 18 Q52 8 70 22 Q88 32 84 52 Z" fill="#9e9e9e" ${J()}/>
  <path d="M24 28 Q40 18 56 22" fill="none" stroke="#cfcfcf" stroke-width="5" stroke-linecap="round"/>`,Kt=`
  <circle cx="12" cy="20" r="5" fill="#fff59d" ${J(1.5)}/><circle cx="12" cy="20" r="2" fill="#ff9800"/>
  <circle cx="30" cy="12" r="5" fill="#f48fb1" ${J(1.5)}/><circle cx="30" cy="12" r="2" fill="#fff"/>
  <circle cx="44" cy="24" r="5" fill="#fff" ${J(1.5)}/><circle cx="44" cy="24" r="2" fill="#ffc107"/>`,qt=(e,t)=>`
  ${At(70,124,60,7)}
  <rect x="20" y="56" width="100" height="66" fill="#f3e5ab" ${J()}/>
  <path d="M20 70 L120 70 M20 96 L120 96" stroke="#d7c48a" stroke-width="2"/>
  <path d="M8 62 L70 12 L132 62 Z" fill="${e}" ${J()}/>
  <path d="M24 58 L70 22 L116 58" fill="none" stroke="${t}" stroke-width="4"/>
  <rect x="92" y="18" width="14" height="26" fill="#a1887f" ${J()}/>
  <path d="M58 122 L58 88 Q70 76 82 88 L82 122 Z" fill="#8d5524" ${J()}/>
  <rect x="30" y="80" width="18" height="18" fill="#90caf9" ${J(2.5)}/>
  <path d="M39 80 L39 98 M30 89 L48 89" stroke="${Ot}" stroke-width="2"/>
  <rect x="94" y="80" width="16" height="16" fill="#90caf9" ${J(2.5)}/>`,Jt=`
  <rect x="0" y="22" width="120" height="14" fill="#9a9a9a"/>
  <rect x="3" y="0" width="46" height="28" rx="2" fill="#b7b7b7" ${J()}/>
  <rect x="63" y="0" width="46" height="28" rx="2" fill="#b7b7b7" ${J()}/>
  <path d="M8 6 L30 6 M68 6 L90 6" stroke="#dcdcdc" stroke-width="4" stroke-linecap="round"/>
  <rect x="0" y="36" width="120" height="30" fill="#cdb894"/>
  <path d="M0 51 L120 51 M30 36 L30 51 M90 36 L90 51 M60 51 L60 66" stroke="#b39b72" stroke-width="2"/>
  <rect x="0" y="66" width="120" height="74" fill="#8c8c8c"/>
  <path d="M0 84 L120 84 M0 103 L120 103 M0 122 L120 122" stroke="#6f6f6f" stroke-width="3"/>
  <path d="M30 66 L30 84 M90 66 L90 84 M60 84 L60 103 M0 84 L0 103 M30 103 L30 122 M90 103 L90 122 M60 122 L60 140" stroke="#6f6f6f" stroke-width="3"/>
  <path d="M4 70 L24 70 M66 89 L84 89 M36 108 L54 108" stroke="#a8a8a8" stroke-width="3" stroke-linecap="round"/>
  <path d="M0 36 L120 36 M0 66 L120 66 M0 139 L120 139" stroke="${Ot}" stroke-width="3"/>`,Yt=`
  <path d="M4 100 L4 44 Q60 -14 116 44 L116 100 Z" fill="#7a7a7a" ${J(3.5)}/>
  <path d="M18 100 L18 48 Q60 4 102 48 L102 100 Z" fill="#6d4c41" ${J(3)}/>
  <path d="M39 100 L39 22 M60 100 L60 14 M81 100 L81 22" stroke="#4e342e" stroke-width="3"/>
  <path d="M18 56 L102 56 M18 84 L102 84" stroke="#455a64" stroke-width="6"/>
  <circle cx="30" cy="56" r="2.5" fill="#cfd8dc"/><circle cx="90" cy="56" r="2.5" fill="#cfd8dc"/>
  <circle cx="30" cy="84" r="2.5" fill="#cfd8dc"/><circle cx="90" cy="84" r="2.5" fill="#cfd8dc"/>`,Xt=`
  <rect x="6" y="0" width="5" height="96" fill="#6d4c41" ${J(2)}/>
  <circle cx="8.5" cy="3" r="4" fill="#f6c431" ${J(2)}/>
  <path d="M11 10 L44 10 L44 56 L27.5 46 L11 56 Z" fill="#1e63b8" ${J(2.5)}/>
  <path d="M19 32 L19 22 L23 26 L27.5 19 L32 26 L36 22 L36 32 Z" fill="#f6c431" ${J(1.5)}/>`,Zt=`
  ${At(60,94,50,6)}
  <path d="M14 70 L106 70 L100 80 L20 80 Z" fill="#8d5524" ${J()}/>
  <path d="M40 72 L56 30 L72 72" fill="none" stroke="${Ot}" stroke-width="10" stroke-linejoin="round"/>
  <path d="M40 72 L56 30 L72 72" fill="none" stroke="#a0683a" stroke-width="6" stroke-linejoin="round"/>
  ${jt(`M28 64 L96 14`,`#b07a45`,6)}
  <path d="M92 6 Q108 6 106 18 Q98 26 88 20 Z" fill="#6d4c41" ${J(2.5)}/>
  <circle cx="30" cy="84" r="10" fill="#6d4c41" ${J()}/><circle cx="30" cy="84" r="3" fill="${Ot}"/>
  <circle cx="92" cy="84" r="10" fill="#6d4c41" ${J()}/><circle cx="92" cy="84" r="3" fill="${Ot}"/>`,Qt={multishot:`
    <g transform="rotate(-24 50 92)">${Mt(50,8,76)}</g>
    <g transform="rotate(24 50 92)">${Mt(50,8,76)}</g>
    ${Mt(50,4,80)}`,rapid:`
    <path d="M10 40 L40 40 M4 56 L34 56 M14 72 L44 72" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.9"/>
    <g transform="rotate(60 50 50)">${Mt(50,6,84)}</g>`,power:`
    <path d="M50 6 L82 64 L58 56 L58 94 L42 94 L42 56 L18 64 Z" fill="#eceff1" ${J(4)}/>
    <path d="M50 16 L70 56 L50 48 Z" fill="#ffffff"/>
    <path d="M42 94 L58 94" ${J(4)}/>`,pierce:`
    <circle cx="50" cy="38" r="16" fill="#ef5350" ${J(3.5)}/><circle cx="50" cy="38" r="7" fill="#fff"/>
    <circle cx="50" cy="72" r="16" fill="#ef5350" ${J(3.5)}/><circle cx="50" cy="72" r="7" fill="#fff"/>
    ${Mt(50,2,94)}`,fire:`
    <path d="M50 4 Q74 30 70 52 Q82 44 80 30 Q96 56 84 78 Q72 98 50 98 Q24 98 16 76 Q8 52 30 34 Q28 52 40 58 Q30 30 50 4 Z" fill="#ff7043" ${J(4)}/>
    <path d="M50 40 Q66 58 62 76 Q58 90 48 90 Q34 88 34 74 Q34 62 44 56 Q44 66 50 68 Q46 54 50 40 Z" fill="#ffd54f"/>`,frost:`
    <g stroke="${Ot}" stroke-width="11" stroke-linecap="round">
      <path d="M50 8 L50 92 M14 29 L86 71 M14 71 L86 29"/></g>
    <g stroke="#b3e5fc" stroke-width="6" stroke-linecap="round">
      <path d="M50 8 L50 92 M14 29 L86 71 M14 71 L86 29"/>
      <path d="M40 16 L50 24 L60 16 M40 84 L50 76 L60 84"/></g>
    <circle cx="50" cy="50" r="9" fill="#e1f5fe" ${J(3)}/>`,crit:`
    <circle cx="50" cy="50" r="40" fill="#ef5350" ${J(4)}/>
    <circle cx="50" cy="50" r="28" fill="#ffffff"/>
    <circle cx="50" cy="50" r="17" fill="#ef5350"/>
    <circle cx="50" cy="50" r="7" fill="#ffffff"/>
    <path d="M50 2 L50 22 M50 78 L50 98 M2 50 L22 50 M78 50 L98 50" ${J(4)}/>`,masonry:`
    <rect x="8" y="22" width="84" height="66" rx="4" fill="#9e9e9e" ${J(4)}/>
    <path d="M8 44 L92 44 M8 66 L92 66 M36 22 L36 44 M64 22 L64 44 M22 44 L22 66 M50 44 L50 66 M78 44 L78 66 M36 66 L36 88 M64 66 L64 88" stroke="${Ot}" stroke-width="3"/>
    <path d="M14 28 L30 28 M56 50 L72 50" stroke="#d6d6d6" stroke-width="4" stroke-linecap="round"/>
    <path d="M58 6 L94 6 L94 18 L58 18 Z" fill="#8d6e63" ${J(3)}/>`,ally:`
    <circle cx="50" cy="56" r="30" fill="${kt}" ${J(4)}/>
    <path d="M18 66 Q12 14 50 12 Q88 14 82 66 Q78 38 50 36 Q22 38 18 66 Z" fill="#2e7d32" ${J(4)}/>
    <ellipse cx="40" cy="60" rx="4" ry="5" fill="${Ot}"/><ellipse cx="60" cy="60" rx="4" ry="5" fill="${Ot}"/>
    <path d="M40 74 Q50 82 60 74" fill="none" ${J(3.5)}/>
    <path d="M50 12 L72 2" ${J(4)}/>`,catapult:`
    <path d="M6 70 L24 64 M10 86 L30 76 M18 52 L34 50" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.9"/>
    <circle cx="60" cy="56" r="32" fill="#8a8a8a" ${J(4.5)}/>
    <ellipse cx="50" cy="44" rx="10" ry="6" fill="#bdbdbd"/>
    <circle cx="70" cy="66" r="6" fill="#6e6e6e"/>`,bomb:`
    <circle cx="46" cy="58" r="34" fill="#37474f" ${J(4.5)}/>
    <ellipse cx="34" cy="46" rx="9" ry="6" fill="#78909c"/>
    <rect x="58" y="16" width="16" height="14" rx="3" fill="#607d8b" ${J(3)} transform="rotate(35 66 23)"/>
    <path d="M72 18 Q80 6 90 10" fill="none" stroke="#a1887f" stroke-width="4"/>
    <path d="${Nt(90,10,10,4)}" fill="#ffd54f" ${J(2)}/>`,feast:`
    <path d="M30 70 Q8 40 40 20 Q72 6 80 40 Q86 66 58 72 Z" fill="#c0703a" ${J(4)}/>
    <path d="M40 26 Q60 18 70 34" fill="none" stroke="#e8a06a" stroke-width="6" stroke-linecap="round"/>
    <path d="M42 66 L24 86" ${J(14)}/><path d="M42 66 L24 86" stroke="#fff3e0" stroke-width="8" stroke-linecap="round"/>
    <circle cx="20" cy="84" r="8" fill="#fff3e0" ${J(3)}/><circle cx="28" cy="92" r="8" fill="#fff3e0" ${J(3)}/>`,chest:`
    <path d="M10 44 Q10 18 50 18 Q90 18 90 44 Z" fill="#a0612d" ${J(4)}/>
    <rect x="10" y="44" width="80" height="44" rx="4" fill="#8d5524" ${J(4)}/>
    <path d="M10 44 L90 44" ${J(4)}/>
    <path d="M30 20 L30 88 M70 20 L70 88" stroke="#f6c431" stroke-width="6"/>
    <rect x="42" y="38" width="16" height="18" rx="3" fill="#f6c431" ${J(3)}/>
    <circle cx="50" cy="16" r="6" fill="#ffd54f" opacity="0.9"/>`,seer:`
    <path d="M24 92 L76 92 L68 76 L32 76 Z" fill="#8d6e63" ${J(4)}/>
    <circle cx="50" cy="46" r="34" fill="#7e57c2" ${J(4)}/>
    <circle cx="50" cy="46" r="24" fill="#b39ddb" opacity="0.6"/>
    <ellipse cx="38" cy="32" rx="9" ry="6" fill="#ede7f6"/>
    <path d="${Nt(58,52,9,4)}" fill="#fff59d"/>`,coin:`<g transform="translate(5 5) scale(1.8)">${Lt}</g>`,tower:`<g transform="translate(6 2) scale(1.45)">${Vt}</g>`},$t=[[`arrow`,20,96,`0 0 20 100`,Pt],[`enemy_arrow`,16,62,`0 0 20 78`,Ft],[`boulder`,70,70,`0 0 60 60`,It],[`coin`,50,50,`0 0 50 50`,Lt],[`star`,100,100,`0 0 100 100`,Rt],[`star_empty`,100,100,`0 0 100 100`,zt],[`lock`,60,64,`0 0 60 64`,Bt],[`tower_icon`,60,60,`0 0 60 60`,Vt],[`tree`,170,196,`0 0 120 140`,Ht],[`pine`,130,176,`0 0 100 136`,Ut],[`bush`,130,96,`0 0 110 82`,Wt],[`rock`,100,66,`0 0 92 60`,Gt],[`flowers`,70,42,`0 0 56 32`,Kt],[`house_red`,190,172,`0 0 140 130`,qt(`#e0533c`,`#b23a26`)],[`house_blue`,190,172,`0 0 140 130`,qt(`#3f7fcf`,`#2a5ea3`)],[`wall_tile`,180,210,`0 0 120 140`,Jt],[`gate`,220,184,`0 0 120 100`,Yt],[`banner`,60,132,`0 0 46 98`,Xt],[`catapult`,170,140,`0 0 120 100`,Zt],...Object.entries(Qt).map(([e,t])=>[`ic_${e}`,128,128,`0 0 100 100`,t]),...nt,...Tt];function en(e,t,n,r){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${e}" width="${t}" height="${n}">${r}</svg>`}var Y=`#2e1a10`,tn=`0 0 200 300`,nn=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),rn=(e,t,n)=>`#`+nn(e).map((e,r)=>Math.round(e+(nn(t)[r]-e)*n).toString(16).padStart(2,`0`)).join(``),an=(e,t=.3)=>rn(e,`#ffffff`,t),on=(e,t=.3)=>rn(e,`#000000`,t),X=(e=2.6)=>`stroke="${Y}" stroke-width="${e}" stroke-linejoin="round" stroke-linecap="round"`,sn=(e,t,n=.28,r=.28,i=1,a=1)=>`<linearGradient id="${e}" x1="0" y1="0" x2="${i}" y2="${a}"><stop offset="0" stop-color="${an(t,n)}"/><stop offset="0.55" stop-color="${t}"/><stop offset="1" stop-color="${on(t,r)}"/></linearGradient>`,cn={torso:`M91 90 L109 90 C110 104 116 112 138 118 C148 122 149 136 145 148 C147 160 145 172 138 184 C131 196 125 206 125 216 C126 232 142 252 148 300 L56 300 C60 252 76 232 77 216 C77 206 71 196 63 184 C56 172 54 160 56 148 C52 136 54 122 64 118 C86 112 90 104 91 90 Z`,high:`M64 120 C80 132 120 132 136 120 C148 124 149 136 145 148 C147 160 145 172 138 184 C131 196 125 206 125 218 L77 218 C77 206 71 196 63 184 C56 172 54 160 56 148 C52 136 54 124 64 120 Z`,sweet:`M55 148 C60 136 86 132 100 152 C114 132 140 136 145 148 C147 160 145 172 138 184 C131 196 125 206 125 218 L77 218 C77 206 71 196 63 184 C56 172 53 160 55 148 Z`,crop:`M55 150 C60 138 86 134 100 154 C114 134 140 138 145 150 C147 162 145 172 139 183 C126 192 112 188 100 190 C88 188 74 192 61 183 C55 172 53 162 55 150 Z`,sweetEdge:`M55 148 C60 136 86 132 100 152 C114 132 140 136 145 148`,cropEdge:`M55 150 C60 138 86 134 100 154 C114 134 140 138 145 150`,highEdge:`M64 120 C80 132 120 132 136 120`,skirt:`M77 216 L125 216 C134 236 146 262 152 300 L52 300 C58 262 68 236 77 216 Z`,low:`M74 234 C90 240 112 240 128 234 C136 254 146 276 151 300 L53 300 C58 276 66 254 74 234 Z`,raisedUpper:`M66 118 C52 108 40 92 36 74 C34 64 44 58 50 64 C54 82 62 98 74 110 Z`,raisedFore:`M36 76 C40 54 56 40 80 38 L82 50 C64 52 52 62 48 78 Z`,hipUpper:`M134 120 C150 124 160 146 166 172 C168 182 160 188 154 182 C150 162 142 144 132 136 Z`,hipFore:`M166 174 C162 196 148 212 132 226 L126 216 C140 204 150 190 154 178 Z`,hand:`M122 214 C128 209 136 212 137 220 C136 229 127 231 121 226 Z`,face:`M77 60 C76 38 89 30 100 30 C111 30 124 38 123 60 C123 80 113 95 100 97 C87 95 77 80 77 60 Z`},ln={waves:{back:`M72 52 C62 16 138 16 128 52 C142 74 150 104 146 136 C144 156 150 172 140 182 C128 188 122 174 124 156 C120 132 114 114 108 104 L92 104 C86 114 80 132 76 156 C78 174 72 188 60 182 C50 172 56 156 54 136 C50 104 58 74 72 52 Z`,lines:`M60 116 C66 134 58 150 64 168 M140 116 C134 134 142 150 136 168`,front:`M77 60 C74 32 92 22 108 24 C124 26 129 44 124 60 C121 48 114 40 104 40 C94 40 86 46 82 56 C80 60 78 63 77 60 Z`,roll:!0},flow:{back:`M70 52 C60 16 140 16 130 52 C146 80 156 120 154 160 C152 196 160 220 146 236 C132 240 128 220 130 196 C126 150 116 118 108 104 L92 104 C84 118 74 150 70 196 C72 220 68 240 54 236 C40 220 48 196 46 160 C44 120 54 80 70 52 Z`,lines:`M56 120 C62 150 50 176 58 206 M144 120 C138 150 150 176 142 206`,front:`M77 60 C74 32 92 22 108 24 C124 26 129 44 124 60 C121 48 114 40 104 40 C94 40 86 46 82 56 C80 60 78 63 77 60 Z`,roll:!0},ponytail:{back:`M76 54 C70 20 130 20 124 54 C128 72 120 92 112 100 L88 100 C80 92 72 72 76 54 Z M116 28 C150 22 164 58 154 100 C150 124 160 146 152 160 C140 150 136 126 140 102 C146 72 138 46 114 40 Z`,lines:`M146 70 C150 92 144 112 148 134`,front:`M77 58 C75 32 92 22 106 24 C122 26 128 42 124 58 C118 44 106 36 92 42 C84 46 80 52 77 58 Z`},bob:{back:`M70 50 C62 16 138 16 130 50 C136 72 138 94 128 104 L72 104 C62 94 64 72 70 50 Z`,lines:``,front:`M77 58 C75 28 92 20 100 20 C110 20 126 28 123 58 L122 46 C110 42 90 42 78 46 Z`},braid:{back:`M74 54 C66 18 134 18 126 54 C134 72 136 96 132 116 L68 116 C64 96 66 72 74 54 Z`,lines:``,front:`M77 60 C74 32 92 22 108 24 C124 26 129 44 124 60 C121 48 114 40 104 40 C94 40 86 46 82 56 C80 60 78 63 77 60 Z`,braid:!0}};function un(e){let t=ln[e.hairStyle||`waves`],n=`<path d="${t.back}" fill="url(#hr)" ${X()} fill-rule="nonzero"/>`;return t.lines&&(n+=`<path d="${t.lines}" fill="none" stroke="${on(e.hair,.35)}" stroke-width="1.6" stroke-linecap="round"/>`),n+=`<path d="M66 70 C61 92 60 112 63 132" fill="none" stroke="#fff" stroke-opacity="0.22" stroke-width="3.4" stroke-linecap="round"/>`,n}function dn(e){let t=ln[e.hairStyle||`waves`],n=``;if(t.braid){for(let e=0;e<8;e++)n+=`<ellipse cx="${124+e*2.2}" cy="${100+e*12}" rx="9.5" ry="7.5" fill="url(#hr)" ${X(2)}/>`;n+=`<path d="M138 196 L142 208 M141 196 L146 206" stroke="${on(e.hair,.3)}" stroke-width="2"/><rect x="134" y="191" width="10" height="5" rx="2" fill="#6d4c41" ${X(1.4)}/>`}return n+=`<path d="${t.front}" fill="url(#hr)" ${X()}/>`,t.roll&&(n+=`<path d="M75 47 C67 30 82 17 97 24 C88 26 82 33 84 43 Z" fill="url(#hr)" ${X(2.2)}/><path d="M80 37 C82 31 88 28 91 31" fill="none" stroke="${on(e.hair,.35)}" stroke-width="1.6"/>`),n+=`<path d="M92 28 C104 24 116 28 121 40" fill="none" stroke="#fff" stroke-opacity="0.4" stroke-width="2.6" stroke-linecap="round"/>`,n}function fn(e){let t=e.eye||`#3f6fb5`,n=e.shade||`#a1789a`,r=e.lips||`#d81b45`,i=e=>`<circle cx="${e}" cy="63.4" r="3.7" fill="${t}"/><circle cx="${e}" cy="63.6" r="1.7" fill="#140b06"/><circle cx="${e+1.2}" cy="62" r="1" fill="#fff"/>`,a=`<path d="M81 62 C85 54 94 53.5 98 61 C94 57 85 57.5 81 62 Z" fill="${n}" opacity="0.75"/>
    <path d="M82 63 C86 58 93 58 96 63 C93 66.4 86 66.4 82 63 Z" fill="#fff"/>${i(89.4)}
    <path d="M81 63.4 C85 57.4 93 57 97 62.6" fill="none" stroke="${Y}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M81.2 63.2 L77.6 60.4 M83 60.4 L80.6 57.4 M86 58.6 L84.8 55.4" stroke="${Y}" stroke-width="1.4" stroke-linecap="round"/>`,o=e.wink?`<path d="M104 63.6 C108 67 114 67 118 63.4" fill="none" stroke="${Y}" stroke-width="2.2" stroke-linecap="round"/>
       <path d="M118 63.4 L121.6 61.4 M116.4 65.2 L119.6 65.8" stroke="${Y}" stroke-width="1.4" stroke-linecap="round"/>`:`<path d="M119 62 C115 54 106 53.5 102 61 C106 57 115 57.5 119 62 Z" fill="${n}" opacity="0.75"/>
       <path d="M104 63 C107 58 114 58 118 63 C114 66.4 107 66.4 104 63 Z" fill="#fff"/>${i(110.8)}
       <path d="M103 62.6 C107 57 115 57.4 119 63.4" fill="none" stroke="${Y}" stroke-width="2.4" stroke-linecap="round"/>
       <path d="M118.8 63.2 L122.4 60.4 M117 60.4 L119.4 57.4 M114 58.6 L115.2 55.4" stroke="${Y}" stroke-width="1.4" stroke-linecap="round"/>`;return`
  <path d="${cn.face}" fill="url(#sk)" ${X()}/>
  <path d="M86 92 C94 98 106 98 114 92 C109 97 91 97 86 92 Z" fill="${on(e.skin,.25)}" opacity="0.5"/>
  ${e.mask||``}
  ${a}${o}
  <path d="M80 52 C85 46.5 92 46 97.5 49" fill="none" stroke="${Y}" stroke-width="1.7" stroke-linecap="round"/>
  <path d="M102.5 49 C108 46 115 46.5 120 52" fill="none" stroke="${Y}" stroke-width="1.7" stroke-linecap="round"/>
  <path d="M100.6 66 C101.6 71.5 102.4 74.6 99 76.4" fill="none" stroke="${on(e.skin,.3)}" stroke-width="1.3" stroke-linecap="round"/>
  <ellipse cx="84" cy="75" rx="7" ry="3.6" fill="#ff6f6f" opacity="0.3"/><ellipse cx="116" cy="75" rx="7" ry="3.6" fill="#ff6f6f" opacity="0.3"/>
  <path d="M91 83.5 C94 80.4 97.6 80 100 82 C102.4 80 106 80.4 109 83.5 C104 85.2 96 85.2 91 83.5 Z" fill="${r}" ${X(1.1)}/>
  <path d="M91.4 83.8 C95 90.8 105 90.8 108.6 83.8 C104 85.8 96 85.8 91.4 83.8 Z" fill="${on(r,.08)}" ${X(1.1)}/>
  <ellipse cx="103" cy="87.2" rx="2.6" ry="1" fill="#fff" opacity="0.65"/>
  ${e.mole===!1?``:`<circle cx="113" cy="80.5" r="0.95" fill="${Y}"/>`}`}var pn={high:cn.high,sweet:cn.sweet,crop:cn.crop},mn={high:cn.highEdge,sweet:cn.sweetEdge,crop:cn.cropEdge};function hn(e){let t=e.top.kind,n=e.top.fill,r=``;if(t===`shell`)return r+=`<path d="M56 158 C60 134 88 130 99 156 C86 171 66 173 56 158 Z" fill="url(#cl)" ${X()}/>
      <path d="M144 158 C140 134 112 130 101 156 C114 171 134 173 144 158 Z" fill="url(#cl)" ${X()}/>
      <path d="M64 158 L68 142 M72 162 L77 140 M81 163 L86 141 M90 160 L94 146 M136 158 L132 142 M128 162 L123 140 M119 163 L114 141 M110 160 L106 146" stroke="${on(n,.25)}" stroke-width="1.3"/>`,r;let i=t===`halter`?`crop`:t;if(r+=`<path d="${pn[i]}" fill="url(#cl)" ${X()}/>`,r+=`<path d="M58 168 C66 184 88 186 98 172 M142 168 C134 184 112 186 102 172" fill="none" stroke="${on(n,.35)}" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M68 152 C74 146 84 146 90 152 M110 152 C116 146 126 146 132 152" fill="none" stroke="#fff" stroke-opacity="0.35" stroke-width="3" stroke-linecap="round"/>`,e.top.trim&&(r+=`<path d="${mn[i]}" fill="none" stroke="${e.top.trim}" stroke-width="3.2" stroke-linecap="round"/>`),e.top.laces){let t=i===`crop`?186:214,n=``;for(let e=160;e<t-6;e+=9)n+=`M95 ${e} L105 ${e+7} M105 ${e} L95 ${e+7} `;r+=`<path d="${n}" stroke="${e.top.laces}" stroke-width="1.5"/>`}return e.top.armor&&(r+=`<circle cx="66" cy="160" r="1.6" fill="${Y}"/><circle cx="134" cy="160" r="1.6" fill="${Y}"/><circle cx="100" cy="${i===`crop`?182:200}" r="1.8" fill="${Y}"/>`,i===`high`&&(r+=`<path d="M78 192 C90 196 110 196 122 192 M80 206 C92 209 108 209 120 206 M100 176 L100 214" fill="none" stroke="${on(n,.35)}" stroke-width="1.5"/>`)),t===`halter`&&(r+=`<path d="M74 146 L92 98 M126 146 L108 98" stroke="${Y}" stroke-width="5.4" stroke-linecap="round"/><path d="M74 146 L92 98 M126 146 L108 98" stroke="${n}" stroke-width="3.2" stroke-linecap="round"/>`),e.top.straps&&(r+=`<path d="M68 142 L74 116 M132 142 L126 116" stroke="${Y}" stroke-width="4.8" stroke-linecap="round"/><path d="M68 142 L74 116 M132 142 L126 116" stroke="${n}" stroke-width="2.8" stroke-linecap="round"/>`),e.top.sleeves&&i===`high`&&(r+=`<ellipse cx="60" cy="125" rx="13" ry="10" fill="${e.top.sleeves}" ${X(2.2)}/><ellipse cx="140" cy="125" rx="13" ry="10" fill="${e.top.sleeves}" ${X(2.2)}/>`),e.top.print&&(r+=e.top.print),r}function gn(e){let t=e.bottom,n=t.low,r=n?234:216,i=t.hem??304,a=``;if(t.kind===`strips`){for(let e=0;e<9;e++){let n=60+e*9.2;a+=`<path d="M${n} ${r+4} L${n+9} ${r+4} L${n+8.6+(e-4)*.8} ${i} L${n+.4+(e-4)*.8} ${i} Z" fill="${e%2?on(t.fill,.2):t.fill}" ${X(1.6)}/>`}return a+=`<path d="${n?`M74 232 C90 238 112 238 128 232 L131 244 C112 250 90 250 71 244 Z`:`M77 214 L125 214 L128 226 C110 230 92 230 74 226 Z`}" fill="${t.belt||`#c58b2a`}" ${X(2)}/>`,a}let o=n?cn.low:cn.skirt;if(a+=`<clipPath id="hem"><rect x="0" y="0" width="200" height="${i}"/></clipPath>
    <g clip-path="url(#hem)"><path d="${o}" fill="url(#bt)" ${X()}/></g>`,i<300){let n=t.kind===`tattered`,r=``;if(n)for(let e=50;e<=152;e+=8)r+=`${e===50?`M`:`L`}${e} ${i+(e/8%2?5:-2)} `;else r=`M48 ${i} C80 ${i+6} 120 ${i+6} 154 ${i}`;a+=`<path d="${r}" fill="none" ${X(2.4)}/>`,a+=`<path d="M101 ${i+4} L101 300" stroke="${on(e.skin,.28)}" stroke-width="1.6"/>`}if(a+=`<path d="M90 ${r+14} C88 ${r+40} 86 ${r+60} 82 ${Math.min(i,300)-4} M116 ${r+14} C118 ${r+40} 122 ${r+60} 126 ${Math.min(i,300)-4}" fill="none" stroke="${on(t.fill,.3)}" stroke-width="1.5"/>`,t.scales){let e=``;for(let t=r+12;t<Math.min(i,300)-6;t+=12)for(let n=70;n<134;n+=12)e+=`M${n+(t/12%2?6:0)} ${t} q6 7 12 0 `;a+=`<path d="${e}" fill="none" stroke="${an(t.fill,.35)}" stroke-width="1.1"/>`}return t.slit&&(a+=`<path d="M128 300 C129 282 131 266 134 250 C137 266 140 282 143 300 Z" fill="url(#sk)" ${X(2)}/>`),t.knot&&(a+=`<circle cx="126" cy="${r+10}" r="6" fill="${t.fill}" ${X(1.8)}/><path d="M126 ${r+16} L134 ${r+36} M126 ${r+16} L119 ${r+34}" stroke="${t.fill}" stroke-width="5" stroke-linecap="round"/>`),t.belt&&(a+=`<path d="${n?`M74 232 C90 238 112 238 128 232 L130 241 C112 247 90 247 72 241 Z`:`M77 213 L125 213 L126 222 C110 225 92 225 76 222 Z`}" fill="${t.belt}" ${X(1.8)}/><rect x="96" y="${n?236:215}" width="9" height="7" rx="1.5" fill="#f6c431" ${X(1.2)}/>`),a}function _n(e){e.tier;let t=e.top.fill,n=[`crop`,`halter`,`shell`].includes(e.top.kind),r=`<defs>${sn(`sk`,e.skin,.22,.2)}${sn(`hr`,e.hair,.3,.35,.3,1)}${sn(`cl`,t,.3,.28)}${sn(`bt`,e.bottom.fill,.25,.3)}</defs>`,i=``;e.cape&&(i+=`<path d="M60 118 C40 180 32 250 28 300 L172 300 C168 250 160 180 140 118 Z" fill="${e.cape}" ${X()}/><path d="M66 128 C50 186 44 250 42 300 L158 300 C156 250 150 186 134 128 Z" fill="${an(e.cape,.12)}"/>`),i+=un(e),e.behind&&(i+=e.behind);let a=e.gloves?e.gloves:`url(#sk)`;i+=`<path d="${cn.raisedUpper}" fill="url(#sk)" ${X()}/><ellipse cx="43" cy="70" rx="8" ry="8" fill="url(#sk)"/><path d="${cn.raisedFore}" fill="${a}" ${X()}/>`,i+=`<path d="${cn.torso}" fill="url(#sk)" ${X()}/>`,i+=`<path d="M80 122 C88 124 94 122 98 119 M102 119 C106 122 112 124 120 122" fill="none" stroke="${on(e.skin,.25)}" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M62 150 C66 140 80 134 96 146 M104 146 C120 134 134 140 138 150" fill="none" stroke="${on(e.skin,.22)}" stroke-width="1.3" opacity="0.7" stroke-linecap="round"/>
    <path d="M100 146 C99 152 99 156 100 160" fill="none" stroke="${on(e.skin,.3)}" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M146 150 C150 180 136 200 128 214" fill="none" stroke="${on(e.skin,.2)}" stroke-width="5" opacity="0.25"/>`,n&&(i+=`<path d="M101 200 L101 224" stroke="${on(e.skin,.2)}" stroke-width="1.2" opacity="0.6"/><path d="M100 228 C101.4 230 101.4 232 100 233.6" fill="none" stroke="${on(e.skin,.35)}" stroke-width="1.4"/>`),i+=gn({...e,bottom:{...e.bottom,low:e.bottom.low??n}}),i+=e.queenFit?gwQueenBodice(hn(e),true):hn(e),e.collar&&(i+=e.collar),e.necklace&&(i+=e.necklace);let o=e.gloves?e.gloves:`url(#sk)`;return i+=`<path d="${cn.hipUpper}" fill="url(#sk)" ${X()}/><ellipse cx="160" cy="178" rx="7.5" ry="7" fill="${o}"/><path d="${cn.hipFore}" fill="${o}" ${X()}/>`,e.shoulder&&(i+=e.shoulder),e.handItem&&(i+=e.handItem),i+=`<path d="${cn.hand}" fill="${e.gloves||`url(#sk)`}" ${X(2.2)}/><path d="M125 219 L131 224 M127 215 L134 219" stroke="${on(e.skin,.3)}" stroke-width="1.1"/>`,i+=`<g transform="rotate(-4 100 96)">`,i+=fn(e),e.earrings&&(i+=`<circle cx="78.5" cy="76" r="4" fill="none" stroke="${e.earrings}" stroke-width="1.8"/><circle cx="121.5" cy="76" r="4" fill="none" stroke="${e.earrings}" stroke-width="1.8"/>`),i+=dn(e),e.head&&(i+=e.head),i+=`</g>`,e.front&&(i+=e.front),r+i}var vn={torso:`M86 86 L114 86 C115 100 126 108 150 114 C162 118 164 134 160 150 C156 170 146 184 140 200 C136 220 134 250 134 300 L66 300 C66 250 64 220 60 200 C54 184 44 170 40 150 C36 134 38 118 50 114 C74 108 85 100 86 86 Z`,tunic:`M50 114 C74 108 86 102 90 96 L100 126 L110 96 C114 102 126 108 150 114 C162 118 164 134 160 150 C156 170 146 184 140 200 C136 220 134 250 134 266 L66 266 C66 250 64 220 60 200 C54 184 44 170 40 150 C36 134 38 118 50 114 Z`,openL:`M50 114 C74 108 86 102 90 96 C84 130 72 160 74 190 C76 220 84 250 88 266 L66 266 C66 250 64 220 60 200 C54 184 44 170 40 150 C36 134 38 118 50 114 Z`,openR:`M150 114 C126 108 114 102 110 96 C116 130 128 160 126 190 C124 220 116 250 112 266 L134 266 C134 250 136 220 140 200 C146 184 156 170 160 150 C164 134 162 118 150 114 Z`,raisedUpper:`M58 118 C40 110 28 90 26 70 C26 58 40 54 46 62 C50 80 60 96 72 108 Z`,raisedFore:`M28 72 C34 46 54 30 82 28 L84 42 C62 44 50 56 44 76 Z`,sideUpper:`M150 116 C166 126 172 150 172 176 C172 186 160 188 158 178 C156 158 150 140 142 128 Z`,sideFore:`M172 176 C174 200 174 220 172 240 L160 240 C160 220 158 200 158 180 Z`,face:`M78 56 C78 32 90 24 100 24 C110 24 122 32 122 56 C122 72 119 84 112 90 C107 95 93 95 88 90 C81 84 78 72 78 56 Z`,pants:`M64 262 C80 268 120 268 136 262 L137 300 L63 300 Z`};function yn(e){return`
  <ellipse cx="78" cy="60" rx="4" ry="6.5" fill="url(#sk)" ${X(1.8)}/><ellipse cx="122" cy="60" rx="4" ry="6.5" fill="url(#sk)" ${X(1.8)}/>
  <path d="${vn.face}" fill="url(#sk)" ${X()}/>
  <path d="M80 64 C82 84 92 93 100 93 C108 93 118 84 120 64 C116 78 108 86 100 86 C92 86 84 78 80 64 Z" fill="#4e342e" opacity="0.2"/>
  <path d="M85 58 C88 55 94 55 96 58 C93 60.4 88 60.4 85 58 Z M104 58 C106 55 112 55 115 58 C112 60.4 107 60.4 104 58 Z" fill="#fff"/>
  <circle cx="90.6" cy="57.9" r="2.6" fill="${e.eye||`#5d4037`}"/><circle cx="109.4" cy="57.9" r="2.6" fill="${e.eye||`#5d4037`}"/>
  <circle cx="90.6" cy="58" r="1.2" fill="#140b06"/><circle cx="109.4" cy="58" r="1.2" fill="#140b06"/>
  <circle cx="91.4" cy="57" r="0.7" fill="#fff"/><circle cx="110.2" cy="57" r="0.7" fill="#fff"/>
  <path d="M84.4 58.2 C88 54.4 94 54.2 96.6 57.4 M103.4 57.4 C106 54.2 112 54.4 115.6 58.2" fill="none" stroke="${Y}" stroke-width="2" stroke-linecap="round"/>
  <path d="M82 50.5 C87 47 93 47 97.5 49.5 M102.5 49.5 C107 47 113 47 118 50.5" fill="none" stroke="${Y}" stroke-width="3.2" stroke-linecap="round"/>
  <path d="M101 58 C103 66 104 70 100.6 72 C98.6 72.4 96.6 71.6 95.6 70.4" fill="none" stroke="${on(e.skin,.32)}" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M91.5 79.6 C97 82.4 104 81.4 109.4 76.6" fill="none" stroke="${Y}" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M95 83.6 C99 84.8 103 84.6 106 82.8" fill="none" stroke="${on(e.skin,.3)}" stroke-width="1.2" stroke-linecap="round"/>
  <path d="M100 89 L100 91.4" stroke="${on(e.skin,.35)}" stroke-width="1.1"/>
  <path d="M78 52 C74 26 92 16 104 18 C120 20 128 34 122 54 C120 42 114 34 104 34 C96 38 88 34 82 40 C80 44 79 48 78 52 Z" fill="url(#hr)" ${X()}/>
  <path d="M78 52 L79 64 L82 64 L81 50 Z M122 54 L121 64 L118 64 L119 52 Z" fill="url(#hr)"/>
  <path d="M90 22 C102 18 114 22 119 32" fill="none" stroke="#fff" stroke-opacity="0.35" stroke-width="2.4" stroke-linecap="round"/>`}var bn=`<path d="M82 30 L79 10 L89 19 L100 4 L111 19 L121 10 L118 30 C106 26 94 26 82 30 Z" fill="#f6c431" ${X(2.2)}/>
  <path d="M85 26.5 C95 23.5 105 23.5 115 26.5" fill="none" stroke="#c98f12" stroke-width="1.6"/><circle cx="100" cy="18" r="2.6" fill="#e53935" ${X(1)}/>
  <circle cx="90" cy="23" r="1.6" fill="#42a5f5"/><circle cx="110" cy="23" r="1.6" fill="#42a5f5"/>`;function xn(e){let t=`<defs>${sn(`sk`,e.skin,.2,.22)}${sn(`hr`,e.hair,.25,.35,.3,1)}${sn(`cl`,e.shirt?.fill||`#888888`,.3,.3)}</defs>`,n=``;e.cape&&(n+=`<path d="M52 118 C40 200 30 260 26 300 L174 300 C170 260 160 200 148 118 Z" fill="${e.cape}" ${X()}/><path d="M60 126 C50 200 44 260 42 300 L158 300 C156 260 150 200 140 126 Z" fill="${an(e.cape,.12)}"/>`),n+=`<path d="M168 118 Q194 210 168 300" fill="none" stroke="${Y}" stroke-width="7.5" stroke-linecap="round"/><path d="M168 118 Q194 210 168 300" fill="none" stroke="#b5733a" stroke-width="4.2" stroke-linecap="round"/><path d="M168 118 L168 300" stroke="#f7f2e2" stroke-width="1.4"/>`;let r=e.shirt?.sleeves;return n+=`<path d="${vn.raisedUpper}" fill="${r||`url(#sk)`}" ${X()}/><ellipse cx="36" cy="66" rx="10" ry="9" fill="url(#sk)"/><path d="${vn.raisedFore}" fill="url(#sk)" ${X()}/>`,r||(n+=`<path d="M36 92 C34 80 36 70 42 64" fill="none" stroke="${on(e.skin,.25)}" stroke-width="1.6" stroke-linecap="round"/>`),n+=`<path d="${vn.torso}" fill="url(#sk)" ${X()}/>`,n+=`<path d="M80 120 C88 122 94 120 98 116 M102 116 C106 120 112 122 120 120" fill="none" stroke="${on(e.skin,.3)}" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M52 150 C58 166 80 172 98 158 M148 150 C142 166 120 172 102 158" fill="none" stroke="${on(e.skin,.3)}" stroke-width="2" stroke-linecap="round"/>
    <path d="M100 136 L100 160" stroke="${on(e.skin,.25)}" stroke-width="1.3"/>
    <path d="M100 168 L100 252 M84 186 C92 190 98 189 100 187 C102 189 108 190 116 186 M84 208 C92 211 98 210 100 208 C102 210 108 211 116 208 M86 230 C93 232 98 231 100 230 C102 231 107 232 114 230" fill="none" stroke="${on(e.skin,.28)}" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M80 176 C78 200 80 230 86 252 M120 176 C122 200 120 230 114 252 M70 228 C80 246 90 258 96 266 M130 228 C120 246 110 258 104 266" fill="none" stroke="${on(e.skin,.22)}" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M99 246 C101 248 101 250 99 251.6" fill="none" stroke="${on(e.skin,.4)}" stroke-width="1.3"/>
    <path d="M58 132 C66 128 76 128 84 132" fill="none" stroke="#fff" stroke-opacity="0.3" stroke-width="3" stroke-linecap="round"/>`,n+=`<path d="${vn.pants}" fill="${e.pants||`#263238`}" ${X()}/>`,e.legs&&(n+=e.legs),e.shirt&&(n+=e.shirt.svg),e.belt!==!1&&(n+=`<path d="M64 258 C80 264 120 264 136 258 L137 268 C120 274 80 274 63 268 Z" fill="${e.belt||`#4e342e`}" ${X(2)}/><rect x="94" y="261" width="12" height="9" rx="2" fill="#f6c431" ${X(1.2)}/>`),e.chest&&(n+=e.chest),n+=`<path d="${vn.sideUpper}" fill="${r||`url(#sk)`}" ${X()}/><ellipse cx="165" cy="180" rx="8" ry="7" fill="url(#sk)"/><path d="${vn.sideFore}" fill="url(#sk)" ${X()}/>`,e.bracers&&(n+=`<path d="M159 206 L173 206 L173 226 L159 226 Z" fill="${e.bracers}" ${X(2)}/><path d="M30 64 L42 56 L48 68 L36 76 Z" fill="${e.bracers}" ${X(2)}/>`),n+=`<ellipse cx="170" cy="242" rx="9" ry="8" fill="url(#sk)" ${X(2.2)}/>`,e.shoulder&&(n+=e.shoulder),n+=`<path d="M86 86 L114 86 L115 104 C108 110 92 110 85 104 Z" fill="url(#sk)"/>`,n+=`<g transform="rotate(3 100 90)">${yn(e)}${bn}</g>`,e.collar&&(n+=e.collar),t+n}var Sn=`#f7cfa8`,Cn=`#e2aa7e`,wn={queenFit:true,skin:Sn,hair:`#f2c14e`,hairStyle:`waves`,eye:`#2f6fd1`,shade:`#8a7fc9`,lips:`#d81b45`,earrings:`#f6c431`},Tn=`<path d="M84 32 L82 13 L91 21 L100 7 L109 21 L118 13 L116 32 C106 28 94 28 84 32 Z" fill="#f6c431" ${X(2)}/>
  <circle cx="100" cy="20" r="2.4" fill="#e53935" ${X(1)}/><circle cx="91" cy="25.5" r="1.5" fill="#42a5f5"/><circle cx="109" cy="25.5" r="1.5" fill="#42a5f5"/>`,En=`<path d="M58 122 C80 110 120 110 142 122 L140 133 C120 122 80 122 60 133 Z" fill="#fafafa" ${X(2)}/>
  <circle cx="72" cy="122" r="1.3" fill="${Y}"/><circle cx="90" cy="117.5" r="1.3" fill="${Y}"/><circle cx="110" cy="117.5" r="1.3" fill="${Y}"/><circle cx="128" cy="122" r="1.3" fill="${Y}"/>`,Dn=`<path d="M84 112 C92 124 108 124 116 112" fill="none" stroke="#fff" stroke-width="3.4" stroke-dasharray="0.1 4.6" stroke-linecap="round"/>`,On=(e=`#e91e63`)=>`<path d="M88 104 C96 108 104 108 112 104" fill="none" stroke="#141414" stroke-width="4"/><path d="M100 107 C98 104 96 106 97 108 C98 110 100 111 100 111 C100 111 102 110 103 108 C104 106 102 104 100 107 Z" fill="${e}" ${X(.8)}/>`,kn=e=>{let t={base1:1,base2:2,base3:3};if(t[e]){let n=t[e];return _n({...wn,tier:n,cape:`#c62828`,collar:n===1?En:``,head:Tn,top:{kind:[`high`,`sweet`,`crop`][n-1],fill:`#1e63b8`,trim:`#f6c431`,sleeves:`#f6c431`},bottom:{fill:`#1a4f99`,hem:[304,294,276][n-1],belt:`#c9a227`},necklace:n>1?Dn:``})}return{summer:()=>_n({...wn,tier:3,top:{kind:`halter`,fill:`#ff7043`,print:`<circle cx="70" cy="164" r="3" fill="#fff59d"/><circle cx="128" cy="166" r="3" fill="#fff59d"/><circle cx="84" cy="174" r="2.4" fill="#fff"/><circle cx="116" cy="176" r="2.4" fill="#fff"/>`},bottom:{fill:`#26c6da`,hem:272,knot:!0,low:!0},head:Tn+`<circle cx="80" cy="44" r="7" fill="#ff4081" ${X(1.4)}/><circle cx="80" cy="44" r="2.4" fill="#ffeb3b"/>`,mole:!0}),leather:()=>_n({...wn,tier:2,lips:`#9e1b42`,gloves:`#1a1a1a`,top:{kind:`sweet`,fill:`#222222`,laces:`#e53935`,trim:`#555555`},bottom:{fill:`#2b2b2b`,hem:268},necklace:On(`#f6c431`),head:Tn}),ball:()=>_n({...wn,tier:2,hairStyle:`flow`,lips:`#b0124f`,gloves:`#efe3f7`,top:{kind:`sweet`,fill:`#6a1b9a`,trim:`#f6c431`},bottom:{fill:`#6a1b9a`,slit:!0},necklace:`<path d="M84 110 C92 122 108 122 116 110" fill="none" stroke="#f6c431" stroke-width="2"/><path d="M100 121 L104 127 L100 133 L96 127 Z" fill="#4fc3f7" ${X(1)}/>`,head:Tn}),battle:()=>_n({...wn,tier:3,cape:`#c62828`,top:{kind:`crop`,fill:`#e0a82e`,trim:`#fff1b8`,armor:!0},bottom:{kind:`strips`,fill:`#e0a82e`,hem:282,belt:`#c58b2a`,low:!0},shoulder:`<ellipse cx="140" cy="124" rx="18" ry="12" fill="#e0a82e" ${X(2.2)}/><path d="M126 120 C134 114 146 114 154 120" fill="none" stroke="#fff1b8" stroke-width="2"/>`,head:Tn})}[e]()},An=e=>{let t={skin:Cn,hair:`#3e2723`,pants:`#263238`},n=e=>({sleeves:e});switch(e){case`base1`:return xn({...t,cape:`#c62828`,shirt:{fill:`#1e63b8`,...n(`#1e63b8`),svg:`<path d="${vn.tunic}" fill="url(#cl)" ${X()}/><path d="M90 96 L100 126 L110 96" fill="none" stroke="#f6c431" stroke-width="3"/>
        <path d="M52 150 C58 166 80 172 98 158 M148 150 C142 166 120 172 102 158 M100 128 L100 258" fill="none" stroke="${on(`#1e63b8`,.35)}" stroke-width="1.6"/>`},collar:`<path d="M48 116 C74 106 126 106 152 116 L150 128 C126 118 74 118 50 128 Z" fill="#fafafa" ${X(2)}/><circle cx="66" cy="117" r="1.4" fill="${Y}"/><circle cx="134" cy="117" r="1.4" fill="${Y}"/>`});case`base2`:return xn({...t,cape:`#c62828`,shirt:{fill:`#f5f0e6`,...n(`#f5f0e6`),svg:`<path d="${vn.openL}" fill="url(#cl)" ${X()}/><path d="${vn.openR}" fill="url(#cl)" ${X()}/><path d="M60 150 C64 180 68 210 72 240 M140 150 C136 180 132 210 128 240" fill="none" stroke="#d6cdbd" stroke-width="1.4"/>`}});case`base3`:return xn({...t,cape:`#c62828`,bracers:`#6d4c41`});case`summer`:return xn({...t,belt:!1,pants:`#26c6da`,legs:`<circle cx="80" cy="282" r="4" fill="#ff4081"/><circle cx="118" cy="288" r="4" fill="#ffeb3b"/><circle cx="100" cy="292" r="3" fill="#fff"/>`,chest:(()=>{let e=``,t=[`#ff4081`,`#ffeb3b`,`#ff7043`,`#ffffff`];for(let n=0;n<=14;n++){let r=72+n*4,i=112+Math.sin(n/14*Math.PI)*26;e+=`<circle cx="${r}" cy="${i.toFixed(1)}" r="4.2" fill="${t[n%4]}" ${X(1.1)}/>`}return e})()});case`leather`:return xn({...t,pants:`#1c1c1c`,belt:`#111111`,bracers:`#2b2b2b`,shirt:{fill:`#2b2b2b`,svg:`<path d="${vn.openL}" fill="url(#cl)" ${X()}/><path d="${vn.openR}" fill="url(#cl)" ${X()}/><circle cx="76" cy="150" r="1.8" fill="#cfd8dc"/><circle cx="74" cy="190" r="1.8" fill="#cfd8dc"/><circle cx="124" cy="150" r="1.8" fill="#cfd8dc"/><circle cx="126" cy="190" r="1.8" fill="#cfd8dc"/>`}});case`ball`:return xn({...t,pants:`#1c1c1c`,cape:`#4a148c`,shirt:{fill:`#fff8e1`,...n(`#fff8e1`),svg:`<path d="${vn.openL}" fill="url(#cl)" ${X()}/><path d="${vn.openR}" fill="url(#cl)" ${X()}/>`},chest:`<path d="M50 120 L142 262 L130 268 L42 130 Z" fill="#c62828" ${X(2)}/><circle cx="136" cy="264" r="6" fill="#f6c431" ${X(1.4)}/>`});case`battle`:return xn({...t,cape:`#c62828`,bracers:`#e0a82e`,legs:(()=>{let e=``;for(let t=0;t<8;t++){let n=64+t*9;e+=`<path d="M${n} 266 L${n+9} 266 L${n+8.6} 300 L${n+.4} 300 Z" fill="${t%2?`#8d6e63`:`#a1887f`}" ${X(1.6)}/>`}return e})(),chest:`<path d="M48 120 L132 262 M152 120 L68 262" stroke="${Y}" stroke-width="9" stroke-linecap="round"/><path d="M48 120 L132 262 M152 120 L68 262" stroke="#6d4c41" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="189" r="6" fill="#f6c431" ${X(1.4)}/>`,shoulder:`<ellipse cx="150" cy="122" rx="22" ry="15" fill="#e0a82e" ${X(2.4)}/><path d="M132 118 C142 110 158 110 168 118" fill="none" stroke="#fff1b8" stroke-width="2.4"/>`})}return``},jn=e=>[`high`,`sweet`,`crop`][e-1],Mn=e=>[304,290,272][e-1],Nn={grunt:e=>_n({tier:e,skin:`#f7cba3`,hair:`#b5532a`,eye:`#2e7d32`,shade:`#a1887f`,lips:`#d32f2f`,earrings:`#f6c431`,top:{kind:jn(e),fill:`#8d5524`,laces:`#f3e5c0`,sleeves:`#f3e5c0`},bottom:{fill:`#5d4037`,hem:Mn(e),kind:`tattered`,belt:`#3e2723`},behind:`<path d="M118 126 L168 34" stroke="${Y}" stroke-width="12" stroke-linecap="round"/><path d="M118 126 L168 34" stroke="#8d5524" stroke-width="8" stroke-linecap="round"/><ellipse cx="170" cy="28" rx="13" ry="17" fill="#9c6331" transform="rotate(30 170 28)" ${X()}/><circle cx="166" cy="24" r="2" fill="${Y}"/><circle cx="174" cy="32" r="2" fill="${Y}"/>`,head:`<path d="M77 42 C84 18 116 18 123 42 C110 33 90 33 77 42 Z" fill="#e53935" ${X(2)}/><circle cx="90" cy="30" r="1.6" fill="#fff"/><circle cx="104" cy="27" r="1.6" fill="#fff"/><circle cx="114" cy="33" r="1.6" fill="#fff"/><path d="M121 38 L134 44 L126 50 Z M123 41 L130 54" fill="#e53935" ${X(1.8)}/>`}),runner:e=>_n({tier:e,skin:`#f3d1b5`,hair:`#1f2a30`,hairStyle:`ponytail`,eye:`#8e24aa`,shade:`#6a1b9a`,lips:`#8e244d`,top:{kind:jn(e),fill:`#37474f`,trim:`#6a1b9a`},bottom:{fill:`#37474f`,hem:[292,280,266][e-1],belt:`#6a1b9a`},necklace:On(`#9c27b0`),mask:`<path d="M78 61 C85 51 96 53 100 59 C104 53 115 51 122 61 C119 71 108 71 102 66 C100 64.5 100 64.5 98 66 C92 71 81 71 78 61 Z" fill="#4a148c" ${X(1.4)}/>`,handItem:`<path d="M128 228 L132 228 L130 266 Z" fill="#cfd8dc" ${X(1.6)}/><path d="M123 228 L137 228" ${X(3)}/>`}),archer:e=>_n({tier:e,skin:`#eebd91`,hair:`#f2c14e`,hairStyle:`braid`,eye:`#1565c0`,shade:`#7cb342`,lips:`#d84315`,top:{kind:jn(e),fill:`#2e7d32`,trim:`#a5d6a7`,sleeves:`#a5d6a7`},bottom:{fill:`#795548`,hem:Mn(e),belt:`#4e342e`},behind:`<path d="M52 20 Q10 110 54 200" fill="none" stroke="${Y}" stroke-width="8" stroke-linecap="round"/><path d="M52 20 Q10 110 54 200" fill="none" stroke="#a0683a" stroke-width="4.5" stroke-linecap="round"/><path d="M52 20 L54 200" stroke="#f7f2e2" stroke-width="1.2"/>`,head:`<path d="M118 40 C134 20 140 6 134 0 C128 12 120 24 114 36 Z" fill="#e53935" ${X(1.8)}/>`}),brute:e=>_n({tier:e,skin:`#c68c5f`,hair:`#3e2723`,eye:`#4e342e`,shade:`#8d6e63`,lips:`#b71c1c`,top:{kind:jn(e),fill:`#c58b2a`,trim:`#ffe08a`,armor:!0},bottom:{kind:`strips`,fill:`#a1887f`,hem:[304,292,280][e-1],belt:`#c58b2a`},behind:`<path d="M172 300 L172 20" stroke="${Y}" stroke-width="7" stroke-linecap="round"/><path d="M172 300 L172 20" stroke="#8d5524" stroke-width="4" stroke-linecap="round"/><path d="M172 0 L180 24 L164 24 Z" fill="#cfd8dc" ${X(2)}/>`,shoulder:`<ellipse cx="140" cy="124" rx="18" ry="12" fill="#c58b2a" ${X(2.2)}/>`,head:`<path d="M76 56 C74 22 126 22 124 56 L116 56 C114 40 86 40 84 56 Z" fill="#c58b2a" ${X(2.2)}/><path d="M80 26 C90 -2 110 -2 120 26 C110 14 90 14 80 26 Z" fill="#e53935" ${X(2)}/>`}),seductress:e=>_n({tier:e,skin:`#f3d1b5`,hair:`#5a1036`,hairStyle:`flow`,eye:`#7b1fa2`,shade:`#ad1457`,lips:`#b0003a`,wink:!0,gloves:`#151515`,top:{kind:e===1?`sweet`:jn(e),fill:`#c2185b`,trim:`#ff80ab`,straps:e===1},bottom:{fill:`#c2185b`,slit:e<3,hem:e===3?278:304},necklace:On(`#ff4081`),handItem:`<path d="M140 212 C150 196 154 186 152 176" fill="none" stroke="#2e7d32" stroke-width="2.4"/><circle cx="152" cy="172" r="7" fill="#e53935" ${X(1.6)}/><path d="M148 170 C152 166 156 170 152 174" fill="none" stroke="#b71c1c" stroke-width="1.4"/>`,head:`<path d="M80 40 C80 34 86 34 87 38 C88 34 94 34 93 40 C93 45 87 49 86.5 49.5 C86 49 80 45 80 40 Z" fill="#ff4081" ${X(1.4)}/>`}),siren:e=>_n({tier:e,skin:`#f7cba3`,hair:`#26a69a`,hairStyle:`flow`,eye:`#00897b`,shade:`#4dd0e1`,lips:`#ec407a`,top:e===3?{kind:`shell`,fill:`#ffccbc`}:{kind:jn(e),fill:`#4db6ac`,trim:`#ffccbc`},bottom:{fill:`#00897b`,hem:Mn(e),scales:!0,low:e===3},necklace:Dn,head:`<path d="M120 30 L123 22 L126 30 L134 30.6 L127.6 35.2 L130 43 L123 38.4 L116 43 L118.4 35.2 L112 30.6 Z" fill="#ff8a65" ${X(1.4)}/>`}),boss:e=>_n({tier:e,skin:`#f7cba3`,hair:`#e65100`,hairStyle:`flow`,eye:`#ffb300`,shade:`#4a148c`,lips:`#7f0000`,cape:`#b71c1c`,top:{kind:jn(e),fill:`#455a64`,trim:`#f6c431`,armor:!0},bottom:{kind:`strips`,fill:`#37474f`,hem:[304,290,278][e-1],belt:`#263238`},behind:`<path d="M122 150 L170 30" stroke="${Y}" stroke-width="8" stroke-linecap="round"/><path d="M122 150 L170 30" stroke="#6d4c41" stroke-width="5" stroke-linecap="round"/>
      <path d="M168 38 Q196 14 198 60 Q186 48 166 52 Z" fill="#cfd8dc" ${X(2.2)}/><path d="M168 38 Q150 10 136 46 Q150 42 164 50 Z" fill="#cfd8dc" ${X(2.2)}/>`,shoulder:`<ellipse cx="140" cy="124" rx="19" ry="13" fill="#37474f" ${X(2.2)}/><path d="M128 114 L124 100 M140 111 L140 96 M152 114 L157 100" stroke="#cfd8dc" stroke-width="3.4" stroke-linecap="round"/>`,head:`<path d="M84 36 C66 28 58 10 62 0 C68 12 78 20 90 28 Z M116 36 C134 28 142 10 138 0 C132 12 122 20 110 28 Z" fill="#fff8e1" ${X(2)}/>`+Tn}),dancer:e=>_n({tier:e,skin:`#e8b58a`,hair:`#1a1a1a`,hairStyle:`flow`,eye:`#5d4037`,shade:`#ffb300`,lips:`#c2185b`,earrings:`#f6c431`,top:{kind:jn(e),fill:`#c62828`,trim:`#f6c431`},bottom:{fill:`#e53935`,hem:Mn(e),belt:`#f6c431`,slit:e<3},necklace:`<path d="M84 112 C92 124 108 124 116 112" fill="none" stroke="#f6c431" stroke-width="2.4"/>`,head:`<path d="M78 44 Q100 34 122 44" fill="none" stroke="#f6c431" stroke-width="3"/>`+[84,92,100,108,116].map((e,t)=>`<circle cx="${e}" cy="${44-Math.sin(t/4*Math.PI)*6+5}" r="3" fill="#f6c431" ${X(1)}/>`).join(``)}),enchantress:e=>_n({tier:e,skin:`#f7cfa8`,hair:`#b39ddb`,eye:`#7e57c2`,shade:`#9575cd`,lips:`#ad1457`,top:{kind:jn(e),fill:`#5e35b1`,trim:`#e1bee7`,sleeves:`#d1c4e9`},bottom:{fill:`#4527a0`,hem:Mn(e),belt:`#d1c4e9`},behind:`<path d="M170 300 L170 48" stroke="${Y}" stroke-width="7" stroke-linecap="round"/><path d="M170 300 L170 48" stroke="#6d4c41" stroke-width="4" stroke-linecap="round"/>
      <circle cx="170" cy="32" r="26" fill="#e1bee7" opacity="0.45"/><path d="M170 10 L182 32 L170 54 L158 32 Z" fill="#ce93d8" ${X(2.2)}/><path d="M166 22 L170 16 L174 22" stroke="#fff" stroke-width="2" fill="none"/>`,head:`<path d="M100 36 L102.6 42 L109 42.4 L104 46.4 L105.8 52.8 L100 49.2 L94.2 52.8 L96 46.4 L91 42.4 L97.4 42 Z" fill="#fff59d" ${X(1.4)}/>`}),icewitch:e=>_n({tier:e,skin:`#fbe3d6`,hair:`#eceff1`,hairStyle:`flow`,eye:`#4fc3f7`,shade:`#81d4fa`,lips:`#5c6bc0`,top:{kind:jn(e),fill:`#4fc3f7`,trim:`#e1f5fe`,sleeves:`#e1f5fe`},bottom:{fill:`#0288d1`,hem:Mn(e),belt:`#e1f5fe`},behind:`<path d="M168 300 L172 70" stroke="#b3e5fc" stroke-width="5" stroke-linecap="round"/><path d="M172 46 L172 82 M154 64 L190 64 M159 51 L185 77 M185 51 L159 77" stroke="#e1f5fe" stroke-width="4" stroke-linecap="round"/>`,head:`<path d="M60 42 Q100 26 140 42 Q100 54 60 42 Z" fill="#01579b" ${X(2.2)}/><path d="M78 38 L122 36 L140 2 Z" fill="#0277bd" ${X(2.2)}/><path d="M80 36 Q100 32 121 34" stroke="#b3e5fc" stroke-width="3" fill="none"/>`}),burglar:e=>_n({tier:e,skin:`#f3d1b5`,hair:`#212121`,hairStyle:`ponytail`,eye:`#ffb300`,shade:`#424242`,lips:`#ad1457`,top:{kind:jn(e),fill:`#263238`,trim:`#9e9e9e`},bottom:{fill:`#263238`,hem:[292,280,266][e-1],belt:`#424242`},mask:`<path d="M78 61 C85 51 96 53 100 59 C104 53 115 51 122 61 C119 71 108 71 102 66 C100 64.5 100 64.5 98 66 C92 71 81 71 78 61 Z" fill="#111" ${X(1.4)}/>`,behind:`<path d="M134 74 C168 52 198 92 184 132 C174 154 142 150 134 128 Z" fill="#a1887f" ${X(2.4)}/><path d="M162 92 l0 26 M156 98 q6 -6 12 0 q-12 6 0 12 q-6 6 -12 0" fill="none" stroke="#f6c431" stroke-width="2.4"/>`,head:`<path d="M80 34 L84 8 L97 26 Z M120 34 L116 8 L103 26 Z" fill="#141414" ${X(2)}/><path d="M85 26 L86 15 L92 23 Z M115 26 L114 15 L108 23 Z" fill="#f48fb1"/>`}),temptress:e=>_n({tier:e,skin:`#f7cfa8`,hair:`#c62828`,hairStyle:`flow`,eye:`#2e7d32`,shade:`#43a047`,lips:`#c2185b`,top:{kind:jn(e),fill:`#2e7d32`,trim:`#f6c431`,sleeves:`#a5d6a7`},bottom:{fill:`#1b5e20`,slit:e<3,hem:e===3?278:304},necklace:`<path d="M88 104 C96 108 104 108 112 104" fill="none" stroke="#f6c431" stroke-width="3.4"/><circle cx="100" cy="109" r="3.2" fill="#43a047" ${X(1)}/>`}),cupid:e=>_n({tier:e,skin:`#fde0cf`,hair:`#f48fb1`,eye:`#ec407a`,shade:`#f48fb1`,lips:`#e91e63`,mole:!1,top:{kind:jn(e),fill:`#fce4ec`,trim:`#ec407a`,sleeves:`#ffffff`},bottom:{fill:`#f8bbd0`,hem:Mn(e),belt:`#ec407a`},behind:`<path d="M66 122 C30 86 6 104 10 138 C22 132 22 148 38 150 C38 138 50 140 60 132 Z" fill="#ffffff" ${X(2.2)}/><path d="M134 122 C170 86 194 104 190 138 C178 132 178 148 162 150 C162 138 150 140 140 132 Z" fill="#ffffff" ${X(2.2)}/>
      <path d="M26 118 C36 116 46 120 54 128 M174 118 C164 116 154 120 146 128" stroke="#e0e0e0" stroke-width="2" fill="none"/>`,handItem:`<path d="M134 214 L168 178" stroke="${Y}" stroke-width="4" stroke-linecap="round"/><path d="M134 214 L168 178" stroke="#c98b4f" stroke-width="2.2"/><path d="M164 174 C164 169 170 169 171 173 C172 169 178 169 178 174 C178 179 172 183 171 184 C170 183 164 179 164 174 Z" fill="#ff4081" ${X(1.4)}/>`,head:`<path d="M78 40 C78 34 84 34 85 38 C86 34 92 34 91 40 C91 45 85 49 84.5 49.5 C84 49 78 45 78 40 Z" fill="#ff4081" ${X(1.4)}/>`}),fatale:e=>_n({tier:e,skin:`#f3d1b5`,hair:`#141414`,hairStyle:`bob`,eye:`#2e2e2e`,shade:`#3a3a3a`,lips:`#d50000`,gloves:`#141414`,top:{kind:jn(e),fill:`#151515`,trim:`#d50000`},bottom:{fill:`#151515`,slit:e<3,hem:e===3?276:304},necklace:Dn,handItem:`<rect x="138" y="196" width="14" height="20" rx="4" fill="#f48fb1" ${X(1.8)}/><rect x="141.5" y="189" width="7" height="8" fill="#f6c431" ${X(1.4)}/><path d="M154 186 C160 182 164 186 170 182" stroke="#f8bbd0" stroke-width="2" fill="none"/>`}),whip:e=>_n({tier:e,skin:`#f3d1b5`,hair:`#8d2c2c`,hairStyle:`ponytail`,eye:`#6d4c41`,shade:`#8d6e63`,lips:`#b71c1c`,top:{kind:jn(e),fill:`#1a1a1a`,laces:`#e53935`},bottom:{fill:`#212121`,hem:[292,280,266][e-1],belt:`#c62828`},collar:`<path d="M56 146 C52 126 58 118 68 118 L82 140 L72 ${e===3?182:206} C62 190 58 168 56 146 Z" fill="#c62828" ${X(2)}/><path d="M144 146 C148 126 142 118 132 118 L118 140 L128 ${e===3?182:206} C138 190 142 168 144 146 Z" fill="#c62828" ${X(2)}/>`,handItem:`<path d="M130 224 C156 238 176 236 178 262 C180 286 156 292 146 300" fill="none" stroke="${Y}" stroke-width="6" stroke-linecap="round"/><path d="M130 224 C156 238 176 236 178 262 C180 286 156 292 146 300" fill="none" stroke="#6d4c41" stroke-width="3.4" stroke-linecap="round"/>`,head:`<path d="M106 36 L138 26 L132 2 L108 10 Z" fill="#141414" ${X(2)}/><path d="M107.5 30 L136 21.5" stroke="#c62828" stroke-width="4"/><path d="M98 40 L146 26" ${X(4)}/>`}),vampire:e=>_n({tier:e,skin:`#f3e6ee`,hair:`#141414`,hairStyle:`flow`,eye:`#d50000`,shade:`#6a1b9a`,lips:`#8b0000`,cape:`#141414`,top:{kind:jn(e),fill:`#7f0000`,trim:`#141414`},bottom:{fill:`#4a0000`,slit:e<3,hem:e===3?278:304},behind:`<path d="M60 122 C38 84 42 50 60 38 C62 70 70 98 82 114 Z M140 122 C162 84 158 50 140 38 C138 70 130 98 118 114 Z" fill="#141414" ${X(2.2)}/><path d="M62 112 C48 86 50 62 60 52 C62 76 70 96 78 108 Z M138 112 C152 86 150 62 140 52 C138 76 130 96 122 108 Z" fill="#8b0000"/>`,necklace:`<path d="M88 104 C96 108 104 108 112 104" fill="none" stroke="#141414" stroke-width="4"/><path d="M100 107 L104 113 L100 119 L96 113 Z" fill="#d50000" ${X(1)}/>`,head:`<path d="M86 34 Q100 22 114 34 Q100 28 86 34 Z" fill="#141414" ${X(1.6)}/><circle cx="100" cy="28.6" r="2.4" fill="#d50000"/>`}),pirate:e=>_n({tier:e,skin:`#e8b58a`,hair:`#6d4c41`,eye:`#5d4037`,shade:`#a1887f`,lips:`#c62828`,earrings:`#f6c431`,top:{kind:jn(e),fill:`#212121`,laces:`#f6c431`,sleeves:`#fafafa`},bottom:{fill:`#8d1c1c`,hem:Mn(e),belt:`#c62828`},shoulder:e>1?`<ellipse cx="140" cy="128" rx="14" ry="11" fill="#fafafa" ${X(2)}/>`:``,handItem:`<path d="M134 220 C160 200 176 170 180 136" fill="none" stroke="${Y}" stroke-width="7" stroke-linecap="round"/><path d="M134 220 C160 200 176 170 180 136" fill="none" stroke="#cfd8dc" stroke-width="4" stroke-linecap="round"/><path d="M126 214 Q134 226 144 216" fill="none" stroke="#f6c431" stroke-width="4"/>`,head:`<path d="M64 42 C78 12 122 12 136 42 C122 32 112 38 100 30 C88 38 78 32 64 42 Z" fill="#212121" ${X(2.2)}/><path d="M68 39 C82 20 118 20 132 39" fill="none" stroke="#f6c431" stroke-width="2.4"/><path d="M118 20 C130 4 144 2 150 8 C140 10 130 16 122 24 Z" fill="#e53935" ${X(1.6)}/>`}),empress:e=>_n({tier:e,skin:`#f8e9ef`,hair:`#e3f2fd`,hairStyle:`flow`,eye:`#29b6f6`,shade:`#90caf9`,lips:`#5c6bc0`,cape:`#81d4fa`,top:{kind:jn(e),fill:`#e1f5fe`,trim:`#4fc3f7`,sleeves:`#ffffff`},bottom:{fill:`#b3e5fc`,hem:Mn(e),belt:`#81d4fa`},collar:`<path d="M58 122 C80 110 120 110 142 122 L140 133 C120 122 80 122 60 133 Z" fill="#ffffff" ${X(2)}/>`,behind:`<path d="M170 300 L170 50" stroke="#b3e5fc" stroke-width="6" stroke-linecap="round"/><path d="M170 18 L175 40 L194 44 L175 48 L170 70 L165 48 L146 44 L165 40 Z" fill="#e1f5fe" ${X(2)}/>`,head:`<path d="M80 34 L77 8 L89 22 L100 2 L111 22 L123 8 L120 34 C108 30 92 30 80 34 Z" fill="#b3e5fc" ${X(2)}/><path d="M100 10 L100 26" stroke="#fff" stroke-width="2"/>`})},Pn=e=>_n({tier:e,skin:`#eebd91`,hair:`#8d4a24`,hairStyle:`ponytail`,eye:`#2e7d32`,shade:`#81c784`,lips:`#e05561`,mole:!1,top:{kind:jn(e),fill:`#1b5e20`,trim:`#fdd835`,sleeves:`#a5d6a7`},bottom:{fill:`#33691e`,hem:Mn(e),belt:`#3e2723`},behind:`<rect x="138" y="70" width="18" height="70" rx="5" fill="#6d4c41" transform="rotate(20 147 105)" ${X(2)}/><path d="M150 72 L156 52 L160 72 M158 76 L166 58 L168 78" fill="#eceff1" ${X(1.6)}/>`,head:`<path d="M77 47 C90 39 110 39 123 47 L123 52 C110 44 90 44 77 52 Z" fill="#2e7d32" ${X(1.8)}/><path d="M120 44 C136 26 140 12 134 6 C128 18 122 30 116 40 Z" fill="#fdd835" ${X(1.6)}/>`});function Fn(e){let t;return(t=e.match(/^hero_queen_(.+)$/))?kn(t[1]):(t=e.match(/^hero_king_(.+)$/))?An(t[1]):(t=e.match(/^ally_(\d)$/))?Pn(+t[1]):(t=e.match(/^en_(.+)_(\d)$/))&&Nn[t[1]]?Nn[t[1]](+t[2]):``}function createCampaignSave() {
  const key = 'CapacitorStorage.' + In;
  const preference = new Set(['sound','music','vibrate','reducedEffects']);
  const plain = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  const count = (value,max=Number.MAX_SAFE_INTEGER) => Number.isFinite(value) ? Math.max(0,Math.min(max,Math.floor(value))) : 0;
  const copy = value => JSON.parse(JSON.stringify(value));
  const same = (a,b) => JSON.stringify(a) === JSON.stringify(b);
  function normalize(raw) {
    const d = Ln(), s = {...d,...raw};
    for(const k of ['gold','bestWave']) s[k]=count(s[k]);
    s.unlocked=Math.max(1,count(s.unlocked,ee.length));
    for(const k of ['stars','armory','stats','mastery']) s[k]=plain(s[k])?{...s[k]}:{};
    s.stars=Object.fromEntries(Object.entries(s.stars).filter(([k])=>/^\d+$/.test(k)&&Number(k)<ee.length).map(([k,v])=>[k,count(v,3)]));
    s.unlocked=campaignOpenCount(s);
    s.trials=Object.fromEntries(Object.entries(plain(s.trials)?s.trials:{}).filter(([k])=>s.stars[k]>0&&/^\d+$/.test(k)).map(([k,v])=>[k,count(v,3)]));
    s.armory=Object.fromEntries(te.filter(u=>s.armory[u.id]!==undefined).map(u=>[u.id,count(s.armory[u.id],u.max)]));
    for(const k of Object.keys(d.stats))s.stats[k]=count(s.stats[k]);
    for(const k of Object.keys(d.mastery))s.mastery[k]=count(s.mastery[k]);
    s.ruler=['king','queen'].includes(s.ruler)?s.ruler:null;
    for(const k of ['owned','seenFoes'])s[k]=Array.isArray(s[k])?[...new Set(s[k].filter(x=>typeof x==='string'))]:d[k];
    if(!s.owned.includes('base'))s.owned.unshift('base');
    if(!s.owned.includes(s.outfit))s.outfit='base';
    if(!plain(s.equipment))s.equipment=d.equipment;
    s.equipment={...s.equipment,owned:Array.isArray(s.equipment.owned)?s.equipment.owned.filter(x=>typeof x==='string'):[],equipped:plain(s.equipment.equipped)?s.equipment.equipped:{}};
    if(!Array.isArray(s.powers))s.powers=d.powers;
    if(!plain(s.legacy))delete s.legacy;
    for(const k of ['sound','vibrate','seenTutorial'])if(typeof s[k]!=='boolean')s[k]=d[k];
    if(typeof s.music!=='boolean')s.music=s.sound;
    return s;
  }
  const initial = () => normalize(Ln());
  let alertTimer, base, latestTask=0, pending=null, notice='', needsRepair=false;
  // A failed primary write and a missing second copy have different consequences.
  // Keep these states separate so Retry can never claim a session is durable early.
  let volatile=null, lastGood=null, backupFailed=false, minimized=false, showStatus=null;
  const revision=s=>s?._gwRevision??0;
  function inform(text,retry,label='Retry save',alternate=null) {
    notice=text;
    if(!retry)minimized=false;
    showStatus=retry?()=>{minimized=false;inform(text,retry,label,alternate);}:null;
    if(typeof document==='undefined'||!document.body||!document.createElement)return;
    if(typeof clearTimeout==='function')clearTimeout(alertTimer);
    const render=()=>{
      const n=document.createElement('aside');
      n.id='gw-save-status';n.setAttribute('role','status');n.setAttribute('aria-label','Save status');
      const button=(label,fn)=>{
        const b=document.createElement('button');b.textContent=label;b.type='button';
        b.onclick=async()=>{b.disabled=true;try{await fn();}finally{b.disabled=false;}};
        n.append(b);
      };
      if(retry&&minimized){
        n.setAttribute('data-compact','true');
        button(volatile||unsaved.size?'Unsaved':'Save alert',showStatus);
      }else{
        n.textContent=text;
        if(retry){
          n.append(document.createElement('br'));
          button(label,retry);
          if(alternate)button(alternate.label,alternate.run);
          if(volatile&&typeof Blob==='function'&&typeof URL.createObjectURL==='function'){
            button('Export session',()=>{
              const url=URL.createObjectURL(new Blob([JSON.stringify(mergeChanges(volatile.data,unsaved).next)],{type:'application/json'}));
              const link=document.createElement('a');link.href=url;link.download='Gatewarden-session.json';
              link.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
            });
          }
          button('Dismiss',()=>{minimized=true;render();});
        }
      }
      document.getElementById('gw-save-status')?.remove?.();
      document.body.append(n);
      if(!retry&&typeof setTimeout==='function')alertTimer=setTimeout(()=>n.remove(),10000);
    };
    render();
  }
  const knownOutfit=id=>Et.some(o=>o.id===id);
  const validRank=(id,n)=>Number.isSafeInteger(n)&&n>=0&&te.some(u=>u.id===id&&n<=u.max);
  const claimStage=id=>/^(0|[1-9]\d*)$/.test(id)&&Number(id)<ee.length;
  function valid(value){
    // Validate the unmodified record. Coercing malformed fields to defaults first
    // would let a damaged primary outrank a healthy backup of the same revision.
    const whole=n=>Number.isSafeInteger(n)&&n>=0;
    const strings=a=>Array.isArray(a)&&a.every(x=>typeof x==='string'&&x.length>0);
    if(!plain(value))return false;
    if(!['gold','unlocked','bestWave'].some(k=>Object.hasOwn(value,k))&&
       !['king','queen'].includes(value.ruler)&&!['stars','armory','mastery','equipment','owned'].some(k=>value[k]&&Object.keys(value[k]).length))return false;
    if('_gwCampaignId' in value&&(typeof value._gwCampaignId!=='string'||!value._gwCampaignId.trim()))return false;
    if('_gwRevision' in value&&(!whole(value._gwRevision)||value._gwRevision>=Number.MAX_SAFE_INTEGER))return false;
    if('_gwSchema' in value){
      if(value._gwSchema!==2||!whole(value._gwSavedAt)||!whole(value._gwRevision))return false;
      if(Object.keys(Ln()).some(k=>!Object.hasOwn(value,k)))return false;
      if(!value.equipment?.owned||!plain(value.equipment.equipped))return false;
    }
    if(value._gwRevision!=null&&(!whole(value.gold)||!whole(value.unlocked)||!plain(value.stars)||!plain(value.equipment)))return false;
    if(['armory','stats','stars','mastery','equipment','trials','legacy'].some(k=>k in value&&!plain(value[k])))return false;
    if(['gold','unlocked','bestWave','throne'].some(k=>k in value&&!whole(value[k])))return false;
    if('unlocked' in value&&(value.unlocked<1||value.unlocked>ee.length))return false;
    if(['owned','seenFoes','powers'].some(k=>k in value&&!strings(value[k])))return false;
    // Read identifiers before normalize() can drop them. Sparse older profiles
    // need not contain these fields, and the base outfit was always free.
    if(value.owned?.some(id=>!knownOutfit(id)))return false;
    if(value._gwSchema===2&&(!value.owned.includes('base')||new Set(value.owned).size!==value.owned.length))return false;
    if('outfit' in value&&(!knownOutfit(value.outfit)||value.outfit!=='base'&&!value.owned?.includes(value.outfit)))return false;
    if(value.throne>THRONES.length)return false;
    if(value.throneLook!=null&&!THRONE_LOOKS.some(([id])=>id===value.throneLook))return false;
    if('ruler' in value&&![null,'king','queen'].includes(value.ruler))return false;
    if(['sound','vibrate','reducedEffects','seenTutorial'].some(k=>k in value&&typeof value[k]!=='boolean'))return false;
    if(value.music!=null&&typeof value.music!=='boolean')return false;
    for(const list of [value.stars,value.trials])if(list&&Object.entries(list).some(([k,n])=>!/^\d+$/.test(k)||+k>=ee.length||!whole(n)||n>3))return false;
    for(const field of ['mastery','stats'])if(value[field]&&!Object.values(value[field]).every(whole))return false;
    if(value.armory&&!Object.entries(value.armory).every(([id,n])=>validRank(id,n)))return false;
    const eq=value.equipment;
    if(eq){
      if('owned' in eq&&!strings(eq.owned))return false;
      if('equipped' in eq&&(!plain(eq.equipped)||Object.values(eq.equipped).some(slots=>
        !plain(slots)||Object.values(slots).some(v=>v!=null&&(typeof v!=='string'||!eq.owned?.includes(v))))))return false;
      // Check the raw gear before ranking copies. The display filter drops
      // unknown items, which must never silently replace a complete inventory.
      if(!Fr.validEquipment(eq))return false;
    }
    if('stageRecords' in value&&(!plain(value.stageRecords)||Object.entries(value.stageRecords).some(([id,r])=>
      !/^\d+$/.test(id)||+id>=ee.length||!plain(r)||typeof r.crest!=='boolean'||!whole(r.time)||r.time<1)))return false;
    if('recentBattles' in value&&(!Array.isArray(value.recentBattles)||value.recentBattles.some(r=>!plain(r)||typeof r.id!=='string'||!plain(r.result))))return false;
    if(value.legacy){
      const {claims,foes}=value.legacy;
      if(claims!==undefined&&(!plain(claims)||Object.entries(claims).some(([id,flags])=>
        !claimStage(id)||!plain(flags)||Object.values(flags).some(v=>typeof v!=='boolean'))))return false;
      if(foes!==undefined&&(!plain(foes)||Object.values(foes).some(f=>!plain(f)||!whole(f.kills)||!whole(f.encounters))))return false;
    }
    return true;
  }
  // Restrict salvage to identifiable progress fields. A partial record never
  // competes against a sound copy. With no sound copy, play can continue on
  // the recognized data in memory, with explicit recovery before any write.
  function salvageProgress(value){
    if(!plain(value))return null;
    const safe={...value};
    if('owned' in value) safe.owned=[...new Set(['base',...(Array.isArray(value.owned)?value.owned:[]).filter(knownOutfit)])];
    if('outfit' in value&&!safe.owned?.includes(value.outfit))safe.outfit='base';
    if('armory' in value)safe.armory=Object.fromEntries(Object.entries(plain(value.armory)?value.armory:{}).filter(([id,n])=>validRank(id,n)));
    if('throne' in value&&(!Number.isSafeInteger(value.throne)||value.throne<0||value.throne>THRONES.length))delete safe.throne;
    if(value.throneLook!=null&&!THRONE_LOOKS.some(([id])=>id===value.throneLook))delete safe.throneLook;
    if(plain(value.equipment))safe.equipment=Fr.knownEquipment(value);
    if(plain(value.legacy)&&'claims' in value.legacy){
      const claims={};
      for(const [id,flags] of Object.entries(plain(value.legacy.claims)?value.legacy.claims:{})){
        if(claimStage(id)&&plain(flags))claims[id]=Object.fromEntries(Object.entries(flags).filter(([,v])=>typeof v==='boolean'));
      }
      safe.legacy={...value.legacy,claims};
    }
    return valid(safe)?safe:null;
  }
  function migrate(s){
    // A completed 12-stage profile could play Stage 13 before its unlock
    // counter caught up. Repair its missed drop using proven victories only.
    if(!s.stars[12]||ee[12]?.boss!=='usurper')return false;
    const history=Array.isArray(s.recentBattles)?s.recentBattles:[];
    const wins=new Set(history.filter(r=>r?.id&&r.result?.win&&r.result?.legacy?.stats?.foes?.usurper?.kills>0).map(r=>r.id));
    const owned=s.equipment.owned;
    let changed=false;
    for(const id of (wins.size>=2?['stolenCrown','usurperMantle']:['stolenCrown'])){
      if(!owned.includes(id)){owned.push(id);changed=true;}
    }
    return changed;
  }
  const snapshot=storage=>[key,In].map(k=>[k,storage.getItem(k)]);
  function read() {
    const records=snapshot(window.localStorage),entries=[],damaged=[],partial=[];
    for(const [k,raw] of records){
      if(raw===null)continue;
      try{
        const value=JSON.parse(raw);
        if(!valid(value)){
          const salvage=salvageProgress(value);
          if(salvage)partial.push(salvage);
          throw Error('Invalid save');
        }
        entries.push({raw,value});
      }catch{damaged.push([k,raw]);}
    }
    if(!entries.length){
      const salvage=partial.sort((a,b)=>revision(b)-revision(a))[0];
      const value=salvage?normalize(salvage):initial();
      if(salvage)migrate(value);
      return {records,value,empty:!damaged.length,invalid:!!damaged.length,damaged,partialProgress:!!salvage};
    }
    // Legacy profiles do not all contain modern fields. A sparse empty shell
    // must not outrank an intact campaign just because a key is present.
    const rich=v=>Array.isArray(v.equipment?.owned)&&plain(v.equipment?.equipped)&&plain(v.armory)&&plain(v.mastery);
    const shell=v=>!rich(v)&&!v.gold&&!(v.unlocked>1)&&!v.bestWave&&!Object.values(v.stars||{}).some(Boolean)
        &&!Object.values(v.armory||{}).some(Boolean)&&!Object.values(v.mastery||{}).some(Boolean)
        &&!v.equipment?.owned?.length&&!(v.owned?.length>1)&&!v.stats?.battles;
    const fragment=(a,b)=>shell(a)&&!shell(b)||!rich(a)&&rich(b)&&
      Object.entries(a).every(([k,v])=>same(v,b[k])||(k==='equipment'&&!Object.keys(v).length));
    entries.sort((a,b)=>revision(b.value)-revision(a.value)||Number(fragment(a.value,b.value))-Number(fragment(b.value,a.value)));
    const [best,other]=entries, value=normalize(best.value);
    const equalRev=other&&revision(other.value)===revision(best.value);
    const disagree=other&&best.raw!==other.raw;
    const alternate=disagree?normalize(other.value):null;
    const ambiguous=disagree&&!same(value,alternate)&&(
      equalRev&&!fragment(other.value,best.value)||
      !rich(best.value)&&rich(other.value)&&revision(best.value)>revision(other.value));
    const backfill=migrate(value);
    if(ambiguous)migrate(alternate);
    return {records,value,damaged,bad:damaged.length>0,archive:damaged.length>0||disagree&&equalRev,
      alternate:ambiguous?alternate:null,repair:entries.length!==2||disagree||backfill||best.value.unlocked!=null&&value.unlocked!==best.value.unlocked};
  }
  function verifiedWrite(storage,k,bytes){
    storage.setItem(k,bytes);
    if(storage.getItem(k)!==bytes)throw Error('Save verification failed');
  }
  function quarantine(storage,records,session){
    // Keep older quarantine entries recoverable if another incident occurs.
    const k=key+'.quarantine',old=storage.getItem(k);
    if(old){
      try{const q=JSON.parse(old);if(same(q.records,records)&&same(q.session,session))return;}catch{}
      verifiedWrite(storage,k+'.'+uniqueId(),old);
    }
    verifiedWrite(storage,k,JSON.stringify({time:Date.now(),records,session}));
  }
  function store(value,disk,archiveSession){
    const storage=window.localStorage;
    if(!same(snapshot(storage),disk.records))throw Error('Save changed before write');
    value._gwRevision=Math.max(revision(value),revision(disk.value),revision(lastGood))+1;
    // Assign only while holding the writer lock. Concurrent upgrades of
    // legacy profiles must adopt the same identifier.
    value._gwCampaignId??=uniqueId();
    value._gwSchema=2;value._gwSavedAt=Date.now();
    const bytes=JSON.stringify(value);
    if(!valid(JSON.parse(bytes)))throw Error('Incomplete save');
    if(disk.archive||disk.invalid||archiveSession){
      quarantine(storage,disk.records.filter(([,raw])=>raw!==null),archiveSession);
    }
    verifiedWrite(storage,key,bytes);
    try{verifiedWrite(storage,In,bytes);backupFailed=false;}
    catch{backupFailed=true;}
    const confirmed=storage.getItem(key);
    if(confirmed!==bytes||!valid(JSON.parse(confirmed)))throw Error('Primary copy changed');
    // The same cold-load path must still select and preserve the repaired
    // progress before showing a successful recovery notice.
    if(!backupFailed&&(disk.archive||disk.invalid||archiveSession)){
      const cold=read();
      if(cold.invalid||cold.repair||cold.alternate||!same(cold.value,value))throw Error('Restored save did not round-trip');
    }
    // A save is fully repaired only when both copies still match at the end.
    try{backupFailed=storage.getItem(In)!==confirmed;}catch{backupFailed=true;}
  }
  function backupWarning(){
    inform('Progress saved to the primary copy. The backup could not be verified. Keep this page open and retry.',()=>persist(),'Retry backup');
  }
  function temporary(value,reason,disk){
    if(volatile)return;
    volatile={data:copy(value),reason,records:disk?.records,alternate:reason==='replaced'?null:disk?.alternate};
    volatile.data._gwCampaignId??=uniqueId();
    minimized=false;
    announceRecovery();
  }
  function describe(v){
    const date=Number.isSafeInteger(v._gwSavedAt)?' · '+new Date(v._gwSavedAt).toLocaleString():'';
    return 'Stage '+v.unlocked+' · '+v.gold+' gold · '+v.equipment.owned.length+' gear'+date;
  }
  function announceRecovery(extra=''){
    const v=volatile;
    if(v.reason==='replaced'){
      inform('Another campaign is now saved. This session is temporary. Export this session before reloading the saved campaign.',
        ()=>window.location?.reload?.(),'Reload saved campaign');
      return;
    }
    if(v.alternate){
      inform('Two saves disagree. This session started with '+describe(v.data)+'. Other copy · '+describe(v.alternate)+'. Both originals will be kept. '+extra,
        ()=>recover(),'Keep this session',{label:'Use other and reload',run:()=>recover(true)});
      return;
    }
    const reason=v.reason==='partial'?'Some saved progress could not be verified. Restoring keeps recognized items and ranks and archives both original records.':
      v.reason==='rollback'?'Save recovery needed. Storage contains older progress.':
      v.reason==='damage'?'Save recovery needed. Stored copies are missing or unreadable.':'Storage is unavailable.';
    inform(reason+' Progress is temporary and will be lost when this page closes. '+extra,()=>recover(),v.reason==='offline'?'Retry save':'Restore this session');
  }
  function recover(useOther=false){
    const v=volatile;
    if(!v)return (backupFailed||needsRepair||unsaved.size)?
      persist().then(ok=>!!ok&&!volatile&&!backupFailed&&!needsRepair&&!unsaved.size):Promise.resolve(false);
    if(v.reason==='replaced'||useOther&&!v.alternate)return Promise.resolve(false);
    // Use the same local queue as purchases, including while waiting for a
    // cross-tab lock. Even a lower revision may belong to a different branch.
    return schedule(()=>{
      if(v!==volatile)return false;
      return exclusive(()=>{
        const disk=read();
        const unchanged=v.records?same(disk.records,v.records):disk.empty||(!disk.invalid&&!disk.alternate&&lastGood&&same(disk.value,lastGood));
        if(!unchanged){
          minimized=false;announceRecovery('The stored campaign changed. Nothing was overwritten. Export this session before reloading.');return false;
        }
        // A failed write can predate a read outage. Reapply those edits to
        // the last readable session exactly as an ordinary retry would.
        const merged=mergeChanges(v.data,unsaved);
        if(!useOther&&merged.conflict){
          announceRecovery('Pending edits conflict with this session. Nothing was overwritten.');return false;
        }
        const restored=normalize(copy(useOther?v.alternate:merged.next));
        // Selecting the other branch invalidates battles opened on this one,
        // even when both records descended from the same original campaign.
        if(useOther)restored._gwCampaignId=uniqueId();
        store(restored,disk,v.reason==='rollback'||v.alternate?merged.next:undefined);
        lastGood=copy(restored);volatile=null;needsRepair=backupFailed;unsaved.clear();
        if(useOther){Rn=copy(restored);base=copy(restored);}
        else for(const k of ['_gwCampaignId','_gwRevision','_gwSchema','_gwSavedAt']){
          if(base)base[k]=restored[k];Rn[k]=restored[k];
        }
        if(backupFailed)backupWarning();
        else inform('Your session has been saved.');
        if(useOther)window.location?.reload?.();
        return !backupFailed;
      });
    },()=>{if(v===volatile)announceRecovery('Could not restore yet.');return false;});
  }
  function activeDisk(){
    if(!volatile){
      let disk;
      try{disk=read();}catch{temporary(lastGood||base||initial(),'offline');}
      if(disk){
        if(disk.invalid||disk.empty&&lastGood)temporary(lastGood||base||disk.value,
          disk.partialProgress&&!lastGood&&!base?'partial':'damage',disk);
        else if(lastGood?._gwCampaignId&&lastGood._gwCampaignId!==disk.value._gwCampaignId&&
          (disk.value._gwCampaignId||revision(disk.value)>=revision(lastGood)))temporary(lastGood,'replaced',disk);
        else if(disk.alternate)temporary(disk.value,'conflict',disk);
        else if(lastGood&&revision(lastGood)>revision(disk.value))temporary(lastGood,'rollback',disk);
        else {if(!disk.empty)lastGood=copy(disk.value);return disk;}
      }
    }
    return {value:copy(volatile.data)};
  }
  // All cooperating writers, including file:// tabs without Web Locks, announce
  // a short synchronous storage critical section before reading the account.
  const writerPrefix=key+'.writer.';
  let writerSerial=0,instanceId;
  function createInstanceId(){
    if(globalThis.crypto?.randomUUID)return crypto.randomUUID();
    if(globalThis.crypto?.getRandomValues)return Array.from(crypto.getRandomValues(new Uint32Array(4)),n=>n.toString(16)).join('-');
    return Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)+'-'+performance.now();
  }
  function uniqueId(){instanceId??=createInstanceId();return instanceId+'-'+(++writerSerial);}
  function storageWriter(job){
    const storage=window.localStorage;
    const claim=writerPrefix+uniqueId();
    const stop=Date.now()+30000;
    function attempt(){
      const now=Date.now();
      storage.setItem(claim,String(now+10000));
      try{
        const others=Object.keys(storage).filter(k=>k!==claim&&k.startsWith(writerPrefix));
        const busy=others.some(k=>Number(storage.getItem(k))>now);
        if(!busy&&Number(storage.getItem(claim))>Date.now())return job();
      }finally{try{storage.removeItem(claim);}catch{/* The short-lived claim expires after a crash or denied cleanup. */}}
      if(Date.now()>stop)throw Error('Another writer is busy');
      return new Promise(resolve=>setTimeout(resolve,20+Math.random()*75)).then(attempt);
    }
    return attempt();
  }
  let database;
  function secondaryWriter(job){
    if(!globalThis.indexedDB)return storageWriter(job);
    if(!database)database=new Promise((resolve,reject)=>{
      const open=indexedDB.open('gatewarden-save-lock',1);
      open.onupgradeneeded=()=>open.result.createObjectStore('writer');
      open.onsuccess=()=>resolve(open.result);
      open.onerror=()=>reject(open.error);
      open.onblocked=()=>reject(Error('Save coordinator is unavailable'));
    }).catch(error=>{database=null;throw error;});
    let entered=false;
    return database.then(db=>new Promise((resolve,reject)=>{
      const tx=db.transaction('writer','readwrite');
      let result,submitted=false;
      tx.objectStore('writer').get('lock').onsuccess=()=>{
        entered=true;
        try{result=storageWriter(job);submitted=true;}catch(error){reject(error);tx.abort();}
      };
      tx.oncomplete=()=>resolve(result);
      tx.onerror=tx.onabort=()=>submitted?resolve(result):reject(tx.error||Error('Save coordinator stopped'));
    })).catch(error=>{
      if(entered)throw error;
      database=null;return storageWriter(job);
    });
  }
  function exclusive(job){
    if(!globalThis.navigator?.locks?.request)return secondaryWriter(job);
    let entered=false;
    return navigator.locks.request(key,()=>{entered=true;return storageWriter(job);}).catch(error=>{
      if(!entered&&['SecurityError','NotSupportedError'].includes(error?.name))return secondaryWriter(job);
      throw error;
    });
  }
  function schedule(job,onError){
    const start=()=>{try{return volatile?job():exclusive(job);}catch(error){return onError(error);}};
    const value=pending?pending.then(start):start();
    if(!value?.then)return Promise.resolve(value);
    const task=Promise.resolve(value).catch(onError);
    pending=task;
    task.then(()=>{if(pending===task)pending=null;});
    return task;
  }
  const unsaved=new Map(), writing=new Map();
  function addLook(record,type,tier){
    const foe=(record.foes??={})[type]??={encounters:0,kills:0};
    if(!Array.isArray(foe.tiers))foe.tiers=[];
    if(foe.tiers.includes(tier))return false;
    foe.tiers.push(tier);
    return true;
  }
  function discover(type,tier){
    const first=!Rn.seenFoes.includes(type);
    if(first)Rn.seenFoes.push(type);
    const added=addLook(Rn.legacy??={claims:{},foes:{}},type,tier);
    if(first||added)persist();
    return first;
  }
  // Only append-only sightings can be merged without a settlement receipt.
  // Rebuild the edit to ensure no counters, rewards or claims are being replaced.
  function sightingChanges(change){
    if(!change)return null;
    const prior=copy(change.old??{claims:{},foes:{}}),added=[];
    for(const [type,foe] of Object.entries(change.value?.foes||{})){
      if(!Object.hasOwn(j,type)||!Array.isArray(foe?.tiers))continue;
      for(const tier of foe.tiers)if([1,2,3].includes(tier)&&addLook(prior,type,tier))added.push([type,tier]);
    }
    return added.length&&same(prior,change.value)?added:null;
  }
  function mergeChanges(current,changes,reset=false,before=current){
    const keys=reset?Object.keys({...before,...current}):[...changes.keys()];
    const looks=!reset&&sightingChanges(changes.get('legacy'));
    const mergeable=k=>!reset&&(k==='seenFoes'||k==='legacy'&&looks);
    const conflict=keys.some(k=>!preference.has(k)&&!mergeable(k)&&!same(current[k],changes.has(k)?changes.get(k).old:before[k]));
    const next=reset&&!conflict?initial():copy(current);
    for(const [k,change] of changes){
      if(k==='seenFoes'&&!reset)next.seenFoes=[...new Set([...next.seenFoes,...(change.value||[])])];
      else if(k==='legacy'&&looks){
        for(const [type,tier] of looks){
          if(!next.seenFoes.includes(type))next.seenFoes.push(type);
          addLook(next.legacy??={claims:{},foes:{}},type,tier);
        }
      }
      else if(preference.has(k)||!conflict){
        if(change.value===undefined)delete next[k];else next[k]=change.value;
      }
    }
    return {next,conflict};
  }
  function refresh(){
    if(!base)return;
    let disk;
    disk=activeDisk().value;
    for(const key of Object.keys({...disk,...base})){
      if(writing.has(key)||unsaved.has(key)||!same(Rn[key],base[key])||same(disk[key],base[key]))continue;
      if(Object.hasOwn(disk,key)){Rn[key]=disk[key];base[key]=copy(disk[key]);}
      else{delete Rn[key];delete base[key];}
    }
  }
  function persist(reset=false,operation=null) {
    const before=copy(base||initial()),after=normalize(copy(Rn));
    const changed=Object.keys({...before,...after}).filter(k=>!same(before[k],after[k]));
    const id=++latestTask;
    base=copy(after);
    const localKeys=reset?Object.keys({...before,...after}):changed;
    for(const key of localKeys)writing.set(key,id);
    return schedule(()=>{
      const disk=activeDisk(),current=disk.value;
      const changes=new Map(unsaved);
      for(const k of changed)changes.set(k,{old:changes.has(k)?changes.get(k).old:before[k],value:after[k]});
      const {next,conflict}=mergeChanges(current,changes,reset,before);
      const receipt=operation?operation(next):!conflict;
      const committed=normalize(next);
      if(volatile)volatile.data=copy(committed);
      else if(disk.repair||needsRepair||!same(current,committed)){
        store(committed,disk);lastGood=copy(committed);
      }
      const wasPending=needsRepair||unsaved.size;
      unsaved.clear();needsRepair=backupFailed;
      // Publish every confirmed purchase or settlement immediately. Preserve
      // later queued fields in both snapshots, and unqueued edits only in live.
      const live=normalize(copy(Rn)),snapshot=base;
      Rn=copy(committed);base=copy(committed);
      for(const k of Object.keys({...live,...snapshot,...committed})){
        const queued=writing.get(k)>id;
        if(queued){
          if(Object.hasOwn(snapshot,k))base[k]=snapshot[k];else delete base[k];
        }
        if(queued||!same(live[k],snapshot[k])){
          if(Object.hasOwn(live,k))Rn[k]=live[k];else delete Rn[k];
        }
      }
      if(volatile){
        if(volatile.alternate)announceRecovery();
      }else if(backupFailed)backupWarning();
      else if(conflict&&!operation)inform('Another tab saved progress first. Its progress was kept. Reopen the map before retrying your action.');
      else if(wasPending&&showStatus)inform('Progress saved.');
      return receipt;
    },()=>{
      // Keep base at the last requested state. An immediate reversal must be
      // recorded against the failed choice, even if it equals the value on disk.
      for(const k of changed)unsaved.set(k,{old:unsaved.has(k)?unsaved.get(k).old:before[k],value:after[k]});
      needsRepair=needsRepair||backupFailed||unsaved.size>0;
      if(volatile)announceRecovery('Could not complete that action.');
      else if(backupFailed&&!unsaved.size)backupWarning();
      else if(needsRepair)inform('Progress could not be saved. Keep this page open and retry when storage is available.',()=>persist());
      else inform('This action could not be saved. Please try again.');
      return false;
    }).finally(()=>{
      for(const key of localKeys)if(writing.get(key)===id)writing.delete(key);
      // Browser storage events are only sent to other windows. Notify whichever
      // local views are still mounted after a purchase or reward finishes.
      if(operation)notifyAccountViews();
    });
  }
  function retryWhenVisible(){
    if(document.hidden||pending)return;
    if(volatile?.reason==='offline')recover();
    else if(!volatile&&(needsRepair||backupFailed||unsaved.size))persist();
  }
  window.addEventListener?.('pageshow',retryWhenVisible);
  document.addEventListener?.('visibilitychange',retryWhenVisible);
  return {
    get hasAlert(){return !!showStatus;},showStatus(){if(showStatus)showStatus();else inform('No recovery actions are pending.');},
    discover,refresh, isStorageEvent(event){return event.key===null||event.key===key||event.key===In;},
    get data(){return Rn;},get notice(){return notice;},get temporary(){return !!volatile;},recover,
    async load(){
      try{
        const disk=activeDisk();Rn=disk.value;base=copy(Rn);
        if(volatile)return;
        // Some browsers allow reading a profile but reject all local writes.
        const testKey=key+'.probe.'+uniqueId();
        try{
          window.localStorage.setItem(testKey,'1');
          window.localStorage.removeItem(testKey);
        }catch{temporary(Rn,'offline',disk);return;}
        if(disk.repair||!disk.value._gwCampaignId){
          needsRepair=true;
          const repair=async()=>{
            const ok=await persist();
            if(volatile||backupFailed)return;
            if(!ok&&!Rn._gwCampaignId){
              temporary(Rn,'offline',disk);Rn=copy(volatile.data);base=copy(Rn);
            }else if(!ok)inform('Recovered progress is available in this session. The stored copies could not be verified.',repair);
            else if(disk.repair)inform(disk.bad?'Damaged save data was repaired.':'Both save copies are up to date.');
          };
          await repair();
        }
      }catch{Rn=copy(lastGood||initial());base=copy(Rn);temporary(Rn,'offline');}
    },
    persist(){return persist();},
    transact(operation){
      const v=volatile,transaction=persist(false,operation);
      if(v?.reason!=='offline')return transaction;
      // Try to reconnect after a purchase or battle, without replaying the
      // operation. Damaged or rolled-back campaigns still need explicit consent.
      return transaction.then(async receipt=>{
        if(receipt&&v===volatile)await recover();
        return receipt;
      });
    },uniqueId,level(id){return Rn.armory?.[id]||0;},
    reset(){Rn=initial();return persist(true);}
  };
}
// The crest is a separate campaign record. Old star and loot conditions stay intact.
function royalCrestPlan(index){
  const st=ee[index];
  if(!st||index<2)return null;
  const last=st.waves-(st.boss?1:0);
  const count=Math.min(last,index<5?1:index<10?2:index<13?3:4);
  const waves=Array.from({length:count},(_,j)=>Math.round(count===1?2:1+j*(last-1)/(count-1)));
  return {waves,goal:count,extra:!!st.boss,prize:30+5*index,three:index>=5?Math.ceil(count/2):0};
}
function crestRecord(account,index){
  const raw=account?.stageRecords?.[index];
  return {crest:raw?.crest===true,time:Number.isSafeInteger(raw?.time)&&raw.time>0?raw.time:0};
}
function bestClock(ds){
  const whole=Math.floor(ds/10);
  return Math.floor(whole/60)+'m '+String(whole%60).padStart(2,'0')+'.'+ds%10+'s';
}
function campaignOpenCount(save){
  let open=Math.max(1,Math.min(ee.length,Math.floor(Number(save?.unlocked)||1)));
  while(open<ee.length&&Number(save?.stars?.[open-1])>0)open++;
  return open;
}
var In=`gatewarden_save_v1`,Ln=()=>({gold:0,stars:{},unlocked:1,armory:{},bestWave:0,sound:!0,music:null,vibrate:!0,seenTutorial:!1,ruler:null,outfit:`base`,owned:[`base`],seenFoes:[],mastery:{queen:0,king:0,archer:0,guard:0},equipment:{owned:[],equipped:{}},powers:["barrage","healing"],stats:{kills:0,battles:0}}),Rn=Ln(),Z=createCampaignSave(),Q=createGatewardenAudio(()=>Z.data,name=>GW_AUDIO[name]||`audio/${name}.wav`),qn=0;function Jn(e=`light`){if(!Z.data.vibrate)return;let t=performance.now();if(t-qn<80)return;qn=t;let n=e===`heavy`?me.Heavy:e===`medium`?me.Medium:me.Light;try{m.isNativePlatform()?ge.impact({style:n}).catch(()=>{}):navigator.vibrate&&navigator.vibrate(e===`heavy`?40:e===`medium`?20:8)}catch{}}function Yn(scene,key,width,height,view,art){
  return new Promise((resolve,reject)=>{
    const image=new Image();
    image.onload=()=>{
      if(scene.textures.exists(key)){resolve(key);return;}
      try{
        const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
        const ctx=canvas.getContext('2d');
        if(!ctx)throw Error('Canvas unavailable');
        ctx.drawImage(image,0,0,width,height);scene.textures.addCanvas(key,canvas);
        if(!scene.textures.exists(key))throw Error('Canvas texture unavailable');resolve(key);
      }catch{
        try{scene.textures.addImage(key,image);if(!scene.textures.exists(key))throw Error('Image unavailable');resolve(key);}
        catch{reject(Error('Could not create artwork for '+key+'. Reload to retry.'));}
      }
    };
    image.onerror=()=>reject(Error('Could not load artwork for '+key+'. Reload to retry.'));
    image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(en(view,width,height,art));
  });
}
// A bad animation URL must never make a threat disappear. Reserve a small
// independent painted pose from its Codex portrait. The crest is a last resort
// if portrait and animation both fail. This requires no external requests.
const gwBackupLooks=new Map();
for(const [type,title,color,boss] of [
  ['courtesan','Courtesan','#ae3771'],['maiden','Maiden','#266b7c'],
  ['wench','Wench','#a95426'],['usurper','Usurper','#832132',true],['succubus','Succubus','#742884',true]
]){
  const w=boss?380:190,h=boss?500:280;
  const crest=`<path d="M12 44L50 20L88 44V99Q82 122 50 138Q18 122 12 99Z" stroke="#301217" stroke-width="7" fill="${color}"/>
    <path d="M12 44L50 20L88 44V99Q82 122 50 138Q18 122 12 99Z" stroke="#f6c26e" stroke-width="2" fill="none"/>
    <text x="50" y="85" text-anchor="middle" font-size="47" fill="#ffefc3">${title[0]}</text>
    <rect x="1" y="90" width="98" height="24" rx="5" fill="#1b111c"/>
    <text x="50" y="107" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#ffefc3">${title}</text>`;
  for(const tier of [1,2,3]){
    const key='en_'+type+'_'+tier;
    $t.push([key,w,h,'0 0 100 146',crest]);
    gwBackupLooks.set(key,'portraits/en_'+type+'_1.webp');
  }
}
function Xn(e){
  const portraits=new Map();
  return Promise.all($t.filter(([key])=>!e.textures.exists(key)).map(async f=>{
    const [key,w,h]=f,src=gwBackupLooks.get(key);
    if(src){
      if(!portraits.has(src))portraits.set(src,new Promise(resolve=>{
        const im=new Image();
        im.onload=()=>resolve(im);im.onerror=()=>resolve(null);
        im.src=GW_ART[src]||src;
      }));
      const im=await portraits.get(src);
      try{
        if(im){
          const c=document.createElement('canvas');c.width=w;c.height=h;
          const k=Math.min(w/im.width,h*.93/im.height);
          c.getContext('2d').drawImage(im,(w-k*im.width)/2,h*.94-im.height*k,im.width*k,im.height*k);
          e.textures.addCanvas(key,c);
          if(e.textures.exists(key))return;
        }
      }catch{}
    }
    return Yn(e,...f);
  }));
}var Zn={w:560,h:840};const pendingPortraits = new WeakMap();
function Qn(scene, key) {
  const pk = 'pt_' + key;
  const manager=scene.textures;
  if (manager.exists(pk)) return Promise.resolve(pk);
  let pending=pendingPortraits.get(manager);
  if(!pending){pending=new Map();pendingPortraits.set(manager,pending);}
  if(pending.has(pk))return pending.get(pk);
  const [base,alternate]=key.split('~');
  const url=[].concat(vr[base]||[])[Number(alternate)||0];
  const fallback=()=>Yn(scene,pk,Zn.w,Zn.h,tn,Fn(base));
  const request=url?new Promise(resolve=>{
    const img=new Image();
    img.onload=()=>{try{if(!manager.exists(pk))manager.addImage(pk,img);resolve(manager.exists(pk)?pk:fallback());}catch{resolve(fallback());}};
    img.onerror=()=>resolve(fallback());
    img.src=GW_ART[url]||url;
  }):fallback();
  // The UI can use a text placeholder if even the generated artwork fails.
  // Leave missing keys uncached so the next visit can recover.
  let timeout;
  const bounded=typeof setTimeout==='function'?Promise.race([request,new Promise(resolve=>{
    timeout=setTimeout(()=>resolve(null),8000);
  })]):request;
  const task=bounded.catch(()=>null).finally(()=>{
    if(timeout!=null)clearTimeout(timeout);
    pending.delete(pk);
  });
  pending.set(pk,task);return task;
}
// Readable at the size of a held upgrade. A single silhouette with a light
// edge and a contrasting cutout carries the meaning even without its hue.
// Draw once into a Phaser canvas texture shared across menus and battles.
function gwUpgradeSymbol(scene,card){
  if(!card?.id)return card?.icon;
  const key='gw-badge:'+card.id,t=scene.textures;
  if(t.exists(key))return key;
  if(!t.createCanvas)return card.icon;
  const tex=t.createCanvas(key,128,128);
  if(!tex)return card.icon;
  try{
    if(!drawUpgradeSymbol(tex.getContext(),card.id)){
      t.remove?.(key);return card.icon;
    }
    tex.refresh();return key;
  }catch{
    // Low-memory devices can still use the shipped icon and text label.
    t.remove?.(key);return card.icon;
  }
}
function drawUpgradeSymbol(q,id) {
  q.save();
  q.scale(4,4);q.lineCap=q.lineJoin='round';
  const ink='#101c2c',ivory='#fff4c8',gold='#ffcc56',snow='#f1ffff',aqua='#62e7ff',mint='#67f2a4',red='#ff5651',pink='#ff83be';
  const gem=(top,bottom)=>{
    const g=q.createLinearGradient(7,2,20,30);
    g.addColorStop(0,top);g.addColorStop(1,bottom);return g;
  };
  const steel=gem('#f4ffff','#619ce5'),brass=gem('#fff39c','#e67715'),ice=gem('#c7fff9','#148dff'),
    emerald=gem('#a4ffb1','#079a5f'),ruby=gem('#ffae7e','#ea204b'),plum=gem('#f9c3ff','#9e45ff');
  function trace(nodes){
    q.beginPath();q.moveTo(...nodes[0]);
    for(const p of nodes.slice(1)){
      if(p.length===2)q.lineTo(...p);
      else if(p.length===4)q.quadraticCurveTo(...p);
      else q.bezierCurveTo(...p);
    }
  }
  function finish(fill,stroke,w){
    q.closePath();q.fillStyle=fill;q.fill();
    if(stroke){q.lineWidth=w;q.strokeStyle=stroke;q.stroke();}
  }
  const shape=(fill,nodes,stroke=ivory,w=1.4)=>{trace(nodes);finish(fill,stroke,w)};
  const line=(color,w,...nodes)=>{trace(nodes);q.lineWidth=w;q.strokeStyle=color;q.stroke()};
  const disc=(x,y,r,fill,stroke,w=1.4)=>{q.beginPath();q.arc(x,y,r,0,Math.PI*2);finish(fill,stroke,w)};
  const star=(x,y,r,fill=snow)=>shape(fill,Array.from({length:10},(_,i)=>{
    const t=i*Math.PI/5-Math.PI/2,d=i%2?r*.47:r;return [x+Math.cos(t)*d,y+Math.sin(t)*d];
  }),null);
  const shield=(x,y,w,h,body)=>shape(body,[[x-w,y+2],[x,y],[x+w,y+2],[x+w*.95,y+h*.71],[x,y+h],[x-w*.95,y+h*.71],[x-w,y+2]],ivory,1.8);
  const blade=(from,to,guard1,guard2)=>{
    line(gold,3.6,from,to);
    const x=guard2[0]-guard1[0],y=guard2[1]-guard1[1],u=(guard1[0]+guard2[0])/2,v=(guard1[1]+guard2[1])/2;
    shape(steel,[[u-x*.23,v-y*.23],to,[u+x*.23,v+y*.23]],snow,2);
    line(ink,6,guard1,guard2);line(gold,3.4,guard1,guard2);
  };
  // Legends share a fine amber rim. Their centres have different contours.
  if(id.startsWith('lg'))disc(16,16,14.2,'#352136','#ffbc43',2.1);
  switch(id){
    case 'power':
      shape(steel,[[16,2],[29,25],[19,22],[16,30],[13,22],[3,25]],snow,1.8);
      shape('#4160a7',[[16,4],[26,22],[16,17]],null);
      shape('#ff636c',[[16,14],[20,20],[16,24],[12,20]],ivory,1.3);break;
    case 'rapid':
      shape(brass,[[14,2],[28,2],[18,13],[28,12],[6,30],[13,18],[3,19]],'#fff4be',1.8);
      line(aqua,2.4,[3,8],[9,8]);line(aqua,2.4,[24,22],[29,22]);break;
    case 'multishot':
      for(const d of [-1,1]){
        line(aqua,3.3,[16,28],[16+d*11,11]);
        shape(steel,[[16+d*14,7],[16+d*13,18],[16+d*5,12]],snow,1.1);
      }
      line(ink,6,[16,28],[16,8]);line(gold,3.4,[16,28],[16,8]);
      shape(brass,[[16,1.5],[21,11],[11,11]],ivory);break;
    case 'crit':
      shape(ivory,[[1,16],[14,0,24,7,31,16],[20,29,11,29,1,16]],gold,1.4);
      disc(16,16,8,brass,ink,1.7);disc(16,16,4.4,ink);disc(14,13,1.8,snow);break;
    case 'pierce':
      disc(13,16,11.8,ruby,snow,1.6);disc(13,16,6.5,red,snow,2.5);
      line(ink,6,[4,16],[25,16]);line(ivory,3,[4,16],[25,16]);
      shape(brass,[[21,9],[31,16],[21,23]],ink,1);break;
    case 'fire':
      shape(ruby,[[12,1.5],[23,6,23,10,22,15],[26,13],[31,23,24,30,16,30],[4,31,0,21,7,12],[9,16],[15,8,12,1.5]],'#ffb44c',1.8);
      shape('#fff481',[[15,13],[18,20],[21,18],[25,32,7,32,11,22]],null);break;
    case 'frost':
      for(let k=0;k<6;k++){
        q.save();q.translate(16,16);q.rotate(k*Math.PI/3);
        line(aqua,3.2,[0,0],[0,-13.6]);line(snow,2.2,[-3.8,-10],[0,-6.7],[3.8,-10]);q.restore();
      }
      disc(16,16,3.9,snow);break;
    case 'bomb':
      disc(13,19,10.9,gem('#8793b4','#151829'),gold,1.9);
      line(snow,2,[6,19],[6,15,10,14]);line('#ffa42f',3,[18,10],[21,6],[24,6]);star(25,7,6.3,ivory);break;
    case 'executioner':
      line('#ed9732',4.2,[5,28],[22,4]);line(ivory,1.3,[4,27],[21,4]);
      shape(steel,[[10,2],[22,6],[30,13],[26,23,17,22],[16,13],[6,12],[6,6,10,2]],snow,1.4);
      shape(snow,[[17,22],[25,17,27,10],[30,13],[26,23,17,22]],null);
      line(gold,3.3,[21,5],[15,13]);break;
    case 'storm':
      for(let n=-1;n<=1;n++){
        const x=16+n*6,y=16+n*6;
        line(ink,5,[x+7,y-7],[x-6,y+6]);
        line('#76daff',3.3,[x+7,y-7],[x-5,y+5]);
        shape(brass,[[x-8,y+8],[x-5,y-1],[x+1,y+5]],ivory,1.2);
      }break;
    case 'phoenix':
      for(const d of [-1,1]){
        q.save();q.translate(16,0);q.scale(d,1);
        shape(ruby,[[1,22],[12,21],[7,17],[13,16],[9,13],[14,11],[14,3],[2,13]],gold,1.3);q.restore();
      }
      shape(brass,[[16,30],[11,19],[16,5],[21,10],[17,11],[21,19]],ivory,1.2);break;
    case 'glacial':
      shape(ice,[[8,28],[1.5,9],[14,17],[16,27]],aqua,1.6);
      shape(ice,[[15,27],[27,11],[30,10],[25,27]],aqua,1.6);
      shape(ice,[[14,27],[10,12],[17,2],[22,12],[18,27]],snow,1.8);
      line('#2575bb',1.7,[17,7],[15,21]);line(snow,2.5,[6,28],[27,28]);break;
    case 'ally':
      shape(emerald,[[2,23],[8,19],[13,9],[26,18],[30,23],[20,28,2,23]],mint,1.7);
      shape(gold,[[15,19],[13,4,27,2],[24,16,15,19]],ivory,1.7);
      line('#163833',2.6,[8,19],[22,21]);disc(16,20,2.7,red,ivory,1);break;
    case 'royalGuard':
      shape(ruby,[[5,16],[0,2,17,2],[31,2,29,15],[22,8],[14,5,7,17]],'#ff8264',1.5);
      shape(brass,[[6,28],[7,13],[16,6,24,13],[28,17],[22,18],[21,29],[15,25]],ivory,1.4);
      line(ink,3.4,[14,16],[24,16]);line(ink,3,[16,16],[16,24]);break;
    case 'guard':
      shape(brass,[[3,3],[11,3],[16,10],[21,3],[29,3],[26,14],[22,20],[25,26],[16,30],[7,26],[10,20],[6,14]],ivory,1.6);
      line('#843e24',2.8,[8,14],[16,18],[24,14]);line(ivory,2,[16,10],[16,16]);
      line('#843e24',2,[10,22],[16,25],[22,22]);break;
    case 'swordMastery':blade([5,28],[29,3],[6,14],[18,26]);break;
    case 'daggerTraining':
      blade([5,27],[28,4],[4,17],[15,28]);line(ink,7,[7,7],[23,23]);blade([27,27],[4,4],[17,28],[28,17]);break;
    case 'shieldMastery':
      shield(16,2,12,27,'#2769d1');star(16,14,9,ivory);break;
    case 'physician':
      shape(steel,[[2,5],[16,10],[30,5],[26,16,16,12],[5,16,2,5]],snow);
      line(gold,3.2,[16,6],[16,29]);disc(16,5,3.2,brass,ivory);
      for(const d of [-1,1]){
        const nodes=[[16+7*d,14],[16+13*d,20,16-8*d,20,16-d*3,26]];
        line(ink,4,...nodes);line(ivory,2.1,...nodes);
      }break;
    case 'reinforcements':
      shield(11,4,9,24,'#ed364f');shield(22,7,8,21,'#317ddc');
      line(snow,2.8,[22,12],[22,21]);line(snow,2.8,[18,16.5],[26,16.5]);break;
    case 'battalion':
      line(ivory,3,[6,3],[6,29]);line(gold,2.4,[3,5],[29,5]);
      shape(emerald,[[9,7],[27,7],[27,28],[18,22],[9,28]],ivory,1.3);star(18,15,6.3,snow);break;
    case 'masonry':
      for(let j=0;j<3;j++)for(let i=0;i<2;i++){
        const x=i===0?2:j===1?13:19,x2=i===1?30:j===1?10:16,y=4+j*8.8;
        shape(steel,[[x,y],[x2,y],[x2,y+5.8],[x,y+5.8]],snow,.8);
      }break;
    case 'catapult':
      line(brass,3.8,[6,21],[14,10],[20,21]);line(ivory,3.6,[10,20],[25,7]);disc(25,6,4.4,steel,snow);
      line(gold,4,[4,22],[28,22]);disc(8,25,4.4,'#7f4938',ivory,2.2);disc(24,25,4.4,'#7f4938',ivory,2.2);break;
    case 'medic':
      shape(emerald,[[12,6],[12,11],[1,16,4,30,16,30],[28,30,31,16,20,11],[20,6]],snow,1.8);
      line(gold,4,[10,4],[22,4]);line(snow,3.2,[16,15],[16,25]);line(snow,3.2,[11,20],[21,20]);break;
    case 'ironWill':
      shape(ruby,[[14,8],[7,-1,-6,10,13,27],[10,18],[15,15],[10,12]],pink,1.6);
      shape(ruby,[[18,8],[26,-1,39,10,18,27],[15,20],[21,16],[16,12]],'#ffd4e6',1.6);break;
    case 'feast':
      line(snow,4,[5,27],[15,17]);disc(4.7,25,3,snow);disc(8,28,2.7,snow);
      shape(gem('#ffb64a','#ac4420'),[[11,22],[7,16,14,7],[24,-5,35,9,26,17],[18,25,11,22]],ivory,1.7);
      line(ivory,2,[14,13],[18,7,22,8]);break;
    case 'siege':
      shape(ruby,[[2,30],[6,12],[10,15],[16,3],[19,10],[25,2],[23,14],[30,12],[17,26]],gold,1.8);
      disc(11,21,8,gem('#ffdc65','#ee340f'),ivory,1.8);disc(10,20,3.5,'#fff4a2');break;
    case 'lgVolley':
      for(let k=0;k<3;k++){
        const x=9+k*7,y=k===1?25:21;
        line(gold,2.5,[x,y-13],[x,y-3]);
        shape(gold,[[x-3,y-5],[x+3,y-5],[x,y+1]],ivory,1);
      }break;
    case 'lgPhantom':
      line(plum,3.5,[6,23],[15,16],[18,19],[24,8]);
      shape(plum,[[13,10],[25,7],[23,19]],snow,1.3);break;
    case 'lgWinter':
      shape(ice,[[6,12],[12,16],[16,6],[20,16],[26,12],[23,22],[9,22]],snow,1.5);
      line(aqua,2,[11,25],[21,25]);break;
    case 'lgMidas':
      disc(19,12,5.3,brass,ivory,1.3);disc(11,19,5.4,brass,ink,1.3);disc(20,20,5.4,brass,ink,1.4);
      line(ivory,1.4,[20,17],[20,23]);break;
    case 'lgBulwark':
      shape(brass,[[7,24],[7,10],[11,10],[11,14],[14,14],[14,7],[18,7],[18,14],[21,14],[21,10],[25,10],[25,24],[19,24],[19,18,13,18,13,24]],ivory,1.1);break;
    case 'dmg':
      line(ivory,1.8,[4,28],[28,4]);line(brass,4.2,[4,28],[3,5,28,4]);line(mint,3,[7,12],[15,6]);break;
    case 'rate':
      shape(ice,[[3,29],[9,10],[20,2,30,2],[27,14,24,18],[14,18],[20,22],[7,24]],snow,1.4);
      line(ink,2.3,[4,27],[21,10]);break;
    case 'wall':
      shape(steel,[[5,3],[10,3],[10,8],[13,8],[13,3],[19,3],[19,8],[22,8],[22,3],[27,3],[27,12],[24,15],[26,27],[6,27],[8,15],[5,12]],snow,1.4);
      line(ink,3,[16,16],[16,21]);line(gold,3,[4,29],[28,29]);break;
    case 'gold':
      shape(brass,[[9,3],[23,3],[19,10],[31,21,28,29,16,29],[4,29,1,21,13,10]],ivory);
      line(ink,3,[10,10],[22,10]);disc(16,21,4,ivory,'#884510',1.8);break;
    case 'start':
      shape(brass,[[3,14],[4,3,11,5],[23,5],[28,5,29,14],[29,27],[3,27]],ivory,1.6);
      line('#6b3422',3.8,[4,15],[28,15]);line('#6b3422',2,[8,6],[8,26]);line('#6b3422',2,[24,6],[24,26]);
      disc(16,16,4.4,steel,ink);break;
    case 'reroll':
      disc(16,13,11.5,plum,'#f3cfff',1.6);star(16,13,7,snow);
      line(gold,4,[9,28],[23,28]);break;
    // Market-only purchases need distinct marks, even when the original
    // art would give two items in the same shop an identical picture.
    case 'towerRepair':
      shape(steel,[[5,30],[2,26],[15,13],[12,5,22,2],[19,9],[23,13],[30,10],[28,19,20,18]],snow,1.4);
      line(gold,3.5,[21,25],[29,25]);line(gold,3.5,[25,21],[25,29]);break;
    case 'trap':
      for(const x of [6,16,26])shape(steel,[[x-4,23],[x,5],[x+4,23]],snow,1.2);
      line(red,4,[3,26],[29,26]);break;
    case 'barricade':
      for(const x of [6,16,26])shape(brass,[[x-3,28],[x-3,7],[x,3],[x+3,7],[x+3,28]],ivory,1);
      for(const y of [13,22])line('#b0683d',4,[2,y],[30,y]);break;
    case 'oil':
      shape(ruby,[[16,2],[21,11,28,14,26,21],[24,32,9,32,6,21],[4,14,10,11,16,2]],gold,1.9);
      line('#ffefd1',3.4,[12,22],[9,19,13,15]);break;
    case 'repair':
      line(brass,5,[6,27],[19,11]);
      shape(steel,[[8,6],[18,4],[31,15],[24,22],[12,12],[3,13]],snow);break;
    case 'training':
      shape(gem('#fff2ae','#ff8222'),[[4,3],[27,3],[23,14],[8,14]],ivory,1);
      disc(16,20,9.5,brass,ivory,1.7);star(16,20,6.9,'#8a451a');break;
    default:q.restore();return false;
  }
  q.restore();return true;
}

function $n(e,t,n){return n/e.textures.get(t).getSourceImage().height}function er(){let e=Rn.unlocked;return e>=9?3:e>=5?2:1}function tr(e=Rn.ruler||`queen`,t=er()){return Dt(e,Rn.outfit||`base`,t)}function nr(e){let t=e.make.graphics({x:0,y:0,add:!1});t.fillStyle(0xffffff,1).fillCircle(16,16,16),t.generateTexture(`dot`,32,32),t.clear(),t.fillStyle(0xffffff,1).fillRect(0,0,8,8),t.generateTexture(`px`,8,8),t.clear();for(let e=16;e>0;e--)t.fillStyle(0xffffff,.06),t.fillCircle(32,32,e*2);t.generateTexture(`glow`,64,64),t.destroy()}var rr=`"Lilita One", "Trebuchet MS", "Arial Black", sans-serif`;function $(e,t,n,r,i=48,a=`#ffffff`,o={}){let s=e.add.text(t,n,r,{fontFamily:rr,fontSize:`${i}px`,color:a,stroke:o.stroke??`#3a2415`,strokeThickness:o.strokeThickness??Math.max(4,Math.round(i/6)),align:o.align??`center`,wordWrap:o.wrap?{width:o.wrap}:void 0,lineSpacing:o.lineSpacing??0}).setOrigin(o.ox??.5,o.oy??.5);return o.shadow!==!1&&s.setShadow(0,Math.max(2,i/14),`rgba(0,0,0,0.35)`,0,!0,!0),s}function ir(e,t){let n=l.default.Display.Color.IntegerToColor(e),r=e=>l.default.Math.Clamp(Math.round(e*t),0,255);return l.default.Display.Color.GetColor(r(n.red),r(n.green),r(n.blue))}function ar(e,t,n,r,i,a,o,s={}){let c=s.depth??10;c&&(e.fillStyle(ir(o,.62),1),e.fillRoundedRect(t,n+c,r,i,a)),e.fillStyle(o,1),e.fillRoundedRect(t,n,r,i,a),s.shine!==!1&&(e.fillStyle(0xffffff,.22),e.fillRoundedRect(t+8,n+6,r-16,Math.min(i*.38,34),Math.max(4,a-6))),e.lineStyle(s.line??5,3810325,1),e.strokeRoundedRect(t,n,r,i+c,a)}function or(e,t,n,r,i,a,o,s,c={}){let l=e.add.container(t,n),u=e.add.graphics(),d=e=>{u.clear(),ar(u,-r/2,-i/2,r,i-10,22,e)};d(o),l.add(u);let f=null;c.icon&&(f=e.add.image(c.label===!1?0:-r/2+62,-5,c.icon).setDisplaySize(c.iconSize??70,c.iconSize??70),l.add(f));let p=$(e,c.icon?26:0,-6,a,c.size??52,`#ffffff`);c.label===!1&&p.setVisible(!1),l.add(p),l.label=p,l.setSize(r,i).setInteractive({useHandCursor:!0});let m=!0;return l.on(`pointerdown`,()=>{m&&l.setScale(.94)}),l.on(`pointerout`,()=>l.setScale(1)),l.on(`pointerup`,()=>{l.setScale(1),m?(Q.play(`click`),Jn(`light`),s&&s()):Q.play(`deny`)}),l.setEnabled=e=>(m=e,d(e?o:9079434),l.setAlpha(e?1:.85),l),l.redraw=e=>{o=e,d(e)},l}function sr(e,t,n,r,i,a,o=0xf6c431){let s=e.add.container(t,n),c=e.add.graphics();c.fillStyle(ir(o,.6)).fillCircle(0,6,r),c.fillStyle(o).fillCircle(0,0,r),c.fillStyle(0xffffff,.25).fillEllipse(0,-r*.45,r*1.3,r*.6),c.lineStyle(5,3810325).strokeCircle(0,2,r+1),s.add(c);let l=e.add.graphics();return i(l),s.add(l),s.icon=l,s.setSize(r*2,r*2).setInteractive({useHandCursor:!0}),s.on(`pointerdown`,()=>s.setScale(.9)),s.on(`pointerout`,()=>s.setScale(1)),s.on(`pointerup`,()=>{s.setScale(1),Q.play(`click`),Jn(`light`),a()}),s}var cr=e=>{e.fillStyle(3810325).fillRoundedRect(-16,-20,11,40,3).fillRoundedRect(5,-20,11,40,3)},lr=e=>{e.fillStyle(3810325),e.fillTriangle(-20,0,2,-20,2,20),e.fillRect(0,-8,20,16)};function ur(e,t,n,r){let i=e.add.container(t,n),a=e.add.graphics();a.fillStyle(0,.35).fillRoundedRect(-120,-34,240,68,34),a.lineStyle(4,3810325).strokeRoundedRect(-120,-34,240,68,34);let o=e.add.image(-100,0,`coin`).setDisplaySize(72,72),s=$(e,10,-2,String(r),46,`#ffe082`);i.add([a,o,s]),i.set=e=>{s.setText(String(Math.floor(e)))};let c=o.scale;return i.bump=()=>{e.tweens.killTweensOf(o),o.setScale(c*1.25),e.tweens.add({targets:o,scale:c,duration:160})},i.iconWorld=()=>({x:t-100,y:n}),i}function dr(e){let t=e.scale.height,n=document.getElementById(`safe-probe`),r=0,i=0;if(n){let e=getComputedStyle(n),a=Math.max(O/window.innerWidth,t/window.innerHeight);r=(parseFloat(e.paddingTop)||0)*a,i=(parseFloat(e.paddingBottom)||0)*a}return{W:O,H:t,top:r,bottom:i,wallTop:t-560}}function fr(e,t,n,r=`gatewarden`){let i=new l.default.Math.RandomDataGenerator([r]),a=e.add.graphics().setDepth(0);a.fillStyle(6797379).fillRect(0,0,O,t);for(let e=0;e<90;e++)a.fillStyle(i.pick([5941306,7652943,6336576,8245080]),.55),a.fillEllipse(i.between(0,O),i.between(0,n+40),i.between(80,260),i.between(40,110));a.lineStyle(4,5020208,.8);for(let e=0;e<60;e++){let e=i.between(10,O-10),t=i.between(20,n);a.beginPath(),a.moveTo(e-8,t),a.lineTo(e-12,t-14),a.moveTo(e,t),a.lineTo(e,t-18),a.moveTo(e+8,t),a.lineTo(e+12,t-14),a.strokePath()}let o=[],s=[];for(let e=-20;e<=n+140;e+=20){let t=Math.sin(e/230)*70*(1-e/(n+160)),r=125+e/n*30;o.push(new l.default.Math.Vector2(O/2+t-r,e)),s.push(new l.default.Math.Vector2(O/2+t+r,e))}let c=o.concat(s.slice().reverse());a.fillStyle(0xc89a62).fillPoints(c,!0);let u=o.map((e,t)=>new l.default.Math.Vector2(e.x+14,e.y)).concat(s.map(e=>new l.default.Math.Vector2(e.x-14,e.y)).reverse());a.fillStyle(0xdcb47e).fillPoints(u,!0),a.lineStyle(6,0xa87a46,.9).strokePoints(o).strokePoints(s);for(let e=0;e<40;e++){let e=i.pick(o);a.fillStyle(i.pick([0xb88a55,0xe8c897]),.9).fillCircle(e.x+i.between(40,260),e.y+i.between(-10,10),i.between(4,9))}let d=[],f=(t,n,r,i=1)=>{let a=e.add.image(n,r,t).setOrigin(.5,.92).setScale(i).setDepth(2+r/1e4);return d.push(a),a};for(let e=60;e<n-60;e+=i.between(150,230))f(i.pick([`tree`,`pine`,`tree`]),i.between(10,140),e,i.realInRange(.8,1.05)),f(i.pick([`tree`,`pine`,`pine`]),i.between(O-140,O-10),e+i.between(40,110),i.realInRange(.8,1.05));for(let e=0;e<7;e++){let e=i.pick([-1,1]),t=O/2+e*i.between(250,380);f(i.pick([`bush`,`rock`,`flowers`,`flowers`]),t,i.between(120,n-120),i.realInRange(.8,1.1))}return d.sort((e,t)=>e.y-t.y),pr(e,[a,...d],0)}function pr(e,t,n=0){let r=e.add.renderTexture(0,0,O,e.scale.height).setOrigin(0,0).setDepth(n);return r.draw(t),t.forEach(e=>e.destroy()),r}function mr(e,t,n){let r=e.add.tileSprite(0,n,O,210,`wall_tile`).setOrigin(0,0).setDepth(30),i=e.add.image(O/2,n+212,`gate`).setOrigin(.5,1).setDisplaySize(176,147).setDepth(31),a=[150,O-150].map(t=>{let r=e.add.image(t,n+34,`banner`).setOrigin(.15,1).setDepth(29);return e.tweens.add({targets:r,scaleX:{from:1,to:.86},duration:900+t%300,yoyo:!0,repeat:-1,ease:`Sine.inOut`}),r}),o=e.add.graphics();return o.fillStyle(6069818).fillRect(0,n+200,O,t-n),o.fillStyle(0xc89a62).fillRect(O/2-80,n+200,160,t-n),o.fillStyle(0xdcb47e).fillRect(O/2-66,n+200,132,t-n),{wall:r,gate:i,banners:a,town:pr(e,[o,...[[`house_red`,115,n+395],[`house_blue`,O-300,n+425],[`house_red`,O-110,n+388]].map(([t,n,r])=>e.add.image(n,r,t).setOrigin(.5,1).setScale(.95))],32)}}var hr=[`portraits/en_dancer_1.webp`,`portraits/en_dancer_1b.webp`],gr=[`portraits/en_temptress_1.webp`,`portraits/en_temptress_1b.webp`],_r=[`portraits/en_enchantress_1.webp`,`portraits/en_enchantress_1b.webp`],vr={hero_queen_base1:`portraits/hero_queen_base1.webp`,hero_queen_base2:`portraits/hero_queen_base2.webp`,hero_queen_base3:`portraits/hero_queen_base3.webp`,en_grunt_1:`portraits/en_grunt_1.webp`,en_grunt_2:`portraits/en_grunt_2.webp`,en_grunt_3:`portraits/en_grunt_3.webp`,en_runner_1:`portraits/en_runner_1.webp`,en_runner_2:`portraits/en_runner_1.webp`,en_runner_3:`portraits/en_runner_1.webp`,en_archer_1:`portraits/en_archer_1.webp`,en_archer_2:`portraits/en_archer_1.webp`,en_archer_3:`portraits/en_archer_1.webp`,en_siren_1:`portraits/en_siren_1.webp`,en_siren_2:`portraits/en_siren_1.webp`,en_siren_3:`portraits/en_siren_1.webp`,en_burglar_1:`portraits/en_burglar_1.webp`,en_burglar_2:`portraits/en_burglar_1.webp`,en_burglar_3:`portraits/en_burglar_1.webp`,en_cupid_1:`portraits/en_cupid_1.webp`,en_cupid_2:`portraits/en_cupid_1.webp`,en_cupid_3:`portraits/en_cupid_1.webp`,en_icewitch_1:`portraits/en_icewitch_1.webp`,en_icewitch_2:`portraits/en_icewitch_1.webp`,en_icewitch_3:`portraits/en_icewitch_1.webp`,en_whip_1:`portraits/en_whip_1.webp`,en_whip_2:`portraits/en_whip_1.webp`,en_whip_3:`portraits/en_whip_1.webp`,en_fatale_1:`portraits/en_fatale_1.webp`,en_fatale_2:`portraits/en_fatale_1.webp`,en_fatale_3:`portraits/en_fatale_1.webp`,en_dancer_1:hr,en_dancer_2:hr,en_dancer_3:hr,en_temptress_1:gr,en_temptress_2:gr,en_temptress_3:gr,en_enchantress_1:_r,en_enchantress_2:_r,en_enchantress_3:_r,en_seductress_1:`portraits/en_seductress_1.webp`,en_seductress_2:`portraits/en_seductress_1.webp`,en_seductress_3:`portraits/en_seductress_1.webp`,en_brute_1:`portraits/en_brute_1.webp`,en_brute_2:`portraits/en_brute_1.webp`,en_brute_3:`portraits/en_brute_1.webp`,en_boss_1:`portraits/en_boss_1.webp`,en_boss_2:`portraits/en_boss_1.webp`,en_boss_3:`portraits/en_boss_1.webp`,en_vampire_1:`portraits/en_vampire_1.webp`,en_vampire_2:`portraits/en_vampire_1.webp`,en_vampire_3:`portraits/en_vampire_1.webp`,en_pirate_1:`portraits/en_pirate_1.webp`,en_pirate_2:`portraits/en_pirate_1.webp`,en_pirate_3:`portraits/en_pirate_1.webp`,en_empress_1:`portraits/en_empress_1.webp`,en_empress_2:`portraits/en_empress_1.webp`,en_empress_3:`portraits/en_empress_1.webp`},yr={royal_guard_icon:`sprites/royal_guard_icon.webp`,ic_ally:`icons/ic_ally.png`,gw_painted_field:`environment/battlefields/meadow-field-preview.webp`,gw_field_ford:`environment/battlefields/millers-ford-preview.webp`,gw_field_orchard:`environment/battlefields/old-orchard-preview.webp`,gw_field_farm:`environment/battlefields/burnt-farmstead-preview.webp`,gw_field_hill:`environment/battlefields/crow-hill-preview.webp`,gw_field_fen:`environment/battlefields/misty-fen-preview.webp`,gw_field_wolfwood:`environment/battlefields/wolfwood-preview.webp`,gw_field_bridge:`environment/battlefields/broken-bridge-preview.webp`,gw_field_ashen:`environment/battlefields/ashen-fields-preview.webp`,gw_field_raven:`environment/battlefields/raven-gate-preview.webp`,gw_field_iron:`environment/battlefields/iron-pass-preview.webp`,gw_field_camp:`environment/battlefields/usurpers-camp-preview.webp`,gw_menu_field:`environment/battlefields/menu-backdrop.webp`,gw_painted_wall:`environment/royal-battlement.webp`,gw_painted_wall_2:`environment/royal-battlement-2.webp`,gw_painted_wall_3:`environment/royal-battlement-3.webp`,gw_painted_wall_4:`environment/royal-battlement-4.webp`,gw_painted_court:`environment/stone-courtyard.webp`,en_grunt_1:`sprites/en_grunt_1.webp`,en_grunt_2:`sprites/en_grunt_2.webp`,en_grunt_3:`sprites/en_grunt_3.webp`},br={url:`sprites/hero_queen_shoot.webp`,fw:200,fh:308,ox:.5,oy:.9448,shoot:[0,1,2,3,4,5],bow:[76,250]},xr={url:`sprites/en_archer_anim.webp`,fw:148,fh:252,ox:.5,oy:.9444,walk:[0,1,2,3,4,5,6,7,8,9,10,11],shoot:[12,13,14,15,16,17,18,19,20,21],fps:16,bow:[0,98],keys:{flinch:0,brace:20,settle:12}},Sr={url:`sprites/ally_shoot_up_t1.png`,fw:170,fh:240,ox:.5,oy:.9458,shoot:[0,1,2,3,4,5,6,7,8,9,10,11],bow:[0,214],defenseUrl:`sprites/ally_defense.webp`,defenseFw:320,defenseFh:260},Cr={en_vampire_bat:{url:`sprites/en_vampire_bat.webp`,fw:180,fh:110,ox:.5,oy:.5,fps:12,scale:.62,walk:[0,1,2,3,4,5,6,7],keys:{flinch:0,brace:4,settle:0}},en_vampire_1:{url:`sprites/en_vampire_1_anim.webp`,fw:380,fh:500,ox:.5,oy:.95,fps:12,defeat:[66,67,68,69,70,71,72,73,74,75],walk:[0,1,2,3,4,5,6,7,8,9,10,11],bossClips:{a:{frames:[12,13,14,15,16,17,18,19,20,21,22,23],release:7},b:{frames:[24,25,26,27,28,29,30,31,32,33,34,35],release:6},c:{frames:[36,37,38,39,40,41,42,43,44,45,46,47],release:5},hit:{frames:[48,49,50,51,52,53,54,55],release:0},last:{frames:[56,57,58,59,60,61,62,63,64,65],release:0}},stride:44,keys:{flinch:0,brace:51,settle:52}},en_pirate_1:{url:`sprites/en_pirate_1_anim.webp`,fw:380,fh:500,ox:.5,oy:.95,fps:12,defeat:[66,67,68,69,70,71,72,73,74,75],walk:[0,1,2,3,4,5,6,7,8,9,10,11],bossClips:{a:{frames:[12,13,14,15,16,17,18,19,20,21,22,23],release:6},b:{frames:[24,25,26,27,28,29,30,31,32,33,34,35],release:6},c:{frames:[36,37,38,39,40,41,42,43,44,45,46,47],release:5},hit:{frames:[48,49,50,51,52,53,54,55],release:0},last:{frames:[56,57,58,59,60,61,62,63,64,65],release:0}},stride:46,keys:{flinch:0,brace:51,settle:52}},en_empress_1:{url:`sprites/en_empress_1_anim.webp`,fw:380,fh:500,ox:.5,oy:.95,fps:12,defeat:[66,67,68,69,70,71,72,73,74,75],walk:[0,1,2,3,4,5,6,7,8,9,10,11],bossClips:{a:{frames:[12,13,14,15,16,17,18,19,20,21,22,23],release:7},b:{frames:[24,25,26,27,28,29,30,31,32,33,34,35],release:7},c:{frames:[36,37,38,39,40,41,42,43,44,45,46,47],release:5},hit:{frames:[48,49,50,51,52,53,54,55],release:0},last:{frames:[56,57,58,59,60,61,62,63,64,65],release:0}},stride:42,keys:{flinch:0,brace:51,settle:52}},en_dancer_2:{url:`sprites/en_dancer_2_anim.webp`,fw:190,fh:280,ox:.5,oy:.95,fps:12,walk:[0,1,2,3,4,5,6,7,8,9,10,11],act:[12,13,14,15,16,17,18,19,20,21,22,23],kind:`twirl`,release:null,stride:80,keys:{flinch:0,brace:12,settle:0}},en_enchantress_2:{url:`sprites/en_enchantress_2_anim.webp`,fw:190,fh:280,ox:.5,oy:.95,fps:12,walk:[0,1,2,3,4,5,6,7,8,9,10,11],act:[12,13,14,15,16,17,18,19,20,21,22,23],kind:`cast`,release:6,stride:70,keys:{flinch:0,brace:12,settle:0}},en_temptress_2:{url:`sprites/en_temptress_2_anim.webp`,fw:190,fh:280,ox:.5,oy:.95,fps:12,walk:[0,1,2,3,4,5,6,7,8,9,10,11],act:[12,13,14,15,16,17,18,19,20,21,22,23],kind:`cast`,release:6,stride:70,keys:{flinch:0,brace:12,settle:0}},en_icewitch_3:{url:`sprites/en_icewitch_3_anim.webp`,fw:190,fh:280,ox:.5,oy:.95,fps:12,walk:[0,1,2,3,4,5,6,7,8,9,10,11],act:[12,13,14,15,16,17,18,19,20,21,22,23],kind:`cast`,release:7,stride:70,keys:{flinch:0,brace:12,settle:0}},en_cupid_3:{url:`sprites/en_cupid_3_anim.webp`,fw:190,fh:280,ox:.5,oy:.95,fps:12,walk:[0,1,2,3,4,5,6,7,8,9,10,11],act:[12,13,14,15,16,17,18,19,20,21,22,23],kind:`cast`,release:6,stride:72,keys:{flinch:0,brace:12,settle:0}},en_burglar_3:{url:`sprites/en_burglar_3_anim.webp`,fw:190,fh:280,ox:.5,oy:.95,fps:12,walk:[0,1,2,3,4,5,6,7,8,9,10,11],act:[12,13,14,15,16,17,18,19,20,21,22,23],run:[24,25,26,27,28,29,30,31,32,33,34,35],turn:[37,38,39,40,41],kind:`steal`,release:null,stride:95,keys:{flinch:0,brace:12,settle:0}},en_fatale_3:{url:`sprites/en_fatale_3_anim.webp`,fw:190,fh:280,ox:.5,oy:.95,fps:12,walk:[0,1,2,3,4,5,6,7,8,9,10,11],act:[12,13,14,15,16,17,18,19,20,21,22,23],kind:`kiss`,release:6,stride:78,keys:{flinch:0,brace:12,settle:0}},en_whip_3:{url:`sprites/en_whip_3_anim.webp`,fw:190,fh:280,ox:.5,oy:.95,fps:12,walk:[0,1,2,3,4,5,6,7,8,9,10,11],act:[12,13,14,15,16,17,18,19,20,21,22,23],kind:`whip`,release:7,stride:72,keys:{flinch:0,brace:12,settle:0}},royal_guard:{"url": "sprites/royal_guard.webp", "fw": 260, "fh": 256, "ox": 0.5, "oy": 0.9375, "fps": 11, "walk": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], "idle": [11, 12, 13, 14, 15, 16, 17, 18], "attack": [19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29], "block": [30, 31, 32, 33, 34, 35, 36, 37], "hit": [38, 39, 40, 41, 42, 43, 44, 45], "defeat": [46, 47, 48, 49, 50, 51, 52, 53, 54, 55]},en_boss_1:{"url":"sprites/en_boss_1_warlord.webp","fw":380,"fh":500,"ox":0.5,"oy":0.956,"warlord":true,"fps":10,"walk":[0,1,2,3,4,5,6,7,8,9,10,11],"overhead":[12,13,14,15,16,17,18,19,20,21,22,23],"sweep":[24,25,26,27,28,29,30,31,32,33,34,35],"rage":[36,37,38,39,40,41,42,43],"charge":[44,45,46,47,48,49,50,51,52,53,54,55],"hit":[56,57,58,59,60,61,62,63],"arrow":[64,65,66,67,68,69,70,71,72,73,74,75],"idle":[0,0,56,0],"lastStand":[36,36,37,37,38,38,39,39,40,40,41,41,42,42,43]},en_siren_1:{"url":"sprites/en_siren_1_song.webp","fw":320,"fh":320,"ox":0.5,"oy":0.946875,"siren":true,"fps":10,"walk":[0,1,2,3,4,5,6,7,8,9,10,11],"prepare":[12,13,14,15,16,17,18,19],"sing":[20,21,22,23,24,25,26,27,28,29,30,31],"hit":[32,33,34,35,36,37,38,39],"interrupt":[40,41,42,43,44,45,46,47],"defeat":[48,49,50,51,52,53,54,55],"idle":[12,12,20,20,12,12,20,20],"recover":[19,18,17,16,15,14,13,12]},en_brute_1:{url:`sprites/en_brute_1_amazon.webp`,fw:320,fh:320,ox:.5,oy:303/320,amazon:true,fps:10,walk:[0,1,2,3,4,5,6,7,8,9,10,11],bash:[12,13,14,15,16,17,18,19,20,21,22,23],thrust:[24,25,26,27,28,29,30,31,32,33,34,35],block:[36,37,38,39,40,41,42,43],break:[44,45,46,47,48,49,50,51],hit:[52,53,54,55,56,57,58,59],exposedWalk:[60,61,62,63,64,65,66,67,68,69,70,71],exposedAttack:[72,73,74,75,76,77,78,79,80,81,82,83],defeat:[84,85,86,87,88,89,90,91],exposedDefeat:[92,93],smoothWalk:[0,94,95,1,96,97,2,98,99,3,100,101,4,102,103,5,104,105,6,106,107,7,108,109,8,110,111,9,112,113,10,114,115,11,116,117],smoothExposedWalk:[60,118,119,61,120,121,62,122,123,63,124,125,64,126,127,65,128,129,66,130,131,67,132,133,68,134,135,69,136,137,70,138,139,71,140,141]},en_seductress_1:{url:`sprites/en_seductress_1_allure.webp`,fw:360,fh:270,ox:.5,oy:253/270,idle:[0,1,2,3,4,5,6,7],walk:[40,41,42,43,44,45,46,47,48,49,50,51],oldWalk:[8,9,10,11,12,13,14,15],walkByDistance:!0,fps:8,allure:[16,17,18,19,20,21,22,23],hit:[24,25,26,27,28,29,30,31],defeat:[32,33,34,35,36,37,38,39]},en_grunt_1:{defeatUrl:`sprites/en_grunt_1_defeat.png`,defeatFw:191,defeatFh:277,url:`sprites/en_grunt_1_anim.webp`,fw:191,fh:277,ox:.4864,oy:.9422,walk:[0,1,2,3,4,5,6,7,8,9,10,11],attack:[12,13,14,15,16,17,18,19,20,21],fps:18,keys:{flinch:13,brace:13,settle:21}},en_runner_1:{url:`sprites/en_runner_1_anim.webp`,fw:249,fh:256,ox:.5145,oy:.9375,walk:[0,1,2,3,4,5,6,7,8,9,10,11],attack:[12,13,14,15,16,17,18,19,20,21],fps:26,keys:{flinch:21,brace:21,settle:12},climbUrl:`sprites/en_runner_1_climb.png`,climbFw:356,climbFh:458,climbOx:.5,climbOy:.9738,climb:[0,1,2,3,4,5,6,7],climbFps:10,wallUrl:`sprites/en_runner_1_wall.png`,wallFw:210,wallFh:275,wallOx:.5,wallOy:.9636,wallWalkRight:[0,1,2,3,4,5,6,7],wallWalkLeft:[8,9,10,11,12,13,14,15],wallAttackRight:[16,17,18,19,20,21,22,23],wallAttackLeft:[24,25,26,27,28,29,30,31],wallFps:11},en_archer_1:xr,en_archer_2:xr,en_archer_3:xr,hero_queen_base1:{ url: 'sprites/hero_queen_tier1_directional.webp', fw: 400, fh: 340, ox: .5, oy: 322 / 340,
  directional: true, idle: 20, walkRight: [0,1,2,3,4,5], walkLeft: [6,7,8,9,10,11],
  aimRight: [12,13,14,15], aimLeft: [16,17,18,19], aimForward: [20,21,22,23],
  shoot: [20,20,21,22,23,20], bow: [0,233], barrageUrl:'sprites/hero_queen_barrage.webp',barrageFw:400,barrageFh:340,barrage:Array.from({length:16},(_,i)=>i),barrageFps:16,barrageRelease:10 },hero_queen_base2:br,hero_queen_base3:br,ally_1:Sr,ally_2:Sr,ally_3:Sr};
Cr.hero_queen_base2={...Cr.hero_queen_base1,url:'sprites/queen-tier2-directional.webp',barrageUrl:'sprites/queen-tier2-barrage.webp'};
BATTLE_WEAR_ASSETS['anim:sprites/queen-tier2-directional.webp']=BATTLE_WEAR_ASSETS['anim:sprites/hero_queen_tier1_directional.webp'];
BATTLE_WEAR_ASSETS['anim:sprites/queen-tier2-barrage.webp']=BATTLE_WEAR_ASSETS['anim:sprites/hero_queen_barrage.webp'];
Cr.hero_queen_base3={...Cr.hero_queen_base1,url:'sprites/queen-tier3-directional.webp',barrageUrl:'sprites/queen-tier3-barrage.webp'};
BATTLE_WEAR_ASSETS['anim:sprites/queen-tier3-directional.webp']=BATTLE_WEAR_ASSETS['anim:sprites/hero_queen_tier1_directional.webp'];
BATTLE_WEAR_ASSETS['anim:sprites/queen-tier3-barrage.webp']=BATTLE_WEAR_ASSETS['anim:sprites/hero_queen_barrage.webp'];

const GW_QUEEN_WARDROBE = ['summer','leather','ball','battle'];
for (const outfit of GW_QUEEN_WARDROBE) {
  const key='hero_queen_'+outfit;
  const sheet='sprites/queen-'+outfit;
  const base=Cr.hero_queen_base1;
  const art=Cr[key]={...base,url:sheet+'-directional.webp',barrageUrl:sheet+'-barrage.webp'};
  vr[key]='portraits/queen-'+outfit+'.webp';
  for (const [url,source] of [[art.url,base.url],[art.barrageUrl,base.barrageUrl]]) {
    BATTLE_WEAR_ASSETS['anim:'+url]={...BATTLE_WEAR_ASSETS['anim:'+source],url:url.replace('sprites/','sprites/wear/')};
  }
}

// Codex portraits in the painted villains' current outfits.
for (const [tex,file] of [['en_dancer','en_dancer_2'],['en_enchantress','en_enchantress_2'],['en_temptress','en_temptress_2'],
  ['en_icewitch','en_icewitch_3'],['en_cupid','en_cupid_3'],['en_fatale','en_fatale_3'],['en_whip','en_whip_3'],['en_burglar','en_burglar_3']]) {
  for (const tier of [1,2,3]) vr[`${tex}_${tier}`]=`portraits/${file}.webp`;
}
// Stages 13-17: Codex portraits (the Usurper's boss card shows her intro painting) and stage-card previews.
for (const type of ['courtesan','maiden','wench','succubus']) for (const t of [1,2,3]) vr[`en_${type}_${t}`]=`portraits/en_${type}_1.webp`;
for (const t of [1,2,3]) vr[`en_usurper_${t}`]=['portraits/en_usurper_1.webp','portraits/en_usurper_intro.webp'];
Object.assign(yr,{gw_field_throne:'environment/battlefields/stolen-throne-preview.webp',gw_field_gardens:'environment/battlefields/pleasure-gardens-preview.webp',gw_field_bathhouse:'environment/battlefields/royal-bathhouse-preview.webp',gw_field_tavern:'environment/battlefields/crossroads-tavern-preview.webp',gw_field_ruins:'environment/battlefields/moonlit-ruins-preview.webp'});
// Painted projectiles and icons. Boot loads these first, so the drawn versions are never generated.
Object.assign(yr,{arrow:'sprites/projectiles/arrow.png',boulder:'sprites/projectiles/boulder.png',
  heart:'sprites/projectiles/heart.png','gw-frost-shard':'sprites/projectiles/frost-shard.png',
  coin:'icons/coin.png',star:'icons/star.png',star_empty:'icons/star_empty.png',lock:'icons/lock.png'});
for (const id of ['fire','bomb','catapult','frost','crit','multishot','tower','masonry','rapid','pierce','chest','coin','power','feast','seer'])
  yr['ic_'+id]=`icons/ic_${id}.png`;
// Art Pack 3 (tools/install_pack3_cards.py): a painted picture for each of these battle cards and
// armory upgrades (texture up_<id>), and pictures for gear, powers, loot and the report screens.
const UPGRADE_ART=['storm','ally','daggerTraining','guard','executioner','medic','rate','glacial','ironWill','phoenix',
  'reinforcements','battalion','feast','physician','reroll','shieldMastery','siege','swordMastery','gold','start','dmg',
  // Upgrade Paintings pack: a Royal Guard helmet icon and the five Legendary icons.
  'royalGuard','lgVolley','lgPhantom','lgWinter','lgMidas','lgBulwark'];
for (const id of UPGRADE_ART) yr['up_'+id]=`cards/upgrades/${id}.webp`;
const POWER_ART=['barrage','healing','command','frostStorm','castleShield','mark'];
const rulerArtId=ruler=>ruler==='king'?'king':'queen';
const powerArtUrl=(ruler,id)=>`cards/powers/${rulerArtId(ruler)}_${id}.webp`;
const gearArtUrl=id=>`cards/gear/${id}.webp`;
const lootArtUrl=id=>`cards/loot/${id}.webp`;
// Victory painting for a ruler's look: the base outfit by tier (base1-3), otherwise the outfit.
const victoryArtUrl=(ruler,outfit,tier)=>`screens/victory/${rulerArtId(ruler)}_${outfit&&outfit!=='base'?outfit:'base'+tier}.webp`;
// Battle loading screen paintings (Crown & Conquest pack, Loading/): one per regular villain.
// A stage shows the villain it introduces (else its newest one); a boss stage shows its rival.
const LOADING_ART=['grunt','runner','archer','seductress','siren','brute','dancer','enchantress','icewitch','burglar','temptress','cupid','fatale','whip','courtesan','maiden','wench'];
function battleLoadingArt(mode,stageIndex){
 if(mode==='endless'){const type=LOADING_ART[Math.floor(Math.random()*LOADING_ART.length)];return {url:`screens/loading/${type}.webp`,type,title:'ENDLESS SIEGE',sub:'Hold the gate as long as you can'};}
 const st=ee[stageIndex];if(mode!=='campaign'||!st)return null;
 const title=`STAGE ${stageIndex+1}  ·  ${st.name}`;
 const rival=courtRival(st.boss);
 if(rival)return {url:`screens/court/loading/${rival.id}.webp`,type:rival.id,title,sub:'Boss · '+rival.name};
 const intro=t=>ee.findIndex(x=>x.pool.includes(t));
 const cands=[...new Set(st.pool)].filter(t=>LOADING_ART.includes(t));if(!cands.length)return null;
 const fresh=cands.filter(t=>intro(t)===stageIndex);
 const type=(fresh.length?fresh:cands).sort((a,b)=>intro(a)-intro(b)).pop();
 return {url:`screens/loading/${type}.webp`,type,title,sub:(fresh.length?'New foe · ':'')+(j[type]?.name||'')};
}
// A painted loading screen laid over the game canvas while a battle's files load.
function showBattleLoading(scene,info){
 const doc=typeof document!=='undefined'?document:null,canvas=scene.game?.canvas;if(!doc||!canvas)return null;
 const r=canvas.getBoundingClientRect();if(!r.width||!r.height)return null;
 const el=doc.createElement('div');el.id='gw-battle-loading';el.setAttribute('role','status');
 const u=String(artSrc(info.url)).replace(/["\\]/g,'\\$&');
 el.style.cssText=`position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;z-index:40;overflow:hidden;background:#0b0f14 url("${u}") center/cover no-repeat;transition:opacity .35s;font-family:Georgia,"Times New Roman",serif;color:#f3ead9;pointer-events:none`;
 const k=r.width/1080;
 el.innerHTML=`<div style="position:absolute;inset:0 0 auto 0;padding:${150*k}px ${60*k}px ${170*k}px;text-align:center;background:linear-gradient(#000d,#0008 60%,#0000)"><div style="font:bold ${34*k}px 'Trebuchet MS',Arial,sans-serif;letter-spacing:${4*k}px;color:#e4c785"></div><div style="font-weight:bold;font-size:${64*k}px;margin-top:${14*k}px;text-shadow:0 ${3*k}px ${10*k}px #000"></div></div>
<div style="position:absolute;inset:auto 0 0 0;padding:${190*k}px ${110*k}px ${150*k}px;background:linear-gradient(#0000,#000a 40%,#000e);text-align:center"><div style="height:${16*k}px;border-radius:${8*k}px;background:#0a1720;border:1px solid #d9bd8066;overflow:hidden"><div class="bar" style="height:100%;width:0;background:linear-gradient(90deg,#b8924a,#f1d28a);transition:width .15s"></div></div><div class="pct" style="font:${30*k}px 'Trebuchet MS',Arial,sans-serif;color:#cfd8dc;margin-top:${20*k}px">Preparing battlefield…</div></div>`;
 const [top,name]=el.firstChild.children;top.textContent=info.title||'';name.textContent=info.sub||'';
 (doc.body||doc.documentElement).append(el);
 const bar=el.querySelector('.bar'),pct=el.querySelector('.pct');let gone=false;
 const close=()=>{if(gone)return;gone=true;el.style.opacity='0';setTimeout(()=>el.remove(),380);};
 scene.events.once('shutdown',()=>{gone=true;el.remove();});
 return {progress(n){if(gone)return;const v=Math.round(n*100);bar.style.width=v+'%';pct.textContent='Preparing battlefield · '+v+'%';},close};
}
// Codex closeups (Crown & Conquest pack, Codex/): four 320 x 320 expressions, with a blink.
const CODEX_FACE_TIMING=[[0,1750],[1,115],[0,850],[2,820],[3,1100],[0,340]];
const CODEX_FACES=new Set([...LOADING_ART,'boss','vampire','pirate','empress','usurper','succubus']);
const codexFaceUrl=t=>CODEX_FACES.has(t)?`screens/codex/${t}.webp`:null;
// A DOM portrait that plays the expressions (or holds one frame when still is given).
function codexFace(type,cls,still=null){
 const url=codexFaceUrl(type);if(!url||typeof document==='undefined')return null;
 const d=document.createElement('div');d.className=cls;d.setAttribute('aria-hidden','true');
 d.style.backgroundImage=`url("${String(artSrc(url)).replace(/["\\]/g,'\\$&')}")`;
 const show=f=>{d.style.backgroundPosition=`${f*100/3}% 0`;};
 if(still!=null){show(still);return d;}
 let i=0,first=true;
 const step=()=>{if(!first&&!d.isConnected)return;first=false;const [f,ms]=CODEX_FACE_TIMING[i];show(f);i=(i+1)%CODEX_FACE_TIMING.length;setTimeout(step,ms);};
 step();return d;
}
// The Queen on her knees after a lost battle (Crown & Conquest pack); the King has none yet.
const rulerDefeatArtUrl=(ruler,outfit,tier)=>ruler==='king'?null:`screens/ruler-defeat/queen_${outfit&&outfit!=='base'?outfit:'base'+tier}.webp`;
const DEFEAT_ART=['grunt','runner','seductress','brute','boss','siren','temptress','vampire','icewitch','pirate','whip','empress'];
// Royal Court captives: the boss of each listed stage kneels in the throne room once beaten.
// Tapping her plays one of her lines in turn.
const COURT_RIVALS=[
  {id:'boss',taunt:'Your walls are paper, little ruler. I will burn them myself.',name:'Warlord Queen',lines:['Give me back my blade and face me properly.','My warbands will remember this day.','Fine. You fought… well enough.','A cage of velvet is still a cage.']},
  {id:'vampire',taunt:'Such warm blood behind those walls. Open the gate, darling.',name:'Vampire Countess',lines:['Such a warm court. How… tempting.','Release me, darling, and I will show you eternity.','I have waited centuries. I can wait for you to slip.','Your guards sleep sometime, Majesty.']},
  {id:'pirate',taunt:'Every gate has a price, Majesty. I have come to collect.',name:'Pirate Queen',lines:['Name my ransom. I\'ll pay it, then steal it back.','Every lock has a key, Majesty.','My ship is still out there. Mark my words.','Nice throne. Shame if it went missing.']},
  {id:'empress',taunt:'Your kingdom will freeze before nightfall.',name:'Ice Empress',lines:['Your fires will never warm me.','Kneel? I am merely resting.','My winter will outlast your reign.','Enjoy your little victory while it lasts.']},
  {id:'usurper',taunt:'That throne was mine before it was yours. I have come to take it back.',name:'The Usurper',lines:['That throne was mine. It will be mine again.','You wear that crown like a borrowed cloak.','Chains suit a queen. Remember that when it is your turn.','Every court has traitors, Majesty. Count yours.']},
  {id:'succubus',taunt:'Come out and play, Majesty. I promise to be gentle… at first.',name:'The Succubus',lines:['Mmm… gold chains. You do know how to treat a lady.','Tighten them all you like. I don\'t mind.','Sleep well, Majesty. I will visit your dreams.','You can keep me. You will not keep me quiet.']}
];
const courtRival=id=>COURT_RIVALS.find(r=>r.id===id)||null;
// "The Pirate Queen", but "The Usurper" (not "The The Usurper").
const courtTitle=r=>/^The /.test(r.name)?r.name:'The '+r.name;
const courtWon=(save,id)=>{const i=ee.findIndex(st=>st.boss===id);return i>=0&&Number(save?.stars?.[i])>0;};
// Base tribute per captured rival, before throne upgrades.
const COURT_TRIBUTE=.05;
const COURT_EXCLUSIONS=PLAYTEST_UNLOCK?'Excludes Crown Trials and the Lab':'Excludes Crown Trials';
// Royal Court pack timing: [cell, ms] pairs on the 3 x 2 idle sheets.
const COURT_QUEEN_IDLE=[[0,1280],[1,100],[2,95],[3,600],[4,260],[5,700],[4,260],[3,320]];
const COURT_RIVAL_IDLE=[[0,1350],[1,115],[2,140],[3,910],[4,360],[3,360]];
const COURT_RIVAL_TAP=[[3,80],[4,140],[5,1320],[4,150],[3,220]];
// Royal Throne upgrades (bought in the Royal Court) raise the tribute each captive pays.
const THRONES=[
  {name:'Oak Throne',cost:500,rate:.06},
  {name:'Golden Lion Throne',cost:1200,rate:.07},
  {name:'Imperial Throne',cost:2500,rate:.08}
];
const throneLevel=save=>Math.max(0,Math.min(THRONES.length,Math.floor(Number(save?.throne)||0)));
const tributeRate=save=>throneLevel(save)?THRONES[throneLevel(save)-1].rate:COURT_TRIBUTE;
// The Imperial Throne unlocks two lounging Queen looks (Royal Court pack, Rewards/).
const THRONE_LOOKS=[['outfit','Wardrobe'],['emerald','Emerald'],['moonstone','Moonstone']];
const throneLook=save=>throneLevel(save)>=THRONES.length&&['emerald','moonstone'].includes(save?.throneLook)&&save?.ruler!=='king'?save.throneLook:null;
const courtTribute=save=>tributeRate(save)*COURT_RIVALS.filter(r=>courtWon(save,r.id)).length;
// Rivals whose arrival scene has played. An older save starts with everyone already beaten as seen.
function courtSeenList(){
  const d=Z.data;
  if(!Array.isArray(d.courtSeen)){d.courtSeen=COURT_RIVALS.filter(r=>courtWon(d,r.id)).map(r=>r.id);Z.persist();}
  return d.courtSeen.filter(x=>typeof x==='string');
}
function markCourtSeen(...ids){
  const seen=courtSeenList(),added=ids.filter(id=>!seen.includes(id));
  if(added.length){Z.data.courtSeen=[...seen,...added];Z.persist();}
}
const courtUnseen=save=>{const l=courtSeenList();return COURT_RIVALS.filter(r=>courtWon(save,r.id)&&!l.includes(r.id)).length;};
// A storage event may arrive before focus returns. Compare against what the
// view last painted, even when a different listener already refreshed Save.
const accountViews=new Set();
function notifyAccountViews(){
  // Listeners can unmount or mount another view during a refresh. A rendering
  // failure must never change the outcome of the save transaction.
  for(const sync of [...accountViews]){
    if(!accountViews.has(sync))continue;
    try{sync();}catch(error){console.warn('Could not refresh account view',error);}
  }
}
function watchAccountView(refresh){
  const sync=e=>{
    if(e?.type==='storage'&&!Z.isStorageEvent(e))return;
    Z.refresh();refresh();
  };
  window.addEventListener?.('storage',sync);
  window.addEventListener?.('focus',sync);
  accountViews.add(sync);
  return ()=>{
    accountViews.delete(sync);
    window.removeEventListener?.('storage',sync);
    window.removeEventListener?.('focus',sync);
  };
}
// Stages 13-17 extend the per-stage list; six more villains have a painting for Endless reports.
DEFEAT_ART.push('usurper','courtesan','maiden','wench','succubus');
const DEFEAT_EXTRA=['archer','dancer','enchantress','cupid','burglar','fatale'];
const defeatArtUrl=type=>DEFEAT_ART.includes(type)||DEFEAT_EXTRA.includes(type)?`screens/defeat/${type}.webp`:null;
const masteryArtUrl=role=>role==='archer'||role==='guard'?`screens/mastery/${role}.webp`:null;
const artSrc=url=>GW_ART[url]||url;
// Painted battle effects: one-shot bursts (explosion, frost, healing), the Enchantress's shield loop
// and the Siren's notes.
const FX_SHEETS={'gw-fx-explosion':{url:'sprites/fx/explosion.webp',w:256,h:256},
  'gw-fx-frost':{url:'sprites/fx/frost-burst.webp',w:192,h:192},'gw-fx-heal':{url:'sprites/fx/healing-glow.webp',w:256,h:256},
  'gw-fx-shield':{url:'sprites/fx/enchantress-shield.webp',w:240,h:300},'gw-fx-notes':{url:'sprites/fx/siren-notes.webp',w:48,h:48}};

const GW_QUEEN_CLIPS = {"walkRight":[0,24,25,26,27,1,28,29,30,31,2,32,33,34,35,3,36,37,38,39,4,40,41,42,43,5,44,45,46,47,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133],"walkLeft":[6,48,49,50,51,7,52,53,54,55,8,56,57,58,59,9,60,61,62,63,10,64,65,66,67,11,68,69,70,71,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151],"aimRight":[12,72,212,73,213,74,13,75,214,76,215,77,14,78,216,79,217,80,15,81,218,82,219,83],"aimLeft":[16,84,220,85,221,86,17,87,222,88,223,89,18,90,224,91,225,92,19,93,226,94,227,95],"aimForward":[20,96,204,97,205,98,21,99,206,100,207,101,22,102,208,103,209,104,23,105,210,106,211,107],"turnRight":[20,108,109,110,111,184,185,186,187,188,189,190,191,192,193,12],"turnLeft":[20,112,113,114,115,194,195,196,197,198,199,200,201,202,203,16],"barrage":[0,16,17,1,18,19,2,20,21,3,22,23,4,24,25,5,26,27,6,28,29,7,30,31,8,32,33,9,34,35,10,36,37,11,38,39,12,40,41,13,42,43,14,44,45,15],"shoot":[20,96,204,97,205,98,21,99,206,100,207,101,22,102,208,103,209,104,23,105,210,106,211,107],"restRight":[152,153,154,155,156,157,158,159],"restLeft":[160,161,162,163,164,165,166,167],"restRightAlt":[168,169,170,171,172,173,174,175],"restLeftAlt":[176,177,178,179,180,181,182,183]};
const GW_QUEEN_LAYOUT = {"directional":[[3512,2744,230,290,72,42],[1626,2156,228,292,74,40],[3002,1564,224,294,78,36],[2494,2450,222,292,80,36],[2494,3330,222,290,80,40],[686,3330,224,290,78,42],[1106,3622,230,288,88,44],[3478,3038,226,290,88,42],[3228,1564,224,294,88,38],[898,2744,220,292,88,38],[3614,3330,220,290,88,42],[2478,3622,222,288,88,42],[2718,2450,222,292,70,36],[3202,1860,240,292,70,36],[908,1266,266,294,70,34],[2268,964,258,296,70,32],[230,1266,224,296,86,30],[456,1266,224,296,86,30],[2000,964,266,296,44,30],[3346,658,244,300,66,26],[1784,2,192,326,80,2],[1978,2,192,326,80,2],[986,2,192,328,80,0],[2,2,196,328,80,0],[3744,2744,230,290,72,42],[2,3038,230,290,72,42],[2,2156,230,292,72,40],[1856,2156,228,292,74,40],[2090,1564,226,294,76,38],[2318,1564,226,294,76,38],[2546,2156,226,292,76,38],[3454,1564,224,294,78,36],[3680,1564,224,294,78,36],[686,2450,224,292,78,36],[912,2450,224,292,78,36],[2942,2450,222,292,80,36],[2718,3330,222,290,80,38],[3166,2450,222,292,80,38],[3390,2450,222,292,80,38],[3614,2450,222,292,80,40],[2942,3330,222,290,80,40],[2702,3622,222,288,80,42],[3166,3330,222,290,80,42],[912,3330,224,290,78,42],[1138,3330,224,290,78,40],[1138,2450,224,292,76,40],[1800,3622,224,288,76,40],[1364,3330,224,290,76,38],[1338,3622,230,288,88,44],[1570,3622,228,288,88,44],[234,3038,230,290,88,42],[3018,3038,228,290,88,42],[2774,2156,226,292,88,40],[3002,2156,226,292,88,40],[1364,2450,224,292,88,40],[2,1860,224,294,88,38],[2,2744,222,292,88,38],[1590,2450,224,292,88,38],[226,2744,222,292,88,38],[450,2744,222,292,88,38],[2,3622,220,290,88,40],[224,3622,220,290,88,40],[446,3622,220,290,88,40],[668,3622,220,290,88,42],[3390,3330,222,290,88,42],[2926,3622,222,288,88,44],[3598,3622,222,286,88,44],[3150,3622,222,288,88,44],[3374,3622,222,288,90,42],[1590,3330,224,290,90,42],[3822,3622,222,286,90,42],[2026,3622,224,288,90,40],[1816,3330,224,290,70,38],[3706,3038,226,290,70,38],[3040,2744,236,290,70,38],[2556,2744,240,290,70,38],[2062,2744,246,290,70,38],[1544,2744,262,290,70,38],[2444,1860,266,292,70,36],[2718,1266,248,294,70,34],[1958,1266,252,294,70,34],[2212,1266,252,294,70,34],[2712,1860,244,292,70,36],[2798,2744,240,290,70,38],[228,1860,224,294,86,32],[454,1860,224,294,86,32],[680,1860,224,294,86,32],[906,1860,224,294,86,32],[240,1564,230,294,80,32],[1440,1266,258,294,52,32],[1176,1266,262,294,48,32],[2,1564,236,294,74,32],[3462,1266,240,294,70,32],[3020,964,236,296,74,30],[2546,1564,226,294,84,32],[1816,2450,224,292,86,34],[3432,2,192,324,80,4],[3626,2,192,324,80,4],[3820,2,192,324,80,4],[2,332,192,324,80,4],[196,332,192,324,80,4],[390,332,192,324,80,4],[1180,2,192,328,80,0],[398,2,194,328,80,0],[200,2,196,328,80,0],[2172,2,192,326,80,2],[584,332,192,324,80,4],[778,332,192,324,80,4],[2744,332,192,318,84,6],[2938,332,196,316,82,8],[2546,332,196,318,82,6],[3034,2,198,324,82,0],[2366,2,232,324,80,0],[2136,332,206,320,82,4],[2344,332,200,318,82,6],[1374,2,204,326,82,0],[2,3330,226,290,74,38],[3230,2156,226,292,74,36],[3458,2156,226,292,74,36],[3686,2156,226,292,74,36],[1400,1564,228,294,72,34],[1630,1564,228,294,72,34],[1860,1564,228,294,72,34],[472,1564,230,294,70,34],[704,1564,230,294,70,34],[936,1564,230,294,70,36],[234,2156,230,292,70,36],[466,2156,230,292,70,36],[466,3038,230,290,70,38],[698,2156,230,292,70,38],[698,3038,230,290,70,40],[930,2156,230,292,70,40],[3444,1860,232,292,70,40],[3278,2744,232,290,70,42],[2252,3622,224,288,90,40],[2042,3330,224,290,90,38],[230,3330,226,290,90,38],[458,3330,226,290,90,38],[2,2450,226,292,90,36],[2086,2156,228,292,90,36],[3678,1860,232,292,88,36],[1162,2156,230,292,88,36],[1394,2156,230,292,88,36],[930,3038,230,290,90,38],[1162,3038,230,290,90,38],[1394,3038,230,290,90,38],[1626,3038,230,290,90,40],[1858,3038,230,290,90,40],[2090,3038,230,290,90,42],[2322,3038,230,290,90,42],[3248,3038,228,290,90,42],[2554,3038,230,290,88,42],[2780,964,238,296,72,36],[886,964,236,298,72,34],[1124,964,234,298,72,34],[1360,964,228,298,72,34],[2,1266,226,296,72,36],[1132,1860,224,294,72,38],[230,2450,226,292,70,40],[2316,2156,228,292,70,40],[400,658,234,302,82,30],[636,658,232,302,84,30],[1104,658,230,302,84,30],[1336,658,230,302,84,30],[2022,658,222,302,90,30],[2246,658,222,302,90,30],[3822,658,222,300,90,32],[232,964,222,300,88,32],[3258,964,232,296,78,34],[3492,964,232,296,76,34],[3726,964,230,296,76,34],[682,1266,224,296,76,34],[1358,1860,224,294,74,36],[674,2744,222,292,74,38],[2042,2450,224,292,72,40],[458,2450,226,292,72,40],[3592,658,228,300,82,32],[1568,658,226,302,84,30],[1796,658,224,302,86,30],[2694,658,220,302,90,30],[456,964,218,300,92,30],[2470,658,222,302,88,30],[2,964,228,300,82,32],[870,658,232,302,78,30],[1580,2,202,326,80,0],[3234,2,196,324,84,0],[3758,332,192,308,86,18],[202,658,196,304,88,20],[2,658,198,304,90,22],[676,964,208,300,90,26],[1590,964,208,298,86,28],[2036,1860,206,294,84,32],[1120,2744,210,292,78,34],[890,3622,214,290,76,36],[2600,2,218,324,78,0],[2820,2,212,324,82,0],[3136,332,206,310,86,14],[3344,332,206,308,84,16],[3552,332,204,308,82,16],[2916,658,220,302,70,22],[3138,658,206,302,80,22],[1800,964,198,298,86,26],[2244,1860,198,294,92,30],[1332,2744,210,292,90,32],[972,332,192,324,80,4],[1166,332,192,324,80,4],[1360,332,192,324,80,4],[1554,332,192,324,80,4],[594,2,194,328,80,0],[790,2,194,328,80,0],[1748,332,192,324,80,4],[1942,332,192,324,80,4],[2268,3330,224,290,70,38],[2786,3038,230,290,70,38],[2310,2744,244,290,70,38],[1808,2744,252,290,70,38],[1700,1266,256,294,70,34],[2466,1266,250,294,70,34],[2968,1266,248,294,70,34],[2958,1860,242,292,70,36],[1584,1860,224,294,86,32],[1810,1860,224,294,86,32],[2774,1564,226,294,84,32],[3218,1266,242,294,68,32],[2528,964,250,296,60,30],[3704,1266,238,294,72,32],[1168,1564,230,294,80,32],[2268,2450,224,292,86,34]],"barrage":[[2,992,308,318,56,14],[590,992,264,318,82,14],[2446,992,256,316,76,16],[1340,336,278,324,66,8],[1620,336,352,322,24,10],[2682,336,352,320,24,12],[1064,670,346,320,24,12],[2668,670,330,318,38,14],[2,2,352,332,24,0],[356,2,352,332,24,0],[710,2,352,332,24,0],[2,336,342,332,24,0],[3000,670,320,318,32,10],[3390,336,298,320,30,10],[2704,992,256,316,56,12],[856,992,262,318,60,10],[1628,992,284,316,68,16],[2182,992,262,316,76,16],[3470,992,246,316,86,16],[3218,992,250,316,80,16],[1378,992,248,318,84,14],[2400,670,266,320,72,12],[1974,336,352,322,24,10],[2328,336,352,322,24,10],[3036,336,352,320,24,12],[2,670,352,320,24,12],[356,670,352,320,24,12],[710,670,352,320,24,12],[1412,670,344,320,24,12],[1758,670,342,320,24,12],[1064,2,352,332,24,0],[1418,2,352,332,24,0],[1772,2,352,332,24,0],[2126,2,352,332,24,0],[2480,2,352,332,24,0],[2834,2,352,332,24,0],[3188,2,352,332,24,0],[346,336,340,332,30,0],[688,336,328,332,32,0],[1018,336,320,332,34,0],[3322,670,310,318,36,10],[2102,670,296,320,34,10],[312,992,276,318,42,10],[1914,992,266,316,48,12],[2962,992,254,316,60,12],[1120,992,256,318,60,10]]};
const GW_QUEEN_ATLAS_URLS = new Map();
for (const [key, sheet] of Object.entries(Cr)) {
  if (!key.startsWith('hero_queen_') || !sheet.directional) continue;
  Object.assign(sheet,GW_QUEEN_CLIPS,{barrageFps:60,barrageRelease:9});
  for (const [url,kind] of [[sheet.url,'directional'],[sheet.barrageUrl,'barrage']]) {
    GW_QUEEN_ATLAS_URLS.set(url,{kind,scale:1});
    GW_QUEEN_ATLAS_URLS.set(BATTLE_WEAR_ASSETS['anim:'+url].url,{kind,scale:2});
  }
}
// The painted King. Each look's strips are packed by tools/pack_king.py: directional frames 0-73
// (walks right 0-11 and left 12-23, turns toward the rear 24-35, returns 36-43, shots right 44-53,
// left 54-63 and up the field 64-73) and a 16-frame barrage. Repeated poses share one rectangle.
const GW_KING_LAYOUT = {"base1":{"directional":[[700,880,218,278,90,48],[922,880,184,278,92,48],[1690,306,176,282,100,44],[696,0,172,284,106,42],[872,0,172,284,104,42],[1202,594,206,280,100,46],[1110,880,218,278,94,48],[1332,880,206,278,92,48],[1048,0,174,284,94,42],[348,0,170,286,96,40],[1226,0,162,284,104,42],[1412,594,206,280,100,46],[1542,880,218,278,92,48],[1764,880,184,278,124,48],[1870,306,176,282,124,44],[1392,0,172,284,122,42],[1568,0,172,284,124,42],[1622,594,206,280,94,46],[0,1164,218,278,88,48],[222,1164,206,278,102,48],[1744,0,174,284,132,42],[522,0,170,286,134,40],[0,306,162,284,134,42],[1832,594,206,280,94,46],[0,594,170,282,126,42],[0,880,170,280,104,46],[174,880,172,280,104,46],[174,594,176,282,102,44],[354,594,174,282,102,44],[0,0,170,302,106,24],[532,594,170,282,104,42],[350,880,170,280,126,46],[524,880,172,280,124,46],[706,594,176,282,122,44],[886,594,174,282,124,44],[174,0,170,302,124,24],[354,594,174,282,102,44],[174,594,176,282,102,44],[174,880,172,280,104,46],[0,594,170,282,126,42],[886,594,174,282,124,44],[706,594,176,282,122,44],[524,880,172,280,124,46],[532,594,170,282,104,42],[432,1164,186,264,114,62],[432,1164,186,264,114,62],[950,1164,186,260,112,66],[950,1164,186,260,112,66],[166,306,206,284,108,42],[376,306,208,284,108,42],[588,306,264,284,106,42],[1330,1164,196,258,106,68],[1330,1164,196,258,106,68],[432,1164,186,264,114,62],[622,1164,186,264,100,62],[622,1164,186,264,100,62],[1140,1164,186,260,102,66],[1140,1164,186,260,102,66],[856,306,206,284,86,42],[1066,306,208,284,84,42],[1278,306,264,284,30,42],[1530,1164,196,258,98,68],[1530,1164,196,258,98,68],[622,1164,186,264,100,62],[1730,1164,144,258,120,66],[1730,1164,144,258,120,66],[1878,1164,134,258,120,66],[0,1446,134,258,120,66],[812,1164,134,262,120,62],[1546,306,140,284,120,40],[1064,594,134,282,120,42],[138,1446,134,258,120,66],[1878,1164,134,258,120,66],[1730,1164,144,258,120,66]],"barrage":[[604,660,164,272,112,52],[302,660,298,324,62,0],[0,0,298,326,62,0],[302,0,298,326,62,0],[604,0,298,326,62,0],[906,0,298,326,62,0],[1208,0,298,326,62,0],[1510,0,298,326,62,0],[0,330,298,326,62,0],[302,330,298,326,62,0],[604,330,298,326,62,0],[906,330,298,326,62,0],[1208,330,298,326,62,0],[1510,330,298,326,62,0],[0,660,298,326,62,0],[604,660,164,272,112,52]]},"base2":{"directional":[[576,876,234,278,86,48],[814,876,210,278,86,48],[1244,302,176,282,90,44],[1072,0,166,286,94,40],[1764,0,172,284,96,42],[1312,590,212,280,90,46],[1028,876,224,278,90,48],[1256,876,206,278,88,48],[1424,302,184,282,88,44],[0,302,178,284,90,42],[182,302,176,284,96,42],[1528,590,212,280,90,46],[1466,876,234,278,80,48],[1704,876,210,278,104,48],[1612,302,176,282,134,44],[1242,0,166,286,140,40],[362,302,172,284,132,42],[1744,590,212,280,98,46],[0,1160,224,278,86,48],[228,1160,206,278,106,48],[1792,302,184,282,128,44],[538,302,178,284,132,42],[720,302,176,284,128,42],[0,876,212,280,98,46],[0,590,186,282,116,44],[216,876,176,280,118,46],[900,302,168,284,114,42],[190,590,184,282,106,44],[438,1160,174,278,102,48],[1412,0,172,286,114,38],[378,590,186,282,98,44],[396,876,176,280,106,46],[1072,302,168,284,118,42],[568,590,184,282,110,44],[616,1160,174,278,124,48],[1588,0,172,286,114,38],[438,1160,174,278,102,48],[190,590,184,282,106,44],[900,302,168,284,114,42],[0,590,186,282,116,44],[616,1160,174,278,124,48],[568,590,184,282,110,44],[1072,302,168,284,118,42],[378,590,186,282,98,44],[794,1160,178,276,126,48],[794,1160,178,276,126,48],[1292,1160,178,270,120,56],[1292,1160,178,270,120,56],[692,0,186,292,116,32],[272,0,206,294,118,32],[756,590,274,282,112,44],[1474,1160,186,270,102,56],[1474,1160,186,270,102,56],[794,1160,178,276,126,48],[976,1160,178,276,96,48],[976,1160,178,276,96,48],[1664,1160,178,270,102,56],[1664,1160,178,270,102,56],[882,0,186,292,98,32],[482,0,206,294,76,32],[1034,590,274,282,14,44],[1846,1160,186,270,112,56],[1846,1160,186,270,112,56],[976,1160,178,276,96,48],[0,1442,134,270,126,56],[0,1442,134,270,126,56],[138,1442,120,270,136,56],[262,1442,122,270,136,56],[1158,1160,130,276,136,50],[0,0,128,298,136,28],[132,0,136,296,136,30],[388,1442,122,270,136,56],[138,1442,120,270,136,56],[0,1442,134,270,126,56]],"barrage":[[604,660,182,288,120,36],[302,660,298,324,62,0],[0,0,298,326,62,0],[302,0,298,326,62,0],[604,0,298,326,62,0],[906,0,298,326,62,0],[1208,0,298,326,62,0],[1510,0,300,326,60,0],[0,330,300,326,60,0],[304,330,300,326,60,0],[608,330,298,326,62,0],[910,330,298,326,62,0],[1212,330,298,326,62,0],[1514,330,298,326,62,0],[0,660,298,326,62,0],[604,660,182,288,120,36]]},"base3":{"directional":[[1468,590,236,278,74,48],[1708,590,194,278,92,48],[1652,302,174,282,102,44],[1504,0,164,284,110,42],[1672,0,164,284,106,42],[1104,590,178,280,108,46],[0,876,208,278,98,48],[212,876,206,278,94,48],[1840,0,184,284,92,42],[696,0,190,286,88,40],[0,302,168,284,106,42],[1830,302,178,282,108,44],[422,876,236,278,90,48],[662,876,194,278,114,48],[0,590,174,282,124,44],[172,302,164,284,126,42],[340,302,164,284,130,42],[1286,590,178,280,114,46],[860,876,208,278,94,48],[1072,876,206,278,100,48],[508,302,184,284,124,42],[890,0,190,286,122,40],[696,302,168,284,126,42],[178,590,178,282,114,44],[868,302,194,284,104,42],[1282,876,182,276,122,48],[360,590,180,282,118,44],[1468,876,174,276,110,48],[138,1158,186,274,104,52],[1066,302,190,284,102,42],[1260,302,194,284,102,42],[1646,876,182,276,96,48],[544,590,180,282,102,44],[1832,876,174,276,116,48],[328,1158,186,274,110,52],[1458,302,190,284,108,42],[138,1158,186,274,104,52],[1468,876,174,276,110,48],[360,590,180,282,118,44],[868,302,194,284,104,42],[328,1158,186,274,110,52],[1832,876,174,276,116,48],[544,590,180,282,102,44],[1260,302,194,284,102,42],[1054,1158,168,266,130,60],[1054,1158,168,266,130,60],[1398,1158,168,262,116,62],[1398,1158,168,262,116,62],[728,590,184,282,112,44],[1084,0,206,286,118,38],[288,0,200,288,108,38],[1570,1158,150,262,120,62],[1570,1158,150,262,120,62],[1054,1158,168,266,130,60],[1226,1158,168,266,102,60],[1226,1158,168,266,102,60],[1724,1158,168,262,116,62],[1724,1158,168,262,116,62],[916,590,184,282,104,44],[1294,0,206,286,76,38],[492,0,200,288,92,38],[1896,1158,150,262,130,62],[1896,1158,150,262,130,62],[1226,1158,168,266,102,60],[518,1158,138,272,136,54],[518,1158,138,272,136,54],[660,1158,128,272,136,54],[792,1158,124,272,136,54],[0,1158,134,276,136,50],[0,0,138,298,136,28],[142,0,142,296,136,30],[920,1158,130,272,136,54],[660,1158,128,272,136,54],[518,1158,138,272,136,54]],"barrage":[[604,660,176,268,116,56],[1510,330,298,324,62,0],[0,0,298,326,62,0],[302,0,298,326,62,0],[604,0,298,326,62,0],[906,0,298,326,62,0],[1208,0,298,326,62,0],[1510,0,298,326,62,0],[0,330,298,326,62,0],[302,330,298,326,62,0],[604,330,298,326,62,0],[906,330,298,326,62,0],[1208,330,298,326,62,0],[0,660,298,324,62,0],[302,660,298,324,62,0],[604,660,176,268,116,56]]},"summer":{"directional":[[1378,578,198,278,100,48],[1580,578,174,278,108,48],[1682,0,136,282,140,44],[120,0,126,286,150,40],[1138,0,132,284,144,42],[1780,292,182,280,124,46],[1758,578,180,278,118,48],[0,578,152,280,124,46],[1822,0,124,282,148,44],[250,0,126,286,144,40],[1274,0,132,284,140,42],[156,578,182,280,124,46],[0,862,198,278,102,48],[202,862,174,278,118,48],[0,292,136,282,124,44],[380,0,126,286,124,40],[1410,0,132,284,124,42],[342,578,182,280,94,46],[380,862,180,278,102,48],[528,578,152,280,124,46],[140,292,124,282,128,44],[510,0,126,286,130,40],[1546,0,132,284,128,42],[684,578,182,280,94,46],[268,292,134,282,144,44],[406,292,126,282,152,42],[870,578,130,280,150,46],[1004,578,116,280,156,46],[536,292,120,282,132,44],[1594,862,134,262,122,62],[660,292,134,282,122,44],[798,292,126,282,122,42],[1124,578,130,280,120,46],[1258,578,116,280,128,46],[928,292,120,282,148,44],[1732,862,134,262,144,62],[536,292,120,282,132,44],[1004,578,116,280,156,46],[870,578,130,280,150,46],[268,292,134,282,144,44],[928,292,120,282,148,44],[1258,578,116,280,128,46],[1124,578,130,280,120,46],[660,292,134,282,122,44],[564,862,148,272,138,54],[564,862,148,272,138,54],[1290,862,148,264,140,60],[1290,862,148,264,140,60],[1052,292,174,282,138,44],[640,0,184,286,120,38],[1230,292,182,282,126,44],[868,862,148,268,136,56],[868,862,148,268,136,56],[564,862,148,272,138,54],[716,862,148,272,114,54],[716,862,148,272,114,54],[1442,862,148,264,112,60],[1442,862,148,264,112,60],[1416,292,174,282,88,44],[828,0,184,286,96,38],[1594,292,182,282,92,44],[1020,862,148,268,116,56],[1020,862,148,268,116,56],[716,862,148,272,114,54],[1870,862,134,262,122,62],[1870,862,134,262,122,62],[0,1144,114,262,142,62],[118,1144,114,262,142,62],[1172,862,114,266,142,58],[0,0,116,288,142,36],[1016,0,118,286,142,38],[236,1144,114,262,142,62],[0,1144,114,262,142,62],[1870,862,134,262,122,62]],"barrage":[[604,660,142,270,136,56],[0,0,298,326,62,0],[302,0,298,326,62,0],[604,0,298,326,62,0],[906,0,298,326,62,0],[1208,0,298,326,62,0],[1510,0,298,326,62,0],[0,330,298,326,62,0],[302,330,298,326,62,0],[604,330,298,326,62,0],[906,330,298,326,62,0],[1208,330,298,326,62,0],[1510,330,298,326,62,0],[0,660,298,326,62,0],[302,660,298,326,62,0],[604,660,142,270,136,56]]},"leather":{"directional":[[490,884,192,276,114,50],[1766,312,180,280,114,46],[310,312,122,282,144,44],[214,0,106,286,162,40],[324,0,120,286,154,40],[0,600,162,280,142,46],[134,884,174,278,132,48],[166,600,150,280,138,46],[436,312,148,282,140,44],[448,0,138,286,146,40],[1334,0,118,284,150,42],[320,600,188,280,120,46],[686,884,192,276,94,50],[512,600,180,280,106,46],[588,312,122,282,134,44],[590,0,106,286,132,40],[700,0,120,286,126,40],[696,600,162,280,96,46],[312,884,174,278,94,48],[862,600,150,280,112,46],[714,312,148,282,112,44],[824,0,138,286,116,40],[1456,0,118,284,132,42],[1016,600,188,280,92,46],[966,0,126,286,164,40],[1208,600,128,280,158,44],[866,312,120,282,146,44],[1340,600,102,280,152,44],[1446,600,110,280,144,46],[1560,600,130,280,138,44],[1096,0,126,286,110,40],[1694,600,128,280,114,44],[990,312,120,282,134,44],[1826,600,102,280,146,44],[1932,600,110,280,146,46],[0,884,130,280,132,44],[1446,600,110,280,144,46],[1340,600,102,280,152,44],[866,312,120,282,146,44],[966,0,126,286,164,40],[1932,600,110,280,146,46],[1826,600,102,280,146,44],[990,312,120,282,134,44],[1096,0,126,286,110,40],[1162,884,112,264,162,60],[1162,884,112,264,162,60],[882,884,136,270,156,56],[882,884,136,270,156,56],[1114,312,156,282,144,42],[1114,312,156,282,144,42],[1578,0,160,284,134,42],[1274,312,162,282,134,42],[1394,884,124,258,150,68],[1162,884,112,264,162,60],[1278,884,112,264,126,60],[1278,884,112,264,126,60],[1022,884,136,270,108,56],[1022,884,136,270,108,56],[1440,312,156,282,100,42],[1440,312,156,282,100,42],[1742,0,160,284,106,42],[1600,312,162,282,104,42],[1522,884,124,258,126,68],[1278,884,112,264,126,60],[1906,0,126,284,132,42],[1906,0,126,284,132,42],[0,312,100,284,148,42],[104,312,102,284,150,42],[1226,0,104,286,148,40],[0,0,98,308,156,18],[102,0,108,306,156,20],[210,312,96,284,154,42],[0,312,100,284,148,42],[1906,0,126,284,132,42]],"barrage":[[604,660,142,254,136,72],[0,0,298,326,62,0],[302,0,298,326,62,0],[604,0,298,326,62,0],[906,0,298,326,62,0],[1208,0,298,326,62,0],[1510,0,298,326,62,0],[0,330,298,326,62,0],[302,330,298,326,62,0],[604,330,298,326,62,0],[906,330,298,326,62,0],[1208,330,298,326,62,0],[1510,330,298,326,62,0],[0,660,298,326,62,0],[302,660,298,326,62,0],[604,660,142,254,136,72]]},"ball":{"directional":[[364,874,232,278,82,48],[600,874,210,278,86,48],[1252,300,188,282,98,44],[1310,0,178,284,102,42],[1492,0,174,284,102,42],[728,588,200,280,94,46],[814,874,220,278,80,48],[1038,874,184,278,90,48],[1444,300,182,282,92,44],[946,0,178,286,96,40],[1670,0,174,284,102,42],[932,588,200,280,94,46],[1226,874,232,278,86,48],[1462,874,210,278,104,48],[1630,300,188,282,114,44],[1848,0,178,284,120,42],[0,300,174,284,124,42],[1136,588,200,280,106,46],[1676,874,220,278,100,48],[0,1158,184,278,126,48],[1822,300,182,282,126,44],[1128,0,178,286,126,40],[178,300,174,284,124,42],[1340,588,200,280,106,46],[0,588,160,282,134,42],[1544,588,182,280,112,44],[1730,588,174,280,118,44],[188,1158,170,278,102,48],[362,1158,166,278,104,48],[0,0,138,296,138,30],[164,588,160,282,106,42],[0,874,182,280,106,44],[186,874,174,280,108,44],[532,1158,170,278,128,48],[706,1158,166,278,130,48],[142,0,138,296,124,30],[362,1158,166,278,104,48],[188,1158,170,278,102,48],[1730,588,174,280,118,44],[0,588,160,282,134,42],[706,1158,166,278,130,48],[532,1158,170,278,128,48],[186,874,174,280,108,44],[164,588,160,282,106,42],[876,1158,164,276,132,50],[876,1158,164,276,132,50],[356,300,186,284,122,42],[356,300,186,284,122,42],[570,0,184,290,122,34],[570,0,184,290,122,34],[546,300,254,284,114,42],[328,588,196,282,118,44],[876,1158,164,276,132,50],[876,1158,164,276,132,50],[1044,1158,164,276,104,50],[1044,1158,164,276,104,50],[804,300,186,284,92,42],[804,300,186,284,92,42],[758,0,184,290,94,34],[758,0,184,290,94,34],[994,300,254,284,32,42],[528,588,196,282,86,44],[1044,1158,164,276,104,50],[1044,1158,164,276,104,50],[1352,1158,136,270,140,56],[1352,1158,136,270,140,56],[1492,1158,136,270,140,56],[1632,1158,136,270,140,56],[1212,1158,136,274,140,52],[284,0,136,296,140,30],[424,0,142,294,140,32],[1772,1158,136,270,140,56],[1492,1158,136,270,140,56],[1352,1158,136,270,140,56]],"barrage":[[604,658,174,268,100,58],[0,0,298,326,62,0],[0,330,298,324,62,0],[302,330,298,324,62,0],[302,0,298,326,62,0],[604,0,298,326,62,0],[906,0,298,326,62,0],[604,330,298,324,62,0],[906,330,298,324,62,0],[1208,330,298,324,62,0],[1510,330,298,324,62,0],[0,658,298,324,62,0],[302,658,298,324,62,0],[1208,0,298,326,62,0],[1510,0,298,326,62,0],[604,658,174,268,100,58]]},"battle":{"directional":[[1166,868,222,278,90,48],[1392,868,202,278,90,48],[1842,294,194,282,92,44],[290,0,190,286,96,40],[1806,0,198,284,92,42],[1394,582,222,280,86,46],[1598,868,222,278,84,48],[1620,582,216,280,82,46],[0,582,194,282,86,44],[0,294,192,284,90,42],[196,294,190,284,92,42],[198,582,222,282,86,44],[1824,868,222,278,88,48],[0,1152,202,278,108,48],[424,582,194,282,114,44],[484,0,190,286,114,40],[390,294,198,284,110,42],[0,868,222,280,92,46],[206,1152,222,278,94,48],[226,868,216,280,102,46],[622,582,194,282,120,44],[592,294,192,284,118,42],[788,294,190,284,118,42],[820,582,222,282,92,44],[432,1152,174,278,126,48],[788,1152,176,276,120,50],[446,868,176,280,106,46],[1046,582,170,282,102,44],[626,868,176,280,100,44],[678,0,156,286,114,40],[610,1152,174,278,100,48],[968,1152,176,276,104,50],[806,868,176,280,118,46],[1220,582,170,282,128,44],[986,868,176,280,124,44],[838,0,156,286,130,40],[626,868,176,280,100,44],[1046,582,170,282,102,44],[446,868,176,280,106,46],[432,1152,174,278,126,48],[986,868,176,280,124,44],[1220,582,170,282,128,44],[806,868,176,280,118,46],[610,1152,174,278,100,48],[270,1434,154,260,138,66],[270,1434,154,260,138,66],[982,294,174,284,122,42],[982,294,174,284,122,42],[998,0,188,286,118,40],[1190,0,208,286,118,40],[1160,294,248,284,116,42],[1148,1152,198,274,108,52],[1148,1152,198,274,108,52],[270,1434,154,260,138,66],[428,1434,154,260,108,66],[428,1434,154,260,108,66],[1412,294,174,284,104,42],[1412,294,174,284,104,42],[1402,0,188,286,94,40],[1594,0,208,286,74,40],[1590,294,248,284,36,42],[1350,1152,198,274,94,52],[1350,1152,198,274,94,52],[428,1434,154,260,108,66],[1692,1152,130,266,130,60],[1692,1152,130,266,130,60],[1826,1152,126,266,134,60],[0,1434,132,266,134,60],[1552,1152,136,268,134,58],[0,0,138,290,134,36],[142,0,144,288,134,38],[136,1434,130,266,134,60],[1826,1152,126,266,134,60],[1692,1152,130,266,130,60]],"barrage":[[604,660,190,276,108,50],[0,0,298,326,62,0],[302,0,298,326,62,0],[604,0,298,326,62,0],[906,0,298,326,62,0],[1208,0,298,326,62,0],[1510,0,298,326,62,0],[0,330,298,326,62,0],[302,330,298,326,62,0],[604,330,298,326,62,0],[906,330,298,326,62,0],[1208,330,298,326,62,0],[1510,330,298,326,62,0],[0,660,298,326,62,0],[302,660,298,326,62,0],[604,660,190,276,108,50]]}};
{
  // 24-step aim clip from one shot strip: lowered, nock, draw, full draw, release, recover.
  const aim=(a)=>{const [p0,p1,p2,p3,p4,p5]=[a,a+2,a+4,a+5,a+6,a+7];
    return [p0,p0,p0,p1,p1,p1,p1,p2,p2,p2,p3,p3,p3,p4,p4,p4,p4,p5,p5,p5,p5,p1,p1,p1];};
  const clips={
    directional:true, idle:64,
    walkRight:Array.from({length:12},(_,i)=>i), walkLeft:Array.from({length:12},(_,i)=>12+i),
    restRight:[24], restLeft:[30], restRightAlt:[24], restLeftAlt:[30],
    aimRight:aim(44), aimLeft:aim(54), aimForward:aim(64), shoot:aim(64),
    // From the rear stance through the turn drawings (reversed) to the side-shot stance.
    turnRight:[64,28,27,26,25,24,44], turnLeft:[64,34,33,32,31,30,54],
    // Impact comes 0.12 s after the cast, so only the first raise (frames 0-3) plays before it.
    barrage:Array.from({length:16},(_,i)=>i), barrageFps:16, barrageRelease:4,
    // Where his arrows leave the bow, in pixels above his feet, and the rear-shot grip.
    shotY:{forward:227,left:207,right:207}, rearGripX:220
  };
  for (const look of ['base1','base2','base3','summer','leather','ball','battle']) {
    const key='hero_king_'+look;
    const url=`sprites/king-${look}-directional.webp`, barrageUrl=`sprites/king-${look}-barrage.webp`;
    Cr[key]={url,fw:400,fh:340,ox:.5,oy:322/340,barrageUrl,barrageFw:400,barrageFh:340,...clips};
    vr[key]=`portraits/king-${look}.webp`;
    for (const [u,kind] of [[url,'directional'],[barrageUrl,'barrage']]) {
      const wear=u.replace('sprites/','sprites/wear/');
      BATTLE_WEAR_ASSETS['anim:'+u]={url:wear,fw:200,fh:170};
      GW_QUEEN_ATLAS_URLS.set(u,{kind,scale:1,layout:GW_KING_LAYOUT[look]});
      GW_QUEEN_ATLAS_URLS.set(wear,{kind,scale:2,layout:GW_KING_LAYOUT[look]});
    }
  }
}
// Villain outfit tiers (Gatewarden-Villain-Tiers, tools/install_villain_tiers.py): every villain has
// her own sheet, with the same frame layout, for tiers 1-3. Worn sheets are half size, rounded down.
{
  const SHEETS={en_grunt:'anim',en_runner:'anim',en_archer:'anim',en_seductress:'allure',en_siren:'song',
    en_brute:'amazon',en_boss:'warlord',en_vampire:'anim',en_pirate:'anim',en_empress:'anim',en_dancer:'anim',
    en_enchantress:'anim',en_temptress:'anim',en_icewitch:'anim',en_cupid:'anim',en_burglar:'anim',
    en_fatale:'anim',en_whip:'anim'};
  // Extra layers on the old entry (the Amazon's shield marks) carry over: the poses are unchanged.
  const wearOf=(url,fw,fh,from)=>{BATTLE_WEAR_ASSETS['anim:'+url]={...(BATTLE_WEAR_ASSETS['anim:'+from]||{}),url:url.replace('sprites/','sprites/wear/'),fw:Math.floor(fw/2),fh:Math.floor(fh/2)};};
  for(const [tex,suffix] of Object.entries(SHEETS)){
    const old=Object.keys(Cr).filter(k=>k.startsWith(tex+'_')&&/_\d$/.test(k));
    const base=Cr[old[0]];
    for(const k of old)delete Cr[k];
    for(const t of [1,2,3]){
      const def={...base,url:`sprites/${tex}_${t}_${suffix}.webp`};
      wearOf(def.url,def.fw,def.fh,base.url);
      if(base.climbUrl){def.climbUrl=`sprites/${tex}_${t}_climb.webp`;wearOf(def.climbUrl,def.climbFw,def.climbFh);}
      if(base.wallUrl){def.wallUrl=`sprites/${tex}_${t}_wall.webp`;wearOf(def.wallUrl,def.wallFw,def.wallFh);}
      // Each field fall is a 4 × 3 page. Body and optional damage marks
      // share frame IDs. Keep the older Belle strip as a load-error fallback.
      if(base.defeatUrl){
        def.legacyFallUrl=`sprites/${tex}_${t}_defeat.png`;
        wearOf(def.legacyFallUrl,base.defeatFw,base.defeatFh);
      }
      if(['en_grunt','en_runner','en_archer','en_dancer','en_enchantress','en_temptress','en_icewitch','en_cupid','en_burglar','en_fatale','en_whip','en_boss'].includes(tex)){
        const large=tex==='en_boss';
        def.defeatUrl=`sprites/${tex}_${t}_fall.webp`;
        def.defeatFw=large?640:352;def.defeatFh=large?568:320;
        def.fallGround=large?478:266;
        wearOf(def.defeatUrl,def.defeatFw,def.defeatFh);
      }
      Cr[`${tex}_${t}`]=def;
    }
  }
  // These sheets have a different outfit on the appended row. Keep the same
  // model and prop between casts, using their own quiet wind-up/recovery cells.
  // Leave out the baked-in projectiles, glows and extended release poses.
  const rests={
    archer:[21,21,12,13,13,12,21,21],
    enchantress:[23,23,22,13,22,23,12,12],
    temptress:[23,23,12,13,14,14,13,12],
    icewitch:[23,23,22,22,22,23,23,23],
    cupid:[23,22,22,23,12,12,23,23]
  };
  for(const [t,c] of [['dancer',24],['enchantress',24],['temptress',24],['icewitch',24],['cupid',24],['burglar',48],['fatale',24],['whip',24],['archer',24]])
    for(const tier of [1,2,3]){const d=Cr[`en_${t}_${tier}`];if(!d)continue;
      const w=rests[t]||[0,1,2,3,4,5,6,7].map(i=>c+i);
      if(t==='archer')d.wallIdle=w;else d.idle=w;
      d.idleRate=rests[t]?6:10;
    }
  // Action atlas, 400 × 340 with the feet at 322. The first six cells retain
  // the Smitten clip. Queen pivot sequences share their original endpoints.
  // Both rulers have dedicated outfield/return cycles in the equipped look.
  for(const ruler of ['queen','king'])for(const o of ['base1','base2','base3','battle','leather','ball','summer']){
    const d=Cr[`hero_${ruler}_${o}`];if(!d)continue;
    const url=`sprites/smitten/${ruler}-${o}.webp`;
    Object.assign(d,{smittenUrl:url,smittenFw:400,smittenFh:340,smitten:[0,1,2,3,4,5],smittenFps:9});
    const queen=ruler==='queen',base=queen?26:6,festival=['leather','battle','ball'].includes(o);
    d.runOut=(queen&&festival?[0,2,1,3]:[0,1,2,3]).map(i=>i+base);
    // The King's return row is packed in stride order. The two contacts
    // land on opposite feet. Keep the painted upper body facing forward.
    d.runHome=queen?[4,6,5,7].map(i=>i+base):[10,11,12,13];
    if(queen)Object.assign(d,{turnOnExtra:true,turnRight:[6,7,8,9,10,11,12,13,14,15],turnLeft:[16,17,18,19,20,21,22,23,24,25]});
    BATTLE_WEAR_ASSETS['anim:'+url]={url:`sprites/wear/smitten/${ruler}-${o}.webp`,fw:200,fh:170};
  }
  // Stages 13-17 (Gatewarden-Stages-13-17): three ranged villains (12 x 4 cells of 190 x 280) and two
  // bosses (10 x 8 cells of 380 x 500), three outfit tiers each, plus a torn costume sheet of the same
  // layout. Villains: walk, ability, wall pose (between casts; the Courtesan fans herself instead), fall.
  // 24 fps (Art Collection / Duo Sprites): each *24 sheet stacks the base page over its -Plus page, so
  // local frame i of a clip starting at cell c is cell c+floor(i/2), one page further on odd i. Frames
  // last 0.035 s instead of 0.07 s and release frames double, so every move keeps its timing. Devices
  // whose WebGL cannot hold the 8000 px boss sheets, or with under 4 GB of memory, keep the 12 fps pages.
  {
    const hd=GW_MEDIA.hd;
    const k=hd?2:1, sfx=hd?'24':'';
    const clip=(c,n,P)=>Array.from({length:n*k},(_,i)=>c+Math.floor(i/k)+(hd&&i%2?P:0));
    const timing={fps:12*k,step:.07/k,defeatStep:83/k};
    for(const [type,kind,stride] of [['courtesan','toss',74],['maiden','splash',70],['wench','toss',72]])for(const t of [1,2,3]){
      const url=`sprites/en_${type}_${t}_anim${sfx}.webp`,tornUrl=`sprites/en_${type}_${t}_torn${sfx}.webp`,c=(a,n)=>clip(a,n,48);
      Cr[`en_${type}_${t}`]={url,tornUrl,tornFw:190,tornFh:280,fw:190,fh:280,ox:.5,oy:266/280,...timing,idleRate:8*k,
        walk:c(0,12),act:c(12,12),idle:type==='courtesan'?c(42,6):c(24,8),defeat:c(32,10),kind,release:6*k,stride,keys:{flinch:0,brace:12,settle:0}};
      wearOf(url,190,280);wearOf(tornUrl,190,280);
    }
    const boss=(type,t,extra)=>{
      const url=`sprites/en_${type}_${t}_anim${sfx}.webp`,tornUrl=`sprites/en_${type}_${t}_torn${sfx}.webp`;
      Cr[`en_${type}_${t}`]={url,tornUrl,tornFw:380,tornFh:500,fw:380,fh:500,ox:.5,oy:478/500,...timing,walk:clip(0,12,80),stride:44,
        keys:{flinch:0,brace:12,settle:0},...extra};
      wearOf(url,380,500);wearOf(tornUrl,380,500);
    };
    const c=(a,n)=>clip(a,n,80), r=(a,n,rel)=>({frames:c(a,n),release:rel*k});
    for(const t of [1,2,3]){
      // Usurper: a command 12-23, b kiss 24-35, c shield 36-43, d/last charge 44-55, hit 56-63, fall 64-73,
      // plant feet 74-76 and step forward 77-79 (Duo Sprites).
      boss('usurper',t,{defeat:c(64,10),charge:c(44,12),bossClips:{a:r(12,12,6),b:r(24,12,7),c:r(36,8,7),d:r(44,12,6),hit:r(56,8,0),last:r(44,12,0),
        plant:{frames:c(74,3),release:3*k-1},step:{frames:c(77,3),release:3*k-1}}});
      // Succubus: a tail lash 12-23, b drain 24-35, c wing swoop 36-47, hit 48-55, last stand 56-65, fall 66-75.
      boss('succubus',t,{defeat:c(66,10),bossClips:{a:r(12,12,7),b:r(24,12,6),c:r(36,12,11),hit:r(48,8,0),last:r(56,10,0)}});
    }
  }
  // Allied archers (Gatewarden-Battle-Fixes-v2): every tier shoots from an up-field sheet, never mirrored.
  // All three defense sheets include a two-pose pivot and a planted step
  // at 40–42 and 53–55. The pivot is shared with the rear archer's dress rig.
  // 48-frame smooth sheets are 8160 px wide; WebGL that cannot hold that keeps the 12-frame sheets.
  const smooth=GW_MEDIA.smooth;
  const frames=smooth?48:12;
  for(const t of [1,2,3]){
    const url=smooth?`sprites/ally_shoot_smooth_t${t}.png`:`sprites/ally_shoot_up_t${t}.png`;
    const defenseUrl=t===1?Sr.defenseUrl:`sprites/ally_defense_t${t}.webp`;
    // Release on frame 7 of 12 or 28 of 48: the arrow leaves the bow tip at (85, 13).
    const travelUrl=`sprites/ally_run_t${t}.webp`;
    wearOf(travelUrl,170,240);
    Cr['ally_'+t]={...Sr,url,defenseUrl,travelUrl,travelFw:170,travelFh:240,shoot:Array.from({length:frames},(_,i)=>i),release:frames*7/12,fps:frames};
    wearOf(url,Sr.fw,Sr.fh);if(t>1)wearOf(defenseUrl,Sr.defenseFw,Sr.defenseFh);
  }
}
function gwQueenAtlas(kind,scale,layout=GW_QUEEN_LAYOUT) {
  const frames=layout[kind].map(([x,y,w,h,ox,oy],i)=>({
    filename:String(i),rotated:false,trimmed:true,
    frame:{x:x/scale,y:y/scale,w:w/scale,h:h/scale},
    spriteSourceSize:{x:ox/scale,y:oy/scale,w:w/scale,h:h/scale},
    sourceSize:{w:400/scale,h:340/scale}
  }));
  return {frames,meta:{scale:'1'}};
}
var wr=e=>`anim:`+e.url,runnerSheetTex=e=>`anim:`+e,runnerExtraTex=(e,t)=>{let n=e?.[t+`Url`];return n?runnerSheetTex(n):null},Tr=(e,t)=>{
  const n=Cr[t];if(!n)return null;
  if(e.textures.exists(wr(n)))return n;
  // The torn copy is a second complete sheet with the identical frame map.
  if(n.tornUrl&&e.textures.exists(runnerExtraTex(n,'torn')))return {...n,url:n.tornUrl,tornUrl:null};
  return null;
},Er=e=>[].concat(vr[e]||[]).map((t,n)=>`pt_`+e+(n?`~`+n:``)),Dr=class extends l.default.Scene{constructor(){super(`Boot`)}preload(){for(let[e,t]of Object.entries(yr))this.load.image(e,GW_ART[t]||t);this.load.on(`loaderror`,e=>console.warn(`Art unavailable:`,e.key))}create(){let{width:e,height:t}=this.scale;this.add.rectangle(0,0,e,t,3107626).setOrigin(0);let n=$(this,e/2,t/2,`Raising the walls...`,54,`#ffe082`);this.tweens.add({targets:n,alpha:.5,duration:500,yoyo:!0,repeat:-1}),Promise.all([Z.load(),Xn(this)]).then(()=>Promise.all([`king`,`queen`].map(e=>Qn(this,tr(e,Rn.ruler?er():1))))).then(()=>{nr(this),this.scene.start(`Menu`),document.getElementById("gw-loading").remove()}).catch(GW_ERROR)}},Or=e=>t=>{t.clear(),t.fillStyle(3810325),t.fillRect(-20,-9,12,18),t.fillTriangle(-10,-9,6,-22,6,22),t.fillRect(-10,-9,16,18),t.lineStyle(5,3810325),e?(t.beginPath(),t.arc(8,0,12,-.9,.9),t.strokePath()):(t.lineBetween(12,-10,26,10),t.lineBetween(26,-10,12,10))},kr=e=>t=>{t.clear(),t.fillStyle(3810325).fillRoundedRect(-11,-20,22,40,5),t.fillStyle(0xf6c431).fillRect(-6,-14,12,24),t.lineStyle(4,3810325),e?(t.lineBetween(-20,-10,-20,10),t.lineBetween(20,-10,20,10)):t.lineBetween(-22,-22,22,22)},Ar=(()=>{const Phaser=l.default,W=O,STAGES=ee,Save=Z,Sfx=Q,buzz=Jn,ensurePortrait=Qn,rulerKey=tr,portraitScale=$n,animFor=Tr,animTex=wr,txt=$,button=or,iconButton=sr,goldPill=ur,layout=dr,drawField=fr,drawWall=mr,bake=pr,roundBox=ar,shade=ir;

const drawSound = on => g => {
  g.clear();
  g.fillStyle(0x3a2415);
  g.fillRect(-20, -9, 12, 18);
  g.fillTriangle(-10, -9, 6, -22, 6, 22);
  g.fillRect(-10, -9, 16, 18);
  g.lineStyle(5, 0x3a2415);
  if (on) { g.beginPath(); g.arc(8, 0, 12, -0.9, 0.9); g.strokePath(); }
  else { g.lineBetween(12, -10, 26, 10); g.lineBetween(26, -10, 12, 10); }
};
const drawVibe = on => g => {
  g.clear();
  g.fillStyle(0x3a2415).fillRoundedRect(-11, -20, 22, 40, 5);
  g.fillStyle(0xf6c431).fillRect(-6, -14, 12, 24);
  g.lineStyle(4, 0x3a2415);
  if (on) { g.lineBetween(-20, -10, -20, 10); g.lineBetween(20, -10, 20, 10); }
  else { g.lineBetween(-22, -22, 22, 22); }
};

// Presentation-only menu layout and saved progression summary.
function dashboardLayout(height, top=0, bottom=0) {
  const available=Math.max(1,height-top-bottom);
  const unit=available/1680;
  return {unit, y:v=>top+v*unit, h:v=>v*unit};
}
function dashboardSummary(save) {
  const s=save||{}, stars=s.stars||{};
  const cleared=STAGES.reduce((n,_,i)=>n+(Number(stars[i])>0?1:0),0);
  const totalStars=STAGES.reduce((n,_,i)=>n+Math.min(3,Math.max(0,Math.floor(Number(stars[i])||0))),0);
  const next=STAGES.findIndex((_,i)=>!(Number(stars[i])>0));
  const role=s.ruler==='king'?'king':'queen';
  const rank=window.__gwLegacyUI.masteryProgress(s,role).rank;
  return {cleared,totalStars,total:STAGES.length,next:next<0?null:next,stageName:next<0?'All stages cleared':STAGES[next].name,role,rank,bestWave:Math.max(0,Math.floor(Number(s.bestWave)||0)),gold:Math.max(0,Math.floor(Number(s.gold)||0))};
}

class MenuScene extends Phaser.Scene {
  constructor() { super('Menu'); }

  create(data) {
    const openCourt=!!data?.court;this.sys.settings.data={};
    Save.refresh();
    Sfx.setScene('menu');
    this.input.enabled=true;
    this.hero=null;this.court=null;this.courtBadge=null;
    this.L=layout(this);
    const {H,top,bottom}=this.L;
    this.M=dashboardLayout(H,top,bottom);
    const {y,h}=this.M;
    this.cameras.main.fadeIn(220,0,0,0);
    this.game.events.on('backbutton',this.onBack,this);
    this.events.once('shutdown',()=>this.game.events.off('backbutton',this.onBack,this));
    this.drawBackdrop();
    this.wordmark();
    if(!Save.data.ruler){this.rulerPick();return;}
    this.paintDashboard=null;
    this.settingRuler=false;
    this.events.once('shutdown',watchAccountView(()=>this.refreshDashboard()));
    const s=dashboardSummary(Save.data);
    this.summary=s;
    this.makeHero(s);
    this.menuText(48,y(548),'PLAY',36,'#cfb984',{ox:0,bold:true});
    this.campaignCard=this.menuCard(540,y(642),984,h(156),'Campaign',`${s.stageName}  •  ${s.cleared}/${s.total} cleared`,'campaign',()=>this.go('Map'),{primary:true,large:true});
    this.endlessCard=this.menuCard(540,y(795),984,h(112),'Endless Siege',s.bestWave?`Personal best · Wave ${s.bestWave}`:'Survive as long as you can','endless',()=>this.go('Game',{mode:'endless'}),{large:true});
    this.menuText(48,y(897),'YOUR KINGDOM',36,'#cfb984',{ox:0,bold:true});
    const tiles=[
      ['Armory','Lasting upgrades','armory',()=>this.go('Armory')],
      ['Castle','Fortify your walls','castle',()=>this.go('Armory',{tab:'castle'})],
      ['Wardrobe','Change outfit','wardrobe',()=>this.go('Armory',{tab:'wardrobe'})],
      ['Equipment','Gear & boss loot','equipment',()=>window.__gwLegacyUI.showEquipment(this)],
      ['Mastery','Defender ranks','mastery',()=>window.__gwLegacyUI.showMastery(this)],
      ['Codex','Discover your foes','codex',()=>window.__gwLegacyUI.showVillainCodex(this)],
      ['Royal Powers','Equip two abilities','powers',()=>window.__gwLegacyUI.showAbilities(this)],
      ['Royal Court','Your captive rivals','court',()=>this.showCourt()],
      ...(PLAYTEST_UNLOCK?[['Developer Lab','Test characters & skills','lab',()=>this.go('Game',{mode:'sandbox'})]]:[])
    ];
    tiles.forEach((t,i)=>{
      const last=i===tiles.length-1&&tiles.length%2===1;
      const tight=tiles.length>8;   // keep a fifth row clear of the settings rule
      const card=this.menuCard(last?540:(i%2?793:287),y(968+Math.floor(i/2)*(tight?84:105)),last?984:478,h(tight?78:94),...t,{dev:t[2]==='lab',compact:true});
      if(t[2]==='court')this.courtBadgeFor(card);
    });
    this.drawSettings();
    this.loadMenuArt();
    // Arriving from a boss victory's "See her kneel" button.
    if(openCourt)this.time.delayedCall(250,()=>this.showCourt());
  }

  menuText(x,y,value,size=36,color='#f5edd9',opts={}){
    const t=this.add.text(x,y,String(value),{
      fontFamily:opts.serif?'Georgia, "Times New Roman", serif':'"Trebuchet MS", Arial, sans-serif',
      fontSize:`${size}px`,fontStyle:opts.bold?'bold':'normal',color,align:opts.align||'left',
      wordWrap:opts.wrap?{width:opts.wrap}:undefined,lineSpacing:0,
      stroke:opts.stroke||'#111b24',strokeThickness:opts.strokeThickness||0
    }).setOrigin(opts.ox??.5,opts.oy??.5).setDepth(opts.depth??90);
    return t;
  }

  drawBackdrop(){
    const {H}=this.L;
    this.add.rectangle(0,0,W,H,0x101b24).setOrigin(0);
    const backdrop=this.textures.exists('gw_menu_field')?'gw_menu_field':'gw_painted_field';
    if(this.textures.exists(backdrop)){
      gwCoverImage(this,backdrop,W/2,H/2,W,H).setTint(0x506270).setAlpha(.70);
    }
    const g=this.add.graphics().setDepth(2);
    for(let i=0;i<40;i++){
      g.fillStyle(0x0a1520,.42+.48*(i/39)).fillRect(0,H*i/40,W,H/40+1);
    }
    g.lineStyle(2,0xcbb47d,.24).strokeRect(18,18,W-36,H-36);
    g.lineStyle(1,0xcbb47d,.12).strokeRect(27,27,W-54,H-54);
  }

  wordmark(){
    const {y}=this.M;
    const g=this.add.graphics().setDepth(90);
    g.fillStyle(0xd1b778,1);
    // A small stylised battlement crest, not a text glyph.
    g.fillRect(49,y(42),62,11).fillRect(49,y(21),13,24).fillRect(73,y(21),14,24).fillRect(98,y(21),13,24);
    g.lineStyle(2,0xc8ac72,.5).lineBetween(48,y(133),1032,y(133));
    this.menuText(132,y(53),'GATEWARDEN',60,'#ecd39a',{ox:0,serif:true,bold:true,strokeThickness:1});
    this.menuText(49,y(108),'HOLD THE GATE. SAVE THE REALM.',36,'#c4c8c5',{ox:0,bold:true});
    const wallet=this.add.graphics().setDepth(90);
    wallet.fillStyle(0x172530,.92).fillRoundedRect(783,y(26),249,this.M.h(73),20);
    wallet.lineStyle(2,0xb69b60,.65).strokeRoundedRect(783,y(26),249,this.M.h(73),20);
    this.add.image(823,y(62),'coin').setDisplaySize(47,47).setDepth(91);
    this.walletText=this.menuText(1005,y(62),Math.max(0,Math.floor(Number(Save.data.gold)||0)).toLocaleString(),36,'#f4deb0',{ox:1,bold:true,depth:91});
  }

  makeHero(s){
    const {y,h}=this.M;
    const x=48,yt=y(158),w=984,hh=h(348);
    const g=this.add.graphics().setDepth(8);
    g.fillStyle(0x14252e,.96).fillRoundedRect(x,yt,w,hh,24);
    // Muted painted panorama at the right of the selected ruler.
    if(this.textures.exists('gw_painted_field')){
      const art=gwCoverImage(this,'gw_painted_field',820,yt+hh/2,420,hh-8).setTint(0x55666b).setAlpha(.46).setDepth(9);
    }
    const base=this.add.graphics().setDepth(10);
    base.fillStyle(0x11202a,.72).fillRect(52,yt+4,570,hh-8);
    // Soft vertical blend separates the illustration and information.
    for(let i=0;i<18;i++)base.fillStyle(0x11202a,.65*(1-i/18)).fillRect(622+i*12,yt+4,12,hh-8);
    base.lineStyle(2,0xb79e68,.7).strokeRoundedRect(x,yt,w,hh,24);
    this.menuText(80,y(193),'YOUR RULER',36,'#d1b980',{ox:0,bold:true});
    const name=this.menuText(80,y(254),s.role==='king'?'The King':'The Queen',70,'#f4e5c7',{ox:0,serif:true,bold:true});
    const mastery=this.menuText(83,y(314),`Mastery rank ${s.rank} / 10`,36,'#c2d1d2',{ox:0});
    const stars=this.menuText(83,y(356),`${s.totalStars} / ${s.total*3} campaign stars`,36,'#c4cbc5',{ox:0});
    const pg=this.add.graphics().setDepth(90);
    const choices=['king','queen'].map((role,i)=>
      this.menuCard(190+i*233,y(453),214,h(64),role==='king'?'King':'Queen','',null,()=>this.chooseDashboardRuler(role),{small:true,selected:role===s.role}));
    let shownPortrait=null,placeholder=null;
    // Keep the interactive cards mounted. A refresh must not steal focus, close
    // an open dialog or let a late portrait replace the newer selection.
    this.paintDashboard=summary=>{
      name.setText(summary.role==='king'?'The King':'The Queen');
      mastery.setText(`Mastery rank ${summary.rank} / 10`);
      stars.setText(`${summary.totalStars} / ${summary.total*3} campaign stars`);
      pg.clear();
      pg.fillStyle(0x091720,.9).fillRoundedRect(83,y(384),470,h(9),4);
      if(summary.totalStars>0)pg.fillStyle(0xd7b66e,1).fillRoundedRect(83,y(384),470*summary.totalStars/(summary.total*3),h(9),4);
      choices.forEach((c,i)=>c?.selectRuler?.(summary.role===(i?'queen':'king')));
      const key=rulerKey(),pk='pt_'+key;
      if(shownPortrait===pk)return;
      shownPortrait=pk;
      this.hero?.destroy();this.hero=null;placeholder?.destroy();placeholder=null;
      const owner=this.paintDashboard;
      const place=()=>{
        if(owner!==this.paintDashboard||shownPortrait!==pk||this.scene.isActive?.()===false)return;
        if(!this.textures.exists(pk)){placeholder=this.menuText(815,y(310),'Portrait unavailable',36,'#c2ced0',{wrap:270,align:'center'});return;}
        const dh=Math.min(h(320),465);
        this.hero=this.add.image(823,y(492),pk).setOrigin(.5,1).setScale(portraitScale(this,pk,dh)).setDepth(12);
      };
      if(this.textures.exists(pk))place();else ensurePortrait(this,key).then(place);
    };
    this.paintDashboard(s);
  }

  refreshDashboard(){
    const s=this.summary=dashboardSummary(Save.data);
    this.refreshWallet();
    this.courtBadge?.setVisible(courtUnseen(Save.data)>0);
    this.paintDashboard?.(s);
    const caption=(card,value)=>card?.setCaption?.(value);
    caption(this.campaignCard,`${s.stageName}  •  ${s.cleared}/${s.total} cleared`);
    caption(this.endlessCard,s.bestWave?`Personal best · Wave ${s.bestWave}`:'Survive as long as you can');
    this.keyboardControls?.sync?.(true);
  }

  async chooseDashboardRuler(role){
    if(this.settingRuler||!this.input.enabled)return;
    this.settingRuler=true;this.input.enabled=false;
    try{
      await Save.transact(account=>{account.ruler=role;return true;});
    }finally{
      this.settingRuler=false;
      if(this.scene.isActive?.()!==false){
        this.input.enabled=true;
        this.refreshDashboard();
      }
    }
  }

  menuIcon(g,kind,x,y,color){
    g.lineStyle(4,color,1);
    const l=(x1,y1,x2,y2)=>g.lineBetween(x+x1,y+y1,x+x2,y+y2);
    const points=a=>{g.beginPath();g.moveTo(x+a[0][0],y+a[0][1]);for(const p of a.slice(1))g.lineTo(x+p[0],y+p[1]);g.strokePath();};
    switch(kind){
      case 'campaign': points([[-23,-19],[-8,-25],[8,-18],[23,-25],[23,19],[8,25],[-8,18],[-23,25],[-23,-19]]);l(-8,-25,-8,18);l(8,-18,8,25);break;
      case 'endless':l(-21,-21,21,21);l(21,-21,-21,21);l(-22,8,-8,22);l(8,22,22,8);l(-21,-21,-21,-5);l(-21,-21,-5,-21);l(21,-21,5,-21);l(21,-21,21,-5);break;
      case 'armory':points([[-23,-22],[23,-22],[20,6],[10,20],[0,26],[-10,20],[-20,6],[-23,-22]]);l(0,-13,0,13);l(-11,0,11,0);break;
      case 'castle':points([[-25,23],[-25,-19],[-13,-19],[-13,-6],[-5,-6],[-5,-19],[5,-19],[5,-6],[13,-6],[13,-19],[25,-19],[25,23],[-25,23]]);points([[-9,23],[-9,9],[0,2],[9,9],[9,23]]);break;
      case 'wardrobe':g.beginPath();g.arc(x,y-14,7,Math.PI,0);g.strokePath();l(7,-14,0,-5);points([[0,-5],[-25,16],[-25,20],[25,20],[25,16],[0,-5]]);break;
      case 'mastery':{
        const ps=[];for(let i=0;i<=10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?11:26;ps.push([Math.cos(a)*r,Math.sin(a)*r]);}points(ps);break;}
      case 'codex':points([[0,-16],[-12,-23],[-25,-22],[-25,18],[-10,18],[0,24],[10,18],[25,18],[25,-22],[12,-23],[0,-16],[0,24]]);l(-19,-9,-7,-8);l(7,-8,19,-9);break;
      case 'powers':points([[4,-25],[-20,4],[-1,4],[-5,25],[21,-6],[2,-6],[4,-25]]);break;
      case 'equipment':points([[-24,-12],[24,-12],[24,21],[-24,21],[-24,-12]]);points([[-12,-12],[-12,-23],[12,-23],[12,-12]]);l(-24,2,24,2);l(0,-1,0,10);break;
      case 'court':points([[-24,18],[-24,-8],[-14,2],[-6,-18],[0,-4],[6,-18],[14,2],[24,-8],[24,18],[-24,18]]);break;
      case 'lab':points([[-10,-25],[10,-25],[10,-19],[7,-19],[7,-5],[24,22],[-24,22],[-7,-5],[-7,-19],[-10,-19],[-10,-25]]);l(-14,6,14,6);g.strokeCircle(x-3,y+13,3);break;
    }
  }

  menuCard(x,y,w,h,label,subtitle,kind,onClick,opts={}){
    const c=this.add.container(x,y).setDepth(95);
    c.setName('menu:'+label.toLowerCase().replace(/\s+/g,'-'));
    const bg=this.add.graphics();
    const primary=!!opts.primary;let selected=!!opts.selected;
    const fill=primary?0xd9bd80:opts.dev?0x21302f:0x1d303d;
    const paint=(hover=false)=>{
      const edge=primary?0xf6e1a8:selected?0xe4c77f:0x607079;
      bg.clear();
      bg.fillStyle(0x000000,.32).fillRoundedRect(-w/2,-h/2+5,w,h,20);
      bg.fillStyle(hover?(primary?0xead2a0:0x304958):fill,1).fillRoundedRect(-w/2,-h/2,w,h,20);
      bg.lineStyle(primary?3:2,edge,selected||primary?1:.7).strokeRoundedRect(-w/2,-h/2,w,h,20);
      if(selected){bg.fillStyle(0xd9bd80,.22).fillRoundedRect(-w/2+4,-h/2+4,w-8,h-8,17);}
      if(primary)bg.lineStyle(1,0x846d40,.5).strokeRoundedRect(-w/2+8,-h/2+8,w-16,h-16,14);
    };paint();c.add(bg);
    const fg=primary?'#1d2930':selected?'#f6d998':'#f3ead9';
    const sub=primary?'#39454a':'#b4c6cc';
    const iconColor=primary?0x39474c:0xcab37c;
    const size=opts.compact?38:opts.small?36:opts.large?54:40;
    // Painted icons (Art Collection Menu/): larger on the two big PLAY cards.
    const isz=kind?(opts.large?Math.min(h-26,104):66):0;
    const start=kind?-w/2+31+isz:0;
    if(kind){
      const ig=this.add.graphics();
      ig.fillStyle(primary?0xb99b60:0x10242e,.72).fillRoundedRect(-w/2+19,-isz/2-2,isz,isz+4,13);
      this.menuIcon(ig,kind,-w/2+19+isz/2,0,iconColor);c.add(ig);
      c.menuArt={kind,ig,x:-w/2+19+isz/2,size:isz};
      this.placeMenuArt(c);
    }
    const t=this.menuText(start,subtitle?-h*.205:0,label,size,fg,{ox:kind?0:.5,bold:true,serif:!!opts.large,depth:0});
    const limit=w-(opts.compact?115:24);if(t.width>limit)t.setScale(limit/t.width);c.add(t);c.label=t;
    if(subtitle){
      const st=this.menuText(start,h*.225,subtitle,36,sub,{ox:kind?0:.5,depth:0});
      const room=w-(opts.large?212:opts.compact?115:30);
      c.setCaption=value=>{st.setText(value).setScale(1);if(st.width>room)st.setScale(room/st.width);};
      c.setCaption(subtitle);c.add(st);
    }
    if(opts.large){const ch=this.add.graphics();ch.lineStyle(5,iconColor,1).lineBetween(w/2-53,-13,w/2-37,0).lineBetween(w/2-37,0,w/2-53,13);c.add(ch);}
    c.setSize(w,h).setInteractive({useHandCursor:true});
    c.on('pointerover',()=>paint(true));
    c.on('pointerout',()=>{paint(false);c.setScale(1);});
    bindGameButton(this,c,()=>subtitle?label+' · '+c.list.filter(v=>v.type==='Text').at(-1)?.text:label,()=>{paint(false);Sfx.play('click');buzz('light');onClick();});
    if('selected' in opts)c.selectRuler=active=>{
      if(selected!==active){selected=active;paint();t.setColor(selected?'#f6d998':'#f3ead9');}
      this.keyboardControls?.entries.get(c)?.button.setAttribute('aria-pressed',String(selected));
    };
    return c;
  }

  refreshWallet(){
    this.walletText?.setText(Math.max(0,Math.floor(Number(Save.data.gold)||0)).toLocaleString());
  }
  // Gold "NEW" tag on the Royal Court tile while a captive has not been brought in yet.
  courtBadgeFor(card){
    const b=this.add.container(card.width/2-63,-card.height/2+16);
    const g=this.add.graphics();g.fillStyle(0xe0b54f,1).fillRoundedRect(-51,-22,102,44,15);g.lineStyle(2,0x5b3f12,1).strokeRoundedRect(-51,-22,102,44,15);
    b.add([g,this.menuText(0,0,'NEW',36,'#2a1a08',{bold:true,depth:0})]);card.add(b);
    this.tweens.add({targets:b,scale:1.12,duration:600,yoyo:true,repeat:-1,ease:'Sine.easeInOut'});
    this.courtBadge=b;b.setVisible(courtUnseen(Save.data)>0);
  }

  placeMenuArt(c){
    const m=c.menuArt,key='gw-menu:'+m?.kind;
    if(!m||m.image||!this.textures.exists(key))return;
    m.image=this.add.image(m.x,0,key).setDisplaySize(m.size,m.size);
    m.ig.clear();c.addAt(m.image,c.list.indexOf(m.ig)+1);
  }
  loadMenuArt(){
    const kinds=['campaign','endless','armory','castle','wardrobe','equipment','mastery','codex','powers','court'];
    const need=kinds.filter(k=>!this.textures.exists('gw-menu:'+k));
    const apply=()=>{if(!this.scene.isActive())return;for(const c of this.children.list)if(c.menuArt)this.placeMenuArt(c);};
    if(!need.length)return apply();
    for(const k of need)this.load.image('gw-menu:'+k,artSrc(`icons/menu/${k}.webp`));
    this.load.once('complete',apply);this.load.start();
  }

  courtLayout(){
    const {H,top,bottom}=this.L;
    // Keep the dais aligned to the room painting, but place the dais after
    // reserving space for the heading and two complete rows of courtiers.
    const space=H-top-bottom, headH=Math.min(252,Math.max(204,space*.116));
    const buttonsH=Math.min(142,Math.max(124,space*.068)),buttonY=H-bottom-24-buttonsH/2;
    const throneH=Math.min(604,(space-headH-buttonsH-80)*.344);
    const dais=top+headH+throneH;
    const rowStart=dais+42,rowH=(buttonY-buttonsH/2-12-rowStart)/2;
    const imageH=Math.min(458,rowH-103),rivalBase=row=>rowStart+rowH*row+imageH+(rowH-103-imageH)*.5;
    return {headH,buttonsH,buttonY,throneH,dais,imageH,rivalBase};
  }

  // Royal Court (Art Collection Court/): each defeated boss kneels in the throne room once her
  // stage is cleared. The seated ruler and the gallery have separate, safe-area-aware rows.
  // Newly captured rivals are revealed directly in their places on the carpet.
  showCourt(opts={}){
    if(this.court)return;
    Save.refresh();this.refreshWallet();
    const {H,top}=this.L,{h}=this.M;
    const {headH,buttonsH,buttonY,throneH,dais,imageH,rivalBase}=this.courtLayout();
    const reduced=Save.data.reducedEffects;
    const rivals=COURT_RIVALS.map(r=>{const i=STAGES.findIndex(st=>st.boss===r.id);return {...r,stageIndex:i,stage:STAGES[i]?.name,stars:Math.min(3,Number(Save.data.stars?.[i])||0),won:Number(Save.data.stars?.[i])>0,line:0};});
    const seen=courtSeenList();
    // The seated ruler wears the current Wardrobe outfit; the base costume changes with campaign
    // progress (the Queen's gown goes red, blue, purple; the King's is base1-3). The Queen breathes
    // on an idle sheet (Royal Court pack); the King has stills.
    const isKing=Save.data.ruler==='king',suf=rulerKey().replace(/^hero_(queen|king)_/,'');
    const qv=isKing?suf:({base1:'red',base2:'blue',base3:'purple'}[suf]||suf);
    const qtFile=isKing?'king-throne-'+qv:(qv==='purple'?'queen-throne':'queen-throne-'+qv);
    const look=throneLook(Save.data);
    const qtKey=()=>[...(look?['gw-court:qr-'+look]:[]),...(isKing?[]:['gw-court:qi-'+qv]),'gw-court:qt-'+(isKing?'k-':'')+qv,isKing?'gw-court:qt-k-base3':'gw-court:qt-purple'].find(k=>this.textures.exists(k))||null;
    const arrivals=rivals.filter(r=>r.won&&!seen.includes(r.id));
    this.courtArriving=arrivals.length>0;
    const c=this.add.container(0,0).setDepth(300);this.court=c;
    const courtStamp=()=>JSON.stringify([Save.data.throne,Save.data.throneLook,Save.data.ruler,Save.data.outfit,Save.data.unlocked,Save.data.stars]);
    const shown=courtStamp();
    c.refreshAccount=()=>{
      if(this.court!==c)return;
      this.refreshWallet();
      const panel=this.thronePanel;
      if(shown!==courtStamp()){
        this.closeCourt();this.showCourt({throne:!!panel});return;
      }
      if(!panel||panel.gold===Save.data.gold)return;
      const focus=[...(this.keyboardControls?.entries||[])].find(([,e])=>e.button===document.activeElement)?.[0]?.name;
      this.closeThronePanel();this.showThronePanel();
      this.keyboardControls?.sync?.(true);
      if(focus)[...(this.keyboardControls?.entries||[])].find(([o,e])=>o.parentContainer===this.thronePanel&&o.name===focus&&!e.button.disabled)?.[1].button.focus();
    };
    const unwatch=watchAccountView(c.refreshAccount);
    c.unwatch=()=>{
      unwatch();
      this.events?.off?.('shutdown',c.unwatch);
    };
    this.events?.once?.('shutdown',c.unwatch);
    c.once?.('destroy',c.unwatch);
    const block=this.add.rectangle(0,0,W,H,0x05090d,.94).setOrigin(0).setInteractive();c.add(block);
    // Keep tribute visible under the dialogue, even during a long sequence.
    let heading,bubble=null,bubbleTimer=null;
    const clearSpeech=()=>{
      bubbleTimer?.remove();bubbleTimer=null;
      if(bubble){this.tweens.killTweensOf(bubble);bubble.destroy();bubble=null;}
      heading.setVisible(true);
    };
    const say=(r,text)=>{
      if(this.court!==c||!r.view||this.thronePanel)return;
      clearSpeech();heading.setVisible(false);
      const b=this.add.container(W/2,top+headH*.4).setName('court:dialogue');
      const fk='gw-court:face-'+r.id,face=r.won&&this.textures.exists(fk);
      const width=1012,height=Math.min(headH*.8-12,190),g=this.add.graphics();
      g.fillStyle(0x0e1923,.97).fillRoundedRect(-width/2,-height/2,width,height,22);
      g.lineStyle(3,0xc59a54,.98).strokeRoundedRect(-width/2,-height/2,width,height,22);
      b.add(g);
      const d=height-34,tx=face?(d+22)/2:0,maxW=width-46-2*tx;
      if(face){
        const fx=-width/2+18+d/2;
        b.add(this.add.image(fx,0,fk,3).setDisplaySize(d,d));
        g.lineStyle(4,0xdfbc79,1).strokeRect(fx-d/2-2,-d/2-2,d+4,d+4);
      }
      const who=r.won?r.name+'   ·   '+r.stage+'   ·   '+r.stars+'/3 stars':'Locked   ·   '+r.stage;
      const label=this.menuText(tx,-height/2+33,who,32,'#edc379',{bold:true,depth:0});
      label.setScale(Math.min(1,maxW/label.width));
      const line=this.menuText(tx,22,text,37,'#ffefd3',{serif:true,bold:true,wrap:maxW,align:'center',depth:0});
      line.setScale(Math.min(1,maxW/line.width,(height-71)/line.height));
      b.add([label,line]);c.add(b);bubble=b;
      if(this.keyboardControls?.live)this.keyboardControls.live.textContent=who+'. '+text;
      if(!reduced)this.tweens.add({targets:b.setAlpha(0),alpha:1,duration:125,ease:'Sine.out'});
      bubbleTimer=this.time.delayedCall(3600,()=>{
        if(bubble!==b||this.court!==c)return;
        clearSpeech();
      });
    };
    const tap=r=>{
      if(this.court!==c||r.busy||r.pending||this.thronePanel)return;
      if(!r.won){say(r,`Defeat her at ${r.stage} to claim her.`);return;}
      Sfx.play('chain');buzz('light');
      say(r,r.lines[r.line%r.lines.length]);r.line++;
      if(reduced)return;
      const v=r.view,by=v.y;
      if(r.idle){this.courtPlay(v,COURT_RIVAL_TAP,false,()=>this.courtPlay(v,COURT_RIVAL_IDLE,true));return;}
      this.tweens.add({targets:v,y:by-h(14),duration:110,yoyo:true,ease:'Quad.easeOut',onComplete:()=>v.setY(by)});
    };
    const build=()=>{
      if(this.court!==c)return;
      // Pin the source painting at the top step and cover the viewport above and below it.
      const room=this.textures.exists('gw-court:room');
      const sc=Math.max(W/1080,dais/938,(H-dais)/1402),mx=v=>W/2+(v-540)*sc,my=v=>dais+(v-938)*sc;
      if(room)c.add(this.add.image(W/2,dais,'gw-court:room').setOrigin(.5,938/2340).setScale(sc).setAlpha(.9));
      else{
        // The room is decorative. A plain dais keeps all the other layers usable.
        const bg=this.add.graphics().setName('court:backdrop');
        bg.fillStyle(0x14212b,1).fillRect(0,0,W,H);
        bg.fillStyle(0x223849,1).fillRoundedRect(250,dais-throneH,580,throneH,50);
        bg.fillStyle(0x3a2830,1).fillRect(0,dais,W,H-dais);
        bg.fillStyle(0xb68a50,.85).fillRect(0,dais,W,5);
        c.add(bg);
      }
      const shade=this.add.graphics();for(let i=0;i<24;i++)shade.fillStyle(0x05090d,.55-.4*i/23).fillRect(0,H*i/48,W,H/48+1);c.add(shade);
      if(room)this.courtLights(c,mx,my,sc);
      const address=()=>{
        c.showAll?.();
        const won=rivals.filter(r=>r.won);
        const pick=won[Math.floor(Math.random()*won.length)];
        if(pick){Sfx.play('click');say(pick,['Yes, Your Majesty…','As you command.','…Your Majesty.'][Math.floor(Math.random()*3)]);}
        else this.courtToast('Defeat a rival queen to bring her to court.');
      };
      const bindRuler=ruler=>{
        ruler.setInteractive({useHandCursor:true});
        bindGameButton(this,ruler,'Address court',address,()=>true,false);
      };
      const pk='pt_'+rulerKey(),seated=qtKey();
      if(seated){
        const glow=this.add.ellipse(mx(540),my(936),300*sc,40*sc,0xffd98a,.26);c.add(glow);
        const q=this.add.image(mx(540),my(938),seated,0);
        // Lounging reward looks are framed lower in their 636 x 955 canvas than the seated ones.
        const base=/:qr-/.test(q.texture.key)?942/955:894/955;
        q.setOrigin(.5,base).setScale(throneH/(q.height*base));
        q.setName('court:seated');
        c.add(q);
        if(!reduced&&/:qi-/.test(q.texture.key))this.courtPlay(q,COURT_QUEEN_IDLE,true);
        if(!reduced)this.tweens.add({targets:glow,alpha:.12,duration:1400,yoyo:true,repeat:-1,ease:'Sine.easeInOut'});
        bindRuler(q);
      }
      const placeRuler=()=>{
        if(this.court!==c)return;
        if(!this.textures.exists(pk)){
          c.addAt(this.menuCard(540,dais-throneH/2,420,buttonsH,'Address court','',null,address,{small:true}),c.list.indexOf(shade)+1);
          return;
        }
        const glow=this.add.ellipse(mx(540),my(930),210*sc*1.4,34*sc*1.4,0xffd98a,.28);
        const ruler=this.add.image(mx(540),my(932),pk).setOrigin(.5,1);
        ruler.setScale(portraitScale(this,pk,Math.min(400*sc,throneH)));
        c.addAt(glow,c.list.indexOf(shade)+1);c.addAt(ruler,c.list.indexOf(glow)+1);
        if(!reduced)this.tweens.add({targets:ruler,scaleY:ruler.scaleY*1.012,duration:1700,yoyo:true,repeat:-1,ease:'Sine.easeInOut'});
        if(!reduced)this.tweens.add({targets:glow,alpha:.14,duration:1400,yoyo:true,repeat:-1,ease:'Sine.easeInOut'});
        bindRuler(ruler);
      };
      if(!seated){if(this.textures.exists(pk))placeRuler();else ensurePortrait(this,rulerKey()).then(placeRuler);}
      const title=this.menuText(540,headH*.236,'Royal Court',65,'#ecd39a',{serif:true,bold:true,depth:0,strokeThickness:3});
      const count=this.menuText(540,headH*.569,'',36,'#ffedd2',{depth:0,strokeThickness:4});
      const n=rivals.filter(r=>r.won).length;
      count.setText(n?`${n} of ${rivals.length} rivals captured  ·  Tap a rival to hear her`:`Defeat the ${rivals.length} rival queens to fill your court`);
      const bonus=n?`Their tribute: +${Math.round(courtTribute(Save.data)*100)}% gold`:`+${Math.round(tributeRate(Save.data)*100)}% gold per captive`;
      const tribute=this.menuText(540,top+headH*.89,bonus+'  ·  '+COURT_EXCLUSIONS,36,'#ffcf72',{depth:0,bold:true,strokeThickness:4});
      if(tribute.width>1000)tribute.setScale(1000/tribute.width);
      heading=this.add.container(0,top);heading.add([title,count]);c.add([heading,tribute]);
      if(this.keyboardControls?.live)this.keyboardControls.live.textContent=count.text+'. '+tribute.text;
      rivals.forEach((r,i)=>{
        r.pending=arrivals.includes(r);
        // Two rows of three kneeling on the carpet below the throne; the back row is drawn first.
        const row=Math.floor(i/3),x=190+350*(i%3),base=rivalBase(row),key='gw-court:'+r.id;r.x=x;
        // Beaten: her idle loop (or the still); not yet beaten: the painted silhouette.
        const tex=r.won?['gw-court:ri-'+r.id,key].find(k=>this.textures.exists(k)):['gw-court:rl-'+r.id,key].find(k=>this.textures.exists(k));
        if(tex){
          const im=this.add.image(x,base,tex,0).setOrigin(.5,1);im.setScale(Math.min(imageH/im.height,300/im.width));
          if(!r.won&&tex===key)im.setTintFill(0x0b1218).setAlpha(.85);
          r.idle=r.won&&tex!==key;
          if(!reduced&&r.idle)this.courtPlay(im,COURT_RIVAL_IDLE,true,null,Math.random()*1500);
          im.setInteractive({useHandCursor:true,pixelPerfect:false});bindGameButton(this,im,r.won?r.name:'Locked · '+r.stage,()=>tap(r),()=>!r.pending,false);
          c.add(im);r.view=im;
          if(r.won&&!r.pending)this.courtBinding(c,r);
        }else{
          r.placeholder=true;
          r.view=this.menuCard(x,base-imageH/2,310,buttonsH,r.won?r.name:'Locked','',null,()=>tap(r),{small:true});
          c.add(r.view);
        }
        r.nameText=this.menuText(x,base+4,r.won?r.name:'Locked',36,r.won?'#f4deb0':'#9aa7ab',{serif:true,bold:true,depth:0,strokeThickness:3}).setOrigin(.5,0);
        if(r.nameText.width>342)r.nameText.setScale(342/r.nameText.width);c.add(r.nameText);
        r.subText=this.menuText(x,base+50,r.stage,36,'#c4cbc5',{depth:0,strokeThickness:2}).setOrigin(.5,0);
        if(r.subText.width>330)r.subText.setScale(330/r.subText.width);
        c.add(r.subText);
        if(r.pending){r.view?.setVisible(false);r.nameText.setAlpha(0);r.subText.setAlpha(0);}
      });
      const throne=this.menuCard(190,buttonY,326,buttonsH,'Royal Throne','',null,()=>this.showThronePanel(),{small:true});
      throne.setDepth(0);c.add(throne);
      const companions=this.menuCard(540,buttonY,338,buttonsH,'Companions','',null,()=>{
        if(this.court!==c||this.thronePanel)return;
        // Pass only defeated rivals to the offline playtest. Its progress stays separate.
        const won=rivals.filter(r=>r.won).map(r=>r.id).join(',');
        window.location.assign('Companions.html?from=court#'+won);
      },{small:true,primary:true});
      companions.setDepth(0);c.add(companions);
      const close=this.menuCard(890,buttonY,326,buttonsH,'Back','',null,()=>this.closeCourt(),{small:true});
      close.setDepth(0);c.add(close);
      // Both the throne and Show all settle the same queue. Only mark an arrival
      // seen once it has appeared, so leaving during a fade never loses it.
      let skip,timer,index=0;
      const stop=()=>{
        timer?.remove();timer=null;
        skip?.setVisible(false);
        this.courtArriving=false;c.showAll=null;
      };
      c.cancelArrivals=()=>{stop();clearSpeech();};
      const reveal=r=>{
        r.pending=false;r.busy=false;
        r.view.setVisible(true).setAlpha(1);r.nameText.setAlpha(1);r.subText.setAlpha(1);
        this.courtBinding(c,r);
      };
      const showAll=()=>{
        if(this.court!==c||!this.courtArriving)return;
        c.cancelArrivals();
        for(const r of arrivals){
          r.line=0;
          if(r.halo){this.tweens.killTweensOf(r.halo);r.halo.destroy();r.halo=null;}
          if(!r.pending)continue;
          if(r.busy)for(const obj of [r.view,r.nameText,r.subText])this.tweens.killTweensOf(obj);
          reveal(r);
        }
        markCourtSeen(...arrivals.map(r=>r.id));
        if(this.keyboardControls?.live)this.keyboardControls.live.textContent=count.text+'. '+tribute.text;
      };
      const next=()=>{
        if(this.court!==c||!this.courtArriving)return;
        const r=arrivals[index++];
        this.courtArrival(c,r,()=>{
          reveal(r);markCourtSeen(r.id);say(r,r.lines[0]);r.line=1;
          if(index<arrivals.length)timer=this.time.delayedCall(3600,next);
          else stop();
        });
      };
      if(arrivals.length){
        c.showAll=showAll;
        if(reduced||opts.throne)showAll();
        else{
          skip=this.menuCard(908,dais-throneH/2,244,buttonsH,'Show all','',null,showAll,{small:true,primary:true});
          c.add(skip);timer=this.time.delayedCall(350,next);
        }
      }
      if(opts.throne)this.showThronePanel();
    };
    const need=[['room','throne-room'],['qt-'+(isKing?'k-':'')+qv,qtFile],...(look?[['qr-'+look,'reward-'+look]]:[]),['throne-1','throne-1'],['throne-2','throne-2'],['throne-3','throne-3'],...rivals.map(r=>[r.id,r.id]),...rivals.filter(r=>!r.won).map(r=>['rl-'+r.id,'locked/'+r.id])].filter(([k])=>!this.textures.exists('gw-court:'+k));
    // Idle sheets: 3 x 2 cells of 318 x 478; the gold binding: 4 x 2 cells of 256.
    const sheets=[...(isKing?[]:[['qi-'+qv,'idle/queen-'+qv,318,478]]),...rivals.filter(r=>r.won).map(r=>['ri-'+r.id,'idle/'+r.id,318,478]),['binding','gold-binding',256,256]].filter(([k])=>!this.textures.exists('gw-court:'+k));
    const faces=rivals.filter(r=>r.won&&!this.textures.exists('gw-court:face-'+r.id));
    if(!need.length&&!sheets.length&&!faces.length)return build();
    for(const [k,f] of need)this.load.image('gw-court:'+k,artSrc(`screens/court/${f}.webp`));
    for(const [k,f,fw,fh] of sheets)this.load.spritesheet('gw-court:'+k,artSrc(`screens/court/${f}.webp`),{frameWidth:fw,frameHeight:fh});
    for(const r of faces)this.load.spritesheet('gw-court:face-'+r.id,artSrc(`screens/codex/${r.id}.webp`),{frameWidth:320,frameHeight:320});
    this.load.once('complete',build);this.load.start();
  }
  // Plays [frame, ms] pairs on an image (a court idle sheet); loops, or calls done at the end.
  courtPlay(img,seq,loop,done,offset=0){
    img.courtTimer?.remove();
    let i=0;
    const next=()=>{
      if(!img.active)return;
      if(i>=seq.length){if(loop)i=0;else{img.courtTimer=null;done?.();return;}}
      const [f,ms]=seq[i++];img.setFrame(f);img.courtTimer=this.time.delayedCall(ms,next);
    };
    if(offset)img.courtTimer=this.time.delayedCall(offset,next);else next();
  }
  // The Succubus's cuffs glow with an enchanted gold binding (8-frame loop), centred on her
  // wrists: (362, 565) in her 636 x 955 painting.
  courtBinding(c,r){
    if(r.id!=='succubus'||!r.view||r.placeholder||r.binding||!this.textures.exists('gw-court:binding'))return;
    const v=r.view,dw=v.displayWidth,dh=v.displayHeight;
    const b=this.add.sprite(v.x+(362/636-.5)*dw,v.y-(1-565/955)*dh,'gw-court:binding',0)
      .setDisplaySize(dw*.34,dw*.34).setBlendMode(Phaser.BlendModes.ADD).setAlpha(.9);
    c.addAt(b,c.list.indexOf(v)+1);r.binding=b;
    if(!Save.data.reducedEffects)this.courtPlay(b,[0,1,2,3,4,5,6,7].map(f=>[f,90]),true);
  }
  // Candle glow that flickers over the two candelabras beside the throne, a warm pool on the
  // dais, and dust drifting through the window light (positions in throne-room painting pixels).
  courtLights(c,mx,my,sc){
    const add=Phaser.BlendModes.ADD,R=Phaser.Math.FloatBetween;
    if(!this.textures.exists('gw-court:glow')){
      const t=this.textures.createCanvas('gw-court:glow',128,128),x=t.getContext();
      const gr=x.createRadialGradient(64,64,0,64,64,64);
      gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.25,'rgba(255,255,255,.55)');
      gr.addColorStop(.6,'rgba(255,255,255,.15)');gr.addColorStop(1,'rgba(255,255,255,0)');
      x.fillStyle=gr;x.fillRect(0,0,128,128);t.refresh();
    }
    const lights=[];
    for(const [x,yy,big] of [[80,722,1],[1020,716,1],[540,860,0]]){
      const g=this.add.container(mx(x),my(yy));
      // Soft falloff texture (made once): a wide amber halo plus a small hot core.
      for(const [r,tint,al] of big?[[190,0xffa53a,.55],[60,0xfff0c8,.85]]:[[330,0xffb347,.32]]){
        g.add(this.add.image(0,0,'gw-court:glow').setDisplaySize(r*2*sc,r*2*sc).setTint(tint).setAlpha(al).setBlendMode(add));
      }
      if(!big)g.setScale(1,.32);
      c.add(g);lights.push({g,big,base:g.scaleY});
    }
    if(Save.data.reducedEffects)return;
    const flicker=this.time.addEvent({delay:90,loop:true,callback:()=>{
      if(this.court!==c){flicker.remove();return;}
      for(const l of lights){
        const f=l.big?R(.72,1):R(.85,1);
        l.g.setAlpha(f);if(l.big)l.g.setScale(R(.94,1.06));
      }
    }});
    // Dust motes: drift up and to the right through the tall window on the left.
    for(let i=0;i<26;i++){
      const d=this.add.circle(0,0,R(1.6,3.4)*sc,0xffe7b0,1).setBlendMode(add).setAlpha(0);c.add(d);
      const fly=()=>{
        if(this.court!==c)return;
        d.setPosition(mx(R(10,330)),my(R(420,1080))).setAlpha(0);
        const dur=R(5200,9800);
        this.tweens.add({targets:d,x:d.x+R(40,140)*sc,y:d.y-R(120,320)*sc,duration:dur,ease:'Sine.easeInOut',onComplete:fly});
        this.tweens.add({targets:d,alpha:R(.35,.75),duration:dur/2,yoyo:true,ease:'Sine.easeInOut'});
      };
      this.time.delayedCall(R(0,6000),fly);
    }
  }
  // Each painting already includes a kneeling figure on a cushion. Anchor
  // its bottom edge at the final position and reveal it in a pool of light.
  courtArrival(c,r,done){
    const v=r.view;
    const finish=()=>{
      if(this.court!==c||r.pending===false)return;
      r.busy=false;r.nameText.setAlpha(1);r.subText.setAlpha(1);
      if(v){v.setVisible(true).setAlpha(1);Sfx.play('victory');}
      done();
    };
    if(!v||Save.data.reducedEffects||!this.textures.exists('gw-court:glow')){finish();return;}
    r.busy=true;
    const halo=r.halo=this.add.image(v.x,v.y-v.displayHeight*.44,'gw-court:glow')
      .setDisplaySize(v.displayWidth*1.66,v.displayHeight*1.36).setAlpha(0).setBlendMode(Phaser.BlendModes.ADD);
    c.addAt(halo,c.list.indexOf(v));
    this.tweens.add({targets:halo,alpha:.6,duration:410,yoyo:true,ease:'Sine.inOut',onComplete:()=>{
      if(r.halo===halo){halo.destroy();r.halo=null;}
    }});
    v.setVisible(true).setAlpha(0);
    this.tweens.add({targets:v,alpha:1,duration:550,ease:'Sine.out'});
    this.tweens.add({targets:[r.nameText,r.subText],alpha:1,duration:305,delay:305,onComplete:finish});
  }
  closeCourt(){
    this.court?.unwatch?.();
    this.court?.cancelArrivals?.();
    // Stop every tween on the court's objects (several repeat forever) before they go.
    const kill=o=>{this.tweens.killTweensOf(o);o.list?.forEach(kill);};if(this.court)kill(this.court);
    this.court?.destroy();this.court=null;this.thronePanel=null;this.courtArriving=false;this.courtBadge?.setVisible(courtUnseen(Save.data)>0);}
  // Royal Throne panel: buy the three thrones in turn (each raises tribute per captive); the
  // Imperial Throne also unlocks the Emerald and Moonstone looks for the Queen.
  showThronePanel(){
    const c=this.court;if(!c||this.thronePanel)return;
    Save.refresh();this.refreshWallet();
    c.showAll?.();
    const {H}=this.L,{y,h}=this.M,d=Save.data,lvl=throneLevel(d),isKing=d.ruler==='king';
    const captives=COURT_RIVALS.filter(r=>courtWon(d,r.id)).length,pct=v=>Math.round(v*100);
    const p=this.add.container(0,0);c.add(p);this.thronePanel=p;p.gold=d.gold;
    p.add(this.add.rectangle(0,0,W,H,0x05090d,.84).setOrigin(0).setInteractive());
    const g=this.add.graphics();
    g.fillStyle(0x14212b,.98).fillRoundedRect(56,y(290),968,h(1250),28);
    g.lineStyle(3,0xcbb07a,.9).strokeRoundedRect(56,y(290),968,h(1250),28);p.add(g);
    p.add(this.menuText(540,y(352),'Royal Throne',58,'#ecd39a',{serif:true,bold:true,depth:0}));
    p.add(this.menuText(540,y(412),`+${pct(tributeRate(d))}% each  ·  ${captives} captive${captives===1?'':'s'}  ·  +${pct(courtTribute(d))}% gold total`,36,'#e0d6c4',{depth:0}));
    THRONES.forEach((t,i)=>{
      const cy=y(548+i*222),hh=h(196),owned=lvl>i,current=lvl===i+1,buyable=lvl===i;
      const rg=this.add.graphics();
      rg.fillStyle(current?0x283d43:0x1b2c37,1).fillRoundedRect(86,cy-hh/2,908,hh,20);
      rg.lineStyle(2,current?0xe4c77f:0x607079,current?1:.6).strokeRoundedRect(86,cy-hh/2,908,hh,20);p.add(rg);
      const key='gw-court:throne-'+(i+1);
      if(this.textures.exists(key)){const im=this.add.image(190,cy,key);im.setScale(Math.min(hh-16,176)/im.height);if(!owned&&!buyable)im.setAlpha(.45);p.add(im);}
      p.add(this.menuText(300,cy-hh*.25,t.name,36,'#f4e5c7',{ox:0,serif:true,bold:true,depth:0}));
      p.add(this.menuText(300,cy+hh*.02,`+${pct(t.rate)}% gold per captive`,36,'#c2d1d2',{ox:0,depth:0}));
      p.add(this.menuText(300,cy+hh*.27,current?'YOUR THRONE':owned?'OWNED':buyable?'':`Requires the ${THRONES[i-1].name}`,36,current?'#e6cd92':'#9aa7ab',{ox:0,bold:true,depth:0}));
      if(buyable){
        const afford=(Number(d.gold)||0)>=t.cost;
        const b=this.menuCard(850,cy,250,h(86),`${t.cost.toLocaleString()} gold`,'',null,()=>this.buyThrone(i),{small:true,primary:afford});
        b.setDepth(0);p.add(b);
        if(!afford)p.add(this.menuText(300,cy+hh*.27,`${(t.cost-(Number(d.gold)||0)).toLocaleString()} more needed`,36,'#e7b49e',{ox:0,depth:0}));
      }
    });
    p.add(this.menuText(540,y(1132),COURT_EXCLUSIONS,36,'#e0d6c4',{depth:0}));
    p.add(this.menuText(540,y(1218),'THRONE LOOK',36,'#cfb984',{bold:true,depth:0}));
    if(isKing)p.add(this.menuText(540,y(1290),'Emerald and Moonstone are for the Queen.',36,'#b4c6cc',{depth:0}));
    else{
      const cur=throneLook(d)||'outfit',open=lvl>=THRONES.length;
      THRONE_LOOKS.forEach(([id,label],i)=>{
        const locked=id!=='outfit'&&!open;
        const b=this.menuCard(232+i*308,y(1290),288,h(80),label,'',null,()=>{
          if(locked){this.courtToast('Buy the Imperial Throne to unlock this look.');return;}
          this.setThroneLook(id);
        },{small:true,selected:cur===id});
        if(locked)b.setAlpha(.5);b.setDepth(0);p.add(b);
      });
      if(!open)p.add(this.menuText(540,y(1360),'Imperial Throne unlocks Emerald and Moonstone.',36,'#9aa7ab',{depth:0}));
    }
    const close=this.menuCard(540,y(1460),420,h(84),'Close','',null,()=>this.closeThronePanel(),{small:true});
    close.setDepth(0);p.add(close);
  }
  closeThronePanel(){this.thronePanel?.destroy();this.thronePanel=null;}
  courtToast(text){
    if(!this.court)return;
    const t=this.menuText(540,this.M.y(1180),text,36,'#ffe2a3',{depth:0,strokeThickness:4});this.court.add(t);
    this.tweens.add({targets:t,alpha:0,y:t.y-30,delay:1500,duration:500,onComplete:()=>t.destroy()});
  }
  reopenThrone(){this.closeCourt();this.showCourt({throne:true});}
  async buyThrone(i){
    const t=THRONES[i];
    if(!t||this.buyingThrone)return;
    this.buyingThrone=true;
    let ok=false;
    try{ok=await Save.transact(a=>{if(throneLevel(a)!==i||a.gold<t.cost)return false;a.gold-=t.cost;a.throne=i+1;return true;});}
    finally{this.buyingThrone=false;}
    if(this.scene?.isActive?.()===false)return;
    Save.refresh();this.refreshWallet();
    if(!ok){
      this.court?.refreshAccount?.();
      const missing=t.cost-(Number(Save.data.gold)||0);
      if(throneLevel(Save.data)===i)this.courtToast(missing>0?missing.toLocaleString()+' more gold needed.':'The purchase could not be saved.');
      return;
    }
    Sfx.play('buy');buzz('medium');
    if(this.court)this.court.refreshAccount?.();
  }
  setThroneLook(id){
    Save.data.throneLook=id;Save.persist();Sfx.play('click');
    this.reopenThrone();
  }

  drawSettings(){
    const {y,h}=this.M;
    const g=this.add.graphics().setDepth(90);
    g.lineStyle(2,0xa99466,.36).lineBetween(48,y(1373),1032,y(1373));
    this.menuText(48,y(1410),'SETTINGS',36,'#cfb984',{ox:0,bold:true});
    const settings=[
      ['Sound effects',()=>Save.data.sound!==false,()=>{Save.data.sound=! (Save.data.sound!==false);Save.persist();Sfx.settingsChanged();}],
      ['Music',()=>Sfx.musicEnabled(),()=>{Save.data.music=!Sfx.musicEnabled();Save.persist();Sfx.settingsChanged();}],
      ['Vibration',()=>Save.data.vibrate!==false,()=>{Save.data.vibrate=!(Save.data.vibrate!==false);Save.persist();if(Save.data.vibrate)buzz('medium');}]
    ];
    settings.forEach(([label,get,toggle],i)=>{
      const c=this.menuCard(207+i*333,y(1490),315,h(105),label,get()?'ON':'OFF',null,()=>{
        toggle();c.list.find(v=>v!==c.label&&v.type==='Text')?.setText(get()?'ON':'OFF').setColor(get()?'#cfe4b5':'#b0b9bd');
      },{small:true});
      const st=c.list.find(v=>v!==c.label&&v.type==='Text');if(st)st.setColor(get()?'#cfe4b5':'#b0b9bd');
    });
    if(Save.hasAlert){
      this.menuCard(540,y(1618),640,h(102),'Save status','Review or retry',null,()=>Save.showStatus(),{small:true});
    }else this.menuText(540,y(1603),PLAYTEST_UNLOCK?'DEVELOPMENT BUILD  ·  ALL STAGES OPEN':'GATEWARDEN  ·  ROYAL LEGACY',36,'#9daeb1',{bold:true});
  }

  setRuler(r){
    Save.data.ruler=r;Save.persist();this.input.enabled=false;
    return ensurePortrait(this,rulerKey(r)).finally(()=>{
      if(this.scene.isActive?.()===false)return;
      this.input.enabled=true;this.scene.restart();
    });
  }

  rulerPick(){
    const {y,h}=this.M;
    this.menuText(540,y(240),'Choose your ruler',68,'#f0d5a0',{serif:true,bold:true});
    this.menuText(540,y(310),'Your kingdom awaits.',36,'#d3ddda');
    ['king','queen'].forEach((r,i)=>{
      const x=287+i*506;
      const bg=this.add.graphics().setDepth(10);
      bg.fillStyle(0x1c303a,1).fillRoundedRect(x-239,y(397),478,h(820),24);
      bg.lineStyle(2,0xb99d69,.75).strokeRoundedRect(x-239,y(397),478,h(820),24);
      const pk='pt_'+rulerKey(r,1);
      if(this.textures.exists(pk)){
        const dh=Math.min(h(650),690);
        this.add.image(x,y(1084),pk).setOrigin(.5,1).setScale(portraitScale(this,pk,dh)).setDepth(12);
      }
      if(!this.textures.exists(pk))this.menuText(x,y(730),'Portrait unavailable',36,'#c2ced0',{wrap:350,align:'center'});
      this.menuCard(x,y(1155),430,h(100),r==='king'?'The King':'The Queen','',null,()=>this.setRuler(r),{primary:true,large:true});
    });
    this.menuText(540,y(1360),'Switch rulers any time from the main menu.',36,'#c2ced0',{wrap:940,align:'center'});
  }

  onBack(){
    if(this.thronePanel){this.closeThronePanel();return;}
    if(this.court){this.closeCourt();return;}
    if(this.legacyPanel){if(this.legacyPanel.dismissPicture)this.legacyPanel.dismissPicture();else this.legacyPanel.close();return;}
    import('@capacitor/app').then(({App})=>App.exitApp()).catch(()=>{});
  }
  go(scene,data){
    if(!this.input.enabled)return;
    this.input.enabled=false;this.cameras.main.fadeOut(180,0,0,0);
    this.cameras.main.once('camerafadeoutcomplete',()=>this.scene.start(scene,data));
  }
}

return MenuScene;})(),jr=(()=>{const Phaser=l.default,W=O,STAGES=ee,Save=Z,Sfx=Q,buzz=Jn,txt=$,iconButton=sr,drawBack=lr,goldPill=ur,layout=dr,shade=ir,bake=pr,button=or;
// Presentation-only menu layout and saved progression summary.
function dashboardLayout(height, top=0, bottom=0) {
  const available=Math.max(1,height-top-bottom);
  const unit=available/1680;
  return {unit, y:v=>top+v*unit, h:v=>v*unit};
}
function dashboardSummary(save) {
  const s=save||{}, stars=s.stars||{};
  const cleared=STAGES.reduce((n,_,i)=>n+(Number(stars[i])>0?1:0),0);
  const totalStars=STAGES.reduce((n,_,i)=>n+Math.min(3,Math.max(0,Math.floor(Number(stars[i])||0))),0);
  const next=STAGES.findIndex((_,i)=>!(Number(stars[i])>0));
  const role=s.ruler==='king'?'king':'queen';
  const rank=window.__gwLegacyUI.masteryProgress(s,role).rank;
  return {cleared,totalStars,total:STAGES.length,next:next<0?null:next,stageName:next<0?'All stages cleared':STAGES[next].name,role,rank,bestWave:Math.max(0,Math.floor(Number(s.bestWave)||0)),gold:Math.max(0,Math.floor(Number(s.gold)||0))};
}

// Navy-and-gold UI primitives; isolated from the battle HUD and upgrade cards.
const ROYAL_UI={bg:0x101b24,panel:0x1d303d,edge:0x607079,gold:0xd9bd80,cream:'#f3ead9',muted:'#b4c6cc',label:'#cfb984'};
function royalText(scene,x,y,value,size=36,color=ROYAL_UI.cream,opts={}){
  const t=scene.add.text(x,y,String(value),{fontFamily:opts.serif?'Georgia, "Times New Roman", serif':'"Trebuchet MS", Arial, sans-serif',fontSize:`${size}px`,fontStyle:opts.bold?'bold':'normal',color,align:opts.align||'left',wordWrap:opts.wrap?{width:opts.wrap}:undefined,lineSpacing:2}).setOrigin(opts.ox??.5,opts.oy??.5);
  if(opts.maxWidth&&t.width>opts.maxWidth)t.setScale(opts.maxWidth/t.width);
  return t;
}
function royalPanel(scene,x,y,w,h,opts={}){
  const g=scene.add.graphics();
  g.fillStyle(0x000000,.22).fillRoundedRect(x,y+5,w,h,18);
  g.fillStyle(opts.fill??ROYAL_UI.panel,opts.alpha??.98).fillRoundedRect(x,y,w,h,18);
  g.lineStyle(opts.selected?3:2,opts.selected?ROYAL_UI.gold:opts.edge??ROYAL_UI.edge,opts.selected?1:.65).strokeRoundedRect(x,y,w,h,18);
  return g;
}
function royalButton(scene,x,y,w,h,label,fn,opts={}){
  const c=scene.add.container(x,y),g=scene.add.graphics();let enabled=true,selected=!!opts.selected;
  const t=royalText(scene,0,0,label,opts.size??35,ROYAL_UI.cream,{bold:true,maxWidth:w-24});
  const paint=(hover=false)=>{g.clear();const gold=opts.primary||selected;g.fillStyle(!enabled?0x25323a:gold?(hover?0xf1d49a:ROYAL_UI.gold):hover?0x344956:ROYAL_UI.panel,1).fillRoundedRect(-w/2,-h/2,w,h,14);g.lineStyle(2,gold?0xe8ce98:ROYAL_UI.edge,enabled?.95:.4).strokeRoundedRect(-w/2,-h/2,w,h,14);t.setColor(!enabled?'#8b9ba1':gold?'#182730':ROYAL_UI.cream);};
  c.add([g,t]);c.label=t;c.setName(opts.name||'');c.setSize(w,h).setInteractive({useHandCursor:true});paint();
  c.setEnabled=v=>{enabled=!!v;paint();return c;};c.select=v=>{selected=!!v;paint();return c;};c.setLabel=v=>{t.setText(v).setScale(1);if(t.width>w-24)t.setScale((w-24)/t.width);return c;};
  c.on('pointerover',()=>paint(true));c.on('pointerout',()=>paint());
  const labelText=()=>typeof opts.accessibleLabel==='function'?opts.accessibleLabel(t.text):opts.accessibleLabel||(opts.name==='battle:pause'?'Pause battle':t.text);
  bindGameButton(scene,c,labelText,()=>{paint();Sfx.play('click');buzz('light');fn?.();},()=>enabled);return c;
}
function royalBackdrop(scene,H){
  scene.add.rectangle(0,0,W,H,ROYAL_UI.bg).setOrigin(0);
  if(scene.textures.exists('gw_painted_field'))gwCoverImage(scene,'gw_painted_field',W/2,H/2,W,H).setTint(0x506270).setAlpha(.37);
  const g=scene.add.graphics();for(let i=0;i<32;i++)g.fillStyle(0x0a1520,.56+.35*i/31).fillRect(0,H*i/32,W,H/32+1);
  g.lineStyle(2,0xcbb47d,.22).strokeRect(18,18,W-36,H-36);
}
function royalHeader(scene,M,title,subtitle,back){
  const {y,h}=M;
  royalButton(scene,93,y(67),94,h(82),'‹',back,{size:62,name:'nav:back'});
  royalText(scene,155,y(53),title,62,'#ecd39a',{serif:true,bold:true,ox:0,maxWidth:600});
  royalText(scene,157,y(108),subtitle,36,ROYAL_UI.muted,{ox:0,maxWidth:610});
  const wallet=scene.add.container(910,y(66));wallet.add(royalPanel(scene,-122,-h(36),244,h(72)));
  wallet.add(scene.add.image(-84,0,'coin').setDisplaySize(44,44));const label=royalText(scene,18,0,Save.data.gold,36,'#f1d499',{bold:true,maxWidth:155});wallet.add(label);
  wallet.set=v=>{label.setText(String(Math.floor(v))).setScale(1);if(label.width>155)label.setScale(155/label.width);};
  scene.add.graphics().lineStyle(2,0xc8ac72,.45).lineBetween(48,y(142),1032,y(142));return wallet;
}
function royalPhoto(scene,key,x,y,w,h,opts={}){
  if(!scene.textures.exists(key))return null;
  const im=scene.add.image(x,y,key);const sw=im.width,sh=im.height;
  // Crop the source to the card ratio, avoiding distortion.
  const ratio=w/h;let cw=sw,ch=sh;
  if(sw/sh>ratio)cw=sh*ratio;else ch=sw/ratio;
  im.setCrop((sw-cw)/2,(sh-ch)/2,cw,ch).setScale(w/cw,h/ch);
  // Phaser keeps the frame origin, so a centered crop remains centered.
  if(opts.tint)im.setTint(opts.tint);if(opts.mirror)im.setFlipX(true);if(opts.alpha!=null)im.setAlpha(opts.alpha);return im;
}

// Display-only models shared by the campaign and Armory dashboards.
function royalStageState(save, index, testing=false) {
  const stars=Math.max(0,Math.min(3,Math.floor(Number(save?.stars?.[index])||0)));
  // Stages added after a save cleared the old finale open as each previous stage has stars.
  const open=campaignOpenCount(save);
  const unlocked=index<open;
  return {stars,unlocked,available:unlocked||testing,current:unlocked&&index===open-1&&!stars,
    practice:!unlocked&&testing};
}
function royalWaveOptions(save,index,testing=false){
  const state=royalStageState(save,index,testing),stage=STAGES[index];
  if(!stage||!state.available)return [];
  return Array.from({length:testing?stage.waves:1},(_,i)=>({wave:i+1,practice:!state.unlocked||i>0}));
}
function royalStagePosition(index){
  // Five full-width rows let late stages display the player's records.
  if(index>=12)return {x:540,y:441+(index-12)*224,chapter:3};
  const chapter=Math.floor(index/4),local=index%4;
  return {x:local%2?789:291,y:400+chapter*420+Math.floor(local/2)*178,chapter};
}


function gwSilhouette(scene,key){
  const tex=scene.textures,locked='gw-mystery:'+key;
  if(tex.exists(locked))return locked;
  try{
    const src=tex.get(key).getSourceImage(),c=document.createElement('canvas');
    c.width=160;c.height=Math.max(1,Math.round(160*src.height/src.width));
    const p=c.getContext('2d');p.drawImage(src,0,0,c.width,c.height);
    p.globalCompositeOperation='source-in';p.fillStyle='#050c13';p.fillRect(0,0,c.width,c.height);
    tex.addCanvas(locked,c);if(tex.exists(locked))return locked;
  }catch{}
  return null; // Keep the question mark if no masking surface is available.
}
class MapScene extends Phaser.Scene {
  constructor(){super('Map');}
  // Round closeups of the six rivals for the boss stage cards (a captive once beaten, a silhouette before).
  preload(){for(const r of COURT_RIVALS){const k='gw-map:medal-'+r.id;if(!this.textures.exists(k))this.load.image(k,artSrc(`screens/court/closeup/${r.id}-medal.webp`));}}
  create(){
    let resume=this.restoreMapView;this.restoreMapView=null;
    Save.refresh();
    const open=campaignOpenCount(Save.data);
    if(this.lastOpenCount<=12&&open>12){
      this.mapPage=1;
      resume={focus:'stage:'+open};
    }
    this.lastOpenCount=open;
    this.pickerStage=null;this.refreshPowerNotice=null;
    this.input.enabled=true;this.wavePicker=null;this.L=layout(this);this.M=dashboardLayout(this.L.H,this.L.top,this.L.bottom);
    const {y,h}=this.M;const s=dashboardSummary(Save.data);this.cameras.main.fadeIn(200,0,0,0);
    royalBackdrop(this,this.L.H);royalHeader(this,this.M,'Campaign','THE KINGDOM’S CAMPAIGN',()=>this.back());
    const sum=royalPanel(this,48,y(166),984,h(114));
    royalText(this,79,y(200),`${s.cleared} / ${s.total} stages cleared`,42,'#f3ead9',{ox:0,bold:true});
    royalText(this,1000,y(200),`${s.totalStars} / ${s.total*3} stars`,36,'#e4c785',{ox:1,bold:true});
    const medals=STAGES.filter((st,i)=>i>=2&&crestRecord(Save.data,i).crest).length;
    royalText(this,1000,y(296),'CRESTS  '+medals+' / '+(STAGES.length-2),36,'#9febd9',{ox:1,bold:true});
    const pg=this.add.graphics();pg.fillStyle(0x0a1720).fillRoundedRect(80,y(238),920,h(10),5);
    if(s.totalStars)pg.fillStyle(ROYAL_UI.gold).fillRoundedRect(80,y(238),920*s.totalStars/(s.total*3),h(10),5);
    // Two pages: chapters I-III (stages 1-12) and chapter IV (13-17). It opens on the next stage's page.
    if(this.mapPage==null){const next=STAGES.findIndex((_,i)=>!(Number(Save.data.stars?.[i])>0));this.mapPage=next>=12?1:0;}
    const page=this.mapPage;
    const titles=page?['IV   ·   THE STOLEN CROWN']:['I   ·   THE OUTER REALM','II   ·   INTO THE WILDS','III   ·   THE FINAL FRONTIER'];
    titles.forEach((t,i)=>{royalText(this,48,y(296+i*420),t,36,ROYAL_UI.label,{ox:0,bold:true});});
    STAGES.forEach((st,i)=>{if((i>=12?1:0)===page)this.stageCard(st,i);});
    royalButton(this,540,y(1538),650,h(92),page?'‹  Chapters I – III':'Chapter IV  ›',()=>{
      if(this.wavePicker||!this.input.enabled)return;Sfx.play('click');this.mapPage=page?0:1;this.scene.restart();
    },{name:'map:page',size:36});
    const progressStamp=()=>JSON.stringify([Save.data.unlocked,Save.data.stars,Save.data.gold,Save.data.stageRecords,Save.data.trials]);
    const shown=progressStamp();
    let deferred=false,powers=JSON.stringify(Save.data.powers);
    const refreshMap=event=>{
      if(event?.type==='storage'&&!Save.isStorageEvent(event))return;
      // Legacy panels disable scene input. Remember the notification first.
      if(this.legacyPanel){deferred=true;return;}
      if(!this.input.enabled)return;
      deferred=false;
      Save.refresh();
      const next=JSON.stringify(Save.data.powers);
      const newWarning=this.refreshPowerNotice?.();
      if(next!==powers||this.refreshPowerNotice){
        powers=next;
        this.keyboardControls?.sync(true);
      }
      if(shown===progressStamp())return newWarning;
      const focus=[...(this.keyboardControls?.entries||[])].find(([,entry])=>entry.button===document.activeElement);
      this.input.enabled=false;
      this.restoreMapView={picker:this.pickerStage,focus:focus?.[0].name};
      this.scene.restart();
    };
    const afterPanel=()=>deferred&&!this.legacyPanel&&refreshMap();
    this.flushMapChanges=afterPanel;
    this.events.on('postupdate',afterPanel);
    accountViews.add(refreshMap);
    window.addEventListener?.('storage',refreshMap);
    window.addEventListener?.('focus',refreshMap);
    this.events.once('shutdown',()=>{
      accountViews.delete(refreshMap);
      this.flushMapChanges=null;
      this.events.off('postupdate',afterPanel);
      window.removeEventListener?.('storage',refreshMap);
      window.removeEventListener?.('focus',refreshMap);
    });
    royalText(this,540,y(1610),PLAYTEST_UNLOCK?'TESTING ACCESS · ALL STAGES OPEN':'CHOOSE A STAGE',36,ROYAL_UI.label,{bold:true,maxWidth:970});
    royalText(this,540,y(1646),PLAYTEST_UNLOCK?'Locked stages and skipped waves are practice only.':'Earn stars and gold to strengthen your kingdom.',36,ROYAL_UI.muted,{maxWidth:970});
    this.game.events.on('backbutton',this.back,this);this.events.once('shutdown',()=>this.game.events.off('backbutton',this.back,this));
    if(Number.isInteger(resume?.picker)&&STAGES[resume.picker])this.selectWave(resume.picker,true);
    if(resume?.focus&&this.keyboardControls){
      this.keyboardControls.sync(true);
      const target=[...this.keyboardControls.entries].find(([obj,entry])=>obj.name===resume.focus&&!entry.button.hidden&&!entry.button.disabled);
      target?.[1].button.focus();
    }
  }
  stageCard(st,i){
    const {y,h}=this.M,p=royalStagePosition(i),state=royalStageState(Save.data,i,PLAYTEST_UNLOCK),wide=i>=12,w=wide?984:480,hh=h(wide?202:162);
    const c=this.add.container(p.x,y(p.y)).setName('stage:'+ (i+1));
    c.add(royalPanel(this,-w/2,-hh/2,w,hh,{selected:state.current,fill:state.available?0x1d303d:0x222c33}));
    const field=battlefieldFor(i),im=royalPhoto(this,field.key,wide?-385:-167,0,wide?182:120,hh-24,{mirror:field.mirror,tint:field.grade?Phaser.Display.Color.GetColor(...field.grade.map(v=>Math.round(v*255))):null,alpha:state.available?1:.48});if(im)c.add(im);
    const captive=!!st.boss&&courtWon(Save.data,st.boss);
    if(st.boss&&courtRival(st.boss))this.captiveMedal(c,st.boss,captive,wide?-385:-167,0,Math.min(hh-24,wide?182:120)/2,state.available);
    const left=wide?-267:-92;
    c.add(royalText(this,left,-hh*.35,`${wide||!st.boss?'STAGE ':''}${String(i+1).padStart(2,'0')}${st.boss?(captive?'  ·  CAPTIVE':'  ·  BOSS'):''}`,36,captive?'#e4c785':st.boss?'#ebaa8d':ROYAL_UI.label,{ox:0,bold:true,maxWidth:wide?450:320}));
    c.add(royalText(this,left,-hh*.105,st.name,wide?43:36,ROYAL_UI.cream,{ox:0,bold:true,serif:true,maxWidth:wide?487:320}));
    const record=crestRecord(Save.data,i);
    if(wide){
      const x=449,plan=royalCrestPlan(i),has=!!record.time;
      c.add(royalText(this,x,-hh*.35,has?'BEST TIME':state.available?'CREST BONUS':'',36,ROYAL_UI.label,{ox:1,bold:true}));
      c.add(royalText(this,x,-hh*.105,has?bestClock(record.time):state.available?'+'+plan.prize+' gold':'',35,ROYAL_UI.cream,{ox:1,maxWidth:205,bold:true}));
      if(record.crest)c.add(royalText(this,x,hh*.26,'CREST',36,'#9febd9',{ox:1,bold:true}));
    }else if(record.crest)c.add(royalText(this,215,hh*.39,'CREST',36,'#9febd9',{ox:1,bold:true,maxWidth:169}));
    const status=state.current?'NEXT STAGE':state.practice?'PRACTICE':!state.unlocked?'LOCKED':state.stars?'CLEARED':'AVAILABLE';
    c.add(royalText(this,left,hh*(wide?.26:.14),`${st.waves} waves · ${state.current?'Next':status[0]+status.slice(1).toLowerCase()}`,36,state.current?'#e5ca8a':ROYAL_UI.muted,{ox:0,maxWidth:wide?389:320}));
    for(let j=0;j<3;j++)c.add(this.add.image(left+(wide?396:14)+j*(wide?49:34),hh*(wide?.26:.39),j<state.stars?'star':'star_empty').setDisplaySize(wide?38:27,wide?38:27));
    c.setSize(w,hh).setInteractive({useHandCursor:true});
    bindGameButton(this,c,'Stage '+(i+1)+' · '+st.name+' · '+status+(record.crest?' · Royal Crest':'')+(captive?' · '+courtRival(st.boss).name+' is your captive':''),()=>{if(this.wavePicker)return;Sfx.play(state.available?'click':'deny');this.selectWave(i);});

  }
  // A beaten boss: her closeup in a gold ring with a chain across it. Not yet beaten: a dark silhouette.
  captiveMedal(c,id,won,x,y,r,available){
    const key='gw-map:medal-'+id,g=this.add.graphics();
    g.fillStyle(won?0x2a1d14:0x3a4c58,1).fillCircle(x,y,r);c.add(g);
    if(this.textures.exists(key)){
      // TintFill is a WebGL operation. Under Canvas, cut a dark copy from
      // the portrait's alpha instead of exposing the unearned painting.
      const shown=won?key:gwSilhouette(this,key);
      if(shown){
        const m=this.add.image(x,y,shown).setDisplaySize(r*2-8,r*2-8);
        if(!won)m.setAlpha(available?.95:.7);
        c.add(m);
      }
    }
    const ring=this.add.graphics();
    ring.lineStyle(5,won?ROYAL_UI.gold:0x7d3a32,1).strokeCircle(x,y,r);
    ring.lineStyle(1.5,won?0xfff1c4:0x2c1512,.65).strokeCircle(x,y,r-4);
    if(won){
      // A sagging chain across her shoulders.
      const n=7,x0=x-r*.8,span=r*1.6,lw=r*.27,lh=r*.15;
      for(let k=0;k<n;k++){
        const t=k/(n-1),lx=x0+span*t,ly=y+r*.5+r*.14*(1-(2*t-1)**2);
        if(k%2===0){ring.lineStyle(5,0x2b1c0c,.9).strokeEllipse(lx,ly,lw,lh);ring.lineStyle(2.6,0xe8c46e,1).strokeEllipse(lx,ly,lw,lh);}
        else{ring.fillStyle(0x2b1c0c,.9).fillRoundedRect(lx-lw*.5,ly-3,lw,6,3);ring.fillStyle(0xf1d28a,1).fillRoundedRect(lx-lw*.45,ly-1.5,lw*.9,3,1.5);}
      }
    }else c.add(royalText(this,x,y-r*.08,'?',Math.round(r*.9),'#8f4a3f',{bold:true,serif:true}));
    c.add(ring);
  }
  selectWave(i,restoring=false){
    if(this.wavePicker)return;
    Save.refresh();
    const ui=window.__gwLegacyUI;
    const needsBarrage=()=>i===0&&!ui.hasBarrage();
    if(!restoring&&!PLAYTEST_UNLOCK&&i===0&&!Save.data.seenTutorial&&!Save.data.stars?.[0]&&!needsBarrage()){this.launchStage(0,1);return;}
    this.pickerStage=i;
    const {H}=this.L,st=STAGES[i],state=royalStageState(Save.data,i,PLAYTEST_UNLOCK),options=royalWaveOptions(Save.data,i,PLAYTEST_UNLOCK);
    const root=this.wavePicker=this.add.container(0,0).setDepth(200),cy=H/2;
    root.add(this.add.rectangle(0,0,W,H,0x071018,.84).setOrigin(0).setInteractive());
    root.add(royalPanel(this,68,cy-540,944,1080,{selected:true,fill:0x14252f}));
    const field=battlefieldFor(i);const im=royalPhoto(this,field.key,540,cy-397,884,225,{mirror:field.mirror,alpha:.8});if(im)root.add(im);
    root.add(this.add.rectangle(540,cy-352,884,141,0x101b24,.8));
    root.add(royalText(this,106,cy-389,`STAGE ${i+1}  ·  ${st.boss?'BOSS ENCOUNTER':'CAMPAIGN'}`,36,ROYAL_UI.label,{ox:0,bold:true}));
    root.add(royalText(this,106,cy-328,st.name,57,ROYAL_UI.cream,{ox:0,bold:true,serif:true,maxWidth:870}));
    const best=crestRecord(Save.data,i),plan=royalCrestPlan(i);
    const timing=best.time?'  ·  Best '+bestClock(best.time):'';
    root.add(royalText(this,540,cy-247,`${st.waves} waves  ·  ${state.stars}/3 stars`+timing,35,ROYAL_UI.muted,{maxWidth:840}));
    if(plan&&state.available&&!PLAYTEST_UNLOCK){
      const caption=best.crest?'Royal Crest earned · Hold amber lanes':'Hold amber lanes · '+plan.goal+' intercept'+(plan.goal===1?'':'s')+' for a Crest';
      root.add(royalText(this,540,cy-200,caption,36,'#9febd9',{maxWidth:860,bold:true}));
    }
    if(i===0){
      const warning=royalText(this,540,cy-200,'Optional goal · Equip Royal Barrage',36,'#f4c685',{maxWidth:860,bold:true});
      root.add(warning);
      this.refreshPowerNotice=()=>{
        const show=needsBarrage(),added=show&&!warning.visible;
        warning.setVisible(show);return added;
      };
      this.refreshPowerNotice();
    }
    root.add(royalText(this,106,cy-154,options.length?(PLAYTEST_UNLOCK?'CHOOSE STARTING WAVE':'READY TO DEFEND'):'STAGE LOCKED',36,ROYAL_UI.label,{ox:0,bold:true}));
    if(options.length){
      // Up to 6 waves in rows of 3; 7-wave stages use rows of 4 so the picker stays two rows tall.
      const cols=options.length>6?4:3,cw=cols===4?214:294,bw=cols===4?200:272;
      options.forEach(o=>{const j=o.wave-1,x=540+(j%cols-(cols-1)/2)*cw,by=cy-65+Math.floor(j/cols)*132;
        const waveButton=royalButton(this,x,by,bw,116,`Wave ${o.wave}`,()=>this.launchStage(i,o.wave),{primary:!o.practice,name:`wave:${o.wave}`,accessibleLabel:()=>`Wave ${o.wave} · ${o.practice?'Practice, rewards are unsaved':'Campaign, earns rewards'}`+(needsBarrage()?' · Royal Power goal requires Royal Barrage. Open Royal powers to equip it.':''),size:40});
        waveButton.label.y=-20;root.add(waveButton);
        root.add(royalText(this,x,by+25,o.practice?'Practice':'Campaign',36,o.practice?ROYAL_UI.muted:'#39454a',{bold:true}));
      });
      if(!PLAYTEST_UNLOCK&&state.stars){
        const stars=Save.data.trials?.[i]||0;
        const rules='Fixed waves · No permanent boosts · Separate stars';
        root.add(royalButton(this,540,cy+68,812,114,'Crown Trial   ·   '+stars+'/3',()=>this.launchStage(i,1,true),
          {name:'stage:trial',size:40,accessibleLabel:'Crown Trial · '+stars+'/3 · '+ui.trialPowers+' · '+rules}));
        root.add(royalText(this,540,cy+152,'Trial powers · '+ui.trialPowers,36,'#f4d18a',{bold:true,maxWidth:910}));
        root.add(royalText(this,540,cy+195,rules,36,ROYAL_UI.label,{maxWidth:910}));
      }
      root.add(royalText(this,540,cy+238,PLAYTEST_UNLOCK?'Practice starts a fresh draft. No rewards saved.':plan?.three?'3 stars in campaign · 70% HP + '+plan.three+' intercept'+(plan.three>1?'s':''):'Ruler and wall both at 70% for 3 stars · 35% for 2',36,ROYAL_UI.muted,{maxWidth:864,align:'center'}));
    }else root.add(royalText(this,540,cy+50,'Complete the previous stage to unlock this battle.',37,ROYAL_UI.muted,{wrap:820,align:'center'}));
    root.add(royalButton(this,315,cy+331,414,102,'Battle objectives',()=>window.__gwLegacyUI.showLegacyObjectives(this,i),{name:'stage:objectives',size:36}));
    root.add(royalButton(this,765,cy+331,414,102,'Royal powers',()=>window.__gwLegacyUI.showAbilities(this),{name:'stage:powers',size:36}));
    root.add(royalButton(this,540,cy+450,864,94,'Back to campaign',()=>this.closeWavePicker(),{name:'stage:cancel'}));
  }
  closeWavePicker(){if(this.wavePicker){this.wavePicker.destroy();this.wavePicker=null;this.pickerStage=null;this.refreshPowerNotice=null;}}
  launchStage(i,wave=1,trial=false){
    // A key action can precede the first postupdate after a dialog closes.
    if(this.flushMapChanges?.()&&!trial)return;
    Save.refresh();
    if(!this.input.enabled||!royalWaveOptions(Save.data,i,PLAYTEST_UNLOCK).some(o=>o.wave===wave))return;
    if(!trial&&i===0&&this.refreshPowerNotice?.()){
      this.keyboardControls?.sync(true);return;
    }
    this.closeWavePicker();this.input.enabled=false;this.cameras.main.fadeOut(180,0,0,0);
    this.cameras.main.once('camerafadeoutcomplete',()=>this.scene.start('Game',{mode:'campaign',stage:i,startWave:wave,trial:trial&&!!Save.data.stars?.[i]}));
  }
  back(){if(this.legacyPanel){if(this.legacyPanel.dismissPicture)this.legacyPanel.dismissPicture();else this.legacyPanel.close();return;}if(this.wavePicker){this.closeWavePicker();return;}if(!this.input.enabled)return;this.input.enabled=false;this.cameras.main.fadeOut(150,0,0,0);this.cameras.main.once('camerafadeoutcomplete',()=>this.scene.start('Menu'));}
}

return MapScene;})(),Mr=(()=>{const Phaser=l.default,W=O,ARMORY=te,armoryCost=ne,OUTFITS=Et,heroKey=Dt,Save=Z,Sfx=Q,buzz=Jn,ensurePortrait=Qn,menuTier=er,rulerKey=tr,txt=$,button=or,iconButton=sr,drawBack=lr,goldPill=ur,layout=dr,roundBox=ar,bake=pr;
const STAGES=ee;
// Presentation-only menu layout and saved progression summary.
function dashboardLayout(height, top=0, bottom=0) {
  const available=Math.max(1,height-top-bottom);
  const unit=available/1680;
  return {unit, y:v=>top+v*unit, h:v=>v*unit};
}
function dashboardSummary(save) {
  const s=save||{}, stars=s.stars||{};
  const cleared=STAGES.reduce((n,_,i)=>n+(Number(stars[i])>0?1:0),0);
  const totalStars=STAGES.reduce((n,_,i)=>n+Math.min(3,Math.max(0,Math.floor(Number(stars[i])||0))),0);
  const next=STAGES.findIndex((_,i)=>!(Number(stars[i])>0));
  const role=s.ruler==='king'?'king':'queen';
  const rank=window.__gwLegacyUI.masteryProgress(s,role).rank;
  return {cleared,totalStars,total:STAGES.length,next:next<0?null:next,stageName:next<0?'All stages cleared':STAGES[next].name,role,rank,bestWave:Math.max(0,Math.floor(Number(s.bestWave)||0)),gold:Math.max(0,Math.floor(Number(s.gold)||0))};
}

// Navy-and-gold UI primitives; isolated from the battle HUD and upgrade cards.
const ROYAL_UI={bg:0x101b24,panel:0x1d303d,edge:0x607079,gold:0xd9bd80,cream:'#f3ead9',muted:'#b4c6cc',label:'#cfb984'};
function royalText(scene,x,y,value,size=36,color=ROYAL_UI.cream,opts={}){
  const t=scene.add.text(x,y,String(value),{fontFamily:opts.serif?'Georgia, "Times New Roman", serif':'"Trebuchet MS", Arial, sans-serif',fontSize:`${size}px`,fontStyle:opts.bold?'bold':'normal',color,align:opts.align||'left',wordWrap:opts.wrap?{width:opts.wrap}:undefined,lineSpacing:2}).setOrigin(opts.ox??.5,opts.oy??.5);
  if(opts.maxWidth&&t.width>opts.maxWidth)t.setScale(opts.maxWidth/t.width);
  return t;
}
function royalPanel(scene,x,y,w,h,opts={}){
  const g=scene.add.graphics();
  g.fillStyle(0x000000,.22).fillRoundedRect(x,y+5,w,h,18);
  g.fillStyle(opts.fill??ROYAL_UI.panel,opts.alpha??.98).fillRoundedRect(x,y,w,h,18);
  g.lineStyle(opts.selected?3:2,opts.selected?ROYAL_UI.gold:opts.edge??ROYAL_UI.edge,opts.selected?1:.65).strokeRoundedRect(x,y,w,h,18);
  return g;
}
function royalButton(scene,x,y,w,h,label,fn,opts={}){
  const c=scene.add.container(x,y),g=scene.add.graphics();let enabled=true,selected=!!opts.selected;
  const t=royalText(scene,0,0,label,opts.size??35,ROYAL_UI.cream,{bold:true,maxWidth:w-24});
  const paint=(hover=false)=>{g.clear();const gold=opts.primary||selected;g.fillStyle(!enabled?0x25323a:gold?(hover?0xf1d49a:ROYAL_UI.gold):hover?0x344956:ROYAL_UI.panel,1).fillRoundedRect(-w/2,-h/2,w,h,14);g.lineStyle(2,gold?0xe8ce98:ROYAL_UI.edge,enabled?.95:.4).strokeRoundedRect(-w/2,-h/2,w,h,14);t.setColor(!enabled?'#8b9ba1':gold?'#182730':ROYAL_UI.cream);};
  c.add([g,t]);c.label=t;c.setName(opts.name||'');c.setSize(w,h).setInteractive({useHandCursor:true});paint();
  c.setEnabled=v=>{enabled=!!v;paint();return c;};c.select=v=>{selected=!!v;paint();return c;};c.setLabel=v=>{t.setText(v).setScale(1);if(t.width>w-24)t.setScale((w-24)/t.width);return c;};
  c.on('pointerover',()=>paint(true));c.on('pointerout',()=>paint());
  const labelText=()=>typeof opts.accessibleLabel==='function'?opts.accessibleLabel(t.text):opts.accessibleLabel||(opts.name==='battle:pause'?'Pause battle':t.text);
  bindGameButton(scene,c,labelText,()=>{paint();Sfx.play('click');buzz('light');fn?.();},()=>enabled);return c;
}
function royalBackdrop(scene,H){
  scene.add.rectangle(0,0,W,H,ROYAL_UI.bg).setOrigin(0);
  if(scene.textures.exists('gw_painted_field'))gwCoverImage(scene,'gw_painted_field',W/2,H/2,W,H).setTint(0x506270).setAlpha(.37);
  const g=scene.add.graphics();for(let i=0;i<32;i++)g.fillStyle(0x0a1520,.56+.35*i/31).fillRect(0,H*i/32,W,H/32+1);
  g.lineStyle(2,0xcbb47d,.22).strokeRect(18,18,W-36,H-36);
}
function royalHeader(scene,M,title,subtitle,back){
  const {y,h}=M;
  royalButton(scene,93,y(67),94,h(82),'‹',back,{size:62,name:'nav:back'});
  royalText(scene,155,y(53),title,62,'#ecd39a',{serif:true,bold:true,ox:0,maxWidth:600});
  royalText(scene,157,y(108),subtitle,36,ROYAL_UI.muted,{ox:0,maxWidth:610});
  const wallet=scene.add.container(910,y(66));wallet.add(royalPanel(scene,-122,-h(36),244,h(72)));
  wallet.add(scene.add.image(-84,0,'coin').setDisplaySize(44,44));const label=royalText(scene,18,0,Save.data.gold,36,'#f1d499',{bold:true,maxWidth:155});wallet.add(label);
  wallet.set=v=>{label.setText(String(Math.floor(v))).setScale(1);if(label.width>155)label.setScale(155/label.width);};
  scene.add.graphics().lineStyle(2,0xc8ac72,.45).lineBetween(48,y(142),1032,y(142));return wallet;
}
function royalPhoto(scene,key,x,y,w,h,opts={}){
  if(!scene.textures.exists(key))return null;
  const im=scene.add.image(x,y,key);const sw=im.width,sh=im.height;
  // Crop the source to the card ratio, avoiding distortion.
  const ratio=w/h;let cw=sw,ch=sh;
  if(sw/sh>ratio)cw=sh*ratio;else ch=sw/ratio;
  im.setCrop((sw-cw)/2,(sh-ch)/2,cw,ch).setScale(w/cw,h/ch);
  // Phaser keeps the frame origin, so a centered crop remains centered.
  if(opts.tint)im.setTint(opts.tint);if(opts.mirror)im.setFlipX(true);if(opts.alpha!=null)im.setAlpha(opts.alpha);return im;
}


class ArmoryScene extends Phaser.Scene {
  constructor(){super('Armory');}
  init(data){this.tab=['wardrobe','castle'].includes(data?.tab)?data.tab:'upgrades';}
  create(){
    this.input.enabled=true;this.L=layout(this);this.M=dashboardLayout(this.L.H,this.L.top,this.L.bottom);const {y,h}=this.M;
    this.cameras.main.fadeIn(200,0,0,0);royalBackdrop(this,this.L.H);
    this.gold=royalHeader(this,this.M,'Royal Armory','BUILD YOUR KINGDOM',()=>this.back());
    this.tabBtns=['upgrades','wardrobe','castle'].map((t,i)=>royalButton(this,209+i*331,y(213),316,h(96),['Upgrades','Wardrobe','Castle'][i],()=>this.showTab(t),{name:'tab:'+t,size:38}));
    this.upView=this.add.container();this.wardView=this.add.container();this.castleView=this.add.container();
    this.upView.add(royalText(this,49,y(306),'PERMANENT UPGRADES',36,ROYAL_UI.label,{ox:0,bold:true}));
    this.upView.add(royalText(this,49,y(345),'Bonuses apply outside Crown Trials.',36,ROYAL_UI.muted,{ox:0}));
    this.rows=ARMORY.map((d,i)=>this.makeRow(d,i));
    this.upView.add(royalText(this,540,y(1630),'Ranks 7–10 cost more. Check your gear first.',36,ROYAL_UI.muted,{maxWidth:970}));
    this.showTab(this.tab);
    const sync=event=>{
      if(!this.input.enabled||event?.type==='storage'&&!Save.isStorageEvent(event))return;
      this.refresh();
    };
    accountViews.add(sync);
    window.addEventListener?.('storage',sync);
    window.addEventListener?.('focus',sync);
    this.events.once('shutdown',()=>{
      accountViews.delete(sync);
      window.removeEventListener?.('storage',sync);
      window.removeEventListener?.('focus',sync);
    });
    this.game.events.on('backbutton',this.back,this);this.events.once('shutdown',()=>this.game.events.off('backbutton',this.back,this));
  }
  showTab(t){
    this.tab=t;this.tabBtns.forEach((b,i)=>b.select(['upgrades','wardrobe','castle'][i]===t));
    this.upView.setVisible(t==='upgrades');this.wardView.setVisible(t==='wardrobe');this.castleView.setVisible(t==='castle');
    this.refresh();
  }
  makeRow(def,i){
    const {y,h}=this.M,hh=h(195),c=this.add.container(540,y(479+i*203)).setName('upgrade:'+def.id);
    c.add(royalPanel(this,-492,-hh/2,984,hh));
    c.add(royalPanel(this,-466,-hh*.34,116,hh*.68,{fill:0x12242d}));
    c.add(this.add.image(-408,0,gwUpgradeSymbol(this,def)).setDisplaySize(Math.min(96,hh*.55),Math.min(96,hh*.55)));
    c.add(royalText(this,-324,-hh*.339,def.name,43,ROYAL_UI.cream,{ox:0,serif:true,bold:true,maxWidth:520}));
    // Keep two full-size lines for the longest bonuses. Rank and pips share the footer.
    const bonus=def.desc.replace('if both types open','if both open');
    c.add(royalText(this,-324,0,bonus,37,ROYAL_UI.muted,{ox:0,maxWidth:540}));
    const rank=royalText(this,-324,hh*.34,'',36,ROYAL_UI.label,{ox:0,bold:true});c.add(rank);
    const pips=this.add.graphics();c.add(pips);
    const buy=royalButton(this,349,-hh*.075,236,h(90),'',()=>{if(this.tab==='upgrades')this.buy(def);},{primary:true,size:41,name:'buy:'+def.id,
      accessibleLabel:price=>price==='MAX'?def.name+' · Maximum rank':'Buy '+def.name+' for '+price+' gold'});c.add(buy);
    const note=royalText(this,349,hh*.275,'GOLD',36,ROYAL_UI.muted,{bold:true});c.add(note);
    this.upView.add(c);return {def,c,pips,buy,rank,note,h:hh};
  }
  refresh(){
    Save.refresh();
    this.gold.set(Save.data.gold);
    if(this.tab==='castle')return this.buildCastle();
    if(this.tab==='wardrobe')return this.loadWardrobe();
    for(const r of this.rows){
      const lvl=Save.level(r.def.id),max=r.def.max,hh=r.h;r.rank.setText(`LEVEL ${lvl} / ${max}`);r.pips.clear();
      const pw=Math.min(27,245/max-5);for(let i=0;i<max;i++)r.pips.fillStyle(i<lvl?ROYAL_UI.gold:0x344852,1).fillRoundedRect(-45+i*(pw+5),hh*.34-5,pw,Math.min(10,hh*.055),3);
      if(lvl>=max){r.buy.setLabel('MAX').setEnabled(false);r.note.setText('COMPLETE');}
      else{const cost=armoryCost(r.def,lvl);r.buy.setLabel(String(cost)).setEnabled(Save.data.gold>=cost);r.note.setText(Save.data.gold>=cost?'GOLD':'NEED '+(cost-Save.data.gold));}
    }
  }
  async buy(def){
    if(!this.input.enabled)return;
    const quoted=Save.level(def.id);
    const ok=await Save.transact(account=>{
      const level=account.armory[def.id]||0,cost=armoryCost(def,level);
      if(level!==quoted||level>=def.max||account.gold<cost)return false;
      account.gold-=cost;account.armory[def.id]=level+1;return true;
    });
    if(this.scene?.isActive?.()===false)return;
    if(ok){
      Sfx.play('buy');buzz('medium');
      const row=this.rows.find(r=>r.def===def);
      if(row&&this.tab==='upgrades')this.tweens.add({targets:row.c,scaleY:{from:1.035,to:1},duration:180});
    }
    this.refresh();
  }
  buildCastle(){
    const {y,h}=this.M,v=this.castleView;v.removeAll(true);this.gold.set(Save.data.gold);
    const lvl=Save.level('wall'),current=castleTier(lvl),def=ARMORY.find(a=>a.id==='wall'),next=CASTLE_LEVELS.find(c=>c.level>current),max=lvl>=def.max,cost=max?0:armoryCost(def,lvl);
    v.add(royalPanel(this,48,y(282),984,h(151),{selected:true}));
    v.add(royalText(this,78,y(316),'YOUR FORTIFICATION',36,ROYAL_UI.label,{ox:0,bold:true}));
    v.add(royalText(this,78,y(365),CASTLE_LEVELS[current-1].name,49,ROYAL_UI.cream,{ox:0,serif:true,bold:true,maxWidth:610}));
    v.add(royalText(this,1000,y(331),`+${15*lvl}% wall HP`,36,'#e6ca8d',{ox:1,bold:true}));
    v.add(royalText(this,1000,y(382),`Stone Walls ${lvl}/${def.max}`,36,ROYAL_UI.muted,{ox:1}));
    for(const c of CASTLE_LEVELS){
      const cy=y(557+(c.level-1)*239),hh=h(218),active=c.level===current,owned=c.level<=current;
      v.add(royalPanel(this,48,cy-hh/2,984,hh,{selected:active,fill:active?0x283d43:ROYAL_UI.panel}));
      const key=castleTextureKey(c.level);if(this.textures.exists(key)){
        const im=this.add.image(305,cy,key),s=Math.min(464/im.width,(hh-32)/im.height);im.setScale(s);v.add(im);
      }
      v.add(royalText(this,562,cy-hh*.29,`FORTIFICATION ${c.level}`,36,ROYAL_UI.label,{ox:0,bold:true}));
      v.add(royalText(this,562,cy-hh*.04,c.name,40,ROYAL_UI.cream,{ox:0,serif:true,bold:true,maxWidth:433}));
      v.add(royalText(this,562,cy+hh*.18,active?'CURRENT':owned?'UNLOCKED':`Needs Stone Walls ${c.points}`,36,active?'#e6cd92':ROYAL_UI.muted,{ox:0,bold:true,maxWidth:430}));
    }
    v.add(royalText(this,540,y(1435),next?`Next appearance at Stone Walls ${next.points}`:'All castle appearances unlocked',36,ROYAL_UI.muted,{maxWidth:960}));
    const b=royalButton(this,540,y(1525),984,h(108),max?'Stone Walls — MAX':`Upgrade Stone Walls  ·  ${cost} gold`,()=>this.buy(def),{primary:true,size:38,name:'buy:castle'});b.setEnabled(!max&&Save.data.gold>=cost);v.add(b);
    v.add(royalText(this,540,y(1627),max?'Maximum fortification reached.':`Next rank adds 15% wall HP${Save.data.gold<cost?' · '+(cost-Save.data.gold)+' more gold needed':''}`,36,ROYAL_UI.muted,{maxWidth:960}));
  }
  loadWardrobe(){
    const ruler=Save.data.ruler||'queen',request=this.wardRequest=(this.wardRequest||0)+1;
    return Promise.allSettled(OUTFITS.map(o=>ensurePortrait(this,heroKey(ruler,o.id,menuTier())))).then(()=>{if(this.tab==='wardrobe'&&this.scene.isActive()&&request===this.wardRequest)this.buildWardrobe();});
  }
  buildWardrobe(){
    const {y,h}=this.M,v=this.wardView;v.removeAll(true);this.gold.set(Save.data.gold);const ruler=Save.data.ruler||'queen';
    ['king','queen'].forEach((r,i)=>v.add(royalButton(this,291+i*498,y(329),480,h(86),r==='king'?'King':'Queen',()=>{if(r===Save.data.ruler)return;Save.data.ruler=r;Save.persist();this.loadWardrobe();},{selected:r===ruler,name:'wardrobe:'+r,size:38})));
    v.add(royalText(this,540,y(408),'Outfits do not affect combat stats.',36,ROYAL_UI.muted,{maxWidth:950}));
    const look={base:'Changes at\nstages 5 & 9',summer:'Sun and\nflowers',leather:'Night raid\nleathers',ball:'Silk and\ngold',battle:'Gilded\nplate'};
    OUTFITS.forEach((o,i)=>{
      const x=i===4?540:291+(i%2)*498,cy=y(625+Math.floor(i/2)*383),cw=480,ch=h(358),owned=Save.data.owned.includes(o.id),equipped=(Save.data.outfit||'base')===o.id;
      const c=this.add.container(x,cy).setName('outfit:'+o.id);v.add(c);c.add(royalPanel(this,-cw/2,-ch/2,cw,ch,{selected:equipped}));
      c.add(royalText(this,0,-ch*.36,o.name,38,ROYAL_UI.cream,{serif:true,bold:true,maxWidth:cw-34}));
      const key=heroKey(ruler,o.id,menuTier()),pk=this.textures.exists('pt_'+key)?'pt_'+key:key;
      if(this.textures.exists(pk)){const im=this.add.image(-109,ch*.28,pk).setOrigin(.5,1);im.setScale(Math.min(190/im.width,ch*.59/im.height));c.add(im);}
      else c.add(royalText(this,-109,0,'Preview unavailable',36,ROYAL_UI.muted,{wrap:174,align:'center'}));
      c.add(royalText(this,106,-ch*.14,look[o.id]||o.desc,36,ROYAL_UI.muted,{align:'center',maxWidth:225}));
      c.add(royalText(this,110,ch*.085,equipped?'EQUIPPED':owned?'OWNED':'LOCKED',36,equipped?'#e3c887':ROYAL_UI.muted,{bold:true}));
      const b=royalButton(this,106,ch*.30,216,h(77),equipped?'Wearing':owned?'Wear':`${o.cost} gold`,()=>owned?this.equip(o):this.buyOutfit(o),{primary:!equipped,size:36,name:'outfit-action:'+o.id,accessibleLabel:equipped?'Wearing '+o.name:owned?'Wear '+o.name:`Buy ${o.name} for ${o.cost} gold`});b.setEnabled(!equipped&&(owned||Save.data.gold>=o.cost));c.add(b);
    });
    v.add(royalText(this,540,y(1628),'Purchased outfits remain yours for both rulers.',36,ROYAL_UI.muted));
  }
  async changeOutfit(o,purchase){
    const ok=await Save.transact(account=>{
      if(purchase&&!account.owned.includes(o.id)){
        if(account.gold<o.cost)return false;
        account.gold-=o.cost;account.owned.push(o.id);
      }
      if(!account.owned.includes(o.id))return false;
      account.outfit=o.id;return true;
    });
    if(this.scene?.isActive?.()===false)return;
    if(ok){Sfx.play(purchase?'buy':'pick');buzz(purchase?'medium':'light');ensurePortrait(this,rulerKey());}
    // The save lock may have yielded while the player opened another tab.
    this.refresh();
  }
  equip(o){return this.changeOutfit(o,false);}
  buyOutfit(o){return this.changeOutfit(o,true);}
  back(){if(!this.input.enabled)return;this.input.enabled=false;this.cameras.main.fadeOut(150,0,0,0);this.cameras.main.once('camerafadeoutcomplete',()=>this.scene.start('Menu'));}
}

return ArmoryScene;})(),Nr=[215,O-215,385,O-385],Pr={x:330,y:0},Fr=(()=>{
const Phaser = l.default, W = O, HERO = k, WALL_HP = 420, ENDLESS_GOLD = A, ENEMIES = j, PRIORITY = P, FOE_INFO = N, stopDistance = M, CARDS = z, FEAST = B, STAGES = ee,
bombEvery = V, xpForLevel = re, legacyBuildWave = oe, outfitTier = F, seduction = I, charmSeconds = L, songSlowEach = R,
Save = Z, Sfx = Q, buzz = Jn, ensurePortrait = Qn, portraitScale = $n, heroKey = Dt, animFor = Tr, animTex = wr,
txt = $, button = or, iconButton = sr, drawPause = cr, goldPill = ur, layout = dr, drawField = fr, drawWall = mr,
roundBox = ar, shade = ir, bake = pr;
// Small, engine-independent primitives for responsive combat.
const damp = (from, to, response, dt) => to + (from - to) * Math.exp(-response * dt);
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

function moveHero(x, velocity, target, dt, min, max) {
  target = clamp(target, min, max);
  const error = target - x;
  const wanted = clamp(error * 22, -2800, 2800);
  let v = damp(velocity, wanted, 30, dt);
  let next = clamp(x + v * dt, min, max);
  if (Math.abs(error) < 0.6 || (target - next) * error <= 0) { next = target; v = 0; }
  return { x: next, v };
}

// First intersection on a closed line segment with a circular hit region.
function segmentHit(x0, y0, x1, y1, cx, cy, radius) {
  const dx = x1 - x0, dy = y1 - y0, fx = x0 - cx, fy = y0 - cy;
  const a = dx * dx + dy * dy, c = fx * fx + fy * fy - radius * radius;
  if (c <= 0) return 0;
  if (a <= 1e-10) return null;
  const b = 2 * (fx * dx + fy * dy), disc = b * b - 4 * a * c;
  if (disc < 0) return null;
  const t = (-b - Math.sqrt(disc)) / (2 * a);
  return t >= 0 && t <= 1 ? t : null;
}

// Gentle lateral steering rather than solid collisions: keep lanes readable,
// don't block enemy arrival or change attack range. Use a bounded spatial grid.
function separateCrowd(enemies, dt, min, max) {
  const cells = new Map(), size = 180;
  const live = enemies.filter(e => !e.dead && e.type !== 'bat' && e.y >= -30 && e.state !== 'flee' && e.state !== 'retreat');
  for (const e of live) {
    e.crowdForce = 0;
    const k = `${Math.floor(e.x / size)},${Math.floor(e.y / size)}`;
    if (!cells.has(k)) cells.set(k, []);
    cells.get(k).push(e);
  }
  for (const e of live) {
    const gx = Math.floor(e.x / size), gy = Math.floor(e.y / size);
    for (let ox = -1; ox <= 1; ox++) for (let oy = -1; oy <= 1; oy++) {
      for (const o of cells.get(`${gx+ox},${gy+oy}`) || []) {
        if (o === e) continue;
        const range = Math.min(145, (e.def.r + o.def.r) * 1.35), dx = e.x - o.x, dy = Math.abs(e.y - o.y);
        if (dy >= range * 0.85 || Math.abs(dx) >= range) continue;
        const sign = Math.abs(dx) > 0.1 ? Math.sign(dx) : Math.sign(e.phase - o.phase) || 1;
        e.crowdForce += sign * (1 - Math.abs(dx) / range) * (1 - dy / (range * 0.85)) * 95;
      }
    }
    const offset = clamp((e.crowdX || 0) + clamp(e.crowdForce, -180, 180) * dt, -150, 150);
    const relaxed = Math.abs(e.crowdForce) < 2 ? damp(offset, 0, 0.6, dt) : offset;
    e.crowdX = clamp(relaxed, min - e.driftX, max - e.driftX);
  }
}


// Signed lip offsets from the feet of the Succubus. The stream may still
// be fading during her recovery, first steps, or the next tail wind-up.
const DRAIN_LIPS=[
  [1,346],[0,343],[0,343],[1,346],[0,348],[0,344],[-1,344],[-2,344],[-2,346],[-1,347],[0,348],[1,346],
  [13,356],[35,359],[31,323],[-57,270],[20,325],[0,286],[30,327],[1,297],[15,308],[19,283],[9,301],[11,351],
  [6,346],[7,350],[9,339],[9,346],[8,336],[9,332],[19,306],[12,331],[14,349],[14,359],[13,372],[7,355]
];
// Fixed-width firing lanes, independent of distance. Units are world pixels
// on the 1080-wide battlefield; both rulers use the same progression.
const FIRING_LANES = Object.freeze([
  Object.freeze({ hero: 72, ally: 42 }),
  Object.freeze({ hero: 120, ally: 68 }),
  Object.freeze({ hero: 180, ally: 105 })
]);
function firingHalfWidth(tier = 1, ally = false) {
  return FIRING_LANES[clamp(Math.floor(tier || 1) - 1, 0, 2)][ally ? 'ally' : 'hero'];
}
function firingLane(x, tier = 1, ally = false) {
  const half = firingHalfWidth(tier, ally);
  return { left: x - half, right: x + half };
}
const inFiringLane = (x, lane) => x >= lane.left && x <= lane.right;

// A body is targetable as soon as its combat hit region touches the lane.
// Do not expand the lane itself: arrow travel still clips at its original edges.
function bodyOverlapsLane(enemy, lane) {
  const r = enemy.def.r;
  return enemy.x + r >= lane.left && enemy.x - r <= lane.right;
}
// Aim at the nearest reachable part of the body, not an off-lane center.
// One pixel of inset leaves room for floating-point error at the boundary.
function laneAimX(x, lane) {
  return lane ? clamp(x, lane.left + 1, lane.right - 1) : x;
}

// Only clip the part of a projectile step that exits its original lane.
// Preserve collisions before the boundary, even during a frame drop.
function laneStepFraction(x0, x1, lane) {
  if (!lane) return 1;
  if (!inFiringLane(x0, lane)) return 0;
  if (x1 < lane.left) return (lane.left - x0) / (x1 - x0);
  if (x1 > lane.right) return (lane.right - x0) / (x1 - x0);
  return 1;
}

// The opener deliberately teaches positioning instead of rewarding camping.
// Subsequent spawns retain the existing random distribution.
function openingLaneX(index, rnd = Math.random) {
  const slots = [260, 820, 540];
  return index >= 0 && index < slots.length ? slots[index] + (rnd() - .5) * 56 : null;
}

// Living battlefield art and procedural secondary movement. All art is generated locally.
const BARRAGE = Object.freeze({ start: 35, perSecond: 2.5, perKill: 8, halfWidth: 235, pulses: 3, interval: .22, damage: .95 });
const chargeBarrage = (charge, delta) => Math.min(100, Math.max(0, charge + delta));
const barrageTargets = (enemies, x, wallTop) => enemies.filter(e => !e.dead && e.y >= 25 && e.y <= wallTop + 28 && Math.abs(e.x - x) <= BARRAGE.halfWidth + e.def.r * .35);

// Both the trial rehearsal and the fight sample the ruler's position before
// advancing the wing animation on the same 60 Hz tick.
const DRAIN = Object.freeze({ radius:235, hold:.75, firstSwoop:.5, takeoff:.21, landing:.77, end:.84 });
function advanceSwoop(e,dt,canStart){
  if(e.swoopAge!=null){
    e.swoopAge+=dt;
    e.airborne=e.swoopAge>=DRAIN.takeoff&&e.swoopAge<DRAIN.landing;
    if(e.swoopAge>=DRAIN.end)e.swoopAge=null;
  }else if(canStart){
    e.swoopT=(e.swoopT??3)-dt;
    if(e.swoopT<=0){
      e.swoopT=e.def.swoop.cd;
      e.swoopAge=0;
      return true;
    }
  }
  return false;
}
function swoopFrame(e,A){
  const wing=A.bossClips.c.frames,k=wing.length/12;
  const i=Math.floor(e.swoopAge/(A.step||.07));
  return wing[e.airborne?clamp(i,3*k,11*k-1):e.swoopAge<DRAIN.takeoff?Math.min(i,3*k-1):clamp(i,11*k,wing.length-1)];
}
function counterPaused(e){
  return e.swoopAge!=null||e.airborne||e.evoStagger>0||e.bossLockT>0;
}
function tickDrainHold(q,e,x,dt){
  q.holdPaused=counterPaused(e);
  q.outside=x!=null&&Math.abs(x-e.x)>DRAIN.radius;
  if(!q.outside)q.breakAge=0;
  else if(!q.holdPaused)q.breakAge=Math.min(DRAIN.hold,(q.breakAge||0)+dt);
  return !q.holdPaused&&q.breakAge>=DRAIN.hold&&e.swoopT>1;
}
function drainCue(q){
  if(q.holdPaused)return q.outside?'Bar paused · stay outside':'Bar paused · leave pink lane';
  return q.outside?'Stay outside · breaking drain':'Drain · leave pink lane';
}
const DRAIN_CLEAR='Drain broken! Return and fire.';

function rng(seed) {
  let n = 2166136261;
  for (const c of String(seed)) n = Math.imul(n ^ c.charCodeAt(0), 16777619);
  return () => { n += 0x6D2B79F5; let t = Math.imul(n ^ n >>> 15, 1 | n); t ^= t + Math.imul(t ^ t >>> 7, 61 | t); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
function ellipse(c,x,y,rx,ry,fill) { c.fillStyle=fill; c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill(); }
function grad(c,x,y,r,inside,outside) { const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,inside);g.addColorStop(1,outside);return g; }
function pathRoad(c,W,top,extra=0) {
  const center=y=>W/2+Math.sin(y/270)*55*(1-y/(top+160));
  const half=y=>130+Math.max(0,y)/top*37+extra;
  c.beginPath();for(let y=-30;y<top+150;y+=12){const x=center(y)-half(y);if(y===-30)c.moveTo(x,y);else c.lineTo(x,y);}
  for(let y=top+144;y>=-30;y-=12)c.lineTo(center(y)+half(y),y);c.closePath();
}
function newCanvas(scene,key,w,h) {
  if(scene.textures.exists(key))scene.textures.remove(key);
  const surface=scene.textures.createCanvas(key,w,h),ctx=surface?.getContext();
  if(!ctx||ctx.isContextLost?.())throw Error('Drawing surface unavailable');
  return surface;
}

// Battlefield artwork follows the existing wall and lane geometry.
const PAINTED_WALL_HEIGHT = 270;
function paintedEnvironmentReady(scene) {
  return ['gw_painted_field','gw_painted_wall','gw_painted_court'].every(k=>scene.textures.exists(k));
}
// Uninterrupted strips of walkable floor in the original 1080 × 2340 paintings.
// The exact same crop is used by the cached Canvas field and the sprite fallback.
// Width covers the entire screen, including sprites centred on x=70 and x=1010.
// Coordinates are in the painting, not the collision or projected field space.
function battlefieldFloorCrop(stage,source,W,height){
  const room=stage===13?[276,445,528]:stage===14?[285,435,510]:stage===15?[283,438,492]:null;
  const k=source.width/1080;
  if(!room)return {x:0,y:0,w:source.width,h:height*source.width/W,scale:W/source.width};
  const [left,y,width]=room;
  // For extra tall fields zoom in uniformly rather than leaving the inspected
  // rectangle. Also handles the one-third-size paintings during a low-memory retry.
  const w=Math.min(width,1100*W/height);
  return {x:(left+(width-w)/2)*k,y:y*k,w:w*k,h:height*w*k/W,scale:W/(w*k)};
}
// Fixed floor inlays, confined to 20 design pixels on either side. They
// identify the room even on a bezel-free screen without furniture in a lane.
// All gradients and ornament are baked once, below the units and shadows.
function drawRoomInlay(c,stage,W,head,base) {
  const garden=stage===13,bath=stage===14;
  const band=garden?'#5d6442':bath?'#1c586d':'#4d2415';
  const light=garden?'rgba(246,170,162,.15)':bath?'rgba(148,246,250,.23)':'rgba(255,165,51,.23)';
  for(const side of [0,1]){
    c.save();if(side){c.translate(W,0);c.scale(-1,1);}
    const h=base-head;
    for(const y of [.24,.71]){
      const mid=head+h*(y+side*.09),r=W*.38;
      c.fillStyle=grad(c,-24,mid,r,light,'rgba(0,0,0,0)');
      c.fillRect(0,head,r,h);
    }
    c.beginPath();c.rect(0,head,20,h);c.clip();
    c.fillStyle=band;c.fillRect(0,head,19,h);
    c.fillStyle='rgba(18,12,16,.65)';c.fillRect(17,head,3,h);
    c.fillStyle='rgba(241,194,108,.78)';c.fillRect(15,head,2,h);
    for(let y=head+19;y<base;y+=garden?44:bath?32:120){
      if(garden){
        for(let j=0;j<5;j++){
          const a=j*1.257;
          ellipse(c,6+Math.sin(a)*5,y+Math.cos(a)*5,3.6,4.8,'#d1786a');
        }
        ellipse(c,6,y,3,3,'#fed190');
        ellipse(c,4,y+21,3,8,'#8b9458');
      }else if(bath){
        c.fillStyle='#78b6bb';c.strokeStyle='#d9b777';c.lineWidth=1.8;
        c.beginPath();c.moveTo(6,y-12);c.lineTo(13,y);c.lineTo(6,y+12);c.lineTo(-1,y);c.closePath();c.fill();c.stroke();
      }else{
        ellipse(c,6,y,6,6,'#180e0b');ellipse(c,6,y,4,4,'#a07948');ellipse(c,5,y-2,2,1,'#fcd690');
      }
    }
    c.restore();
  }
}
function fallbackField(scene,W,H,top,stage) {
  const field=scene.add.container(0,0).setDepth(0);
  const ground=battlefieldTexture(scene,stage), config=battlefieldFor(stage);
  if(scene.textures.exists(ground)){
    const source=scene.textures.get(ground).getSourceImage();
    let image;
    if(gwFullCanvasArt(source)){
      const crop=battlefieldFloorCrop(stage,source,W,top+26);
      image=scene.add.image(-crop.x*crop.scale,-crop.y*crop.scale,ground).setOrigin(0)
        .setCrop(crop.x,crop.y,crop.w,crop.h).setScale(crop.scale).setFlipX(!!config.mirror);
    }else image=gwCoverImage(scene,ground,W/2,(top+26)/2,W,top+26).setFlipX(!!config.mirror);
    if(config.grade)image.setTint(Phaser.Display.Color.GetColor(...config.grade.map(n=>Math.round(n*255))));
    field.add(image);
  }else field.add(scene.add.rectangle(0,0,W,top+26,0x53714d).setOrigin(0));
  const courtTop=top+PAINTED_WALL_HEIGHT;
  const court=scene.textures.exists('gw_painted_court')
    ?gwCoverImage(scene,'gw_painted_court',W/2,(courtTop+H)/2,W,Math.max(1,H-courtTop))
    :scene.add.rectangle(0,top+26,W,Math.max(1,H-top-26),0x34483c);
  field.add(scene.textures.exists('gw_painted_court') ? court : court.setOrigin(0));
  return field;
}
function paintedField(scene,W,H,top,stage) {
  const tex=newCanvas(scene,'gw2:field',W,H),c=tex.getContext();
  const config=battlefieldFor(stage);
  const sourceKey=battlefieldTexture(scene,stage);
  const ground=scene.textures.get(sourceKey).getSourceImage();
  const court=scene.textures.get('gw_painted_court').getSourceImage();
  // Map the source terrain edge to wallTop, not to the device height.
  c.fillStyle='#635d50';c.fillRect(0,0,W,H);
  c.save();
  if(config.mirror){c.translate(W,0);c.scale(-1,1);}
  if(gwFullCanvasArt(ground)){
    const view=battlefieldFloorCrop(stage,ground,W,top+26);
    c.drawImage(ground,view.x,view.y,view.w,view.h,0,0,W,top+26);
    if(stage>=13&&stage<=15){
      // Retain the room's entrance above the field in the safe-area header.
      // All positions at or below projected world y=0 see only open floor.
      const head=Math.max(0,Math.floor(scene.L?.top||0));
      if(head>0)c.drawImage(ground,0,0,ground.width,head*ground.width/W,0,0,W,head);
      const accent=stage===13?'42,42,28':stage===14?'18,52,68':'43,16,12';
      const shade=c.createLinearGradient(0,0,W,0);
      for(const [x,a] of [[0,.35],[.07,.17],[.30,0],[.7,0],[.93,.17],[1,.35]])shade.addColorStop(x,'rgba('+accent+','+a+')');
      c.fillStyle=shade;c.fillRect(0,0,W,top+26);
      drawRoomInlay(c,stage,W,head,top+26);
      if(head>0){
        const threshold=c.createLinearGradient(0,head-66,0,head+86);
        threshold.addColorStop(0,'rgba(10,17,23,0)');threshold.addColorStop(.43,'rgba(10,17,23,.95)');threshold.addColorStop(1,'rgba(10,17,23,0)');
        c.fillStyle=threshold;c.fillRect(0,head-66,W,152);
      }
    }
  }
  else gwDrawCover(c, ground, 0, 0, W, top + 26);
  c.restore();
  const grade=config.grade;
  if(grade){
    c.save();c.globalCompositeOperation='multiply';
    c.fillStyle=`rgb(${grade.map(v=>Math.round(v*255)).join(',')})`;c.fillRect(0,0,W,top+25);c.restore();
  }
  gwDrawCover(c, court, 0, top+PAINTED_WALL_HEIGHT, W, H-top-PAINTED_WALL_HEIGHT);
  // A slight courtyard shade keeps the active ability and health HUD easy to read.
  const shade=c.createLinearGradient(0,top+PAINTED_WALL_HEIGHT,0,H);shade.addColorStop(0,'rgba(20,26,20,0)');shade.addColorStop(1,'rgba(15,26,23,.38)');
  c.fillStyle=shade;c.fillRect(0,top+PAINTED_WALL_HEIGHT,W,H-top-PAINTED_WALL_HEIGHT);
  tex.refresh();
  // The composed canvas is now the authoritative field. Keep the tiny menu
  // preview, and free the full decoded source once copied.
  if(sourceKey.endsWith('_full'))scene.textures.remove(sourceKey);
  return scene.add.image(0,0,tex.key).setOrigin(0).setDepth(0);
}
function paintedWall(scene,W,top) {
  const wall=scene.add.image(0,top,'gw_painted_wall').setOrigin(0).setDisplaySize(W,PAINTED_WALL_HEIGHT).setDepth(30);
  return {wall,banners:[],painted:true};
}

// Battlefield artwork follows the existing wall and lane geometry.
function livingField(scene,W,H,top,stage=0) {
  try{
    if(paintedEnvironmentReady(scene))return paintedField(scene,W,H,top,stage);
    // A missing shared wall or courtyard should not reintroduce trees in the flanks.
    if(stage>=13&&stage<=15)return fallbackField(scene,W,H,top,stage);
    return proceduralField(scene,W,H,top,stage);
  }catch{
    if(scene.textures.exists('gw2:field'))scene.textures.remove('gw2:field');
    return fallbackField(scene,W,H,top,stage);
  }
}
function proceduralField(scene,W,H,top,stage) {
  const tex=newCanvas(scene,'gw2:field',W,H), c=tex.getContext(), r=rng('land'+stage);
  const palettes=[['#36523b','#738952','#577544','#354d36','#bda47b','#8f7755'],['#344e45','#76956a','#557e59','#304d45','#b5aa88','#827d66'],['#514d31','#a5995f','#7c784b','#524b31','#c9ab76','#96724c'],['#403f39','#7e7967','#5c6657','#3c4b42','#b5a08a','#82705e'],['#293e42','#718d82','#4e716c','#30484a','#aaa999','#6b7775'],['#435d69','#b8c4c3','#899fa3','#4d666c','#c6c9bf','#929d98']];
  const pi=stage===0?0:stage===1?1:stage===2?2:stage===3||stage===8?3:stage===5||stage===7?4:stage>=10?5:0;
  const [dark,light,mid,edge,road,roadEdge]=palettes[pi];
  const ground=c.createLinearGradient(0,0,W,H);ground.addColorStop(0,dark);ground.addColorStop(.44,mid);ground.addColorStop(1,light);c.fillStyle=ground;c.fillRect(0,0,W,H);
  for(let i=0;i<160;i++){const x=r()*W,y=r()*H,rad=60+r()*180;c.fillStyle=grad(c,x,y,rad,i%2?'rgba(235,219,159,.085)':'rgba(12,32,24,.12)','rgba(0,0,0,0)');c.fillRect(x-rad,y-rad,2*rad,2*rad);}
  // Fine grass, moss and leaf litter, baked once rather than animated at frame rate.
  for(let i=0;i<4200;i++){const x=r()*W,y=r()*H; c.fillStyle=i%3?'rgba(217,224,158,.10)':'rgba(13,35,24,.15)';c.fillRect(x,y,1+r()*3,1+r()*7);}
  pathRoad(c,W,top,23); c.fillStyle='rgba(31,49,30,.24)';c.fill();
  pathRoad(c,W,top,10);c.fillStyle=roadEdge;c.fill();pathRoad(c,W,top,0);
  const rg=c.createLinearGradient(W*.3,0,W*.7,top);rg.addColorStop(0,roadEdge);rg.addColorStop(.35,road);rg.addColorStop(.8,road);rg.addColorStop(1,'#b9a27f');c.fillStyle=rg;c.fill();
  c.save();c.clip();for(let i=0;i<2600;i++){const x=W*.25+r()*W*.5,y=r()*(top+100);c.fillStyle=i%4?'rgba(79,52,33,.10)':'rgba(255,241,211,.18)';c.fillRect(x,y,1+r()*6,1+r()*3);}
  for(let i=0;i<55;i++){let y=r()*top,x=W/2+Math.sin(y/270)*55*(1-y/(top+160))+(r()-.5)*240;ellipse(c,x,y,2+r()*7,1+r()*3,'rgba(82,60,41,.18)');}c.restore();
  // Two wheel tracks and irregular grassy verge; no extra hitboxes.
  for(const side of [-1,1]){c.strokeStyle='rgba(98,75,48,.16)';c.lineWidth=14;c.beginPath();for(let y=0;y<top+70;y+=20){const x=W/2+Math.sin(y/270)*55*(1-y/(top+160))+side*64;if(y===0)c.moveTo(x,y);else c.lineTo(x,y);}c.stroke();}
  for(let i=0;i<430;i++){const y=r()*top,center=W/2+Math.sin(y/270)*55*(1-y/(top+160)),half=130+y/top*37,x=r()*W;if(Math.abs(x-center)<half+6)continue;const len=4+r()*10;c.strokeStyle=i%3===0?'rgba(220,221,153,.3)':'rgba(32,66,42,.36)';c.lineWidth=1.8;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x-2,y-len*.55,x+(r()-.5)*11,y-len);c.stroke();if(i%21===0)ellipse(c,x+4,y-len,2.7,2.1,'rgba(236,214,150,.68)');}
  // Soft, layered tree silhouettes at the margins. All shadows share a light direction.
  const tree=(x,y,s,pine)=>{ellipse(c,x+35*s,y+14*s,100*s,30*s,'rgba(13,32,25,.26)');c.fillStyle='#584a39';c.fillRect(x-10*s,y-81*s,20*s,85*s);if(pine){for(let j=0;j<4;j++){let cy=y-50*s-j*37*s,rx=(82-j*14)*s;c.fillStyle=j%2?mid:edge;c.beginPath();c.moveTo(x,cy-100*s);c.quadraticCurveTo(x+rx*.45,cy-25*s,x+rx,cy);c.quadraticCurveTo(x,cy+16*s,x-rx,cy);c.quadraticCurveTo(x-rx*.5,cy-25*s,x,cy-100*s);c.fill();c.strokeStyle='rgba(215,230,175,.14)';c.lineWidth=3*s;c.beginPath();c.moveTo(x,cy-96*s);c.quadraticCurveTo(x-rx*.45,cy-25*s,x-rx*.9,cy-4*s);c.stroke();}}else{for(let j=0;j<15;j++){let a=r()*Math.PI*2,rad=r()*64*s,xx=x+Math.cos(a)*rad,yy=y-104*s+Math.sin(a)*rad*.8,rr=(38+r()*34)*s;let g=grad(c,xx-rr*.32,yy-rr*.36,rr*1.25,light,edge);ellipse(c,xx,yy,rr,rr*.84,g);}for(let j=0;j<65;j++){let xx=x+(r()-.5)*140*s,yy=y-107*s+(r()-.5)*96*s;ellipse(c,xx,yy,(1+r()*4)*s,(1+r()*2)*s,'rgba(225,235,178,.12)');}}};
  for(let y=85;y<top-40;y+=190+r()*85){tree(10+r()*105,y,.72+r()*.28,r()<.42);tree(W-10-r()*95,y+50,.68+r()*.30,r()<.55);}
  for(let i=0;i<24;i++){const y=80+r()*(top-150),x=(r()<.5?1:-1)*(200+r()*200)+W/2,s=.6+r()*.75;ellipse(c,x+12,y+6,23*s,9*s,'rgba(16,34,24,.25)');ellipse(c,x,y,21*s,13*s,grad(c,x-7*s,y-5*s,25*s,'#c0bba1','#666d60'));}
  // A shaded courtyard behind the wall replaces the toy-house strip, leaving room for controls.
  let court=c.createLinearGradient(0,top+170,0,H);court.addColorStop(0,'#45574a');court.addColorStop(1,'#21372e');c.fillStyle=court;c.fillRect(0,top+200,W,H-top-200);
  c.fillStyle='rgba(203,192,156,.18)';c.fillRect(W/2-99,top+200,198,H-top-200);
  for(let i=0;i<10;i++) {let y=top+220+i*38;c.strokeStyle='rgba(15,29,22,.24)';c.lineWidth=2;c.beginPath();c.moveTo(W/2-99,y);c.lineTo(W/2+99,y);c.stroke();}
  // Soft vignette, not a high-contrast overlay over enemy sprites.
  const vg=c.createLinearGradient(0,0,W,0);vg.addColorStop(0,'rgba(12,25,20,.32)');vg.addColorStop(.2,'rgba(12,25,20,0)');vg.addColorStop(.8,'rgba(12,25,20,0)');vg.addColorStop(1,'rgba(12,25,20,.32)');c.fillStyle=vg;c.fillRect(0,0,W,H);tex.refresh();
  return scene.add.image(0,0,tex.key).setOrigin(0).setDepth(0);
}

function livingWall(scene,W,top) {
  if(scene.textures.exists('gw_painted_wall'))return paintedWall(scene,W,top);
  try{return proceduralWall(scene,W,top);}
  catch{
    if(scene.textures.exists('gw2:wall'))scene.textures.remove('gw2:wall');
    const wall=scene.add.image(0,top-1,'__WHITE').setOrigin(0).setDisplaySize(W,236).setTint(0x697368).setDepth(30);
    return {wall,banners:[]};
  }
}
function proceduralWall(scene,W,top) {
  const tex=newCanvas(scene,'gw2:wall',W,236), c=tex.getContext(),r=rng('bastion');
  c.fillStyle='rgba(12,25,22,.24)';c.fillRect(0,22,W,214);
  const wall=c.createLinearGradient(0,12,0,220);wall.addColorStop(0,'#c3c5b9');wall.addColorStop(.37,'#9caa9e');wall.addColorStop(1,'#53665e');c.fillStyle=wall;c.fillRect(0,20,W,201);
  // Battlement walkway and warm highlights on individually shaded stones.
  c.fillStyle='#64766c';c.fillRect(0,25,W,22);c.fillStyle='#c7c6ae';c.fillRect(0,47,W,56);c.fillStyle='#b0b49f';c.fillRect(0,99,W,13);
  for(let x=-20;x<W;x+=95){c.fillStyle='rgba(66,83,72,.20)';c.fillRect(x,48,2,53);}
  for(let row=0;row<4;row++){for(let x=-60-(row%2)*50;x<W;x+=93){const y=115+row*27,lum=110+Math.floor(r()*31)-row*6;c.fillStyle=`rgb(${lum-2},${lum+8},${lum+2})`;c.fillRect(x+2,y+2,89,23);c.fillStyle='rgba(241,237,210,.16)';c.fillRect(x+3,y+2,87,2);c.fillStyle='rgba(24,39,34,.32)';c.fillRect(x+2,y+24,89,2);}}
  for(let x=0;x<W;x+=88){let g=c.createLinearGradient(x,0,x,48);g.addColorStop(0,'#d1d1bc');g.addColorStop(1,'#87968b');c.fillStyle=g;c.fillRect(x+3,4,55,41);c.fillStyle='#58685e';c.fillRect(x+3,43,55,5);c.fillStyle='rgba(246,238,211,.4)';c.fillRect(x+4,4,54,3);}
  for(let i=0;i<800;i++){c.fillStyle=i%2?'rgba(23,42,33,.10)':'rgba(249,244,212,.11)';c.fillRect(r()*W,45+r()*176,1+r()*4,1+r()*2);}
  // Gate arch is integrated into the stonework, with recessed dark oak.
  const x=W/2;c.beginPath();c.moveTo(x-92,221);c.lineTo(x-92,180);c.bezierCurveTo(x-92,91,x+92,91,x+92,180);c.lineTo(x+92,221);c.closePath();c.fillStyle='#59625a';c.fill();c.strokeStyle='#b0b7a4';c.lineWidth=8;c.stroke();
  c.beginPath();c.moveTo(x-70,222);c.lineTo(x-70,179);c.bezierCurveTo(x-70,110,x+70,110,x+70,179);c.lineTo(x+70,222);c.closePath();c.save();c.clip();let wood=c.createLinearGradient(x-70,0,x+70,0);wood.addColorStop(0,'#533d2d');wood.addColorStop(.5,'#816347');wood.addColorStop(1,'#493b2e');c.fillStyle=wood;c.fillRect(x-70,112,140,111);for(let k=-60;k<=60;k+=20){c.fillStyle='rgba(21,27,23,.36)';c.fillRect(x+k,112,2,112);}c.fillStyle='#4c5953';c.fillRect(x-70,183,140,8);c.fillRect(x-2,129,4,95);c.restore();tex.refresh();
  const wallImage=scene.add.image(0,top-1,tex.key).setOrigin(0).setDepth(30);
  const banners=[145,W-145].map(x=>{const b=scene.add.image(x,top+25,'banner').setOrigin(.15,1).setDepth(29).setScale(.85);scene.tweens.add({targets:b,scaleX:{from:.85,to:.75},duration:1050+x%250,yoyo:true,repeat:-1,ease:'Sine.inOut'});return b;});
  return {wall:wallImage,banners};
}

// Subtle lower-body deformation of the original painted Queen shooting sheet. It preserves
// upper-body aiming/release frames and makes a six-phase procedural shuffle, not hand-drawn poses.
function buildQueenStride(scene, A, textureKey) {
  if(!A || A.fw!==200 || A.fh!==308 || !textureKey.includes('hero_queen_shoot'))return null;
  const key='gw2:queen-stride';if(scene.textures.exists(key))return key;
  try{
    const src=scene.textures.get(textureKey).getSourceImage(), fw=A.fw,fh=A.fh;
    const tex=scene.textures.createCanvas(key,fw*6,fh*6),c=tex.getContext();
    const work=document.createElement('canvas');work.width=fw;work.height=fh;const wc=work.getContext('2d',{willReadFrequently:true});
    for(let f=0;f<6;f++){wc.clearRect(0,0,fw,fh);wc.drawImage(src,f*fw,0,fw,fh,0,0,fw,fh);const original=wc.getImageData(0,0,fw,fh).data;
      for(let p=0;p<6;p++){const phase=Math.sin(p*Math.PI/3),phase2=Math.cos(p*Math.PI/3),img=wc.createImageData(fw,fh),out=img.data;
        for(let y=0;y<fh;y++)for(let x=0;x<fw;x++){let w=Math.max(0,Math.min(1,(y-154)/124));w=w*w*(3-2*w);const side=Math.tanh((x-101)/22);const sx=Math.round(x-w*(phase*side*9+phase2*3));const sy=Math.round(y+w*Math.max(0,phase2*side)*9);if(sx<0||sx>=fw||sy<0||sy>=fh)continue;const a=(sy*fw+sx)*4,b=(y*fw+x)*4;out[b]=original[a];out[b+1]=original[a+1];out[b+2]=original[a+2];out[b+3]=original[a+3];}
        c.putImageData(img,f*fw,p*fh);tex.add(`${f}:${p}`,0,f*fw,p*fh,fw,fh);
      }
    }tex.refresh();return key;
  }catch{
    if(scene.textures.exists(key))scene.textures.remove(key);
    return null;
  }
}


const ALLY_SLOTS = [100, 275, 450, 630, 805, 980];
const POST_RADIUS = 65;

// Practice and combat share the same press threshold, ownership and drag angle.
// Phaser reuses its mouse pointer when another button is pressed mid-gesture.
function ownsRulerPress(d,p){
  return !!d&&d.id===p.id&&(d.identifier==null||p.identifier==null||d.identifier===p.identifier);
}
function rulerButton(p,released=false){
  if(gwCanceled(p)||!gwPrimaryPointer(p))return false;
  const mask=p.buttons??p.event?.buttons;
  return p.wasTouch||mask==null||mask===(released?0:1);
}
function startRulerPress(scene,p,hx){
  const scale=scene.game.canvas?.getBoundingClientRect?.().width/W||1;
  return {id:p.id,wasTouch:p.wasTouch,identifier:p.identifier,sx:p.x,sy:p.y,hx,moved:false,slop:p.wasTouch?10/scale:8};
}
function rulerDragX(d,p){
  const dx=Math.abs(p.x-d.sx),dy=Math.abs(p.y-d.sy);
  if(!d.moved&&(dx<(d.slop??18)||dx<dy*.8))return null;
  d.moved=true;
  return clamp(d.hx+(p.x-d.sx)*1.15,80,W-80);
}
const COIN_PICKUP_RADIUS = 70;
const MAX_ARCHERS = 4;
const CATAPULT_POS = { x: 330, y: 0 }; // y set from wallTop

// Select aim from the actual bearing towards the enemy, not just the sign of x.
// Up the battlefield is forward. Most Tier 1 shots should therefore show the rear view.
function queenAimDirection(dx, dy, last = 'forward') {
  const angle = Math.atan2(Math.abs(dx), Math.max(1, dy)) * 180 / Math.PI;
  // Small hysteresis prevents a near-vertical shot from flipping between poses.
  const threshold = last === 'forward' ? 13 : 9;
  if (Math.abs(dx) < 14 || angle < threshold) return 'forward';
  return dx < 0 ? 'left' : 'right';
}
// Render a direction that the illustrated pose can communicate. The physical
// trajectory still uses the narrow lane and the original directionalAim result.
function rulerView(scene,target,prev) {
  if(!target)return 'forward';
  const dx=target.x-scene.hero.x;
  if(scene.onBattlement(target))return dx<0?'left':'right';
  const dy=scene.heroBaseY-225-(target.y-target.def.hitY);
  // Avoid repeated 90-degree pivots when tracking a shallow diagonal.
  if(Math.abs(dx)<25 || Math.abs(dx)<Math.max(0,dy)*(prev==='forward'?1.32:1.02))return 'forward';
  return dx<0?'left':'right';
}
function rulerPivot(A,scene,angle,mode='turn'){
  const left=angle<0;
  if(A.turnOnExtra && scene.textures.exists(runnerExtraTex(A,'smitten'))){
    const frames=left?A.turnLeft:A.turnRight;
    return {extra:true,frame:frames[Math.round(Math.abs(angle)*(frames.length-1))],mode};
  }
  const frames=A.turnOnExtra ? (left?[20,112,113,114,115,16]:[20,108,109,110,111,12]) : left?A.turnLeft:A.turnRight;
  return {frame:frames[Math.round(Math.abs(angle)*(frames.length-1))],mode};
}
function queenPose(A,scene,target,dt,launch) {
  const x=scene.hero.x,v=scene.heroVx,speed=Math.abs(v),distance=Math.abs(x-(scene.queenPreviousX??x));
  scene.queenPreviousX=x;
  const ease=p=>p*p*(3-2*p);
  const aimClip=a=>a==='right'?A.aimRight:a==='left'?A.aimLeft:A.aimForward;
  const side=a=>a==='right'?1:a==='left'?-1:0;
  const sign=Math.sign(v);
  if(speed>30 && sign){
    scene.queenMoveDist=(sign===scene.lastStrideDir?scene.queenMoveDist||0:0)+distance;
    scene.lastStrideDir=sign;
  }else scene.queenMoveDist=0;
  const moving=speed>30&&(scene.queenWalking||scene.queenMoveDist>12||Math.abs(scene.heroTargetX-x)>62);
  const wasMoving=scene.queenWalking;
  scene.queenWalking=moving;
  if(moving){
    // In a fast flick the first contact is distance-driven. Never take
    // the first step after arriving, or spin the feet at pointer velocity.
    scene.queenWalkPhase=(scene.queenWalkPhase+6*Math.min(distance/185,dt*2.65))%6;
  }
  const clock=Math.max(.1,(1-(scene.songSlow||0))*(scene.powerActive('command')?1.35:1));
  const next=Math.max(0,scene.fireCd/clock);
  const cycle=Math.max(.06,scene.heroCycle/clock);
  if(launch){
    // Full draw on the firing tick, then a distinct snap, recovery and nock.
    // Reserve time for the following draw even with command + rate upgrades.
    scene.queenRelease={aim:scene.queenVisualAim,elapsed:0,duration:Math.min(.215,cycle*.51),full:true};
    scene.queenDraw=12;
    scene.queenPivot=null;scene.queenGait='ready';scene.queenPlant=null;
  }
  const release=scene.queenRelease;
  if(release){
    if(!launch)release.elapsed+=dt;
    let u=release.elapsed/release.duration;
    if(u<1){
      const n=u<=.45?12+6*ease(u/.45):18+6*ease((u-.45)/.55);
      const i=Math.min(24,Math.round(n));
      scene.queenFacing=side(release.aim);
      return {frame:aimClip(release.aim)[i===24?6:i],mode:'shoot-'+release.aim};
    }
    scene.queenRelease=null;scene.queenDraw=6;
  }
  // Anticipate the first target just ahead of a drag without ever locking,
  // firing or widening the lane. This lets the shoulders start pivoting
  // before the volley. A reverse flick can cancel the anticipation.
  let approaching=false;
  const tracking=Math.abs(scene.queenFacing||0)<.1&&scene.queenGait==='ready'&&scene.heroShotT<.47;
  if(moving&&!target&&(tracking||next<.24)&&(!scene.sandbox||scene.labConfig.fire)){
    const reach=Math.min(213,speed*(tracking?.39:.212)),half=firingHalfWidth(scene.tier);
    for(const e of scene.enemies){
      if(e.dead||e.airborne||scene.onBattlement(e)||e.y<20||e.y-e.def.hitY>=scene.heroBaseY)continue;
      const gap=(e.x-x)*sign-half-e.def.r;
      if(gap>=0&&gap<=reach){approaching=true;break;}
    }
  }
  const aimed=!!target||approaching;
  const walking=moving&&!aimed;
  const aim=target?rulerView(scene,target,scene.poseAim||'forward'):'forward';
  scene.poseAim=aim;
  const goal=walking?sign:side(aim);
  const facing=scene.queenFacing||0;
  const stride=(dir,p)=>{
    const frames=dir<0?A.walkLeft:A.walkRight;
    return frames[Math.round(p*frames.length)%frames.length];
  };
  if(!moving&&wasMoving&&scene.queenGait==='stride'&&!target&&!approaching){
    const start=scene.queenWalkPhase/6;
    scene.queenPlant={start,end:Math.round(start*2)/2,age:0,side:scene.queenWalkSide};
  }
  if(moving||aimed)scene.queenPlant=null;
  const plant=scene.queenPlant;
  if(plant){
    const p=Math.min(1,(plant.age+=dt)/.072),dir=plant.side;
    if(p<1)return {frame:stride(dir,plant.start+(plant.end-plant.start)*ease(p)),mode:'settle'};
    scene.queenPlant=null;scene.queenGait='ready';
  }
  if(Math.abs(facing-goal)>.00001){
    const fast=speed>1050;
    const duration=walking?(fast?.061:.143):aimed?(approaching?.128:Math.min(.13,Math.max(.045,next*.50))):.216;
    let pivot=scene.queenPivot;
    if(!pivot||pivot.goal!==goal){
      pivot=scene.queenPivot={from:facing,goal,t:0};
      scene.queenDraw=0;
    }
    pivot.t=Math.min(1,pivot.t+dt/Math.max(.035,duration*Math.abs(goal-pivot.from)));
    const t=pivot.t;
    scene.queenFacing=pivot.from+(goal-pivot.from)*(.76*t+.24*ease(t));
    scene.queenGait='ready';
    if(t===1)scene.queenPivot=null;
    return rulerPivot(A,scene,scene.queenFacing,goal===0?'turn-to-fire':'turn');
  }
  scene.queenPivot=null;
  if(walking){
    scene.queenWalkSide=goal;scene.queenGait='stride';scene.queenDraw=0;
    return {frame:stride(goal,scene.queenWalkPhase/6),mode:goal<0?'walk-left':'walk-right'};
  }
  scene.queenGait='ready';
  // Reserve the last part of the attack period for the draw. Recompute
  // from the remaining combat clock so that slows never reset the hands.
  const before=scene.queenDraw||0;
  const step=aimed?Math.max(42,Math.max(0,12-before)/Math.max(dt,next)):27;
  const desired=aimed?12:6;
  scene.queenDraw=before+Math.max(-dt*step,Math.min(dt*step,desired-before));
  return {frame:aimClip(aim)[Math.round(scene.queenDraw)],mode:aimed?'aim-'+aim:'idle'};
}

// Outfit tiers and gameplay tiers are separate. Prefer the requested illustrated
// animation, then reuse a finished lower-tier sheet rather than reverting to SVG art.
// This also makes the associated special combat/animation states available.
function enemyArtKey(scene, def, tier = 1) {
  if (def.noTier) return def.tex==='bat' && animFor(scene,'en_vampire_bat') ? 'en_vampire_bat' : def.tex;
  const requested = `${def.tex}_${tier}`;
  for (let t = tier; t >= 1; t--) {
    const key = `${def.tex}_${t}`;
    if (animFor(scene, key)) return key;
  }
  for (let t = tier + 1; t <= 3; t++) {
    const key = `${def.tex}_${t}`;
    if (animFor(scene, key)) return key;
  }
  // No illustrated animation yet: retain the requested static character.
  return requested;
}

const WEIGHTS = { grunt: 5, runner: 3, archer: 2, seductress: 1.4, brute: 1.4, siren: 0.9, dancer: 1.6, temptress: 0.7, enchantress: 0.8,
  icewitch: 0.8, cupid: 0.7, burglar: 1.0, fatale: 0.8, whip: 0.7 };
// most of a special villainess per wave (keeps archer-takers from wiping your archers every wave)
const CAPS = { siren: 2, seductress: 3, enchantress: 2, icewitch: 2, temptress: 1, cupid: 2, burglar: 3, fatale: 2, whip: 1 };

// Campaign-specific tuning, independent of Endless and the neutral Developer Lab.
// Legacy stage.mult is retained for comparison with the original tuning.
const CAMPAIGN_HEALTH = [1,1.15,1.45,1.70,1.82,1.90,2.30,2.58,2.88,3.20,3.55,3.92,4.30,4.70,5.15,5.65,6.20];
const CAMPAIGN_START_PICKS = [1,2,2,2,2,3,3,3,3,4,4,4,4,4,5,5,5];
// Ramp the bonus across chapters with a softer opening before the roster is built.
const CAMPAIGN_HEALTH_BONUS = {7:1.08,8:1.11,9:1.13,10:1.15,11:1.19,12:1.22,13:1.24,14:1.25,15:1.26,16:1.28};
// Flight time of the Wench's and Maiden's splash throws (was about 0.45 s, too fast to dodge).
const LANDING_FLIGHT_MS = 900;
const CAMPAIGN_BOSS_HP = {boss:1.45,vampire:2.15,pirate:2.85,empress:3.5,usurper:4.0,succubus:4.9};

// Stages 13-17 (Gatewarden-Stages-13-17): five stages after Usurper's Camp. Enemy health keeps rising
// about 10% a stage. The Courtesan, Bathhouse Maiden and Tavern Wench also join Endless (waves 14-16).
Object.assign(ENEMIES,{
  courtesan:{name:'Courtesan',tex:'en_courtesan',hp:70,speed:76,dps:0,gold:4,xp:4,r:36,hitY:110,cost:3,bribe:{stop:540,cd:5.2,secs:4,steal:.04}},
  maiden:{name:'Bathhouse Maiden',tex:'en_maiden',hp:80,speed:70,dps:0,gold:4,xp:4,r:36,hitY:110,cost:3,steam:{stop:500,cd:6,secs:4,dps:5,radius:150}},
  wench:{name:'Tavern Wench',tex:'en_wench',hp:95,speed:72,dps:0,gold:4,xp:4,r:38,hitY:112,cost:3,mug:{stop:460,cd:3.4,dmg:10,radius:120}},
  usurper:{name:'Usurper Queen',tex:'en_usurper',hp:2000,speed:30,dps:30,gold:150,xp:36,r:90,hitY:207,cost:0,boss:true,
    command:{stop:420,cd:4.6,n:2,types:['whip','fatale','dancer','temptress']},guard:{cd:13,secs:3,cut:.85},charge:{at:.35,speed:1.6}},
  succubus:{name:'Succubus',tex:'en_succubus',hp:2100,speed:32,dps:30,gold:170,xp:40,r:90,hitY:207,cost:0,boss:true,
    drainKiss:{dmg:8,heal:2},swoop:{cd:9,dist:260}}
});
Object.assign(FOE_INFO,{
  courtesan:{title:'Courtesan',color:0xd4a84b,text:'Tosses a purse of coins that bribes an archer into idleness, or buys off your gold when none are left.'},
  maiden:{title:'Bathhouse Maiden',color:0x8fd3e8,text:'Hurls scalding bath water onto the wall. Defenders caught in the steam keep getting burned.'},
  wench:{title:'Tavern Wench',color:0xc98a3c,text:'Lobs heavy ale mugs that splash every defender near the impact.'},
  usurper:{title:'The Usurper Queen',color:0xc2185b,text:'Commands followers to her side and blows kisses that leave your ruler smitten. Wounded, she raises a shield; at the end she storms the wall herself.'},
  succubus:{title:'The Succubus',color:0xad1457,text:'Lashes the wall with her tail and drains your ruler to heal herself. She swoops over your arrows on her wings.'}
});
// Shared with the compact first-contact card. Keep non-boss copy to two lines.
FOE_INFO.archer.text='Bolts land in a fixed oval. Step aside or post a guard nearby to intercept.';
FOE_INFO.seductress.text='Her tethered kiss stops an archer firing. Post a guard nearby to block it.';
FOE_INFO.icewitch.text='Her tethered shard freezes an archer or chills the ruler. Post a guard to block it.';
FOE_INFO.cupid.text='Her tethered arrow turns an archer against you. Post a guard to block it.';
FOE_INFO.temptress.text='Stop her before she escapes with an archer. With none left, her kiss tracks the ruler.';
FOE_INFO.courtesan.text='Her tethered purse bribes an archer or takes your gold. Post a guard to block it.';
FOE_INFO.maiden.text='Leave the fixed oval before the water hits. Steam keeps scalding anyone inside.';
FOE_INFO.wench.text='A fixed oval marks where the mug will hit. Move clear before it lands.';
FOE_INFO.usurper.text='She calls allies, shields herself and charges. Her summons share her bounty. Post a guard to intercept her kiss.';
Object.assign(WEIGHTS,{courtesan:0.8,maiden:0.8,wench:1.0});
Object.assign(CAPS,{courtesan:2,maiden:2,wench:2});   // balance pass: 3 Wenches out-damaged every earlier ranged mix
{
  const late=STAGES[11].pool;
  STAGES.push(
    {name:'The Stolen Throne',waves:6,pool:[...late],mult:6.4,boss:'usurper'},
    {name:'The Pleasure Gardens',waves:6,pool:[...late,'courtesan'],mult:7},
    {name:'The Royal Bathhouse',waves:7,pool:[...late,'courtesan','maiden'],mult:7.6},
    {name:'The Crossroads Tavern',waves:7,pool:[...late,'courtesan','maiden','wench'],mult:8.3},
    {name:'The Moonlit Ruins',waves:7,pool:[...late,'courtesan','maiden','wench'],mult:9,boss:'succubus'});
}
function campaignProfile(stageIndex=0,wave=1) {
  const i=Math.max(0,Math.min(STAGES.length-1,Math.floor(stageIndex)||0));
  const st=STAGES[i],w=Math.max(1,Math.min(st.waves,Math.floor(wave)||1));
  const boss=st.boss&&w===st.waves?st.boss:false;
  const hpMult=CAMPAIGN_HEALTH[i]*(.6+(w-1)*.14);
  // Preserve early-wave pressure, flatten late enemy budgets, and leave space for boss mechanics.
  const normalBudget=8+i*1.5+w*(4+Math.min(i,4)*.9+Math.max(0,i-4)*.45);
  const budget=Math.max(1,Math.round(normalBudget*(boss?.80:1)));
  const bossHpMult=boss?CAMPAIGN_BOSS_HP[boss]:null;
  return {hpMult,boss,budget,bossHpMult,hpBonus:(CAMPAIGN_HEALTH_BONUS[i]||1)*(i>=10&&w<=2?(w===1?.86:.94):1),
    damageMult:1+(hpMult-1)*(hpMult<=1?.5:.32),
    bossDamageMult:boss?1+(bossHpMult-1)*.28:null,
    armorMult:1+(hpMult-1)*.23,
    interval:Math.max(.48,1.15-w*.07-i*.035)+(boss?.12:0)};
}
function practiceEntry(stageIndex,startWave) {
  let seed=(stageIndex+1)*2654435761>>>0, xp=0,level=0;
  const rnd=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
  for(let wave=1;wave<startWave;wave++){
    const plan=buildWave({stageIndex,wave,rnd});
    for(const enemy of plan.list)xp+=ENEMIES[enemy.type].xp;
  }
  while(xp>=xpForLevel(level)){xp-=xpForLevel(level);level++;}
  return {xp,level};
}
function startingUpgradeCount(stageIndex=0,startWave=1,endless=false) {
  if(endless)return 1;
  const i=Math.max(0,Math.min(CAMPAIGN_START_PICKS.length-1,Math.floor(stageIndex)||0));
  const w=Math.max(1,Math.min(STAGES[i].waves,Math.floor(startWave)||1));
  return CAMPAIGN_START_PICKS[i]+practiceEntry(i,w).level;
}
function enemyWaveStats(def,hpMult=1,profile=null) {
  const baseDamage=def.dps||def.ranged?.dmg||def.kamikaze||def.cannon?.dmg||def.love?.dmg||def.mug?.dmg||def.steam?.dps||0;
  const hpScale=def.boss&&profile?.bossHpMult!=null?profile.bossHpMult:hpMult;
  const dmgScale=def.boss&&profile?.bossDamageMult!=null?profile.bossDamageMult:profile?.damageMult??(1+(hpMult-1)*.5);
  return {hp:Math.max(1,Math.round(def.hp*hpScale*(profile?.hpBonus||1))),dmg:baseDamage*dmgScale,
    armor:Math.round((def.armor||0)*(profile?.armorMult??(1+(hpMult-1)*.3)))};
}
function campaignIntercepts(scene){
  if(!scene?.crestPlan)return 0;
  const counter=scene.bossEvents?.some(e=>e.outcome==='interrupted'||e.outcome==='defeated');
  return (scene.wardHits||0)+(counter?1:0);
}
function campaignStars(wallHp,wallMax,heroHp,heroMaxHp,scene=null) {
  const fraction=Math.min(wallHp/Math.max(1,wallMax),heroHp/Math.max(1,heroMaxHp));
  const met=!scene?.crestPlan?.three||campaignIntercepts(scene)>=scene.crestPlan.three;
  return fraction>=.70&&met?3:fraction>=.35?2:1;
}
function campaignVictoryBonus(stageIndex,stars,goldMult,firstClear) {
  const base=firstClear?30+stageIndex*15:20+stageIndex*12;
  return Math.round(base*goldMult*(firstClear?2:1)*(.6+stars*.2));
}

// A location keeps a recognizable threat while older opponents rotate across its waves.
// The first wave reserves each debut before filling its remaining budget.
const ROUTES=[
  null,
  ['Watch for the first climb','runner'],
  ['Bolts, then charms','archer','seductress'],
  ['Break the vanguard','brute'],
  ['Split flanks','brute','runner'],
  ['Silence the song','siren'],
  ['Rescue the archer','temptress','dancer'],
  ['Shatter the wards','enchantress','brute'],
  ['Chill and charm','icewitch','cupid'],
  ['Stop the thief','burglar','archer'],
  ['Guard the archers','fatale','whip'],
  ['Winter ambush','icewitch','siren'],
  ['Royal procession','brute','dancer'],
  ['Watch for bribes','courtesan','temptress'],
  ['Dodge the steam','maiden','icewitch'],
  ['Spread out for the splash','wench','archer'],
  ['Twin threats','cupid','siren']
];
function routePool(stageIndex,wave){
  const pool=STAGES[stageIndex].pool;
  if(pool.length<=8)return pool;
  const core=['grunt','runner','archer',...ROUTES[stageIndex].slice(1)];
  const rotate=pool.filter(k=>!core.includes(k)),offset=(wave-1)*3%rotate.length;
  return [...new Set([...core,...rotate.concat(rotate).slice(offset,offset+4)])];
}
// Returns { list: [{type, t}], hpMult, boss }
function buildWave({ stageIndex = 0, wave = 1, endless = false, rnd = Math.random }) {
  let pool, budget, hpMult, boss = false, profile = null;
  if (endless) {
    pool=endlessRegulars(wave);
    boss=endlessBoss(wave);
    // Bound wave length, ordinary health growth and boss damage independently.
    budget = Math.min(160,10+wave*6);
    hpMult = Math.pow(1.14,Math.min(15,wave-1)) + Math.max(0,wave-16)*.84;
    profile = {boss,hpMult,budget,damageMult:1+(hpMult-1)*.26,
      armorMult:1+(hpMult-1)*.18,
      bossHpMult:boss ? CAMPAIGN_BOSS_HP[boss]*(1+.023*wave) : null,
      bossDamageMult:boss ? 1+.043*wave : null};
  } else {
    pool = routePool(stageIndex,wave);
    profile = campaignProfile(stageIndex,wave);
    budget = profile.budget;
    hpMult = profile.hpMult;
    boss = profile.boss;
  }
  const interval = endless ? Math.max(0.32, 1.15 - wave * 0.07 - wave * 0.01) : profile.interval;
  const list = [];
  let t = 0.5;
  let spent = 0;
  if(!endless && stageIndex>0){
    const anchors=ROUTES[stageIndex].slice(1);
    for(const type of anchors){
      if(!pool.includes(type)||spent+ENEMIES[type].cost>budget)continue;
      list.push({type,t}); spent+=ENEMIES[type].cost; t+=interval*1.6;
    }
  }
  const totalW = pool.reduce((s, k) => s + WEIGHTS[k], 0);
  while (spent < budget) {
    let roll = rnd() * totalW, type = pool[0];
    for (const k of pool) { roll -= WEIGHTS[k]; if (roll <= 0) { type = k; break; } }
    const cap = !endless && type==='siren' && stageIndex===5 ? 1 : CAPS[type];
    if (cap && list.filter(e => e.type === type).length >= cap) type = 'grunt';
    if (!endless && ENEMIES[type].cost>budget-spent) type='grunt';
    const groupSize = ['grunt', 'runner', 'dancer'].includes(type) && rnd() < 0.25 ? 3 : 1;
    for (let i = 0; i < groupSize && (endless ? spent < budget : spent+ENEMIES[type].cost <= budget); i++) {
      list.push({ type, t: t + i * 0.12 });
      spent += ENEMIES[type].cost;
    }
    t += interval * (groupSize > 1 ? 1.8 : 1) * (0.75 + rnd() * 0.5);
  }
  if (boss) {
    const at = list[Math.floor(list.length * 0.4)]?.t ?? 1;
    list.push({ type: boss, t: at });
    list.sort((a, b) => a.t - b.t);
  }
  return profile ? { list, hpMult, boss, profile } : { list, hpMult, boss };
}


// Tactical pacing: rearrange the rolled roster, never add enemies or change their stats.
function planWaveFormations(list, { stageIndex=0, wave=1, endless=false, rnd=Math.random }={}) {
  if (wave===1 && (stageIndex===0 || endless)) return {list, name:'Flank practice'};
  const ordinary=list.filter(e=>!ENEMIES[e.type].boss).map(e=>({...e}));
  const bosses=list.filter(e=>ENEMIES[e.type].boss);
  if (!ordinary.length) return {list,name:'Boss encounter'};
  const packets=[];
  const support=['siren','seductress','enchantress','icewitch','cupid','temptress','courtesan','maiden','wench'];
  const take=(type)=>{const i=ordinary.findIndex(e=>e.type===type);return i<0?null:ordinary.splice(i,1)[0];};
  const next=()=>ordinary.shift();
  const has=t=>ordinary.some(e=>e.type===t);
  const add=(units,name,pace=false)=>packets.push({units:units.filter(Boolean),name,pace});
  let flank=wave%2===0?-1:1;
  const ix=(e,x,escort=false)=>e?{...e,x,escort}:null;
  const jitter=()=>Math.round((rnd()-.5)*36);
  // Keep the introductory threat visible before other escort and flank packets.
  const route=!endless&&ROUTES[stageIndex];
  if(route){
    for(const type of route.slice(1)){
      if(!has(type))continue;
      if(wave===1) {
        add([ix(take(type),packets.length?810:270)],route[0]);
      } else if(packets.length===0) {
        const partner=route[2]&&has(route[2])?take(route[2]):null;
        const x=flank<0?275:805;
        add([ix(take(type),x),ix(partner,type==='brute'?x:W-x,type==='brute')],route[0]);
        flank=-flank;
      }
    }
  }
  // A shielded Amazon leads a caster or ranged attacker on the same approach.
  // Alternate with flank attacks, ranged lines and ordinary infantry rushes.
  while(ordinary.length) {
    const caster=support.find(has) || (has('archer')?'archer':null);
    const idx=packets.length;
    const center=flank<0?320:760;
    if (has('brute') && caster && idx%3===0) {
      const lead=take('brute'), rear=take(caster);
      add([ix(lead,center),ix(rear,center+flank*18,true),ix(has('grunt')?take('grunt'):null,center-flank*138,true)],'Protected caster',true);
    } else if (has('runner') && (idx%3!==2 || ordinary.filter(e=>e.type==='archer').length<2)) {
      const first=take('runner'), second=has('runner')?take('runner'):null;
      add([ix(first,flank<0?155:925),ix(second,flank<0?925:155),ix(has('grunt')?take('grunt'):null,540+jitter())],'Flanking ambush');
    } else if (ordinary.filter(e=>e.type==='archer').length>=2) {
      add([ix(has('grunt')?take('grunt'):null,540),ix(take('archer'),250),ix(take('archer'),830)],'Ranged siege');
    } else {
      const positions=[center-125,center,center+125];
      const units=[];
      for(let i=0;i<3&&ordinary.length;i++) units.push(ix(next(),positions[i]+jitter()));
      add(units,'Infantry rush');
    }
    flank=-flank;
  }
  // Preserve the original spawn schedule's overall length approximately, but create readable bursts.
  const first=list[0]?.t??.5,last=list.at(-1)?.t??first;
  const span=Math.max(.4,last-first);
  const cadence=Math.max(.75,(span-.55)/Math.max(1,packets.length-1));
  const out=[];
  packets.forEach((packet,id)=>{
    // Space the first demonstrations by at least two seconds. Leave enough time
    // to identify the cast before the flank arrives.
    const lead=wave===1&&route?route.length-1:0;
    const begin=first+id*cadence+Math.min(id,lead)*Math.max(0,2.1-cadence);
    packet.units.forEach((e,i)=>out.push({...e,t:begin+i*Math.min(.32,cadence*.23),formation:id+1,formationName:packet.name,escort:!!e.escort}));
  });
  for(const boss of bosses) out.push({...boss,t:out[Math.floor(out.length*.4)]?.t??first});
  out.sort((a,b)=>a.t-b.t);
  const special=packets.find(p=>p.name!=='Infantry rush');
  return {list:out,name:special?special.name:'Alternating infantry rushes'};
}

CARDS.splice(CARDS.findIndex(c=>c.id==='bomb'),0,{ id:'medic',name:'Field Medic',icon:'ic_feast',max:3,color:0x73bc98,desc:()=> 'Heal ruler 30 HP\nand defenders 15 HP' },{ id:'guard',name:'Defender Armour',icon:'ic_tower',max:3,color:0xc6af7d,desc:()=> '+10 ruler max HP\n+8 defender max HP' });

CARDS.splice(CARDS.findIndex(c=>c.id==='bomb'),0,{id:'royalGuard',name:'Royal Guard',icon:'royal_guard_icon',max:1,color:0xd6b575,desc:()=> 'Patrol to boost archer shots and fight climbers. Post to intercept attacks nearby.'});
const EXTRA_CARDS = [
  {id:'phoenix', name:'Phoenix Volley', icon:'ic_fire', max:1, color:0xffa24c, requires:['fire','bomb'], desc:()=> 'Blast arrows spread fire\nto nearby foes'},
  {id:'glacial', name:'Glacial Strike', icon:'ic_frost', max:1, color:0x86d9ff, requires:['frost','pierce'], desc:()=> 'Arrow kills on chilled foes\ntrigger an ice burst'},
  {id:'storm', name:'Arrow Storm', icon:'ic_multishot', max:1, color:0xffd273, requires:['multishot','rapid'], desc:()=> 'Every 4th volley: +2\nlane-bound arrows'},
  {id:'executioner', name:'Executioner', icon:'ic_crit', max:1, color:0xff997d, requires:['crit','power'], desc:()=> '+8% crit chance\nCritical arrows: 2.75x'},
  {id:'battalion', name:'Royal Battalion', icon:'ic_ally', max:1, color:0xe9cf7c, requires:['ally','rapid'], desc:()=> 'Synchronized volley every 6s. After the boss opening, archer hits deal +2.5% boss HP, capped at 5% per second.'},
  {id:'siege', name:'Siege Master', icon:'ic_catapult', max:1, color:0xeab17a, requires:['catapult','bomb'], desc:()=> 'Chain and stagger. Prioritize a grounded boss after its opening for an extra 14% boss HP per impact.'},
  {id:'swordMastery', name:'Sword Mastery', icon:'ic_power', max:3, color:0xc6b17e, needs:'guard', desc:()=> '+3 guard sword damage'},
  {id:'shieldMastery', name:'Shield Mastery', icon:'ic_tower', max:3, color:0x9ab6cb, needs:'guard', desc:()=> 'Guards gain 10 points of melee block against daggers and axe sweeps while not attacking. Cap 70%.'},
  {id:'daggerTraining', name:'Dagger Training', icon:'ic_pierce', max:3, color:0x86bd9c, needs:'ally', desc:()=> '+2 archer dagger damage'},
  {id:'physician', name:'Royal Physician', icon:'ic_feast', max:3, color:0x75cbac, desc:()=> '+1 HP per second\nfor living defenders'},
  {id:'ironWill', name:'Iron Will', icon:'ic_tower', max:3, color:0xbba6e9, desc:()=> '-15% charm duration\nand song penalty'},
  {id:'reinforcements', name:'Reinforcements', icon:'royal_guard_icon', max:1, color:0xd6b575, needs:'guard', desc:()=> 'Unlock a second\nRoyal Guard slot'}
];
CARDS.push(...EXTRA_CARDS);
for (const c of [...CARDS,...te]) if (UPGRADE_ART.includes(c.id)) c.icon='up_'+c.id;
// Card rarity: a dealt card is sometimes Gold (it counts as two levels), and now and then a
// Legendary card that bends the rules takes the last slot.
const GOLD_CARD_CHANCE=.18, LEGENDARY_CARD_CHANCE=.05;
const iconOf=id=>CARDS.find(c=>c.id===id)?.icon||'ic_power';
CARDS.push(
  {id:'lgVolley',name:'Hail of Arrows',icon:'up_lgVolley',max:1,color:0xffb347,legendary:true,desc:()=> '+3 arrows\nevery volley'},
  {id:'lgPhantom',name:'Phantom Arrows',icon:'up_lgPhantom',max:1,color:0xb388ff,legendary:true,desc:()=> 'Your volley arrows pierce every foe. Blast arrows stop at the first hit.'},
  {id:'lgWinter',name:'Eternal Winter',icon:'up_lgWinter',max:1,color:0x8fdcff,legendary:true,desc:()=> 'Movement and basic attacks −30%, bosses −15%. Specials unaffected.'},
  {id:'lgMidas',name:'Midas Touch',icon:'up_lgMidas',max:1,color:0xffd54f,legendary:true,desc:()=> 'Double gold\nfrom every kill'},
  {id:'lgBulwark',name:'Royal Bulwark',icon:'up_lgBulwark',max:1,color:0xe0c27a,legendary:true,desc:()=> 'Double all wall capacity, including future upgrades. Heal fully now.'}
);
const upgradeById=new Map(CARDS.map(c=>[c.id,c]));
FEAST.desc=()=> 'Repair 35% of wall and gain 25 temporary Market supplies.';
te.find(d=>d.id==='reroll').desc='+1 Fortune seek per battle\n35% Legendary if both types open';
function goldCard(card){const g=Object.create(card);g.gold=true;return g;}
// Let the hit interrupt the current motion. The short return poses omit the
// projectile, magical burst and damage cells from the active cast.
const FALL_RETURN={
  archer:[20,21], enchantress:[22,23], icewitch:[22,23], temptress:[22,23],
  whip:[22,23], cupid:[22,23], fatale:[22,23], burglar:[17,18,19]
};
function fallReaction(e){
  const a=e.anim, start=Number(e.s.frame.name);
  if(e.type==='boss')return [start,...a.hit.slice(1,6)];
  if(a.walk.includes(start))return [start];
  if(e.type==='burglar'&&(a.run?.includes(start)||a.turn?.includes(start))){
    const n=a.turn.indexOf(start);
    return [start,...a.turn.slice(0,n<0?a.turn.length-1:n).reverse(),19];
  }
  if(e.type==='dancer'&&a.act.includes(start)){
    // Continue the existing turn directly into the matching fall cell.
    return [start];
  }
  if(e.type==='grunt'&&a.attack.includes(start)){
    // Ease the raised club down. A low follow-through stays low.
    return start<=17?[start,...[15,13].filter(f=>f<start)]:[start];
  }
  if(a.attack?.includes(start)){
    // Stay on the struck side of the swing, never cross a new strike.
    if(start<=17)return [start,...[15,13,12].filter(i=>i<start)];
    return [start,...a.attack.slice(start-11)];
  }
  const row=FALL_RETURN[e.type];
  if(!row)return [start];
  const i=row.indexOf(start);
  return [start,...row.slice(i+1)];
}
function fieldFallKey(scene,a){
  if(!a?.fallGround)return null;
  const key=runnerExtraTex(a,'defeat');
  if(!key||!scene.textures.exists(key))return null;
  const sheet=scene.textures.get?.(key);
  if(sheet?.frames&&(!sheet.frames[0]||!sheet.frames[11]))return null;
  return key;
}
function fallTiming(type,count=1){
  const boss=type==='boss',fast=type==='runner',belle=type==='grunt';
  const release=boss?1120:fast?620:750;
  const start=boss?288:Math.max(fast?90:106,count*30);
  const hold=boss?320:belle?305:type==='icewitch'||type==='enchantress'?220:type==='cupid'||type==='dancer'?195:150;
  const fade=belle?175:220;
  return {start,release,hold,fade,total:release+hold+fade};
}

// Fallback when a fall page failed to load. Painted falls share a skeleton. Values are fractions of the actor's cell height,
// in local space, with zero height at the soles. The curves describe the planted
// foot then the weighted shin, thigh, trunk and head turning at separate joints.
// Retain the field drawing and all four limb lengths, even when the torso lands.
const FALL_STYLE={
 //              knee   hip   neck   rest   wind   drift  delay  rebound
 runner:        [.224, .448, .736,  .106,  1.25,   .085,  .00,   1.1],
 archer:        [.207, .431, .714,  .119,   .96,   .020,  .02,    .8],
 dancer:        [.217, .445, .717,  .153,  1.36,   .060,  .07,   1.2],
 enchantress:   [.224, .444, .713,  .147,   .92,   .018,  .08,    .6],
 temptress:     [.222, .456, .738,  .127,  1.16,   .018,  .03,    .8],
 icewitch:      [.220, .447, .706,  .147,   .77,   .015,  .09,    .7],
 cupid:         [.218, .437, .710,  .154,  1.12,   .030,  .11,   1.2],
 burglar:       [.219, .448, .733,  .110,  1.28,   .085,  .00,   1.1],
 fatale:        [.213, .441, .728,  .123,   .87,   .000,  .05,    .9],
 whip:          [.225, .448, .734,  .121,  1.10,   .025,  .01,   1.2],
 boss:          [.176, .360, .560,  .128,   .72,   .008,  .10,    .5],
 grunt:         [.217, .443, .724,  .118,  1.02,   .030,  .00,   1.0]
};
function fallRigPose(type,t){
 const [knee,hip,neck,rest,wind,drift,delay,bounce]=FALL_STYLE[type];
 const band=(a,b)=>{const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u);};
 const near=Math.sin(Math.PI*band(0,.29))*wind;
 const bend=band(.10,.47), contact=band(.43,.70),kick=band(.43,.79);
 const fall=band(.20+delay,.73), head=band(.23+delay,.77);
 const rebound=Math.sin(Math.PI*band(.75,1))*bounce;
 const slide=band(.28,.72);
 const radians=Math.PI/180;
 const a=(3*near+64*bend+37*kick+9*rebound)*radians;
 const b=(-10*near-13*bend+82*contact-4*rebound)*radians;
 const c=type==='grunt'?(-11*near+5*bend)*radians:(-11*near+15*bend+80*fall-6*rebound)*radians;
 const d=type==='grunt'?(-18*near+9*bend)*radians:(-18*near+ 6*bend+96*head-10*rebound)*radians;
 const yKnee=knee*Math.cos(a);
 const yHip=yKnee+(hip-knee)*Math.cos(b);
 const rootY=(rest+.015-yHip)*kick+.012*near+.018*rebound;
 const shift=type==='grunt'?(.008*bend+.018*fall+knee*Math.sin(a)+(hip-knee)*Math.sin(b)):(hip+.003-drift)*slide;
 const heel={x:-shift,y:-rootY,r:a};
 const next=(base,len,r)=>({x:base.x+len*Math.sin(base.r),y:base.y-len*Math.cos(base.r),r});
 const kneecap=next(heel,knee,b),waist=next(kneecap,hip-knee,c),shoulder=next(waist,neck-hip,d);
 return {type,t,joints:[heel,kneecap,waist,shoulder],levels:[0,knee,hip,neck],rebound,fall,slide};
}

// Paint the same four rigid bones from the live sheet at every resolution.
// Split adjoining bones along their angular bisector so the joint stays closed.
const FALL_EDGES={
  runner:[.30,.17],archer:[.30,.17],dancer:[.02,.12],enchantress:[.02,.09],
  temptress:[.02,.09],icewitch:[.02,.09],cupid:[.30,.165],burglar:[.30,.19],
  fatale:[.045,.115],whip:[.30,.39],boss:[.045,.14],grunt:[.30,.17]
};
const FALL_CONTOUR=[-.55,-.23,-.15,-.124,-.095,-.075,-.055,0,.055,.075,.095,.124,.15,.23,.55];
// Front-facing fall. As her knees hit the ground the shins pivot back into
// depth, followed by the thighs. The upper body stays long until she bows
// forward to catch herself. Segment projection uses cos(pitch), independently.
function drawBelleBuckle(ctx,skin,t,dir){
 const smooth=(a,b)=>{const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u);};
 const buckle=smooth(.025,.47),kneel=smooth(.18,.56),bow=smooth(.34,.59);
 const pitch=[1.438*buckle,.91*kneel,.62*bow,.18*bow];
 const levels=[0,.224,.439,.73,1];
 const impulse=Math.sin(Math.PI*smooth(0,.30));
 ctx.fillStyle='rgba(36,18,23,.30)';ctx.beginPath();ctx.ellipse(0,0,.21+.07*kneel,.04+.02*kneel,0,0,Math.PI*2);ctx.fill();
 let y=impulse*.024;
 const left=-skin.ox*skin.ratio;
 for(let i=0;i<4;i++){
   const start=levels[i],len=levels[i+1]-start;
   const projected=Math.cos(pitch[i]);
   ctx.save();
   ctx.translate(0,-y);
   if(i>=2)ctx.rotate(.085*impulse*dir);
   ctx.scale(skin.flip?-1:1,projected);
   ctx.beginPath();ctx.rect(-.53,-len,1.06,len+(i ? .006 : .08));ctx.clip();
   ctx.drawImage(skin.image,skin.sx,skin.sy,skin.sw,skin.sh,left,start-skin.oy,skin.ratio,1);
   if(skin.wear){
     const f=skin.wear;ctx.globalAlpha*=skin.opacity;
     ctx.drawImage(f.source.image,f.cutX,f.cutY,f.gwCut?.w??f.cutWidth,f.gwCut?.h??f.cutHeight,left,start-skin.oy,skin.ratio,1);
   }
   ctx.restore();
   y+=len*projected;
 }
}
function drawFallenBody(ctx,skin,pose,dir){
 if(pose.type==='grunt'&&pose.t<=.6){drawBelleBuckle(ctx,skin,pose.t,dir);return;}
 const {type,joints,levels,slide}=pose,{image,sx,sy,sw,sh,ratio,ox,oy,flip}=skin;
 const width=ratio, left=-ox*width;
 const mul=dir*(flip?-1:1);
 ctx.save();ctx.scale(dir,1);
 const shadow=(x,y,w,h,alpha)=>{
   ctx.fillStyle='rgba(24,13,19,'+alpha+')';ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,Math.PI*2);ctx.fill();
 };
 shadow(slide*.014,0,.144+.385*slide,.027+.040*slide,.28);
 shadow(slide*.014,0,.095+.351*slide,.019+.026*slide,.26);
 for(let slot=0;slot<4;slot++){
   const j=joints[slot],lo=slot?joints[slot-1]:null, hi=joints[slot+1];
   const down=lo?Math.tan((lo.r-j.r)/2):0;
   const up=hi?Math.tan((hi.r-j.r)/2):0;
   const length=hi?levels[slot+1]-levels[slot]:.6;
   const tail=lo ? .009 : .42;
   ctx.save();
   ctx.translate(j.x,j.y);
   ctx.rotate(j.r);
   ctx.beginPath();
   // Clothing and props extend beyond the joint. At the outside of the body
   // let them follow the upper bone rather than clipping a cuff or wrist.
   const border=(joint,k,base,x)=>{
      const radius=joint===1 ? .055 : .076;
      const middle=Math.max(-radius,Math.min(radius,x));
      const offset=Math.abs(x)-radius;
      const falloff=Math.max(0,Math.min(1,offset/.052));
      if(joint===3)return base+k*x;
      const edge=FALL_EDGES[type][joint-1];
      return base+k*middle*(1-falloff)+edge*falloff;
   };
   const xx=FALL_CONTOUR;
   for(let i=0;i<xx.length;i++){
     const x=xx[i],y=lo?border(slot,down,tail,x):tail;
     if(!i)ctx.moveTo(x,y);else ctx.lineTo(x,y);
   }
   for(let i=xx.length-1;i>=0;i--){
     const x=xx[i];ctx.lineTo(x,hi?border(slot+1,up,-length,x):-length);
   }
   ctx.closePath();ctx.clip();
   ctx.scale(mul,1);
   ctx.drawImage(image,sx,sy,sw,sh,left,levels[slot]-oy,width,1);
   if(skin.wear){
     const f=skin.wear;
     ctx.globalAlpha*=skin.opacity;
     ctx.drawImage(f.source.image,f.cutX,f.cutY,f.gwCut?.w??f.cutWidth,f.gwCut?.h??f.cutHeight,left,levels[slot]-oy,width,1);
   }
   ctx.restore();
 }
 ctx.restore();
}

// One transient target per falling actor. The renderer uses the actor's own
// tier, actual facing, local costume marks and native or compact source cuts.
function fallSurface(scene,e,preview=false,force=null){
 const a=e.anim,s=e.s;
 const body=s.frame, key=s.texture?.key;
 if(!body?.source?.image||!FALL_STYLE[e.type])return null;
 const wall=e.state==='infiltrate'||e.state==='dagger';
 const idx=Number(body.name);
 const profile=wall?(a.wallWalkLeft?.includes(idx)||a.wallAttackLeft?.includes(idx) ? a.wallWalkLeft : a.wallWalkRight):a.walk;
 const frame=e.type==='grunt'?(force??idx):e.type==='boss'?(force??a.hit[4]):profile?.includes(idx)?idx:wall?profile?.[0]:
   e.type==='burglar'&&e.state==='flee'&&a.run?a.run[0]:a.walk[0];
 const f=scene.textures.getFrame?.(key,frame);
 if(!f?.source?.image)return null;
 const level=preview?0:scene.battleWearLevels(e).wear;
 const wearKey='gw-wear:'+key;
 const wear=level&&scene.textures.exists(wearKey)?scene.textures.getFrame(wearKey,frame):null;
 return {image:f.source.image,sx:f.cutX,sy:f.cutY,sw:f.gwCut?.w??f.cutWidth,sh:f.gwCut?.h??f.cutHeight,
   ratio:s.width/s.height,ox:s.originX,oy:s.originY,flip:s.flipX,wear,opacity:level===2 ? 1 : .53};
}
let fallCanvasId=0;
function createFallSurface(scene,e){
 const skin=fallSurface(scene,e),s=e.s;
 if(!skin||!scene.textures.createCanvas)return null;
 const swing=e.type==='grunt'&&e.anim.attack.includes(Number(s.frame.name))&&Number(s.frame.name)<20;
 const armFrames=swing?[18,19,20].map(f=>fallSurface(scene,e,false,f)):null;
 const unit=skin.sh, fw=Math.ceil(unit*1.5),fh=Math.ceil(unit*1.30);
 const key='gw-fall:'+(++fallCanvasId);
 const tex=scene.textures.createCanvas(key,fw,fh);
 if(!tex)return null;
 const g=tex.getContext(),scale=(e.type==='boss'?1.12:1)*s.height/unit;
 const owner=battleTextures.get(scene.textures);
 owner?.add(key);
 const remove=()=>{
   owner?.delete(key);
   if(scene.textures.exists(key))scene.textures.remove(key);
 };
 s.once('destroy',remove);
 let last=-1;
 // Choose a side away from the blow or back into the playable screen.
 const dir=e.x<140?1:e.x>940?-1:e.recoilDir||e.swingDir||1;
 return p=>{
   const frame=Math.min(36,Math.floor(p*36));
   if(frame===last)return;
   if(last<0){
     s.gwFallRig=true;
     s.setTexture(key).setOrigin(.5,unit*1.06/fh).setScale(scale).setRotation(0).setFlipX(false).setPosition(e.x,e.y);
   }
   last=frame;
   g.clearRect(0,0,fw,fh);g.save();
   g.translate(fw/2,unit*1.06);g.scale(unit,unit);
   const active=armFrames&&p>.19?(armFrames[p>.39?2:p>.29?1:0]||skin):skin;
   drawFallenBody(g,active,fallRigPose(e.type,p),dir);
   g.restore();tex.refresh();
 };
}

// Developer-only sandbox. The controller lives outside the Phaser canvas so its
// selectors and preview scrubber remain usable even while battle time is paused.

const {VillainRig, sampleVillain, signalVillain, reactVillain, villainRecoil, defeatVillainPose, villainClips, previewVillainRig}=(()=>{
// Generated by tools/prepare-villain-rig.py. Rectangles in the atlas, then offsets in the original figure.
const VILLAIN_PARTS = {
  "en_dancer_1/hair": [533, 1, 118, 173, 49, 9],
  "en_dancer_1/legL": [205, 288, 42, 132, 69, 189],
  "en_dancer_1/legR": [249, 288, 42, 132, 105, 189],
  "en_dancer_1/skirt": [1, 288, 100, 139, 58, 165],
  "en_dancer_1/wear": [130, 765, 46, 69, 85, 191],
  "en_dancer_1/torso": [1246, 429, 76, 99, 70, 83],
  "en_dancer_1/arms": [505, 429, 138, 122, 39, 1],
  "en_dancer_1/head": [1874, 664, 60, 70, 78, 30],
  "en_dancer_2/hair": [533, 1, 118, 173, 49, 9],
  "en_dancer_2/legL": [205, 288, 42, 132, 69, 189],
  "en_dancer_2/legR": [249, 288, 42, 132, 105, 189],
  "en_dancer_2/skirt": [645, 429, 100, 107, 58, 165],
  "en_dancer_2/wear": [130, 765, 46, 69, 85, 191],
  "en_dancer_2/torso": [1324, 429, 76, 99, 70, 83],
  "en_dancer_2/arms": [505, 429, 138, 122, 39, 1],
  "en_dancer_2/head": [1874, 664, 60, 70, 78, 30],
  "en_dancer_3/hair": [533, 1, 118, 173, 49, 9],
  "en_dancer_3/legL": [205, 288, 42, 132, 69, 189],
  "en_dancer_3/legR": [249, 288, 42, 132, 105, 189],
  "en_dancer_3/skirt": [178, 765, 100, 67, 58, 165],
  "en_dancer_3/wear": [1702, 765, 45, 41, 86, 191],
  "en_dancer_3/torso": [1402, 429, 76, 99, 70, 83],
  "en_dancer_3/arms": [505, 429, 138, 122, 39, 1],
  "en_dancer_3/head": [1874, 664, 60, 70, 78, 30],
  "en_enchantress_1/hair": [893, 1, 112, 171, 52, 9],
  "en_enchantress_1/legL": [293, 288, 42, 132, 69, 189],
  "en_enchantress_1/legR": [337, 288, 42, 132, 105, 189],
  "en_enchantress_1/skirt": [1480, 429, 100, 99, 58, 165],
  "en_enchantress_1/wear": [130, 765, 46, 69, 85, 191],
  "en_enchantress_1/torso": [1582, 429, 88, 99, 64, 83],
  "en_enchantress_1/armL": [843, 664, 33, 80, 57, 105],
  "en_enchantress_1/armR": [1, 1, 49, 285, 126, 22],
  "en_enchantress_1/head": [1936, 664, 60, 70, 78, 30],
  "en_enchantress_2/hair": [893, 1, 112, 171, 52, 9],
  "en_enchantress_2/legL": [381, 288, 42, 132, 69, 189],
  "en_enchantress_2/legR": [425, 288, 42, 132, 105, 189],
  "en_enchantress_2/skirt": [1158, 664, 100, 75, 58, 165],
  "en_enchantress_2/wear": [1608, 765, 45, 49, 86, 191],
  "en_enchantress_2/torso": [1672, 429, 76, 99, 70, 83],
  "en_enchantress_2/armL": [843, 664, 33, 80, 57, 105],
  "en_enchantress_2/armR": [1, 1, 49, 285, 126, 22],
  "en_enchantress_2/head": [1936, 664, 60, 70, 78, 30],
  "en_enchantress_3/hair": [893, 1, 112, 171, 52, 9],
  "en_enchantress_3/legL": [469, 288, 42, 132, 69, 189],
  "en_enchantress_3/legR": [513, 288, 42, 132, 105, 189],
  "en_enchantress_3/skirt": [984, 765, 100, 55, 58, 165],
  "en_enchantress_3/wear": [101, 837, 41, 29, 90, 191],
  "en_enchantress_3/torso": [1750, 429, 76, 99, 70, 83],
  "en_enchantress_3/armL": [843, 664, 33, 80, 57, 105],
  "en_enchantress_3/armR": [1, 1, 49, 285, 126, 22],
  "en_enchantress_3/head": [1936, 664, 60, 70, 78, 30],
  "en_icewitch_1/hair": [1007, 1, 112, 171, 52, 9],
  "en_icewitch_1/legL": [557, 288, 42, 132, 69, 189],
  "en_icewitch_1/legR": [601, 288, 42, 132, 105, 189],
  "en_icewitch_1/skirt": [1828, 429, 100, 99, 58, 165],
  "en_icewitch_1/wear": [130, 765, 46, 69, 85, 191],
  "en_icewitch_1/torso": [1930, 429, 88, 99, 64, 83],
  "en_icewitch_1/armL": [878, 664, 33, 80, 57, 105],
  "en_icewitch_1/armR": [772, 664, 69, 83, 126, 82],
  "en_icewitch_1/head": [951, 429, 102, 100, 57, 0],
  "en_icewitch_2/hair": [1007, 1, 112, 171, 52, 9],
  "en_icewitch_2/legL": [645, 288, 42, 132, 69, 189],
  "en_icewitch_2/legR": [689, 288, 42, 132, 105, 189],
  "en_icewitch_2/skirt": [1260, 664, 100, 75, 58, 165],
  "en_icewitch_2/wear": [1608, 765, 45, 49, 86, 191],
  "en_icewitch_2/torso": [1, 563, 76, 99, 70, 83],
  "en_icewitch_2/armL": [878, 664, 33, 80, 57, 105],
  "en_icewitch_2/armR": [772, 664, 69, 83, 126, 82],
  "en_icewitch_2/head": [951, 429, 102, 100, 57, 0],
  "en_icewitch_3/hair": [1007, 1, 112, 171, 52, 9],
  "en_icewitch_3/legL": [733, 288, 42, 132, 69, 189],
  "en_icewitch_3/legR": [777, 288, 42, 132, 105, 189],
  "en_icewitch_3/skirt": [882, 765, 100, 56, 58, 164],
  "en_icewitch_3/wear": [101, 837, 41, 29, 90, 191],
  "en_icewitch_3/torso": [79, 563, 76, 99, 70, 83],
  "en_icewitch_3/armL": [878, 664, 33, 80, 57, 105],
  "en_icewitch_3/armR": [772, 664, 69, 83, 126, 82],
  "en_icewitch_3/head": [951, 429, 102, 100, 57, 0],
  "en_burglar_1/back": [606, 765, 70, 64, 123, 74],
  "en_burglar_1/hair": [1459, 1, 104, 165, 56, 9],
  "en_burglar_1/legL": [821, 288, 42, 132, 69, 189],
  "en_burglar_1/legR": [865, 288, 42, 132, 105, 189],
  "en_burglar_1/skirt": [382, 765, 86, 66, 65, 165],
  "en_burglar_1/wear": [1997, 765, 45, 36, 86, 191],
  "en_burglar_1/torso": [157, 563, 88, 99, 64, 83],
  "en_burglar_1/armL": [913, 664, 33, 80, 57, 105],
  "en_burglar_1/armR": [1692, 664, 38, 72, 126, 105],
  "en_burglar_1/head": [710, 664, 60, 89, 78, 11],
  "en_burglar_2/back": [606, 765, 70, 64, 123, 74],
  "en_burglar_2/hair": [1459, 1, 104, 165, 56, 9],
  "en_burglar_2/legL": [909, 288, 42, 132, 69, 189],
  "en_burglar_2/legR": [953, 288, 42, 132, 105, 189],
  "en_burglar_2/skirt": [1432, 765, 86, 50, 65, 165],
  "en_burglar_2/wear": [144, 837, 41, 21, 90, 191],
  "en_burglar_2/torso": [247, 563, 76, 99, 70, 83],
  "en_burglar_2/armL": [913, 664, 33, 80, 57, 105],
  "en_burglar_2/armR": [1692, 664, 38, 72, 126, 105],
  "en_burglar_2/head": [710, 664, 60, 89, 78, 11],
  "en_burglar_3/back": [606, 765, 70, 64, 123, 74],
  "en_burglar_3/hair": [1459, 1, 104, 165, 56, 9],
  "en_burglar_3/legL": [997, 288, 42, 132, 69, 189],
  "en_burglar_3/legR": [1041, 288, 42, 132, 105, 189],
  "en_burglar_3/skirt": [1821, 765, 86, 38, 65, 165],
  "en_burglar_3/wear": [187, 837, 27, 12, 90, 191],
  "en_burglar_3/torso": [325, 563, 76, 99, 70, 83],
  "en_burglar_3/armL": [913, 664, 33, 80, 57, 105],
  "en_burglar_3/armR": [1692, 664, 38, 72, 126, 105],
  "en_burglar_3/head": [710, 664, 60, 89, 78, 11],
  "en_temptress_1/hair": [653, 1, 118, 173, 49, 9],
  "en_temptress_1/legL": [1085, 288, 42, 132, 69, 189],
  "en_temptress_1/legR": [1129, 288, 42, 132, 105, 189],
  "en_temptress_1/skirt": [1837, 1, 100, 143, 58, 165],
  "en_temptress_1/wear": [130, 765, 46, 69, 85, 191],
  "en_temptress_1/torso": [403, 563, 88, 99, 64, 83],
  "en_temptress_1/armL": [843, 664, 33, 80, 57, 105],
  "en_temptress_1/armR": [1749, 765, 70, 40, 126, 83],
  "en_temptress_1/head": [1, 765, 60, 70, 78, 30],
  "en_temptress_2/hair": [653, 1, 118, 173, 49, 9],
  "en_temptress_2/legL": [1085, 288, 42, 132, 69, 189],
  "en_temptress_2/legR": [1129, 288, 42, 132, 105, 189],
  "en_temptress_2/skirt": [747, 429, 100, 107, 58, 165],
  "en_temptress_2/wear": [130, 765, 46, 69, 85, 191],
  "en_temptress_2/torso": [493, 563, 76, 99, 70, 83],
  "en_temptress_2/armL": [843, 664, 33, 80, 57, 105],
  "en_temptress_2/armR": [1749, 765, 70, 40, 126, 83],
  "en_temptress_2/head": [1, 765, 60, 70, 78, 30],
  "en_temptress_3/hair": [653, 1, 118, 173, 49, 9],
  "en_temptress_3/legL": [1085, 288, 42, 132, 69, 189],
  "en_temptress_3/legR": [1129, 288, 42, 132, 105, 189],
  "en_temptress_3/skirt": [280, 765, 100, 67, 58, 165],
  "en_temptress_3/wear": [1702, 765, 45, 41, 86, 191],
  "en_temptress_3/torso": [571, 563, 76, 99, 70, 83],
  "en_temptress_3/armL": [843, 664, 33, 80, 57, 105],
  "en_temptress_3/armR": [1749, 765, 70, 40, 126, 83],
  "en_temptress_3/head": [1, 765, 60, 70, 78, 30],
  "en_cupid_1/wingL": [1086, 765, 69, 55, 14, 83],
  "en_cupid_1/wingR": [1157, 765, 69, 55, 133, 83],
  "en_cupid_1/hair": [1349, 1, 108, 168, 54, 9],
  "en_cupid_1/legL": [1173, 288, 42, 132, 69, 189],
  "en_cupid_1/legR": [1217, 288, 42, 132, 105, 189],
  "en_cupid_1/skirt": [649, 563, 100, 99, 58, 165],
  "en_cupid_1/wear": [130, 765, 46, 69, 85, 191],
  "en_cupid_1/torso": [751, 563, 88, 99, 64, 83],
  "en_cupid_1/armL": [948, 664, 33, 80, 57, 105],
  "en_cupid_1/armR": [1671, 1, 70, 158, 126, 81],
  "en_cupid_1/head": [63, 765, 65, 70, 78, 30],
  "en_cupid_2/wingL": [1086, 765, 69, 55, 14, 83],
  "en_cupid_2/wingR": [1157, 765, 69, 55, 133, 83],
  "en_cupid_2/hair": [1349, 1, 108, 168, 54, 9],
  "en_cupid_2/legL": [1261, 288, 42, 132, 69, 189],
  "en_cupid_2/legR": [1305, 288, 42, 132, 105, 189],
  "en_cupid_2/skirt": [1362, 664, 100, 75, 58, 165],
  "en_cupid_2/wear": [1608, 765, 45, 49, 86, 191],
  "en_cupid_2/torso": [841, 563, 76, 99, 70, 83],
  "en_cupid_2/armL": [948, 664, 33, 80, 57, 105],
  "en_cupid_2/armR": [1671, 1, 70, 158, 126, 81],
  "en_cupid_2/head": [63, 765, 65, 70, 78, 30],
  "en_cupid_3/wingL": [1086, 765, 69, 55, 14, 83],
  "en_cupid_3/wingR": [1157, 765, 69, 55, 133, 83],
  "en_cupid_3/hair": [1349, 1, 108, 168, 54, 9],
  "en_cupid_3/legL": [1349, 288, 42, 132, 69, 189],
  "en_cupid_3/legR": [1393, 288, 42, 132, 105, 189],
  "en_cupid_3/skirt": [1228, 765, 100, 55, 58, 165],
  "en_cupid_3/wear": [101, 837, 41, 29, 90, 191],
  "en_cupid_3/torso": [919, 563, 76, 99, 70, 83],
  "en_cupid_3/armL": [948, 664, 33, 80, 57, 105],
  "en_cupid_3/armR": [1671, 1, 70, 158, 126, 81],
  "en_cupid_3/head": [63, 765, 65, 70, 78, 30],
  "en_fatale_1/hair": [1743, 1, 92, 158, 62, 9],
  "en_fatale_1/legL": [1437, 288, 42, 132, 69, 189],
  "en_fatale_1/legR": [1481, 288, 42, 132, 105, 189],
  "en_fatale_1/skirt": [103, 288, 100, 135, 58, 165],
  "en_fatale_1/wear": [130, 765, 46, 69, 85, 191],
  "en_fatale_1/torso": [997, 563, 76, 99, 70, 83],
  "en_fatale_1/armL": [983, 664, 33, 80, 57, 105],
  "en_fatale_1/armR": [1732, 664, 38, 72, 126, 105],
  "en_fatale_1/head": [1628, 664, 62, 73, 77, 27],
  "en_fatale_2/hair": [1743, 1, 92, 158, 62, 9],
  "en_fatale_2/legL": [1437, 288, 42, 132, 69, 189],
  "en_fatale_2/legR": [1481, 288, 42, 132, 105, 189],
  "en_fatale_2/skirt": [1075, 563, 100, 99, 58, 165],
  "en_fatale_2/wear": [130, 765, 46, 69, 85, 191],
  "en_fatale_2/torso": [1177, 563, 76, 99, 70, 83],
  "en_fatale_2/armL": [983, 664, 33, 80, 57, 105],
  "en_fatale_2/armR": [1732, 664, 38, 72, 126, 105],
  "en_fatale_2/head": [1628, 664, 62, 73, 77, 27],
  "en_fatale_3/hair": [1743, 1, 92, 158, 62, 9],
  "en_fatale_3/legL": [1437, 288, 42, 132, 69, 189],
  "en_fatale_3/legR": [1481, 288, 42, 132, 105, 189],
  "en_fatale_3/skirt": [780, 765, 100, 59, 58, 165],
  "en_fatale_3/wear": [1, 837, 45, 33, 86, 191],
  "en_fatale_3/torso": [1255, 563, 76, 99, 70, 83],
  "en_fatale_3/armL": [983, 664, 33, 80, 57, 105],
  "en_fatale_3/armR": [1732, 664, 38, 72, 126, 105],
  "en_fatale_3/head": [1628, 664, 62, 73, 77, 27],
  "en_whip_1/back": [309, 429, 92, 128, 62, 118],
  "en_whip_1/hair": [1565, 1, 104, 165, 56, 9],
  "en_whip_1/legL": [821, 288, 42, 132, 69, 189],
  "en_whip_1/legR": [865, 288, 42, 132, 105, 189],
  "en_whip_1/skirt": [470, 765, 86, 66, 65, 165],
  "en_whip_1/wear": [1997, 765, 45, 36, 86, 191],
  "en_whip_1/torso": [1333, 563, 76, 99, 70, 83],
  "en_whip_1/armL": [1018, 664, 33, 80, 57, 105],
  "en_whip_1/armR": [444, 1, 87, 203, 126, 105],
  "en_whip_1/head": [1411, 563, 64, 99, 76, 1],
  "en_whip_2/back": [309, 429, 92, 128, 62, 118],
  "en_whip_2/hair": [1565, 1, 104, 165, 56, 9],
  "en_whip_2/legL": [1525, 288, 42, 132, 69, 189],
  "en_whip_2/legR": [1569, 288, 42, 132, 105, 189],
  "en_whip_2/skirt": [1520, 765, 86, 50, 65, 165],
  "en_whip_2/wear": [144, 837, 41, 21, 90, 191],
  "en_whip_2/torso": [1477, 563, 76, 99, 70, 83],
  "en_whip_2/armL": [1018, 664, 33, 80, 57, 105],
  "en_whip_2/armR": [444, 1, 87, 203, 126, 105],
  "en_whip_2/head": [1411, 563, 64, 99, 76, 1],
  "en_whip_3/back": [309, 429, 92, 128, 62, 118],
  "en_whip_3/hair": [1565, 1, 104, 165, 56, 9],
  "en_whip_3/legL": [1613, 288, 42, 132, 69, 189],
  "en_whip_3/legR": [1657, 288, 42, 132, 105, 189],
  "en_whip_3/skirt": [1909, 765, 86, 38, 65, 165],
  "en_whip_3/wear": [216, 837, 27, 12, 90, 191],
  "en_whip_3/torso": [1555, 563, 76, 99, 70, 83],
  "en_whip_3/armL": [1018, 664, 33, 80, 57, 105],
  "en_whip_3/armR": [444, 1, 87, 203, 126, 105],
  "en_whip_3/head": [1411, 563, 64, 99, 76, 1],
  "en_vampire_1/back": [116, 1, 162, 277, 27, 50],
  "en_vampire_1/hair": [1121, 1, 112, 171, 52, 9],
  "en_vampire_1/legL": [1701, 288, 42, 132, 69, 189],
  "en_vampire_1/legR": [1745, 288, 42, 132, 105, 189],
  "en_vampire_1/skirt": [403, 429, 100, 123, 58, 165],
  "en_vampire_1/wear": [130, 765, 46, 69, 85, 191],
  "en_vampire_1/torso": [1633, 563, 88, 99, 64, 83],
  "en_vampire_1/armL": [1053, 664, 33, 80, 57, 105],
  "en_vampire_1/armR": [48, 837, 51, 32, 126, 94],
  "en_vampire_1/head": [1464, 664, 60, 75, 78, 25],
  "en_vampire_2/back": [116, 1, 162, 277, 27, 50],
  "en_vampire_2/hair": [1121, 1, 112, 171, 52, 9],
  "en_vampire_2/legL": [1789, 288, 42, 132, 69, 189],
  "en_vampire_2/legR": [1833, 288, 42, 132, 105, 189],
  "en_vampire_2/skirt": [608, 664, 100, 91, 58, 165],
  "en_vampire_2/wear": [558, 765, 46, 65, 85, 191],
  "en_vampire_2/torso": [1723, 563, 76, 99, 70, 83],
  "en_vampire_2/armL": [1053, 664, 33, 80, 57, 105],
  "en_vampire_2/armR": [48, 837, 51, 32, 126, 94],
  "en_vampire_2/head": [1464, 664, 60, 75, 78, 25],
  "en_vampire_3/back": [116, 1, 162, 277, 27, 50],
  "en_vampire_3/hair": [1121, 1, 112, 171, 52, 9],
  "en_vampire_3/legL": [1877, 288, 42, 132, 69, 189],
  "en_vampire_3/legR": [1921, 288, 42, 132, 105, 189],
  "en_vampire_3/skirt": [678, 765, 100, 63, 58, 165],
  "en_vampire_3/wear": [1997, 765, 45, 36, 86, 191],
  "en_vampire_3/torso": [1801, 563, 76, 99, 70, 83],
  "en_vampire_3/armL": [1053, 664, 33, 80, 57, 105],
  "en_vampire_3/armR": [48, 837, 51, 32, 126, 94],
  "en_vampire_3/head": [1464, 664, 60, 75, 78, 25],
  "en_pirate_1/hair": [1235, 1, 112, 171, 52, 9],
  "en_pirate_1/legL": [1965, 288, 42, 132, 69, 189],
  "en_pirate_1/legR": [1, 429, 42, 132, 105, 189],
  "en_pirate_1/skirt": [1879, 563, 100, 99, 58, 165],
  "en_pirate_1/wear": [130, 765, 46, 69, 85, 191],
  "en_pirate_1/torso": [1, 664, 94, 99, 61, 83],
  "en_pirate_1/armL": [1088, 664, 33, 80, 57, 105],
  "en_pirate_1/armR": [535, 664, 71, 98, 126, 79],
  "en_pirate_1/head": [1055, 429, 115, 100, 57, 0],
  "en_pirate_2/hair": [1235, 1, 112, 171, 52, 9],
  "en_pirate_2/legL": [45, 429, 42, 132, 69, 189],
  "en_pirate_2/legR": [89, 429, 42, 132, 105, 189],
  "en_pirate_2/skirt": [1526, 664, 100, 75, 58, 165],
  "en_pirate_2/wear": [1608, 765, 45, 49, 86, 191],
  "en_pirate_2/torso": [97, 664, 94, 99, 61, 83],
  "en_pirate_2/armL": [1088, 664, 33, 80, 57, 105],
  "en_pirate_2/armR": [535, 664, 71, 98, 126, 79],
  "en_pirate_2/head": [1055, 429, 115, 100, 57, 0],
  "en_pirate_3/hair": [1235, 1, 112, 171, 52, 9],
  "en_pirate_3/legL": [133, 429, 42, 132, 69, 189],
  "en_pirate_3/legR": [177, 429, 42, 132, 105, 189],
  "en_pirate_3/skirt": [1330, 765, 100, 55, 58, 165],
  "en_pirate_3/wear": [101, 837, 41, 29, 90, 191],
  "en_pirate_3/torso": [193, 664, 94, 99, 61, 83],
  "en_pirate_3/armL": [1088, 664, 33, 80, 57, 105],
  "en_pirate_3/armR": [535, 664, 71, 98, 126, 79],
  "en_pirate_3/head": [1055, 429, 115, 100, 57, 0],
  "en_empress_1/back": [280, 1, 162, 229, 27, 98],
  "en_empress_1/hair": [773, 1, 118, 173, 49, 9],
  "en_empress_1/legL": [221, 429, 42, 132, 69, 189],
  "en_empress_1/legR": [265, 429, 42, 132, 105, 189],
  "en_empress_1/skirt": [1939, 1, 100, 143, 58, 165],
  "en_empress_1/wear": [130, 765, 46, 69, 85, 191],
  "en_empress_1/torso": [289, 664, 88, 99, 64, 83],
  "en_empress_1/armL": [1123, 664, 33, 80, 57, 105],
  "en_empress_1/armR": [52, 1, 62, 281, 126, 26],
  "en_empress_1/head": [1172, 429, 72, 100, 72, 0],
  "en_empress_2/back": [280, 1, 162, 229, 27, 98],
  "en_empress_2/hair": [773, 1, 118, 173, 49, 9],
  "en_empress_2/legL": [221, 429, 42, 132, 69, 189],
  "en_empress_2/legR": [265, 429, 42, 132, 105, 189],
  "en_empress_2/skirt": [849, 429, 100, 107, 58, 165],
  "en_empress_2/wear": [130, 765, 46, 69, 85, 191],
  "en_empress_2/torso": [379, 664, 76, 99, 70, 83],
  "en_empress_2/armL": [1123, 664, 33, 80, 57, 105],
  "en_empress_2/armR": [52, 1, 62, 281, 126, 26],
  "en_empress_2/head": [1172, 429, 72, 100, 72, 0],
  "en_empress_3/back": [280, 1, 162, 229, 27, 98],
  "en_empress_3/hair": [773, 1, 118, 173, 49, 9],
  "en_empress_3/legL": [221, 429, 42, 132, 69, 189],
  "en_empress_3/legR": [265, 429, 42, 132, 105, 189],
  "en_empress_3/skirt": [1772, 664, 100, 71, 58, 165],
  "en_empress_3/wear": [1655, 765, 45, 45, 86, 191],
  "en_empress_3/torso": [457, 664, 76, 99, 70, 83],
  "en_empress_3/armL": [1123, 664, 33, 80, 57, 105],
  "en_empress_3/armR": [52, 1, 62, 281, 126, 26],
  "en_empress_3/head": [1172, 429, 72, 100, 72, 0]
};

// Distances are in field pixels. Joint angles are in degrees in the original figure's coordinates.
const gait = (stride, lift, swing, sway, attack, fall) => ({stride, lift, swing, sway, attack, fall});
const VILLAIN_GAITS = {
  dancer: gait(108, 9, 13, 6, 'ribbon', 'spin'),
  enchantress: gait(93, 4, 6, 3, 'ward', 'kneel'),
  icewitch: gait(86, 5, 8, 2, 'shard', 'freeze'),
  burglar: gait(81, 13, 20, 6, 'snatch', 'tumble'),
  temptress: gait(108, 5, 8, 5, 'beckon', 'fold'),
  cupid: gait(96, 8, 9, 3, 'draw', 'flutter'),
  fatale: gait(102, 8, 12, 5, 'kiss', 'fold'),
  whip: gait(98, 7, 10, 4, 'lash', 'kneel'),
  vampire: gait(104, 4, 8, 3, 'drain', 'shroud'),
  pirate: gait(94, 8, 14, 6, 'broadside', 'tumble'),
  empress: gait(108, 4, 5, 2, 'sceptre', 'freeze'),
};

// An action loads the body, crosses its contact pose on the gameplay event, then settles.
const gesture = (lean, weapon, free, dip, head) => ({lean, weapon, free, dip, head});
const action = (lead, settle, load, contact, recoilTime=0) => ({lead, settle, load, contact, recoilTime});
const GESTURES = {
  ribbon: action(.38,.40,gesture(-14,-9,0,3,6),gesture(22,14,0,-2,-10)),
  ward: action(.62,.50,gesture(7,-20,18,4,5),gesture(-8,-68,-36,-3,-7)),
  shard: action(.46,.33,gesture(-16,-57,12,5,8),gesture(14,-13,-21,-2,-6)),
  snatch: action(.36,.39,gesture(-10,20,-15,9,7),gesture(20,-68,24,13,-11)),
  beckon: action(.62,.56,gesture(-9,-18,8,2,8),gesture(12,26,-26,-1,-12)),
  draw: action(.62,.36,gesture(-13,-42,-62,3,7),gesture(8,-47,23,-3,-6),.065),
  kiss: action(.45,.42,gesture(-10,-87,8,4,9),gesture(16,-52,-20,-3,-12)),
  lash: action(.42,.38,gesture(-20,-80,28,5,10),gesture(21,29,-32,1,-7)),
  yank: action(.60,.52,gesture(14,27,-16,4,-6),gesture(-22,-73,29,9,12)),
  drain: action(.50,.46,gesture(-9,-48,10,4,9),gesture(19,27,-35,0,-13)),
  broadside: action(.75,.62,gesture(12,-52,-28,7,-6),gesture(-19,20,35,13,12),.090),
  sceptre: action(.55,.50,gesture(-10,-52,19,2,9),gesture(11,12,-22,8,-7)),
  bats: action(.64,.55,gesture(8,28,-12,8,9),gesture(-12,-64,58,-6,-12)),
  nova: action(.80,.68,gesture(-9,-66,-22,-3,-10),gesture(12,14,55,11,8)),
  maidens: action(.54,.46,gesture(4,18,6,4,4),gesture(-10,-43,-49,-4,-8)),
  dodge: action(.12,.34,gesture(0,0,0,0,0),gesture(-26,-16,0,13,15),.060),
};
const limit01 = x => Math.max(0,Math.min(1,x));
const smooth01 = x => { const t=limit01(x); return t*t*(3-2*t); };

function signalVillain(e, name) {
  if (!e.rig) {
    if (e.anim?.bossClips) { if (name!=='dodge') e.pendingSignal=name||'basic'; return; }
    // A Temptress already holding an archer does not cast again.
    if (e.anim?.act && !(e.type==='temptress' && e.luring && !name)) { e.actClip=name==='dodge'?'dodge':'basic'; e.actAge=0; }
    return;
  }
  const basic=VILLAIN_GAITS[e.type].attack;
  // A simultaneous wall blow must not hide a freshly released boss power.
  if (!name && e.gesture && e.gesture!==basic && e.gestureAge<.16) return;
  e.gesture = name || basic;
  e.gestureAge = 0;
  const g=GESTURES[e.gesture];
  e.releaseFrom=g.recoilTime && Number.isFinite(e.rig.pose?.lean) ? {...e.rig.pose} : null;
}

function reactVillain(e, options = {}, blocked = false) {
  if (options.burn || !(e.rig || e.paintedMotion)) return;
  const direction=Number.isFinite(options.sourceX) ? Math.sign(e.x-options.sourceX) : e.hitDir;
  // The lethal impact owns the first defeat pose, even during an earlier recoil.
  if (e.hp<=0) {e.recoilDir=direction || e.recoilDir || e.swingDir || 1;return;}
  const heavy = options.crit || options.blast || options.melee;
  const force = blocked ? .42 : heavy ? 1.55 : .90;
  // A stream of arrows may strengthen a recoil, but cannot pin it on its first pose.
  const strength = force * (e.def.boss ? .64 : 1);
  if (e.recoilAge < .16 && strength <= e.recoilForce) return;
  e.recoilAge = 0;
  e.recoilForce = strength;
  e.recoilDir = direction || e.recoilDir || e.swingDir || 1;
}

function villainRecoil(e, dt) {
  if (!(e.recoilAge < .38)) return 0;
  const t=e.recoilAge;
  e.recoilAge += dt;
  // Snap away, catch weight, and overshoot slightly on the return.
  return e.recoilForce * (t<.055 ? .35+.65*smooth01(t/.055) :
    t<.23 ? 1-smooth01((t-.055)/.175) : -.16*Math.sin(Math.PI*(t-.23)/.15));
}

const gestureAxes=['lean','weapon','free','head','dip'];
function blendGesture(pose, shape, weight) {
  for (const axis of gestureAxes) pose[axis]+=(shape[axis]-pose[axis])*weight;
}

function anticipate(e, slow, pose) {
  const basic=VILLAIN_GAITS[e.type].attack;
  let kind=basic, remaining=Infinity;
  if (e.state==='attack' || e.state==='shoot') remaining=e.atkT;
  else if (e.state==='walk' && (e.def.steal || (e.def.knockout && e.hasArcherTarget!==false))) remaining=(e.stopY-e.y)/Math.max(1,e.speed);
  // Boss powers and the whip's yank have independent simulation clocks.
  for (const [ability, seconds] of e.rig.specials) {
    if (ability==='maidens' && !e.phase2) continue;
    if (ability==='yank' && (e.state!=='attack' || e.hasArcherTarget===false)) continue;
    const time=e[seconds]*(slow||1);
    if (time<remaining) { kind=ability; remaining=time; }
  }
  const g=GESTURES[kind];
  if (remaining>=g.lead) return;
  // Slashes and casts travel into contact. Bows and cannon orders stay braced
  // until the projectile actually leaves, then recoil in response.
  const travel=g.recoilTime ? 0 : Math.min(.15,g.lead*.36);
  const wind=smooth01((g.lead-remaining)/(g.lead-travel));
  blendGesture(pose,g.load,wind);
  const sweep=travel ? smooth01(1-remaining/travel) : 0;
  if (sweep) blendGesture(pose,g.contact,sweep);
  pose.cloth-=.36*wind*(g.load.lean+(g.contact.lean-g.load.lean)*sweep);
}

function sampleVillain(e, slow, dt, distance) {
  const rig=e.rig, pose=rig.pose, style=VILLAIN_GAITS[e.type];
  const moving=e.state==='walk'||e.state==='flee'||e.state==='retreat';
  if (moving) rig.phase += distance*Math.PI*2/style.stride;
  const target=moving && distance>.01 ? 1 : 0;
  rig.weight += (target-rig.weight)*(1-Math.exp(-15*dt));
  rig.clock += dt*slow;
  const step=Math.sin(rig.phase)*rig.weight, foot=Math.cos(rig.phase)*rig.weight;
  const breath=Math.sin(rig.clock*2.4+e.phase);
  pose.x=step*style.sway*.52;
  pose.dip=Math.abs(foot)*style.lift*.25 + breath*.40;
  pose.lean=step*style.sway*.60;
  pose.head=-pose.lean*.50+breath*1.3;
  pose.free=step*style.swing;
  pose.weapon=-step*style.swing*.80;
  pose.legL=-step*style.swing*.72;
  pose.legR=-pose.legL;
  pose.liftL=Math.max(0,foot)*style.lift;
  pose.liftR=Math.max(0,-foot)*style.lift;
  pose.cloth=-step*style.sway;
  pose.wing=8+14*Math.sin(rig.clock*6+e.phase);
  if (e.type==='cupid') pose.dip-=3+3*Math.cos(rig.clock*6+e.phase);
  if (e.type==='burglar') {pose.dip+=4;pose.lean+=e.state==='flee'?-10:7;}
  const active=GESTURES[e.gesture];
  if (active && e.gestureAge<active.settle) {
    const age=e.gestureAge;
    if (age<active.recoilTime) {
      const from=e.releaseFrom || active.load;
      blendGesture(pose,from,1);
      blendGesture(pose,active.contact,smooth01(age/active.recoilTime));
      pose.cloth-=pose.lean*.36;
    } else {
      const hold=active.recoilTime+.055;
      const weight=1-smooth01((age-hold)/(active.settle-hold));
      blendGesture(pose,active.contact,weight);
      pose.cloth-=active.contact.lean*.36*weight;
    }
    e.gestureAge+=dt*slow;
  } else anticipate(e,slow,pose);
  const hit=villainRecoil(e,dt), away=e.recoilDir || 1;
  pose.x+=hit*away*4;
  pose.lean+=hit*away*13;
  pose.head-=hit*away*16;
  pose.weapon-=hit*22;
  pose.free+=hit*14;
  pose.dip+=Math.abs(hit)*4;
  return pose;
}

const restPose = {x:0,dip:0,lean:0,head:0,weapon:0,free:0,legL:0,legR:0,liftL:0,liftR:0,cloth:0,wing:0};
const fallen = (x,dip,lean,head,weapon,free,legs,cloth,wing=0) =>
  ({x,dip,lean,head,weapon,free,legL:legs,legR:-legs*.55,liftL:Math.min(5,dip*.14),liftR:0,cloth,wing});
const FALLS = {
  spin: fallen(10,32,58,-22,19,-19,33,-28),
  kneel: fallen(-3,43,-22,29,25,-18,12,-8),
  tumble: fallen(18,37,69,-19,-30,35,37,-21),
  fold: fallen(5,36,32,20,-45,-22,17,-12),
  flutter: fallen(-8,36,-44,21,16,-30,20,16,57),
  shroud: fallen(1,43,-28,26,64,-58,13,31),
  freeze: fallen(-6,33,-35,-9,-24,18,8,3),
};

function defeatVillainPose(e, start, progress) {
  const p=e.rig.pose, end=FALLS[VILLAIN_GAITS[e.type].fall], dir=e.recoilDir||e.swingDir||1;
  const buckle=smooth01((progress-.12)/.59), jolt=Math.sin(Math.PI*limit01(progress/.32))*(1-buckle);
  for (const k of Object.keys(restPose)) p[k]=start[k]+(end[k]-start[k])*buckle;
  p.lean+=dir*15*jolt; p.head-=dir*12*jolt; p.free+=18*jolt;
  p.dip-=4*jolt;
  e.rig.apply();
  e.s.setAlpha(1-smooth01((progress-.73)/.27));
}

function villainClips(type) {
  const style=VILLAIN_GAITS[type];
  const names=style?['walk',style.attack,'hit','defeat']:['hit','defeat'];
  if (type==='dancer') names.push('dodge');
  if (type==='whip') names.push('yank');
  if (type==='vampire') names.push('bats');
  if (type==='empress') names.push('nova','maidens');
  return names.map(name=>({name,actorClip:true,frames:Array.from({length:24},(_,i)=>i),fps:name==='hit'?40:24}));
}

// Sample at an absolute time so dragging the Lab scrubber backwards gives the same pose.
function previewVillainRig(e, clip, progress) {
  const rig=e.rig, gait=VILLAIN_GAITS[e.type], g=GESTURES[clip];
  e.state=clip==='walk'?'walk':'shoot';e.atkT=Infinity;e.gesture=null;e.releaseFrom=null;e.recoilAge=Infinity;
  rig.weight=clip==='walk'?1:0;rig.phase=progress*2*Math.PI;rig.clock=progress;
  if (clip==='hit') { e.recoilAge=progress*.38;e.recoilForce=1.45;e.recoilDir=-1; }
  if (g) {
    const t=progress*(g.lead+g.settle)-g.lead;
    if (t>=0) {e.gesture=clip;e.gestureAge=t;}
    else if (clip===gait.attack) e.atkT=-t;
    else {
      const special=rig.specials.find(([ability])=>ability===clip);
      if (special) {e[special[1]]=-t;e.phase2=true;if(clip==='yank')e.state='attack';}
    }
  }
  sampleVillain(e,1,0,0);
  for (const [,clock] of rig.specials) e[clock]=Infinity;
  if (clip==='defeat') defeatVillainPose(e,{...restPose},progress); else rig.apply();
}


const VILLAIN_ATLAS = 'villain-parts';

class VillainRig {
  static available(scene, type, outfit) {
    return Boolean(VILLAIN_GAITS[type] && scene.textures.exists(VILLAIN_ATLAS) && VILLAIN_PARTS[outfit+'/torso']);
  }

  constructor(scene, type, outfit, x, y, boss) {
    const height=boss?445:238, unit=height/170;
    this.root=scene.add.container(x,y).setSize(boss?283:151,height).setDepth(10);
    this.unit=scene.add.container(0,0).setScale(unit);
    this.root.add(this.unit);
    this.shadow=scene.add.ellipse(0,1,42,8,0x201829,.24);
    this.unit.add(this.shadow);
    this.skeleton=scene.add.container(0,-72);
    this.unit.add(this.skeleton);
    this.phase=0; this.clock=0; this.weight=0; this.pose={};
    this.specials=type==='vampire'?[['bats','batT']]:type==='empress'?[['nova','novaT'],['maidens','maidT']]:
      type==='whip'?[['yank','yankT']]:[];
    this.surfaces=[];
    const texture=scene.textures.get(VILLAIN_ATLAS);
    // All artwork coordinates share a hip at (50,87) and the soles at y=159.
    // Set origins in the untrimmed figure so weapons rotate around their wielding shoulder.
    const part=(parent,name,px,py)=>{
      const frame=outfit+'/'+name, rect=VILLAIN_PARTS[frame];
      if (!rect) return null;
      const [ax,ay,w,h,left,top]=rect;
      if (!texture.has(frame)) texture.add(frame,0,ax,ay,w,h);
      const sprite=scene.add.image(px-50,py-87,VILLAIN_ATLAS,frame)
        .setOrigin(((px+4)*2-left)/w,(py*2-top)/h).setScale(.5);
      parent.add(sprite);this.surfaces.push(sprite);
      return sprite;
    };
    this.backGroup=scene.add.container(0,0);
    this.skeleton.add(this.backGroup);
    this.back=part(this.backGroup,'back',50,54);
    this.wingL=part(this.backGroup,'wingL',37,54);
    this.wingR=part(this.backGroup,'wingR',63,54);
    this.hair=part(this.backGroup,'hair',50,31);
    this.legL=part(this.skeleton,'legL',41,97);
    this.legR=part(this.skeleton,'legR',59,97);
    this.skirt=part(this.skeleton,'skirt',50,87);
    this.wear=part(this.skeleton,'wear',50,87).setVisible(false);
    this.upper=scene.add.container(0,0);
    this.skeleton.add(this.upper);
    part(this.upper,'torso',50,87);
    this.armL=part(this.upper,'armL',35.75,57);
    this.armR=part(this.upper,'armR',64.25,57);
    this.veil=part(this.upper,'arms',50,57);
    this.head=part(this.upper,'head',50,46);
  }

  apply() {
    const p=this.pose;
    this.skeleton.setPosition(p.x,-72+p.dip);
    this.upper.angle=this.backGroup.angle=p.lean;
    this.head.angle=p.head;
    this.hair.angle=p.cloth*.45;
    if (this.back) {
      this.back.angle=p.cloth*.46;
      this.back.scaleY=.5*(1-Math.max(0,p.dip)/110);
    }
    if (this.wingL) {this.wingL.angle=-p.wing;this.wingR.angle=p.wing;}
    this.skirt.angle=this.wear.angle=p.cloth*.64;
    this.skirt.scaleY=this.wear.scaleY=.5*(1-Math.max(0,p.dip)/78);
    this.legL.angle=p.legL;this.legR.angle=p.legR;
    this.legL.scaleY=.5*Math.max(.23,1-(p.dip+p.liftL)/62);
    this.legR.scaleY=.5*Math.max(.23,1-(p.dip+p.liftR)/62);
    if (this.armL) this.armL.angle=p.free;
    if (this.armR) this.armR.angle=p.weapon;
    if (this.veil) this.veil.angle=p.weapon*.50;
    this.shadow.scaleX=1+Math.max(0,p.dip)*.007;
  }

  setWear(level) { this.wear.setVisible(level>0).setAlpha(level===2?1:.53); }

  tint(color, fill=false) {
    if (this.color===color && this.fill===fill) return;
    this.color=color; this.fill=fill;
    for (const part of this.surfaces) {
      if (color===null) part.clearTint();
      else if (fill) part.setTintFill(color);
      else part.setTint(color);
    }
  }
}

return {VillainRig, sampleVillain, signalVillain, reactVillain, villainRecoil, defeatVillainPose, villainClips, previewVillainRig};
})();
// Developer-only sandbox. The controller lives outside the Phaser canvas so its
// selectors and preview scrubber remain usable even while battle time is paused.

const LAB_SPEEDS = [.5, 1, 2];
const LAB_MAX_ENEMIES = 48;
function labSettings(data = {}) {
  return { tier: Math.max(1, Math.min(3, Math.floor(Number(data.tier)||1))),
    speed: LAB_SPEEDS.includes(Number(data.speed)) ? Number(data.speed) : 1,
    invincible: data.invincible !== false, fire: data.fire !== false, castlePreview: castlePreviewLevel(data.castlePreview), battlefield: battlefieldIndex(data.battlefield) };
}
// Both preview surfaces use combat frame numbers and the same cast clock.
const BOSS_MOVES={
  vampire:{a:'Claw strike',b:'Blood drain',c:'Summon bats'},
  pirate:{a:'Sabre flourish',b:'Cannon shot',c:'Cannon barrage'},
  empress:{a:'Ice strike',b:'Frost nova',c:'Summon Ice Witches'},
  usurper:{a:'Command',b:'Blow a kiss',c:'Royal Aegis',d:'Charge',plant:'Plant feet',step:'Step forward'},
  succubus:{a:'Tail lash',b:'Drain kiss',c:'Wing swoop'}
};
function previewLabel(clip){
  const name=clip.label||clip.name.replace(/([a-z])([A-Z])/g,'$1 $2');
  return name[0].toUpperCase()+name.slice(1);
}
function previewRate(seq){return String(Math.round(seq.fps*10)/10);}
function labSequences(scene, character, tier) {
  const key = character === 'queen' ? heroKey('queen',scene.outfit||'base',tier) : character === 'ally' ? `ally_${tier}` :
    character === 'royalGuard' ? 'royal_guard' : character === 'king' ? heroKey('king',scene.outfit||'base',tier) : ENEMIES[character] ? enemyArtKey(scene,ENEMIES[character],tier) : '';
  if(!key)return [];
  const a=animFor(scene,key);
  if(!a && VillainRig.available(scene,character,key)) return villainClips(character);
  if(!a)return scene.textures.exists(key)?[{name:'Static artwork',key,frames:['__BASE'],fps:1}]:[];
  const result=[];
  const main=animTex(a);
  // A compact Codex preview can use only the base page of an interleaved
  // HD clip. Do not skip frames in the Lab, which loads the live combat sheet.
  const baseOnly=!!scene.textures.get?.(main)?.gwPreviewBase;
  for(const [name,frames] of Object.entries(a)) {
    if(name==='oldWalk'||name==='charge'&&a.bossClips?.d)continue;
    if(a.amazon&&((name==='walk'&&a.smoothWalk)||(name==='exposedWalk'&&a.smoothExposedWalk)))continue;
    if(name==='idle'&&Number.isInteger(frames)){result.push({name,key:animTex(a),frames:[frames],fps:1});continue;}
    if(!Array.isArray(frames)||name==='bow'||!frames.length||!frames.every(Number.isInteger))continue;
    const extra=name==='climb'?'climb':name.startsWith('wall')?'wall':name==='barrage'?'barrage':(name==='smitten'||name==='runHome'||name==='runOut'||(a.turnOnExtra&&name.startsWith('turn')))?'smitten':null;
    const texture=extra?runnerExtraTex(a,extra):animTex(a);
    if(texture && scene.textures.exists(texture))result.push({name,key:texture,frames:a.directional&&(name==='shoot'||name.startsWith('aim'))?[...frames,...frames.slice(1,7).reverse()]:frames,fps:extra==='smitten'&&name.startsWith('turn')?44:extra==='smitten'&&name.startsWith('run')?11:extra==='smitten'?(a.smittenFps||9):a.directional&&extra!=='barrage'?(name.startsWith('walk')?36:name.startsWith('turn')?52:(name==='shoot'||name.startsWith('aim'))?45:24):extra==='wall'?(a.wallFps||10):extra==='climb'?(a.climbFps||10):extra==='barrage'?(a.barrageFps||16):a.amazon&&name==='smoothWalk'?frames.length*10/a.walk.length:a.amazon&&name==='smoothExposedWalk'?frames.length*12/a.exposedWalk.length:a.amazon&&name==='exposedWalk'?12:(a.fps||10)});
  }
  for(const seq of result){
    if(seq.name==='smoothWalk')seq.name='walk';
    else if(seq.name==='smoothExposedWalk')seq.name='exposedWalk';
    if(seq.name==='defeat'&&a.bossClips)seq.fps=1000/(a.defeatStep||83);
    if(seq.name==='idle'&&a.idleRate)seq.fps=a.idleRate;
    if(seq.name==='act'&&a.step)seq.fps=1/a.step;
  }
  if(a.bossClips){
    const labels={...BOSS_MOVES[character],hit:'Hit reaction',last:'Last stand'};
    const seen=new Set(result.map(seq=>seq.frames.join(',')));
    for(const [id,clip] of Object.entries(a.bossClips)){
      const frames=clip.frames;
      // The Usurper's last stand repeats the charge.
      if(!frames?.length||seen.has(frames.join(',')))continue;
      seen.add(frames.join(','));
      result.push({name:'boss-'+id,label:labels[id]||id,key:main,frames,fps:1/(a.step||.07)});
    }
  }
  if(baseOnly)for(const seq of result)if(seq.key===main){
    seq.frames=seq.frames.filter((_,i)=>i%2===0);seq.fps/=2;
  }
  if(a.travelUrl && scene.textures.exists(runnerExtraTex(a,'travel'))){
    for(const [row,name] of ['Lured away','Rescued'].entries())
      result.push({name,key:runnerExtraTex(a,'travel'),frames:Array.from({length:8},(_,i)=>row*8+i),fps:18});
  }
  if(a.defenseUrl && scene.textures.exists(runnerExtraTex(a,'defense'))) {
    for(const [row,name] of ['Guard right','Guard left','Dagger right','Dagger left','Hit recoil','Equip dagger','Return to bow'].entries()) {
      result.push({name,key:runnerExtraTex(a,'defense'),frames:Array.from({length:8},(_,i)=>row*8+i),fps:12});
    }
  }
  if (['grunt','runner','archer'].includes(character)) result.push(...villainClips(character));
  else if(FALL_STYLE[character]&&!result.some(v=>v.name==='defeat'))result.push({name:'defeat',actorClip:true,frames:Array.from({length:31},(_,i)=>i),fps:30});
  const fall=fieldFallKey(scene,a);
  const collapse=result.find(v=>v.name==='defeat'&&v.actorClip);
  if(collapse&&fall){
    const {start,release}=fallTiming(character);
    Object.assign(collapse,{actorClip:false,key:fall,frames:Array.from({length:12},(_,i)=>i),fps:12000/(release-start)});
  }else if(collapse&&FALL_STYLE[character]){
    collapse.frames=Array.from({length:character==='boss'?43:31},(_,i)=>i);
    collapse.fps=30;
    const backup=runnerExtraTex(a,'legacyFall');
    if(backup&&scene.textures.exists(backup))collapse.fall=backup;
  }
  const order=s=>s.name==='walk'?0:s.name==='defeat'?2:1;
  return result.sort((a,b)=>order(a)-order(b));
}

const LAB_CSS = `
#gw-lab-overlay {position:fixed;inset:0;z-index:10000;display:flex;justify-content:center;align-items:center;background:rgba(6,16,13,.82);font:14px/1.45 system-ui,sans-serif;color:#f2ebd7;padding:12px;box-sizing:border-box;touch-action:pan-y;}
#gw-lab-overlay * {box-sizing:border-box;}
#gw-lab-overlay [hidden] {display:none!important;}
#gw-lab-panel {width:min(100%,560px);max-height:calc(100% - env(safe-area-inset-top) - env(safe-area-inset-bottom));display:flex;flex-direction:column;border:1px solid #9b8657;border-radius:16px;background:#172a23;box-shadow:0 18px 60px #0009;overflow:hidden;}
#gw-lab-panel header {padding:16px 18px 12px;border-bottom:1px solid #ffffff1a;background:#20382e;}
#gw-lab-panel h2 {font-size:23px;letter-spacing:.015em;line-height:1.1;margin:3px 0 5px;color:#f4dca3;}
#gw-lab-panel h3 {font-size:14px;letter-spacing:.045em;text-transform:uppercase;margin:0 0 10px;color:#dfc995;}
#gw-lab-panel p {margin:4px 0 8px;color:#c5d1c4;font-size:12px;}
#gw-lab-panel .lab-body {min-height:0;overflow:auto;touch-action:pan-y;overscroll-behavior:contain;padding:14px 18px;}
#gw-lab-panel section {padding:13px 0;border-bottom:1px solid #ffffff18;}
#gw-lab-panel section:first-child {padding-top:0;}
#gw-lab-panel .lab-grid {display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:end;}
#gw-lab-panel .lab-row {display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:9px;}
#gw-lab-panel label {display:flex;flex-direction:column;gap:4px;font-size:12px;color:#c8d3c9;min-width:0;}
#gw-lab-panel .check {flex-direction:row;align-items:center;gap:8px;padding:5px 0;font-size:13px;}
#gw-lab-panel input[type=checkbox] {accent-color:#d4b674;width:18px;height:18px;}
#gw-lab-panel select,#gw-lab-panel button {font:inherit;min-height:40px;color:#f4eedb;border:1px solid #64756a;border-radius:8px;background:#2d4439;padding:8px 10px;touch-action:manipulation;}
#gw-lab-panel select {width:100%;font-size:14px;}
#gw-lab-panel button {cursor:pointer;font-weight:600;flex:1 1 auto;}
#gw-lab-panel button.primary {background:#d6bb7f;color:#1b2d24;border-color:#d6bb7f;}
#gw-lab-panel button[aria-pressed=true] {border-color:#d6bb7f;color:#ffe2a3;background:#394d39;}
#gw-lab-panel button:disabled {opacity:.45;cursor:default;}
#gw-lab-panel button:focus-visible,#gw-lab-panel select:focus-visible {outline:2px solid #f6db98;outline-offset:2px;}
#gw-lab-panel footer {padding:10px 18px 14px;border-top:1px solid #ffffff1a;background:#20382e;}
#gw-lab-panel .lab-kicker {font-size:11px;font-weight:700;color:#b6c7b9;letter-spacing:.12em;}
#gw-lab-status {min-height:20px;color:#f0d49a;font-size:12px;margin:4px 0;}
#gw-lab-preview[hidden]{display:none;}
#gw-lab-preview {display:block;width:100%;height:auto;max-height:250px;background:repeating-conic-gradient(#263b31 0% 25%,#30483c 0% 50%) 50% / 24px 24px;border:1px solid #65766a;border-radius:10px;margin:12px 0 6px;}
#gw-lab-panel input[type=range] {width:100%;accent-color:#d6bb7f;touch-action:pan-x;}
`;

function previewContext(canvas) {
  try{
    const context=canvas.getContext('2d');
    return context&&!context.isContextLost?.()?context:null;
  }catch{return null;}
}
function drawPreviewFrame(scene,owner,type,tier,ctx,canvas,seq,index){
  if(seq.actorClip){
    const def=ENEMIES[type], clip=seq.name, progress=index/Math.max(1,seq.frames.length-1);
    if (!owner.previewActor) {
      const key=enemyArtKey(scene,def,tier), anim=animFor(scene,key);
      const rig=anim?null:new VillainRig(scene,type,key,0,0,def.boss);
      const s=rig?rig.root:scene.add.image(0,0,animTex(anim),anim.walk[0]).setOrigin(anim.ox,anim.oy);
      s.removeFromDisplayList();
      owner.previewActor={type,def,rig,anim,s,x:0,y:0,phase:0,swingDir:1,stepDistance:0,
        kick:0,walkPh:0,speed:def.speed,stopY:1000,batT:Infinity,novaT:Infinity,maidT:Infinity,yankT:Infinity};
    }
    const e=owner.previewActor, s=e.s;
    s.setPosition(0,0).setAngle(0).setScale(1).setAlpha(1);
    if (e.rig) previewVillainRig(e,clip,progress);
    else {
      e.state='walk';e.recoilAge=clip==='hit'?progress*.38:Infinity;e.recoilDir=-1;e.recoilForce=1.45;
      if(clip!=='defeat')GameScene.prototype.animatePaintedVillain.call(GameScene.prototype,e,1,0);
      if(clip==='defeat'){
        // Use the same reaction and landing as combat. The gallery keeps the
        // settled body visible for inspection rather than fading it away.
        const ms=index*1000/seq.fps;
        const k=Math.min((canvas.height-10)/1.22,canvas.width/1.48);
        const draw=(skin,pose)=>{
          ctx.save();ctx.translate(canvas.width/2,canvas.height-.17*k);ctx.scale(k,k);
          if(pose)drawFallenBody(ctx,skin,pose,1);
          else ctx.drawImage(skin.image,skin.sx,skin.sy,skin.sw,skin.sh,-skin.ox*skin.ratio,-skin.oy,skin.ratio,1);
          ctx.restore();
        };
        if(type==='grunt'&&seq.fall&&ms>=368){
          const f=scene.textures.get(seq.fall)?.get?.(ms<500?7:ms<635?8:9);
          if(f?.source?.image){
            draw({image:f.source.image,sx:f.cutX,sy:f.cutY,sw:f.gwCut?.w??f.cutWidth,sh:f.gwCut?.h??f.cutHeight,
              ox:e.anim.ox,oy:261/277,ratio:191/277},null);return;
          }
        }
        const wind=type==='boss'&&ms<275;
        const skin=fallSurface(scene,e,true,wind?e.anim.hit[Math.min(4,Math.floor(ms/56))]:null);
        if(skin){
          const duration=type==='grunt'&&seq.fall?650:type==='runner'?620:type==='boss'?845:750;
          const p=Math.max(0,Math.min(1,(ms-(type==='boss'?275:0))/duration));
          draw(skin,wind?null:fallRigPose(type,p));return;
        }
      }
    }
    const extent=e.rig?s.height:e.anim.fh;
    const scale=Math.min((canvas.height-24)/extent,(canvas.width-30)/extent);
    ctx.save();ctx.translate(canvas.width/2,canvas.height-13);ctx.scale(scale,scale);
    ctx.globalAlpha=s.alpha;
    for (const part of e.rig?e.rig.surfaces:[s]) {
      if (!part.visible) continue;
      const f=part.frame, m=part.getWorldTransformMatrix();
      ctx.save();ctx.transform(m.a,m.b,m.c,m.d,m.tx,m.ty);
      ctx.drawImage(f.source.image,f.cutX,f.cutY,f.gwCut?.w??f.cutWidth,f.gwCut?.h??f.cutHeight,-part.displayOriginX,-part.displayOriginY,f.gwCut?.sw??f.cutWidth,f.gwCut?.sh??f.cutHeight);
      ctx.restore();
    }
    ctx.restore();
  } else {
    const f=scene.textures.get(seq.key).get(seq.frames[index]),image=f?.source?.image;
    if(!image||!f.cutWidth||!f.cutHeight)return;
    const fw=f.realWidth||f.cutWidth,fh=f.realHeight||f.cutHeight,k=Math.min((canvas.width-24)/fw,(canvas.height-18)/fh);
    const dx=(canvas.width-fw*k)/2+(f.x||0)*k,dy=canvas.height-fh*k-9+(f.y||0)*k;
    ctx.drawImage(image,f.cutX,f.cutY,f.gwCut?.w??f.cutWidth,f.gwCut?.h??f.cutHeight,dx,dy,(f.gwCut?.sw??f.cutWidth)*k,(f.gwCut?.sh??f.cutHeight)*k);
  }
}
class DeveloperLab {
  constructor(scene) { this.s=scene;this.root=null;this.raf=0;this.previewPlaying=true;this.previewIndex=0;this.previewStamp=0;this.tab='combat'; }
  open(failed=false) {
    const s=this.s;
    if(this.root || (s.modal && s.modal!=='lab'))return;
    s.modal='lab'; s.setBattlePaused(true);
    if(!document.getElementById('gw-lab-style')){const style=document.createElement('style');style.id='gw-lab-style';style.textContent=LAB_CSS;document.head.append(style);}
    const root=this.root=document.createElement('div');root.id='gw-lab-overlay';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-labelledby','gw-lab-title');
    const options=(list)=>list.map(([v,label])=>`<option value="${v}">${label}</option>`).join('');
    const foes=Object.entries(ENEMIES).map(([id,e])=>[id,e.name+(e.boss?' (boss)':'')]);
    root.innerHTML=`<div id="gw-lab-panel"><header><div class="lab-kicker">GATEWARDEN / DEVELOPER TOOLS</div><h2 id="gw-lab-title">Battle Lab</h2><p>Sandbox only · no campaign rewards or save changes.</p><p id="lab-stats"></p><div class="lab-row"><button id="lab-tab-combat" aria-pressed="true">Combat</button><button id="lab-tab-art" aria-pressed="false">Animation viewer</button></div></header><div class="lab-body">
    <div id="lab-combat"><section><h3>Simulation</h3><div class="lab-grid"><label>Game speed<select id="lab-speed">${options(LAB_SPEEDS.map(n=>[n,n+'×']))}</select></label><label>Combat tier<select id="lab-tier">${options([1,2,3].map(n=>[n,'Tier '+n]))}</select></label></div><p>Tier controls firing lanes and the Queen’s field colors.</p><label>Castle appearance<select id="lab-castle">${options([[0,'Follow upgrades'],...CASTLE_LEVELS.map(c=>[c.level,c.name])])}</select></label><p id="lab-castle-info">Preview only. Does not change wall HP or saved upgrades.</p><label>Castle damage preview<select id="lab-castle-damage">${options([['actual','Follow actual HP'],...CASTLE_CONDITIONS.map(c=>[c.level,c.name])])}</select></label><p>Appearance only; previews hide lower combat buttons so the gate can be inspected. Actual HP restores controls. Wall HP and defeat rules are unchanged.</p><label>Battlefield appearance<select id="lab-battlefield">${options(BATTLEFIELDS.map((f,i)=>[i,(i+1)+' · '+f.name+(f.art==='provisional'?' (provisional)':'')]))}</select></label><p id="lab-field-info">Terrain only; does not change enemy difficulty or wall layout.</p><label class="check"><input id="lab-invincible" type="checkbox"> Protect wall and defender health</label><label class="check"><input id="lab-fire" type="checkbox"> Enable defender attacks</label></section>
    <section><h3>Battle wear preview</h3><label>Gear condition<select id="lab-wear-preview"><option value="actual">Follow actual damage</option><option value="0">Clean gear</option><option value="1">Scuffed gear</option><option value="2">Heavy wear &amp; shield cracks</option></select></label><p>Preview only: health, armour stats and shield durability stay unchanged. Broken shields remain broken.</p><button id="lab-repair-gear">Repair defender gear</button></section>
    <section><h3>Spawn enemies</h3><div class="lab-grid"><label>Enemy<select id="lab-enemy">${options(foes)}</select></label><label>Quantity<select id="lab-count">${options([1,3,5,10].map(n=>[n,n]))}</select></label><label>Position<select id="lab-position">${options([['left','Left flank'],['center','Center'],['right','Right flank'],['spread','Spread across field']])}</select></label><label>Starting distance<select id="lab-distance">${options([['far','Far field'],['near','Near attack range']])}</select></label></div><div class="lab-row"><button class="primary" id="lab-spawn">Spawn &amp; resume</button><button id="lab-spawn-more">Spawn (stay paused)</button></div><div class="lab-row"><button id="lab-kill">Defeat all enemies</button></div></section>
    <section><h3>Royal powers</h3><div class="lab-grid"><label>Power slot 1<select id="lab-power-0">${options(POWERS.map(d=>[d.id,d.name]))}</select></label><label>Power slot 2<select id="lab-power-1">${options(POWERS.map(d=>[d.id,d.name]))}</select></label></div><p>Sandbox-only loadout. Changing a slot clears temporary effects.</p><button id="lab-power-reset">Ready both powers</button></section><section><h3>Audio preview</h3><div class="lab-grid"><label>Combat sound<select id="lab-audio">${options([['shoot','Bow release'],['hit','Arrow impact'],['armour','Armour impact'],['shield','Shield block'],['shieldbreak','Shield break'],['sword','Sword strike'],['dagger','Dagger strike'],['axe','Heavy axe impact'],['wall','Stone wall impact'],['boom','Explosion'],['kiss','Allure spell'],['frost','Ice magic'],['fire','Fire magic'],['interrupt','Song interrupted'],['rage','Boss rage'],['siren-song','Siren musical phrase']])}</select></label><button id="lab-audio-play">Play sound</button></div><p>Preview original sounds without changing the battle or campaign save. Enable sound effects in the main menu if muted.</p></section><section><h3>Upgrade loadout</h3><div class="lab-grid"><label>Upgrade<select id="lab-upgrade">${options(CARDS.map(c=>[c.id,c.name]))}</select></label><label>Archer position<select id="lab-slot">${options([['auto','First free'],...[100,275,450,630,805,980].map((x,i)=>[x,'Slot '+(i+1)])])}</select></label></div><p id="lab-levels"></p><p id="lab-recipe-info"></p><div class="lab-row"><button id="lab-add">Add one level</button><button id="lab-max">Max selected upgrade</button></div><div class="lab-row"><button id="lab-recipe">Complete selected evolution recipe</button></div><div class="lab-row"><button id="lab-heal">Restore health</button><button id="lab-barrage">Charge barrage</button></div></section></div>
    <div id="lab-art" hidden><section><h3>Inspect registered game sprites</h3><div class="lab-grid"><label>Character<select id="lab-character">${options([['queen','Queen'],['king','King'],['ally','Allied archer'],['royalGuard','Royal Guard'],...foes])}</select></label><label>Sequence<select id="lab-sequence"></select></label></div><canvas id="gw-lab-preview" width="480" height="330" aria-label="Selected character animation preview"></canvas><label>Animation frame<input type="range" id="lab-frame" min="0" max="0" value="0"></label><div class="lab-row"><button id="lab-play">Pause preview</button><button id="lab-prev">Previous</button><button id="lab-next">Next</button></div><p id="lab-frame-info"></p><p>Shows the exact registered sprite frames. Preview timing is independent of live combat; static characters have only one pose.</p></section></div>
    </div><footer><div id="gw-lab-status" aria-live="polite"></div><div class="lab-row"><button class="primary" id="lab-resume">Resume battle</button><button id="lab-reset">Reset lab</button><button id="lab-exit">Main menu</button></div></footer></div>`;
    document.body.append(root);
    this.restoreFocus=manageDialogFocus(root,()=>this.close());
    // Stop overlay interactions reaching the game or initiating a ruler drag.
    for(const event of ['pointerdown','pointermove','pointerup','click','touchstart','touchmove','touchend','wheel','keydown'])root.addEventListener(event,e=>e.stopPropagation(),{passive:true});
    const q=id=>root.querySelector('#'+id), on=(id,cb)=>q(id).addEventListener('click',cb);
    this.q=q;
    on('lab-audio-play',async()=>{await s.labAudio?.unlock();if(!this.root||this.root!==root)return;const ok=s.labAudio?.play(q('lab-audio').value);this.status(ok?'Audio preview played.':'Sound effects are muted or audio is unavailable.');});
    const refreshPowers=()=>s.powerState.equipped.forEach((id,i)=>q('lab-power-'+i).value=id);
    refreshPowers();
    for(let i=0;i<2;i++)q('lab-power-'+i).onchange=()=>{if(s.setLabPowers(choosePower(s.powerState.equipped,i,q('lab-power-'+i).value))){refreshPowers();this.status('Sandbox powers equipped. Resume to activate.');}};
    on('lab-power-reset',()=>{if(s.over)return;s.powerState.cooldowns={};s.barrageCharge=100;s.updateBarrageButton(true);this.status('Power cooldowns reset; active effects finish normally.');});
    q('lab-speed').value=String(s.labConfig.speed);q('lab-tier').value=String(s.tier);
    q('lab-castle').value=String(s.labConfig.castlePreview||0);
    q('lab-castle').onchange=()=>{const ok=s.setLabCastlePreview(Number(q('lab-castle').value));this.status(ok?'Castle appearance updated. Wall HP unchanged.':'Castle artwork unavailable.');this.refreshLevels();};
    q('lab-castle-damage').value=s.labCastleDamagePreview==null?'actual':String(s.labCastleDamagePreview);
    q('lab-castle-damage').onchange=()=>{const v=q('lab-castle-damage').value;if(s.setLabCastleDamagePreview(v==='actual'?null:Number(v))){this.status('Siege appearance updated. Wall HP unchanged.');this.refreshLevels();}};
    q('lab-battlefield').value=String(s.labConfig.battlefield||0);
    q('lab-battlefield').onchange=()=>{
      const stage=Number(q('lab-battlefield').value);
      this.stream('field',stage,keys=>{
        const ok=s.setLabBattlefield(stage);
        this.status(ok?'Battlefield updated. Combat unchanged.':'Battlefield preview unavailable.');this.refreshLevels();
      });
    };
    q('lab-wear-preview').value=s.labWearPreview==null?'actual':String(s.labWearPreview);
    q('lab-wear-preview').onchange=()=>{s.setLabWearPreview(q('lab-wear-preview').value==='actual'?null:Number(q('lab-wear-preview').value));this.status('Appearance updated. Combat stats unchanged.');};
    on('lab-repair-gear',()=>{if(s.over)return;s.repairDefenderWear(true);s.setLabWearPreview(null);q('lab-wear-preview').value='actual';this.status('Defender gear repaired; health unchanged.');});
    q('lab-invincible').checked=s.labConfig.invincible;q('lab-fire').checked=s.labConfig.fire;
    q('lab-enemy').value=this.enemy||'runner';q('lab-position').value=this.position||'center';q('lab-distance').value=this.distance||'far';q('lab-count').value=this.count||'1';q('lab-character').value=this.character||'queen';
    q('lab-upgrade').value=this.upgrade||'ally';
    q('lab-speed').onchange=()=>{s.labConfig.speed=Number(q('lab-speed').value);s.setLabSpeed();this.status('Speed updated.');};
    q('lab-tier').onchange=()=>{
      const tier=Number(q('lab-tier').value);
      this.stream('defenders',tier,keys=>{
        s.gwLabLive=keys;
        s.tier=s.labConfig.tier=tier;s.refreshOutfits();s.drawFiringLanes();this.refreshSequences();this.status('Tier updated for new spawns and defenders.');
      });
    };
    q('lab-invincible').onchange=()=>{s.labConfig.invincible=q('lab-invincible').checked;this.status('Health protection updated.');};
    q('lab-fire').onchange=()=>{s.labConfig.fire=q('lab-fire').checked;this.status('Defender attacks updated.');};
    const spawn=resume=>{
      this.enemy=q('lab-enemy').value;this.position=q('lab-position').value;this.distance=q('lab-distance').value;this.count=q('lab-count').value;
      const {enemy,position,distance,count}=this;
      this.stream(enemy,s.tier,keys=>{
        const n=s.labSpawn(enemy,Number(count),position,distance);
        if(n)s.gwLabCombat.set(enemy+'-'+s.tier,{type:enemy,keys,deps:ENEMIES[enemy].command?.types||({vampire:['bat'],boss:['grunt'],empress:['icewitch']})[enemy]});
        this.status(n?`${n} spawned.`:'Spawn limit reached or battle ended.');if(n&&resume)this.close();
      });
    };
    on('lab-spawn',()=>spawn(true));on('lab-spawn-more',()=>spawn(false));
    on('lab-kill',()=>{if(s.over)return;for(const e of [...s.enemies])if(!e.dead)s.killEnemy(e);this.status('Defeat sequences queued.');});
    const upgrade=max=>{this.upgrade=q('lab-upgrade').value;const n=s.labUpgrade(this.upgrade,max,q('lab-slot').value);this.status(n?`Applied ${n} upgrade level${n===1?'':'s'}.`:'Already at cap or slot unavailable.');this.refreshLevels();};
    on('lab-add',()=>upgrade(false));on('lab-max',()=>upgrade(true));
    q('lab-upgrade').onchange=()=>this.refreshLevels();
    on('lab-recipe',()=>{const id=q('lab-upgrade').value;const ok=s.labUnlockEvolution(id,q('lab-slot').value);this.status(ok?'Recipe completed and evolution equipped.':'Already equipped, unavailable recipe or occupied recruit slot.');this.refreshLevels();});
    on('lab-heal',()=>{s.wallHp=s.wallMax;s.heroHp=s.heroMaxHp;for(const a of [...s.allies,...(s.royalGuards||[])])a.hp=a.maxHp;s.updateHud(true);this.status('All surviving defenders healed.');});
    on('lab-barrage',()=>{s.barrageCharge=100;s.updateBarrageButton(true);this.status('Royal Barrage is ready.');});
    on('lab-resume',()=>this.close());on('lab-reset',()=>{this.destroy();s.restart();});on('lab-exit',()=>{this.destroy();s.quit(false);});
    on('lab-tab-combat',()=>this.setTab('combat'));on('lab-tab-art',()=>this.setTab('art'));
    q('lab-character').onchange=()=>{this.character=q('lab-character').value;this.refreshSequences();};
    q('lab-sequence').onchange=()=>{this.previewIndex=0;this.previewStamp=0;this.drawPreview();};
    q('lab-frame').oninput=()=>{this.previewPlaying=false;this.previewIndex=Number(q('lab-frame').value);this.drawPreview();};
    on('lab-play',()=>{this.previewPlaying=!this.previewPlaying;this.previewStamp=0;this.drawPreview();});
    const step=dir=>{this.previewPlaying=false;const seq=this.sequence();if(seq)this.previewIndex=(this.previewIndex+dir+seq.frames.length)%seq.frames.length;this.drawPreview();};
    on('lab-prev',()=>step(-1));on('lab-next',()=>step(1));
    this.refreshLevels();this.setTab(this.tab);
    if(failed||s.over){q('lab-resume').disabled=true;for(const id of ['lab-spawn','lab-spawn-more','lab-add','lab-max','lab-recipe','lab-kill','lab-heal','lab-barrage','lab-power-reset','lab-power-0','lab-power-1','lab-wear-preview','lab-repair-gear','lab-castle-damage','lab-castle'])q(id).disabled=true;this.status('Defenses defeated. Reset the lab to try again.');}
    else this.status('Battle paused. Set up your test, then resume.');
    this.raf=requestAnimationFrame(t=>this.tick(t));
  }
  status(msg){if(this.root)this.q('gw-lab-status').textContent=msg;}
  refreshLevels(){const s=this.s,q=this.q;
    q('lab-levels').textContent=`Archers ${s.allies.length}/4 · Guards ${(s.royalGuards||[]).length}/${s.guardCapacity()} · `+CARDS.filter(c=>!['ally','royalGuard'].includes(c.id)&&s.cardLv[c.id]).map(c=>`${c.name} ${s.cardLv[c.id]}/${c.max}`).join(' · ');
    q('lab-castle-info').textContent=`${CASTLE_LEVELS[(s.wallArt?.level||1)-1].name} · Wall ${Math.ceil(s.wallHp)}/${s.wallMax} HP · ${CASTLE_CONDITIONS[castleCondition(s.wallHp,s.wallMax)].name}. Preview only; does not change stats.`;
    const f=battlefieldFor(s.fieldStage);q('lab-field-info').textContent=f.name+' · '+(f.art==='painted'?'Dedicated painted terrain':'Provisional art variation')+' · Cosmetic only.';
    const card=CARDS.find(c=>c.id===q('lab-upgrade').value);
    q('lab-recipe').disabled=!!s.over||!card?.requires||!!s.upgradeLevel(card.id);
    q('lab-recipe-info').textContent=card?.requires?'Recipe: '+card.requires.map(id=>`${CARDS.find(c=>c.id===id).name} ${s.upgradeLevel(id)>0?'✓':'(needed)'}`).join(' + '):card?.desc(s.upgradeLevel(card.id)).replace(/\n/g,' ')||'';
  }
  stream(type,tier,commit){
    const root=this.root,s=this.s;
    const buttons=['lab-spawn','lab-spawn-more','lab-tier','lab-battlefield','lab-resume'];
    const lock=v=>{for(const id of buttons)this.q(id).disabled=v||s.over;};
    lock(true);this.status('Loading artwork…');
    streamLabFiles(s,labFiles(s,type,tier),()=>root===this.root,keys=>commit(keys))
      .catch(()=>this.status('Artwork unavailable. Try the selection again.'))
      .finally(()=>{if(root===this.root)lock(false);});
  }
  clearPreview(){
    this.previewActor?.s.destroy();this.previewActor=null;this.sequences=[];this.previewBusy=false;
    this.s.gwLabGeneration++;this.s.gwLabPreviews?.clear();
    if(this.s.gwLabLive&&battleTextures.has(this.s.textures))retireLabFiles(this.s);
  }
  setTab(tab){this.tab=tab;this.q('lab-combat').hidden=tab!=='combat';this.q('lab-art').hidden=tab!=='art';this.q('lab-tab-combat').setAttribute('aria-pressed',String(tab==='combat'));this.q('lab-tab-art').setAttribute('aria-pressed',String(tab==='art'));
    if(tab==='art')this.refreshSequences();else this.clearPreview();
  }
  refreshSequences(){
    this.clearPreview();
    if(this.tab!=='art')return;
    const s=this.s,type=this.q('lab-character').value,tier=s.tier,generation=s.gwLabGeneration;
    this.previewBusy=true;this.q('lab-sequence').replaceChildren();this.drawPreview();
    const current=()=>!!this.root&&this.tab==='art'&&s.gwLabGeneration===generation;
    streamLabFiles(s,labFiles(s,type,tier,true),current,keys=>{
      s.gwLabPreviews=keys;this.previewBusy=false;this.populateSequences();
    }).catch(()=>{if(current()){this.previewBusy=false;this.drawPreview();}});
  }
  populateSequences(){this.sequences=labSequences(this.s,this.q('lab-character').value,this.s.tier);const sel=this.q('lab-sequence');sel.replaceChildren();for(let i=0;i<this.sequences.length;i++){const o=document.createElement('option');o.value=String(i);o.textContent=previewLabel(this.sequences[i]);sel.append(o);}this.previewIndex=0;this.previewStamp=0;this.drawPreview();}
  sequence(){return this.sequences?.[Number(this.q('lab-sequence').value)]||null;}
  drawPreview() {
    if (!this.root || this.tab!=='art')return;
    const q=this.q, cv=q('gw-lab-preview'), ctx=previewContext(cv), seq=this.sequence();
    for(const id of ['lab-play','lab-prev','lab-next','lab-frame'])q(id).disabled=!ctx||!seq;
    if(!ctx){
      this.previewPlaying=false;cv.hidden=true;
      q('lab-frame-info').textContent='Animation preview unavailable on this device.';
      return;
    }
    cv.hidden=false;
    ctx.clearRect(0,0,cv.width,cv.height);
    q('lab-play').textContent=this.previewPlaying?'Pause preview':'Play preview';
    if (!seq) {q('lab-frame-info').textContent=this.previewBusy?'Loading artwork…':'Artwork unavailable. Try another character.';return;}
    const last=seq.frames.length-1;
    this.previewIndex=Math.max(0,Math.min(last,this.previewIndex));
    q('lab-frame').max=String(last);q('lab-frame').value=String(this.previewIndex);
    drawPreviewFrame(this.s,this,this.q('lab-character').value,this.s.tier,ctx,cv,seq,this.previewIndex);
    q('lab-frame-info').textContent=`Frame ${this.previewIndex+1} / ${last+1} · ${previewRate(seq)} fps · ${last?'Loop preview':'Static pose'}`;
  }
  tick(t){if(!this.root)return;if(!this.statsStamp||t-this.statsStamp>=250){this.statsStamp=t;const s=this.s;this.q('lab-stats').textContent=`${Math.round(s.game.loop.actualFps||0)} FPS · ${s.enemies.filter(e=>!e.dead).length} enemies · ${s.arrows.length} arrows · ${s.allies.length} archers · ${(s.royalGuards||[]).length} guard`;}const seq=this.sequence();if(this.tab==='art'&&this.previewPlaying&&seq){const interval=1000/seq.fps;if(!this.previewStamp)this.previewStamp=t;const steps=Math.floor((t-this.previewStamp)/interval);if(steps>0){this.previewStamp+=steps*interval;this.previewIndex=(this.previewIndex+steps)%seq.frames.length;this.drawPreview();}}else this.previewStamp=0;this.raf=requestAnimationFrame(n=>this.tick(n));}
  destroy(){this.clearPreview();if(this.raf)cancelAnimationFrame(this.raf);this.raf=0;this.root?.remove();this.root=null;this.q=null;this.restoreFocus?.();this.restoreFocus=null;}
  close(){if(this.s.over)return;this.destroy();this.s.modal=null;this.s.setBattlePaused(false);}
}


// Run-local combat statistics, optional campaign objectives and backward-compatible records.

const LEGACY_SOURCES = {ruler:'Ruler',archer:'Archers',guard:'Royal Guards',catapult:'Catapult',barrage:'Royal Barrage',magic:'Magic / evolutions',tower:'Archer towers',trap:'Spike traps',oil:'Boiling oil',other:'Other'};
const safeCount = n => Number.isFinite(Number(n)) ? Math.max(0,Math.floor(Number(n))) : 0;
// Preserve the order of observed outfits. Use the debut outfit only as
// a display preview for old unlocks that lack an outfit record.
function seenTiers(list){
  return Array.isArray(list)?[...new Set(list.filter(t=>t===1||t===2||t===3))]:[];
}
function debutStage(type){return STAGES.findIndex(s=>s.pool.includes(type)||s.boss===type)+1;}
function debutTier(type){return outfitTier({stageIndex:debutStage(type)-1});}
function legacyRecords(save) {
  const raw=save?.legacy;
  const claims={}, foes={};
  for(let i=0;i<STAGES.length;i++) {
    const old=raw?.claims?.[i];
    if(old && typeof old==='object')claims[i]=Object.fromEntries(Object.keys(old).filter(k=>old[k]===true).map(k=>[k,true]));
  }
  for(const type of Object.keys(ENEMIES)) {
    if(ENEMIES[type].noIntro)continue;
    const r=raw?.foes?.[type];
    if(r || save?.seenFoes?.includes(type)){
      const tiers=seenTiers(r?.tiers);
      foes[type]={encounters:Math.max(safeCount(r?.encounters),safeCount(r?.kills)),kills:safeCount(r?.kills),tiers};
    }
  }
  return {claims,foes};
}
function newBattleLedger() {
  return {damage:{},shieldDamage:0,criticalHits:0,arrows:0,arrowHits:0,goalArrowHits:0,recruited:{archer:0,guard:0},lost:{archer:0,guard:0},foes:{},roguesClimbed:0,watchWaves:0,barrages:0,evolutions:0,wallDamage:0,rulerDamage:0};
}
function legacyFoe(ledger,type,kind,tier) {
  if(!ledger||!ENEMIES[type]||!['encounters','kills'].includes(kind))return;
  const r=ledger.foes[type]??={encounters:0,kills:0}; r[kind]++;
  if(tier&&!r.tiers?.includes(tier))(r.tiers??=[]).push(tier);
}
function legacyDamage(ledger,hp,shield,options={}) {
  if(!ledger)return;
  const source=Object.hasOwn(LEGACY_SOURCES,options.source)?options.source:options.barrage?'barrage':options.melee?(options.weapon==='sword'?'guard':'archer'):options.burn||options.evolution?'magic':options.arrow?'ruler':'other';
  hp=Math.max(0,Number(hp)||0);shield=Math.max(0,Number(shield)||0);
  if(hp)ledger.damage[source]=(ledger.damage[source]||0)+hp;
  ledger.shieldDamage+=shield;
  if(options.crit && options.arrow && hp+shield>0)ledger.criticalHits++;
}
function legacyObjectives(stageIndex) {
  const st=STAGES[stageIndex]; if(!st)return [];
  const reward=25+stageIndex*5;
  const third=st.boss?{id:'unbreakable',name:'Unbreakable',description:'Defeat the boss without losing a defender. Have a recruit serve a full wave.',reward:reward+20}:
    stageIndex===0?{id:'royal-power',name:'Royal Power',description:'Activate Royal Barrage at least once.',reward}:
    stageIndex===1?{id:'assassin-hunter',name:'Assassin Hunter',description:'Defeat at least one Rogue and let none begin climbing.',reward}:
    stageIndex<=3?{id:'master-archer',name:'Master Archer',description:'Land at least 12 critical arrow hits.',reward}:
    {id:'evolution',name:'Royal Ingenuity',description:'Equip at least one upgrade evolution.',reward:reward+10};
  const first=[
    ['Flawless Defense','Win with at least 90% castle health remaining.'],
    ['Royal Resolve','Finish with at least 90% ruler health.'],
    ['Hold Fast','Keep both ruler and wall at 80% or more at victory.']
  ][stageIndex%3];
  const arrows=20+stageIndex*4, siege=80+stageIndex*25, watches=stageIndex<5?1:2;
  const challenge={id:'protector',name:'Choose your defense',reward,arrows,siege,watches,
    description:`Land ${arrows} arrows, keep a recruit on watch from start to finish in ${watches} wave${watches>1?'s':''}, or deal ${siege} HP damage with catapults, towers, traps or oil.`+
      (st.boss==='usurper'?' Hits on the Usurper’s summons count for accuracy only.':'')};
  return [{id:'flawless',name:first[0],description:first[1],reward},challenge,third];
}
const ratio=(n,max)=>max>0?Math.max(0,Math.min(1,n/max)):0;
function legacySnapshot(scene) {
  const l=scene.legacy||newBattleLedger();
  return { ...l, damage:{...l.damage},recruited:{...l.recruited},lost:{...l.lost},foes:Object.fromEntries(Object.entries(l.foes).map(([k,v])=>[k,{...v}])),
    kills:safeCount(scene.kills),seconds:Math.max(0,scene.t||0),activeSeconds:Math.max(0,scene.activeSeconds||0),wall:ratio(scene.wallHp,scene.wallMax),ruler:ratio(scene.heroHp,scene.heroMaxHp),
    wave:safeCount(scene.wave),archers:(scene.allies||[]).filter(a=>a.hp>0).length,guards:(scene.royalGuards||[]).filter(a=>a.hp>0).length,
    healthDamage:Object.values(l.damage).reduce((a,b)=>a+b,0)};
}
function objectiveProgress(stageIndex,stats,win=false) {
  const l=stats||newBattleLedger(), st=STAGES[stageIndex], boss=st?.boss;
  return legacyObjectives(stageIndex).map(o=>{
    let met=false,progress='';
    if(o.id==='flawless'){
      const key=stageIndex%3,value=key===0?l.wall:key===1?l.ruler:Math.min(l.wall,l.ruler),target=key===2?.8:.9;
      met=value>=target;progress=`${Math.floor((value||0)*100)}% / ${100*target}%`;
    }
    if(o.id==='protector'){
      const arrows=l.goalArrowHits??l.arrowHits??0,watches=l.watchWaves||0;
      const siege=['catapult','tower','trap','oil'].reduce((n,k)=>n+(l.damage?.[k]||0),0);
      met=arrows>=o.arrows||watches>=o.watches||siege>=o.siege;
      progress=`Arrows ${arrows}/${o.arrows} · Watch ${watches}/${o.watches} · Siege ${Math.floor(siege)}/${o.siege}`;
    }
    if(o.id==='royal-power'){met=l.barrages>=1;progress=`${l.barrages} / 1 uses`;}
    if(o.id==='assassin-hunter'){met=(l.foes.runner?.kills||0)>0&&l.roguesClimbed===0;progress=`${l.foes.runner?.kills||0} defeated · ${l.roguesClimbed} climbed`;}
    if(o.id==='master-archer'){met=l.criticalHits>=12;progress=`${l.criticalHits} / 12 critical hits`;}
    if(o.id==='evolution'){met=l.evolutions>=1;progress=`${l.evolutions} / 1 equipped`;}
    if(o.id==='unbreakable'){met=(l.foes[boss]?.kills||0)>0&&l.watchWaves>0&&l.lost.archer+l.lost.guard===0;progress=`${l.foes[boss]?.kills||0} / 1 boss · ${l.watchWaves||0} watch waves · ${l.lost.archer+l.lost.guard} defenders lost`;}
    return {...o,met,complete:!!win&&met,progress};
  });
}
// Called once at settlement; the caller owns the existing Save.persist transaction.
// Practice and lab can preview the exact same objectives without writing anything.
function settleLegacy(save,scene,win=false) {
  const stats=legacySnapshot(scene),campaign=!scene.endless&&!scene.sandbox;
  const goals=campaign?objectiveProgress(scene.stageIndex,stats,win):[];
  const records=legacyRecords(save),claims=records.claims[scene.stageIndex]||{};
  let reward=0;
  const objectives=goals.map(o=>({...o,previouslyClaimed:!!claims[o.id],earned:0}));
  if(scene.practiceRun||scene.sandbox||!scene.legacy||scene.legacySettled)return {stats,objectives,reward};
  scene.legacySettled=true;
  for(const [type,r] of Object.entries(stats.foes)) {
    if(!ENEMIES[type]||ENEMIES[type].noIntro)continue;
    const target=records.foes[type]??={encounters:0,kills:0};
    target.encounters+=r.encounters;target.kills+=r.kills;
    target.tiers=seenTiers([...(target.tiers||[]),...(r.tiers||[])]);
  }
  if(campaign&&win) {
    for(const o of objectives)if(o.complete&&!claims[o.id]){claims[o.id]=true;o.earned=o.reward;reward+=o.reward;}
    records.claims[scene.stageIndex]=claims;
  }
  save.legacy=records;
  save.gold=(Number(save.gold)||0)+reward;
  return {stats,objectives,reward};
}
function codexEntries(save) {
  const records=legacyRecords(save);
  return Object.entries(ENEMIES).filter(([,d])=>!d.noIntro).map(([type,d])=>{
    const foe=records.foes[type],previewOnly=!!foe&&!foe.tiers.length;
    return {type,name:d.name,boss:!!d.boss,unlocked:!!foe,encounters:foe?.encounters||0,kills:foe?.kills||0,
      stage:debutStage(type),previewOnly,tiers:previewOnly?[debutTier(type)]:foe?.tiers||[]};
  }).sort((a,b)=>a.stage-b.stage);
}

// Permanent, class-specific mastery. Pure functions: old saves require no destructive migration.
const MASTERY_ROLES = Object.freeze({queen:'Queen',king:'King',archer:'Allied Archers',guard:'Royal Guards'});
const MASTERY_THRESHOLDS = Object.freeze([0,60,150,270,420,600,810,1050,1320,1620]);
const masteryCount = n => typeof n === 'number' && Number.isFinite(n) ? Math.max(0,Math.floor(n)) : 0;
function masteryRecords(save) {
  const cap=MASTERY_THRESHOLDS.at(-1);
  return Object.fromEntries(Object.keys(MASTERY_ROLES).map(role=>[role,Math.min(cap,masteryCount(save?.mastery?.[role]))]));
}
function masteryRank(xp) {
  xp=masteryCount(xp);
  return MASTERY_THRESHOLDS.filter(t=>xp>=t).length;
}
function masteryPerks(role,rank) {
  rank=Math.max(1,Math.min(10,masteryCount(rank)));const n=rank-1;
  if(role==='archer')return {hp:2*n,arrowMult:1+.02*n,dagger:Math.floor(rank/5)};
  if(role==='guard')return {hp:3*n,sword:Math.floor(rank/3),block:.05*Math.floor(rank/5),speedMult:1+.02*n};
  return {hp:2*n,arrowMult:1+.02*n,rateMult:rank>=10?1.10:rank>=5?1.05:1};
}
function masteryLoadout(save,ruler,neutral=false) {
  const r=masteryRecords(neutral?null:save);
  return {ruler:masteryPerks(ruler==='king'?'king':'queen',masteryRank(r[ruler==='king'?'king':'queen'])),archer:masteryPerks('archer',masteryRank(r.archer)),guard:masteryPerks('guard',masteryRank(r.guard))};
}
// Class XP is credited only on a completed battle (victory or defeat), never on abandon.
// The battle ledger records actual capped enemy HP damage, so overkill cannot inflate XP.
function masteryEarned(scene,win=false) {
  const out={queen:0,king:0,archer:0,guard:0};
  if(!scene?.legacy||scene.practiceRun||scene.sandbox)return out;
  const l=scene.legacy, damage=l.damage||{};
  const dealt=key=>masteryCount(damage[key]);
  const kills=masteryCount(scene.kills);
  const total=Object.values(damage).reduce((a,v)=>a+masteryCount(v),0);
  if(!kills&&!total&&!masteryCount(l.shieldDamage))return out;
  const factor=win?1:.5;
  const xp=(base,d,cap)=>Math.min(cap,Math.floor((base+Math.sqrt(d)*1.6)*factor));
  const ruler=scene.ruler==='king'?'king':'queen';
  out[ruler]=xp(8+Math.min(40,kills*2)+(win?15:0),dealt('ruler')+dealt('barrage')+dealt('magic'),120);
  for(const role of ['archer','guard']){
    if(!masteryCount(l.recruited?.[role]))continue;
    const survivors=role==='archer'?(scene.allies||[]):(scene.royalGuards||[]);
    const survived=survivors.some(a=>a.hp>0);
    // A defender that protects its position successfully also earns experience on a win.
    if(!dealt(role)&&!(win&&survived))continue;
    out[role]=xp((win&&survived?12:0)+(dealt(role)?6:0),dealt(role),100);
  }
  return out;
}
function settleMastery(save,scene,win=false) {
  if(!scene||scene.practiceRun||scene.sandbox||scene.masterySettled)return [];
  scene.masterySettled=true;
  const earned=masteryEarned(scene,win),records=masteryRecords(save),results=[];
  for(const role of Object.keys(MASTERY_ROLES)){
    if(!earned[role])continue;
    const before=records[role],after=Math.min(MASTERY_THRESHOLDS.at(-1),before+earned[role]);
    records[role]=after;
    results.push({role,name:MASTERY_ROLES[role],xp:after-before,before,after,oldRank:masteryRank(before),rank:masteryRank(after)});
  }
  if(results.some(r=>r.xp>0))save.mastery=records;
  return results;
}
function masteryProgress(save,role) {
  const xp=masteryRecords(save)[role]||0,rank=masteryRank(xp),floor=MASTERY_THRESHOLDS[rank-1],next=MASTERY_THRESHOLDS[rank]??null;
  return {role,name:MASTERY_ROLES[role],xp,rank,next,progress:next===null?1:(xp-floor)/(next-floor),perks:masteryPerks(role,rank)};
}
function masteryPerkText(role,rank) {
  const p=masteryPerks(role,rank),percent=v=>Math.round((v-1)*100);
  if(role==='archer')return `+${p.hp} HP · +${percent(p.arrowMult)}% arrow damage · +${p.dagger} dagger damage`;
  if(role==='guard')return `+${p.hp} HP · +${p.sword} sword damage · +${Math.round(p.block*100)} points blocking · +${percent(p.speedMult)}% patrol speed`;
  return `+${p.hp} HP · +${percent(p.arrowMult)}% arrow damage · +${percent(p.rateMult)}% firing speed`;
}

const {EQUIPMENT,EQUIPMENT_BY_ID,EQUIPMENT_ROLES,EQUIPMENT_SLOTS,equipmentRecords,equipmentBonuses,equipmentStatText,equipmentSource,buyEquipment,equipItem,equipmentLoadout,settleEquipmentLoot}=(()=>{
// Permanent class loadouts. Ownership is a blueprint unlock: each compatible class
// can equip the item once. All recruits of a class share that class's loadout.
const EQUIPMENT_ROLES={queen:'Queen',king:'King',archer:'Allied Archers',guard:'Royal Guards'};
const EQUIPMENT_SLOTS={weapon:'Weapon',armour:'Armour',accessory:'Accessory'};
const all=Object.keys(EQUIPMENT_ROLES),bows=['queen','king','archer'],royal=['queen','king'],guards=['guard'];
const item=(id,name,slot,roles,rarity,stats,source)=>({id,name,slot,roles,rarity,stats,...source});
const EQUIPMENT=[
 item('militiaBow','Militia Longbow','weapon',bows,'Common',{arrow:.08},{cost:80}),
 item('swiftBow','Swiftwood Bow','weapon',bows,'Uncommon',{rate:.10},{cost:160}),
 item('steelSword','Tempered Sword','weapon',guards,'Common',{sword:2},{cost:100}),
 item('quilted','Quilted Armour','armour',all,'Common',{hp:8},{cost:90}),
 item('towerHarness','Tower Harness','armour',guards,'Uncommon',{hp:16},{cost:180}),
 item('ironRing','Iron Ward Ring','accessory',all,'Uncommon',{resist:.05},{cost:120}),
 item('hawkPendant','Hawkeye Pendant','accessory',bows,'Rare',{crit:.04},{cost:160}),
 item('sunstone','Sunstone Charm','accessory',royal,'Rare',{charge:.12},{cost:160}),
 item('conquerorBlade','Conqueror’s Blade','weapon',guards,'Epic',{sword:4},{boss:'boss'}),
 item('conquestPlate','Conqueror’s Plate','armour',all,'Epic',{hp:20,resist:.06},{boss:'boss'}),
 item('bloodmoonBow','Bloodmoon Bow','weapon',bows,'Epic',{arrow:.16},{boss:'vampire'}),
 item('crimsonSignet','Crimson Signet','accessory',all,'Epic',{hp:5,heal:6},{boss:'vampire'}),
 item('stormpiercer','Stormpiercer','weapon',bows,'Epic',{arrow:.10,pierce:1},{boss:'pirate'}),
 item('captainCuirass','Captain’s Cuirass','armour',guards,'Epic',{hp:14,block:.08},{boss:'pirate'}),
 item('frostheartBow','Frostheart Bow','weapon',bows,'Legendary',{arrow:.14,rate:.08},{boss:'empress'}),
 item('empressHeart','Heart of Winter','accessory',royal,'Legendary',{charge:.25,resist:.10},{boss:'empress'}),
 item('stolenCrown','The Stolen Crown','accessory',royal,'Legendary',{charge:.20,crit:.05},{boss:'usurper'}),
 item('usurperMantle','The Usurper’s Mantle','armour',all,'Legendary',{hp:24,resist:.08},{boss:'usurper'}),
 item('heartstringBow','Heartstring Bow','weapon',bows,'Legendary',{arrow:.18,rate:.10},{boss:'succubus'}),
 item('succubusGarter','Succubus Garter','accessory',all,'Legendary',{hp:8,heal:8,resist:.05},{boss:'succubus'})
];
const EQUIPMENT_BY_ID=Object.fromEntries(EQUIPMENT.map(d=>[d.id,d]));
const validRole=role=>Object.hasOwn(EQUIPMENT_ROLES,role);
const validSlot=slot=>Object.hasOwn(EQUIPMENT_SLOTS,slot);
const funds=save=>typeof save?.gold==='number'&&Number.isFinite(save.gold)?Math.max(0,Math.floor(save.gold)):0;
function equipmentRecords(save){
 const raw=save?.equipment,owned=[...new Set((Array.isArray(raw?.owned)?raw.owned:[]).filter(id=>typeof id==='string'&&Object.hasOwn(EQUIPMENT_BY_ID,id)))];
 const equipped=Object.fromEntries(all.map(role=>[role,{}]));
 for(const role of all)for(const slot of Object.keys(EQUIPMENT_SLOTS)){
  const id=raw?.equipped?.[role]?.[slot],d=owned.includes(id)?EQUIPMENT_BY_ID[id]:null;
  if(d&&d.slot===slot&&d.roles.includes(role))equipped[role][slot]=id;
 }
 return {owned,equipped};
}
function buyEquipment(save,id){
 const d=Object.hasOwn(EQUIPMENT_BY_ID,id)?EQUIPMENT_BY_ID[id]:null,r=equipmentRecords(save);
 if(!d||!d.cost||r.owned.includes(id)||funds(save)<d.cost)return false;
 r.owned.push(id);save.gold=funds(save)-d.cost;save.equipment=r;return true;
}
function equipItem(save,role,slot,id){
 if(!validRole(role)||!validSlot(slot))return false;
 const r=equipmentRecords(save);
 if(id===null){if(!r.equipped[role][slot])return false;delete r.equipped[role][slot];}
 else {const d=r.owned.includes(id)?EQUIPMENT_BY_ID[id]:null;if(!d||d.slot!==slot||!d.roles.includes(role)||r.equipped[role][slot]===id)return false;r.equipped[role][slot]=id;}
 save.equipment=r;return true;
}
const neutral=()=>({hp:0,arrow:0,rate:0,crit:0,pierce:0,sword:0,block:0,resist:0,heal:0,charge:0});
function equipmentBonuses(save,role){
 const r=equipmentRecords(save),out=neutral();
 if(!validRole(role))return out;
 for(const id of Object.values(r.equipped[role]))for(const [k,v] of Object.entries(EQUIPMENT_BY_ID[id].stats))out[k]+=v;
 return out;
}
function equipmentLoadout(save,ruler,disabled=false){
 return {ruler:equipmentBonuses(disabled?null:save,ruler==='king'?'king':'queen'),archer:equipmentBonuses(disabled?null:save,'archer'),guard:equipmentBonuses(disabled?null:save,'guard')};
}
function equipmentStatText(stats){
 const pct=n=>Math.round(n*100);
 const labels={hp:n=>`+${n} max HP`,arrow:n=>`+${pct(n)}% arrow damage`,rate:n=>`+${pct(n)}% firing speed`,crit:n=>`+${pct(n)} pp critical chance`,pierce:n=>`+${n} arrow pierce`,sword:n=>`+${n} sword damage`,block:n=>`+${pct(n)} pp melee blocking`,resist:n=>`${pct(n)}% less incoming damage`,heal:n=>`+${n} HP between waves`,charge:n=>`+${pct(n)}% Barrage charge rate`};
 return Object.entries(stats).filter(([k,v])=>v&&labels[k]).map(([k,v])=>labels[k](v)).join(' · ')||'No equipment bonuses';
}
function equipmentSource(d){
 if(d.cost)return `${d.cost} gold · Royal shop`;
 const stage=STAGES.findIndex(s=>s.boss===d.boss);
 return `Stage ${stage+1} · ${ENEMIES[d.boss]?.name||'Boss'} loot`;
}
// One guaranteed missing blueprint per genuine boss-stage victory. Neither killing a
// boss in an abandoned run nor skipping to its final wave counts. No RNG or duplicates.
function settleEquipmentLoot(save,scene,win=false){
 if(!win||!scene||scene.equipmentSettled||scene.practiceRun||scene.sandbox||scene.endless||scene.mode!=='campaign'||scene.startAtWave!==1)return [];
 const st=STAGES[scene.stageIndex];if(!st?.boss||scene.wave!==st.waves||scene.stageIndex>=campaignOpenCount(save)||!(scene.legacy?.foes?.[st.boss]?.kills>0))return [];
 scene.equipmentSettled=true;
 const r=equipmentRecords(save),d=EQUIPMENT.find(d=>d.boss===st.boss&&!r.owned.includes(d.id));
 if(!d)return [];
 r.owned.push(d.id);save.equipment=r;return [d];
}

return {EQUIPMENT,EQUIPMENT_BY_ID,EQUIPMENT_ROLES,EQUIPMENT_SLOTS,equipmentRecords,equipmentBonuses,equipmentStatText,equipmentSource,buyEquipment,equipItem,equipmentLoadout,settleEquipmentLoot};})();
// Shared player power loadout and battle-local timers. No persistent rewards.
const POWERS = Object.freeze([
 {id:'barrage',name:'Royal Barrage',cooldown:0,duration:0,color:0xe6c57a,description:'Three volleys across a wide strip centred on the ruler at cast (44% of field width). Charges with time and defeats.'},
 {id:'healing',name:'Healing Light',cooldown:24,duration:0,color:0x89d8ac,description:'Restore 25% of maximum HP to the ruler and each surviving defender. Cannot resurrect allies.'},
 {id:'command',name:'Royal Command',cooldown:25,duration:6,color:0xf1d087,description:'Ruler and allied attacks progress 35% faster for six seconds. Firing lanes are unchanged.'},
 {id:'frostStorm',name:'Frost Storm',cooldown:24,duration:5,color:0x9dd8f9,description:'Halve battlefield enemy movement and ordinary action speed for five seconds. Infiltrators are unaffected.'},
 {id:'castleShield',name:'Castle Shield',cooldown:30,duration:5,color:0x9cbafa,description:'Prevent incoming castle damage for five seconds. Does not protect defenders.'},
 {id:'mark',name:'Mark for Death',cooldown:18,duration:7,color:0xf2a58b,description:'Tap a visible enemy to make it take 30% more damage for seven seconds. Does not change targeting lanes.'}
].map(Object.freeze));
const POWER_BY_ID = Object.freeze(Object.fromEntries(POWERS.map(p=>[p.id,p])));
const trialPowers=powerLoadout().map(id=>POWER_BY_ID[id].name).join(' and ');
const hasBarrage=()=>powerLoadout(Save.data.powers).includes('barrage');
// Market item IDs sometimes overlap unrelated battle skills (notably guard).
const MARKET_BADGES={archer:'ally',guard:'royalGuard',ramparts:'masonry',tower:'wall',towerFire:'fire',towerFrost:'frost',heal:'medic'};
const marketBadgeId=id=>MARKET_BADGES[id]||id;
function powerLoadout(value){
 const list=Array.isArray(value)?value:[], out=[];
 for(const id of [...list,'barrage','healing'])if(typeof id==='string'&&Object.hasOwn(POWER_BY_ID,id)&&!out.includes(id)&&out.length<2)out.push(id);
 return out;
}
function choosePower(value,slot,id){
 if(![0,1].includes(slot)||!Object.hasOwn(POWER_BY_ID,id))return powerLoadout(value);
 const out=powerLoadout(value), other=1-slot;
 if(out[other]===id)out[other]=out[slot];out[slot]=id;return out;
}
function newPowerState(value){return {equipped:powerLoadout(value),cooldowns:{},effects:{},target:null,aiming:false};}
function powerEquipped(state,id){return !!state?.equipped.includes(id);}
function powerActive(state,id){return (state?.effects[id]||0)>0;}
function powerReady(state,id){return powerEquipped(state,id)&&!(state.cooldowns[id]>0)&&!powerActive(state,id);}
function tickPowers(state,dt){
 if(!state||!Number.isFinite(dt)||dt<=0)return;
 for(const map of [state.cooldowns,state.effects])for(const id of Object.keys(map))map[id]=Math.max(0,map[id]-dt);
 if(state.target&&(state.target.dead||!powerActive(state,'mark'))){state.target=null;state.effects.mark=0;}
}
function startPower(state,id,target=null){
 if(id==='barrage'||!powerReady(state,id)||id==='mark'&&(!target||target.dead))return false;
 const def=POWER_BY_ID[id];state.cooldowns[id]=def.cooldown;state.effects[id]=def.duration;
 if(id==='mark'){state.target=target;state.aiming=false;}return true;
}
function powerHeal(hp,max){return hp>0?Math.min(max,hp+Math.ceil(max*.25)):hp;}

// Scrollable phone-friendly panels, using the actual loaded game textures.

const LEGACY_CSS=`
#gw-legacy{position:fixed;inset:0;z-index:10020;display:grid;place-items:center;background:#08131ddd;padding:max(12px,env(safe-area-inset-top)) 12px max(12px,env(safe-area-inset-bottom));box-sizing:border-box;font:14px/1.45 "Trebuchet MS",system-ui,sans-serif;color:#f3ead9;touch-action:pan-y}
#gw-legacy *{box-sizing:border-box}#gw-legacy article{width:min(100%,560px);max-height:100%;min-height:0;display:flex;flex-direction:column;overflow:hidden;background:#101b24;border:1px solid #baa16b;border-radius:18px;box-shadow:0 18px 60px #000b}
#gw-legacy header,#gw-legacy footer{padding:16px 18px;background:#182a36}#gw-legacy header{border-bottom:1px solid #d9bd8060}#gw-legacy footer{display:flex;gap:9px;border-top:1px solid #d9bd8040;flex-wrap:wrap}#gw-legacy main{overflow:auto;min-height:0;padding:16px 18px;overscroll-behavior:contain;touch-action:pan-y;scrollbar-color:#70818c #101b24}
#gw-legacy h2{font:700 29px/1.18 Georgia,"Times New Roman",serif;color:#f3e1b9;margin:4px 0 6px}#gw-legacy h3{font-size:13px;color:#d9bd80;letter-spacing:.055em;text-transform:uppercase;margin:20px 0 9px;border-bottom:1px solid #76869245;padding-bottom:7px}#gw-legacy p{margin:4px 0 9px;color:#d4dfe3}#gw-legacy .small{font-size:12px;color:#bccbd0}#gw-legacy .eyebrow{font-size:10px;letter-spacing:.14em;color:#d9bd80;font-weight:700}#gw-legacy .grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}#gw-legacy .metric,#gw-legacy .goal{padding:10px 12px;background:#1d303d;border:1px solid #71828c55;border-radius:10px}#gw-legacy .metric b{display:block;font-size:21px;color:#f4e6c1;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}#gw-legacy .goal{margin-bottom:8px}#gw-legacy .goal strong{color:#f4e2b5}#gw-legacy .goal p{font-size:12px;margin:3px 0 5px}#gw-legacy .row{display:flex;align-items:center;justify-content:space-between;gap:8px}#gw-legacy .bar{height:7px;background:#09151f;border-radius:10px;overflow:hidden;margin:5px 0 11px}#gw-legacy .bar i{display:block;height:100%;background:#d2af68;border-radius:10px}
#gw-legacy button,#gw-legacy select{font:inherit;color:#f1e6cc;background:#253b49;border:1px solid #71828c;border-radius:9px;min-height:44px;padding:9px 12px;cursor:pointer;touch-action:manipulation}#gw-legacy footer button{flex:1;min-width:100px}#gw-legacy button.primary{background:#d9bd80;color:#182730;border-color:#e8ce98;font-weight:700}#gw-legacy button:disabled{opacity:.45;cursor:default}#gw-legacy button:focus-visible,#gw-legacy select:focus-visible{outline:2px solid #ffe2a1}#gw-legacy select{width:100%;margin:7px 0}#gw-legacy .codex-list{display:grid;grid-template-columns:1fr 1fr;gap:7px}#gw-legacy .codex-top{display:flex;gap:12px;align-items:flex-start;margin-bottom:8px}#gw-legacy .codex-top img{width:38%;max-width:230px;aspect-ratio:636/955;object-fit:contain;border-radius:10px;background:radial-gradient(ellipse at bottom,#3d5058,#142532);border:1px solid #6d6044}#gw-legacy .codex-top>div{flex:1;min-width:0}
#gw-legacy .codex-picker{display:flex;align-items:center;gap:10px;margin:10px 0;font-weight:bold;color:#f3e1b9}
#gw-legacy .codex-picker select{min-width:0;flex:1}
#gw-legacy .codex-preview{min-height:150px}
#gw-legacy .codex-face{width:38%;max-width:230px;aspect-ratio:1;flex:none;border-radius:10px;background-size:400% 100%;background-repeat:no-repeat;border:1px solid #6d6044;box-shadow:0 6px 14px #0008}
#gw-legacy .codex-thumb{display:inline-block;width:1.9em;height:1.9em;border-radius:50%;background-size:400% 100%;background-repeat:no-repeat;vertical-align:middle;margin:-.3em .5em -.3em 0;border:1px solid #d9bd8099}#gw-legacy .codex-list button{text-align:left;font-size:13px}#gw-legacy .codex-list button[aria-pressed=true]{border-color:#f2cf82;background:#3a4750}#gw-legacy canvas{display:block;width:100%;height:220px;object-fit:contain;background:radial-gradient(ellipse at bottom,#3d5058,#142532);border-radius:10px;border:1px solid #84949d55;margin-top:10px}#gw-legacy .earned{color:#b6e2b5}#gw-legacy .stars{color:#f5cc68;font-size:25px;letter-spacing:5px;text-align:center;line-height:1.2}#gw-legacy .toolbar{display:flex;gap:7px}#gw-legacy .toolbar button{flex:1}
#gw-legacy .result-summary{padding:14px;background:linear-gradient(150deg,#233b48,#15232e);border:1px solid #d9bd8070;border-radius:12px;margin-bottom:12px}#gw-legacy .result-summary.loss{border-color:#b97b705e}#gw-legacy .result-summary .grid{margin-top:10px}#gw-legacy .result-summary .metric{background:#101e28;border-color:#7d8c9544}#gw-legacy .result-summary .metric b{font-size:24px}#gw-legacy .result-summary .small{color:#c4d0d2}#gw-legacy .result-health{margin:13px 0 0;display:grid;grid-template-columns:1fr 1fr;gap:14px}#gw-legacy .result-health .bar{margin-bottom:0}#gw-legacy .result-health .bar i{background:#79b69b}#gw-legacy .result-health>div:nth-child(2) .bar i{background:#d3af6e}#gw-legacy .practice-note{color:#e4cf9f!important;text-align:center;margin:9px 0 0!important;font-size:12px}
`;
// Art Pack 3 pictures in the menus: report paintings, card thumbnails, the picture viewer and the
// boss loot reveal.
const LEGACY_ART_CSS=`
#gw-legacy .result-art{position:relative;margin:-16px -18px 14px;height:min(52vh,430px);background:radial-gradient(ellipse at 50% 70%,#3b5a68 0%,#1a2d38 55%,#101b24 100%);display:flex;justify-content:center;align-items:flex-end;overflow:hidden;border-bottom:1px solid #d9bd8050}
#gw-legacy .result-art.loss{background:radial-gradient(ellipse at 50% 70%,#5a3a40 0%,#2a1d24 55%,#101b24 100%)}
#gw-legacy .result-art img{height:100%;width:auto;max-width:100%;object-fit:contain;object-position:50% 100%;filter:drop-shadow(0 10px 18px #000a)}
#gw-legacy .result-art.duo{justify-content:flex-end;padding-right:3%}
#gw-legacy .result-art.duo img{max-width:64%}
#gw-legacy .result-art.painted img:not(.ruler){position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;object-position:50% 22%;filter:none}
#gw-legacy .result-art.duo.painted img.ruler{height:78%;left:0}
#gw-legacy .result-art.duo img.ruler{position:absolute;left:2%;bottom:0;height:88%;max-width:60%;z-index:2;filter:drop-shadow(0 8px 16px #000c) brightness(.96)}
#gw-legacy .art-card{display:flex;gap:12px;align-items:flex-start}
#gw-legacy .art-card>.art-body{flex:1;min-width:0}
#gw-legacy .art-thumb{flex:0 0 auto;width:72px;height:72px;min-height:0;padding:0;border-radius:10px;overflow:hidden;background:#13232d;border:1px solid #b9a47a80}
#gw-legacy .art-thumb.tall{height:96px}
#gw-legacy .art-thumb img{width:100%;height:100%;object-fit:cover;object-position:50% 12%;display:block}
#gw-legacy .art-thumb.square img{object-fit:contain;object-position:50% 50%}
#gw-legacy .art-view{position:absolute;inset:0;z-index:5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:18px;background:#08131df2;cursor:pointer}
#gw-legacy .art-view img{max-width:100%;max-height:calc(100% - 90px);object-fit:contain;filter:drop-shadow(0 12px 22px #000b)}
#gw-legacy .art-view strong{font:700 22px/1.2 Georgia,serif;color:#f3e1b9;text-align:center}
#gw-legacy .art-view .small{color:#c9d6da}
#gw-legacy article{position:relative}
#gw-loot-reveal{position:fixed;inset:0;z-index:10030;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:max(16px,env(safe-area-inset-top)) 16px max(16px,env(safe-area-inset-bottom));box-sizing:border-box;background:radial-gradient(ellipse at 50% 60%,#4a3b22 0%,#1b1a14 50%,#07090c 100%);color:#f3ead9;font:14px/1.4 "Trebuchet MS",system-ui,sans-serif;text-align:center;cursor:pointer;animation:gw-loot-in .5s ease-out}
#gw-loot-reveal .eyebrow{font-size:13px;letter-spacing:.14em;color:#e6c987;text-transform:uppercase}
#gw-loot-reveal img{max-width:min(100%,520px);max-height:62vh;object-fit:contain;filter:drop-shadow(0 0 28px #f3cb7255) drop-shadow(0 14px 22px #000c);animation:gw-loot-pic .7s ease-out}
#gw-loot-reveal h2{font:700 30px/1.15 Georgia,"Times New Roman",serif;color:#f6dc9a;margin:4px 0 0}
#gw-loot-reveal p{margin:2px 0;color:#d4dfe3;max-width:30em}
#gw-loot-reveal .tap{margin-top:10px;min-height:44px;padding:10px 18px;font:inherit;font-weight:bold;background:#e3c685;color:#14212c;border:1px solid #fbe9c4;border-radius:10px;cursor:pointer}
#gw-loot-reveal .tap:focus-visible{outline:3px solid #fff;outline-offset:4px}
@keyframes gw-loot-in{from{opacity:0}to{opacity:1}}
@keyframes gw-loot-pic{from{transform:scale(.86);opacity:0}to{transform:scale(1);opacity:1}}
@media (prefers-reduced-motion:reduce){#gw-loot-reveal,#gw-loot-reveal img{animation:none}}
`;
// Picture in a panel: a thumbnail button that opens the large painting over the panel.
function legacyArtThumb(p,url,title,caption,{tall=false,square=false,large=url}={}){
  const b=document.createElement('button');b.type='button';b.className='art-thumb'+(tall?' tall':'')+(square?' square':'');
  b.setAttribute('aria-label','View picture: '+title);
  const img=document.createElement('img');img.src=artSrc(url);img.alt='';img.decoding='async';img.loading='lazy';b.append(img);
  b.addEventListener('click',()=>legacyArtView(p,large,title,caption,b));
  return b;
}
function legacyArtView(p,url,title,caption,opener){
  if(p.dismissPicture||!p.root.isConnected)return;
  const article=p.root.querySelector('article');
  const behind=Array.from(article.children).map(el=>[el,!!el.inert]);
  const v=document.createElement('div');v.className='art-view';v.setAttribute('role','dialog');v.setAttribute('aria-label',title);v.tabIndex=-1;
  const img=document.createElement('img');img.src=artSrc(url);img.alt=title;const name=document.createElement('strong');name.textContent=title;v.append(img,name);
  if(caption)legacyText(v,caption,true);
  const close=document.createElement('button');close.type='button';close.textContent='Close picture';v.append(close);
  const done=e=>{
    e?.stopPropagation?.();
    if(p.dismissPicture!==done)return;
    p.dismissPicture=null;p.root.gwPicture=null;
    v.remove();
    for(const [el,inert] of behind)el.inert=inert;
    const target=opener?.isConnected?opener:p.main.querySelector('button:not(:disabled)')||p.root;
    target.focus({preventScroll:true});
  };
  v.setAttribute('aria-modal','true');
  p.dismissPicture=done;p.root.gwPicture=close;
  for(const [el] of behind)el.inert=true;
  v.addEventListener('click',done);
  v.addEventListener('keydown',e=>{
    e.stopPropagation();
    if(e.key==='Escape'){e.preventDefault();done(e);}
    if(e.key==='Tab'){e.preventDefault();close.focus({preventScroll:true});}
  });
  article.append(v);close.focus({preventScroll:true});
}
// Card layout with a thumbnail on the left: returns the element to fill with the card's text.
function legacyArtCard(card,thumb){
  card.classList.add('art-card');const body=document.createElement('div');body.className='art-body';
  body.append(...card.childNodes);card.append(thumb,body);return body;
}
// Boss loot shown full-screen, one item at a time, before the report. Tap to continue.
function showLootReveal(p,loot){
  if(!loot?.length)return;
  const v=document.createElement('div');v.id='gw-loot-reveal';v.setAttribute('role','dialog');v.setAttribute('aria-modal','true');
  const tap=document.createElement('button');tap.type='button';tap.className='tap';
  const before=p.root.contains(document.activeElement)?document.activeElement:null;
  const wasInert=!!p.root.inert;
  let i=0;
  const show=()=>{
    const d=loot[i];v.replaceChildren();v.setAttribute('aria-label','Boss loot: '+d.name);
    const eyebrow=document.createElement('div');eyebrow.className='eyebrow';eyebrow.textContent='Boss loot unlocked';
    const img=document.createElement('img');img.src=artSrc(lootArtUrl(d.id));img.alt=d.name;
    const h=document.createElement('h2');h.textContent=d.name;
    const r=document.createElement('p');r.textContent=d.rarity+' · '+(EQUIPMENT_SLOTS[d.slot]||'')+' · '+d.roles.map(x=>EQUIPMENT_ROLES[x]).join(', ');
    const st=document.createElement('p');st.textContent=equipmentStatText(d.stats);
    tap.textContent=i<loot.length-1?'Next reward':'View battle report';
    v.append(eyebrow,img,h,r,st,tap);
    tap.focus({preventScroll:true});
  };
  const dismiss=()=>{
    if(!v.isConnected)return;
    v.remove();p.root.inert=wasInert;p.root.gwPicture=null;p.dismissPicture=null;
    p.main.scrollTop=0;
    const target=before?.isConnected&&!before.disabled?before:p.footer.querySelector('button:not(:disabled)')||p.root;
    target.focus({preventScroll:true});
  };
  const next=e=>{
    e?.stopPropagation?.();
    if(++i<loot.length)show();else dismiss();
  };
  v.addEventListener('click',next);
  v.addEventListener('keydown',e=>{
    e.stopPropagation();
    if(!['Tab','Enter',' ','Escape'].includes(e.key))return;
    e.preventDefault();
    if(e.key==='Tab')tap.focus({preventScroll:true});
    else if(!e.repeat){if(e.key==='Escape')dismiss();else next(e);}
  });
  for(const ev of ['pointerdown','pointerup','touchstart','touchend'])v.addEventListener(ev,x=>x.stopPropagation(),{passive:true});
  p.root.inert=true;p.dismissPicture=dismiss;p.root.gwPicture=tap;
  document.body.append(v);show();
  const prev=p.cleanup;p.cleanup=()=>{v.remove();prev?.();};
}
const legacyNumber=n=>Math.round(n||0).toLocaleString();
function legacyPanel(scene,title,eyebrow='ROYAL LEGACY') {
  scene.legacyPanel?.close();
  const root=document.createElement('div');root.id='gw-legacy';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label',title);
  root.innerHTML=`<style>${LEGACY_CSS}${LEGACY_ART_CSS}</style><article><header><div class="eyebrow"></div><h2></h2><div class="subtitle small"></div></header><main></main><footer></footer></article>`;
  root.querySelector('.eyebrow').textContent=eyebrow;root.querySelector('h2').textContent=title;
  const inputWas=scene.input.enabled;scene.input.enabled=false;document.body.append(root);
  for(const e of ['pointerdown','pointerup','pointermove','touchstart','touchend','touchmove','click','wheel','keydown'])root.addEventListener(e,x=>x.stopPropagation(),{passive:true});
  const p={root,main:root.querySelector('main'),footer:root.querySelector('footer'),subtitle:root.querySelector('.subtitle'),cleanup:null,close(){if(scene.legacyPanel!==p)return;p.cleanup?.();root.remove();scene.legacyPanel=null;scene.input.enabled=inputWas;scene.events.off('shutdown',p.close);}};
  scene.legacyPanel=p;
  const restore=manageDialogFocus(root,()=>{if(!scene.over)p.close();});
  const close=p.close;p.close=()=>{if(scene.legacyPanel!==p)return;close();restore();};
  scene.events.once('shutdown',p.close);return p;
}
function legacyButton(parent,text,fn,primary=false){
  const b=document.createElement('button');b.textContent=text;if(primary)b.className='primary';
  b.addEventListener('click',e=>{
    for(let el=b;el;el=el.parentElement||el.parent)if(el.inert)return;
    return fn(e);
  });
  parent.append(b);return b;
}
function legacyHeading(parent,t){const h=document.createElement('h3');h.textContent=t;parent.append(h);}
function legacyText(parent,t,small=false){const p=document.createElement('p');p.textContent=t;if(small)p.className='small';parent.append(p);return p;}
function legacyMetric(parent,label,value){const d=document.createElement('div');d.className='metric';const span=document.createElement('span');span.className='small';span.textContent=label;const b=document.createElement('b');b.textContent=value;d.append(span,b);parent.append(d);}
function legacyGoal(parent,o,mode){const d=document.createElement('div');d.className='goal';const t=document.createElement('strong');t.textContent=o.name;d.append(t);legacyText(d,o.description);let label;
 if(mode==='brief')label=o.previouslyClaimed?'Reward already claimed':`First completion: +${o.reward} gold`;
 else if(mode==='live')label=`${o.progress} · ${o.previouslyClaimed?'Reward claimed earlier':'+'+o.reward+' gold on first win'}`;
 else label=o.complete?(o.earned?`Completed · +${o.earned} gold`:o.previouslyClaimed?'Completed · reward already claimed':'Completed · no saved reward'):`Not completed · ${o.progress}`;
 const v=legacyText(d,label,true);if(o.complete||o.previouslyClaimed)v.classList.add('earned');parent.append(d);}
function showLegacyObjectives(scene,index,live=false){const st=STAGES[index];if(!st)return;const p=legacyPanel(scene,'Battle objectives');p.subtitle.textContent=st.name+' · Optional challenges';
 const records=legacyRecords(Save.data),claimed=records.claims[index]||{};
 legacyText(p.main,'Keep both health bars at 70% for three stars or 35% for two. Any win earns one star.');
 const plan=royalCrestPlan(index);
 if(plan&&(!live||scene.crestPlan)){
   const saved=crestRecord(Save.data,index),extra=plan.extra?' Interrupt the boss opening for one extra intercept.':'';
   if(plan.three)legacyText(p.main,'Campaign only · Three stars also require '+plan.three+' intercept'+(plan.three>1?'s':'')+'. Crown Trials use health alone.');
   legacyHeading(p.main,saved.crest?'Royal Crest earned':'Royal Crest · +'+plan.prize+' gold once');
   legacyText(p.main,'Win with '+plan.goal+' intercept'+(plan.goal===1?'':'s')+'. On wave'+(plan.waves.length===1?' ':'s ')+plan.waves.join(', ')+', stay in the amber lane for 0.4 seconds to protect the wall. A guard at the post or Castle Shield also works.'+extra);
   if(live)legacyText(p.main,'Intercepts '+campaignIntercepts(scene)+' · Missed marks '+scene.wardMisses,true);
 }
 legacyText(p.main,'Win to claim each objective reward once. Replays count. Practice runs give no gold.');
 if(index===0&&!(live?powerEquipped(scene.powerState,'barrage'):hasBarrage())){
   legacyHeading(p.main,'Royal Power · Royal Barrage is not equipped');
   legacyText(p.main,live?'This goal is unavailable in this battle. Equip Royal Barrage before your next attempt.':'Equip Royal Barrage in either slot to complete this optional goal.');
   legacyButton(p.main,live?'Choose powers for next battle':'Choose Royal powers',()=>showAbilities(scene),true);
 }
 const objectives=live?objectiveProgress(index,legacySnapshot(scene)):legacyObjectives(index);
 for(const o of objectives)legacyGoal(p.main,{...o,previouslyClaimed:!!claimed[o.id]},live?'live':'brief');
 if(live&&scene.practiceRun)legacyText(p.main,'Practice run: progress is for preview only.',true);
 legacyButton(p.footer,'Back',()=>p.close(),true);return p;}
function formatBattleTime(s){s=Math.floor(s||0);return Math.floor(s/60)+'m '+s%60+'s';}
function addLootChoices(parent,d){
 const status=legacyText(parent,'Equip now for the next battle.',true);status.setAttribute('role','status');
 const commands=document.createElement('div');parent.append(commands);
 for(const role of d.roles){
   const curr=equipmentRecords(Save.data).equipped[role][d.slot],target=EQUIPMENT_ROLES[role];
   const b=legacyButton(commands,'Equip · '+target,async()=>{
     b.disabled=true;
     try{
       const ok=await Save.transact(account=>equipmentRecords(account).equipped[role][d.slot]===curr&&equipItem(account,role,d.slot,d.id));
       if(ok){b.textContent='Equipped · '+target;status.textContent=d.name+' equipped for '+target+'.';return;}
     }catch{}
     status.textContent='Equipment unchanged. Check your current loadout in Equipment.';b.disabled=false;
   });
   if(curr){const old=EQUIPMENT_BY_ID[curr];b.textContent=target+' · Replace '+old.name;b.setAttribute('title',equipmentStatText(old.stats));}
   if(curr===d.id){b.disabled=true;b.textContent='Equipped · '+target;}
 }
}
function showLegacyResult(scene,result){const p=legacyPanel(scene,result.win?'Victory!':result.newBest?'New record!':scene.defeatReason==='ruler'?'Ruler defeated':'The gate fell','BATTLE REPORT');const data=result.legacy||{stats:legacySnapshot(scene),objectives:[],reward:0};const s=data.stats;
 p.subtitle.textContent=(scene.endless?'Endless siege':STAGES[scene.stageIndex]?.name||'Battle')+' · Wave '+s.wave+(scene.practiceRun?' · Practice':'');
 // The painting at the top: the ruler in her (his) look after a victory; the villain after a defeat.
 const artUrl=resultArtUrl(scene,result);
 if(artUrl){const art=document.createElement('div');art.className='result-art'+(result.win?'':' loss');const img=document.createElement('img');img.src=artSrc(artUrl);img.alt=result.win?'Victory':'Defeat';img.decoding='async';art.append(img);
   // After a loss the Queen kneels in front of the villain who beat her.
   const kneel=result.win?null:rulerDefeatArtUrl(scene.ruler||Rn.ruler,scene.outfit||Rn.outfit||'base',scene.tier||1);
   if(kneel){art.classList.add('duo');if(artUrl.includes('/court/victory/'))art.classList.add('painted');const q=document.createElement('img');q.className='ruler';q.src=artSrc(kneel);q.alt='Your Queen, defeated';q.decoding='async';q.onerror=()=>{q.remove();art.classList.remove('duo','painted');};art.append(q);}
   p.main.append(art);}
 const summary=document.createElement('section');summary.className='result-summary'+(result.win?'':' loss');p.main.append(summary);
 if(result.win){const stars=document.createElement('div');stars.className='stars';stars.textContent='★'.repeat(result.stars||0)+'☆'.repeat(3-(result.stars||0));summary.append(stars);}
 if(result.record){
   const r=result.record;
   legacyText(summary,(r.improved?'New best · ':'Cleared in ')+bestClock(r.elapsed)+(r.elapsed>r.best?' · Best '+bestClock(r.best):''),true);
   if(r.goal){
     const label=r.newCrest?'Royal Crest · +'+r.prize+' gold':r.earned?'Royal Crest earned again':'Crest · '+r.score+'/'+r.goal+' intercepts';
     const badge=legacyText(summary,label+(r.earned?'':' · Hold each amber lane for 0.4s'));
     if(r.earned)badge.className='earned';
   }
 }
 if(!result.win&&scene.wardMisses)legacyText(summary,'Missed siege marks · '+scene.wardMisses+'. Cover the amber lane with your ruler or a posted guard.',true);
 if(!result.win)legacyText(summary,`${scene.defeatReason==='ruler'?'Ruler defeated':'Gate breached'} · ${scene.finalHit||'Enemy attack'}`);
 if(scene.crownTrial)legacyText(summary,'Trial best '+(Save.data.trials?.[scene.stageIndex]||0)+'/3 · Campaign best '+(Save.data.stars?.[scene.stageIndex]||0)+'/3',true);
 if(scene.crownTrial&&!result.win&&scene.stage?.boss==='succubus'){
   const intro=scene.bossEvents?.some(e=>e.boss==='succubus')?'':'You fell before the Succubus arrived. ';
   const tip=scene.defeatReason==='ruler'?'Use Healing Light early so it can recharge. The Market also sells healing.':'Repair the wall in the Market at about 70% health. Keep battle gold for the final wave.';
   legacyText(summary,intro+tip);
 }
 const counter=scene.bossEvents?.at(-1);
 if((!scene.endless||counter?.wave===scene.wave)&&['interrupted','defeated','released'].includes(counter?.outcome)){
   const tip={boss:'Cover both rally flags in turn.',vampire:'Shoot the linked bat.',pirate:'Hold the gold lane to stop her cannon.',empress:'Hold the blue lane before the freeze.',usurper:'Land three ruler hits to stop the order.',succubus:'Leave the pink lane until the tether breaks.'};
   const msg=counter.outcome==='interrupted'?'Opening interrupted':counter.outcome==='defeated'?'Defeated during windup':'Counter missed · '+tip[counter.boss];
   legacyText(summary,(FOE_INFO[counter.boss]?.title||'Boss')+' · '+msg,true);
 }
 if(!scene.endless){
   legacyText(summary,'Both health bars at victory · 70% for ★★★ · 35% for ★★ · any win for ★',true);
   if(scene.crestPlan?.three)legacyText(summary,'Third star also needs '+scene.crestPlan.three+' intercept'+(scene.crestPlan.three>1?'s':'')+' · You made '+campaignIntercepts(scene)+'.',true);
 }
 const lead=document.createElement('div');lead.className='grid';summary.append(lead);
 legacyMetric(lead,'Enemies defeated',legacyNumber(s.kills));legacyMetric(lead,'Gold banked',scene.practiceRun?'Practice only':'+'+legacyNumber(scene.runGold+(result.bonus||0)+data.reward+(result.record?.prize||0)));
 const health=document.createElement('div');health.className='result-health';summary.append(health);
 for(const [name,value] of [['Castle integrity',s.wall],['Ruler health',s.ruler]]){const item=document.createElement('div');const row=document.createElement('div');row.className='row small';const label=document.createElement('span'),number=document.createElement('strong');label.textContent=name;const pct=Math.floor(100*Math.max(0,Math.min(1,value||0)));number.textContent=pct+'%';row.append(label,number);const bar=document.createElement('div');bar.className='bar';const fill=document.createElement('i');fill.style.width=pct+'%';bar.append(fill);item.append(row,bar);health.append(item);}
 if(scene.practiceRun){const note=legacyText(summary,'Practice run · No persistent rewards',true);note.className='practice-note';}
 if(data.loot?.length){legacyHeading(p.main,'Boss loot unlocked');for(const d of data.loot){const card=document.createElement('div');card.className='goal';const name=document.createElement('strong');name.textContent=d.name+' · '+d.rarity;card.append(name);legacyText(card,equipmentStatText(d.stats));addLootChoices(card,d);legacyArtCard(card,legacyArtThumb(p,lootArtUrl(d.id),d.name,d.rarity,{tall:true}));p.main.append(card);}showLootReveal(p,data.loot);}
 if(s.summonsDefeated)legacyText(p.main,`Usurper’s summons defeated · ${legacyNumber(s.summonsDefeated)}. These are tracked separately. Her bounty covers the entire group. Summons give no extra gold, XP or objective credit.`,true);
 legacyHeading(p.main,'Combat statistics');const grid=document.createElement('div');grid.className='grid';p.main.append(grid);
 legacyMetric(grid,'Enemy HP damage',legacyNumber(s.healthDamage));legacyMetric(grid,'Shield damage',legacyNumber(s.shieldDamage));legacyMetric(grid,'Critical arrow hits',legacyNumber(s.criticalHits));legacyMetric(grid,'Evolutions equipped',legacyNumber(s.evolutions));legacyMetric(grid,'Archers retained',`${s.archers} / ${s.recruited.archer}`);legacyMetric(grid,'Guards retained',`${s.guards} / ${s.recruited.guard}`);legacyMetric(grid,'Active time',formatBattleTime(s.activeSeconds));legacyMetric(grid,'Simulation time',`${Math.floor(s.seconds/60)}m ${Math.floor(s.seconds%60)}s`);legacyMetric(grid,'Royal Barrages',legacyNumber(s.barrages));
 legacyMetric(grid,'Arrows landed',legacyNumber(s.arrowHits)+' / '+legacyNumber(s.arrows));
 if(scene.entryLoadout){
   const a=scene.entryLoadout;
   const gear=Object.entries(a.gear).flatMap(([role,slots])=>Object.values(slots||{}).filter(Boolean).map(id=>role+' '+(EQUIPMENT_BY_ID[id]?.name||id)));
   legacyHeading(p.main,'Starting loadout');
   legacyText(p.main,[a.mode+' · Wave '+a.startWave,a.ruler+' · '+a.outfit,
     'Armory '+(te.filter(u=>a.armory[u.id]).map(u=>u.name+' '+a.armory[u.id]).join(', ')||'base'),
     'Equipment '+(gear.join(', ')||'none'),'Powers '+a.powers.map(id=>POWER_BY_ID[id]?.name||id).join(', ')].join(' | '),true);
 }
 legacyHeading(p.main,'Damage contribution · enemy health');for(const [key,name] of Object.entries(LEGACY_SOURCES)){const v=s.damage[key]||0;if(!v)continue;const row=document.createElement('div');row.className='row small';const fraction=s.healthDamage?v/s.healthDamage:0;row.textContent=`${name} · ${legacyNumber(v)} (${Math.round(100*fraction)}%)`;p.main.append(row);const bar=document.createElement('div');bar.className='bar';const fill=document.createElement('i');fill.style.width=100*fraction+'%';bar.append(fill);p.main.append(bar);}
 if(!s.healthDamage)legacyText(p.main,'No enemy health damage recorded.',true);
 if(data.objectives.length){legacyHeading(p.main,'Optional objectives');for(const o of data.objectives)legacyGoal(p.main,o,'result');}
 legacyHeading(p.main,'Character mastery');
 if(scene.practiceRun||scene.sandbox)legacyText(p.main,'Practice runs do not award mastery XP.',true);
 else if(!data.mastery?.length)legacyText(p.main,'No mastery XP earned in this battle.',true);
 else for(const r of data.mastery){const text=legacyText(p.main,`${r.name}: +${r.xp} XP · Rank ${r.rank}/10${r.rank>r.oldRank?' · Rank up!':r.xp===0?' · Maximum rank':''}`);if(r.rank>r.oldRank)text.classList.add('earned');}
 const cash=scene.cashFlow;
 if(cash){
   legacyHeading(p.main,'Battle wallet');
   legacyText(p.main,`Collected ${cash.collected} · Market −${cash.spent} · Theft −${cash.stolen} · Bribes −${cash.bribes} · Net gold ${scene.runGold}`,true);
   const left=(scene.fieldCoins||[]).reduce((sum,c)=>sum+c.value,0);
   if(left)legacyText(p.main,`${left} gold left uncollected on the field.`,true);
   if(cash.supplies)legacyText(p.main,`Market supplies · ${cash.supplies} granted · ${cash.redeemed} spent · ${scene.supplies} expired`,true);
 }
 legacyHeading(p.main,'Rewards');legacyText(p.main,scene.practiceRun?'Practice results are not saved.':`Battle gold ${legacyNumber(scene.runGold)} · Victory bonus ${legacyNumber(result.bonus)} · Objective bonus ${legacyNumber(data.reward)}${result.record?.prize?" · Royal Crest +"+result.record.prize:""} · Treasury ${legacyNumber(Save.data.gold)}`,true);
 const action=fn=>()=>{p.close();fn();};
 // A boss beaten for the first time is taken to the Royal Court.
 const captive=result.win&&result.firstClear&&!scene.endless&&!scene.practiceRun?courtRival(STAGES[scene.stageIndex]?.boss):null;
 if(captive){const note=legacyText(summary,`${courtTitle(captive)} has been taken captive. She awaits you in the Royal Court.`);note.className='earned';
   legacyButton(p.footer,'See her kneel',action(()=>{scene.over=true;scene.input.enabled=false;scene.cameras.main.fadeOut(160,0,0,0);scene.cameras.main.once('camerafadeoutcomplete',()=>scene.scene.start('Menu',{court:true}));}),true);}
 legacyButton(p.footer,scene.endless?'Menu':'Map',action(()=>scene.quit(false)));legacyButton(p.footer,result.win&&!scene.crownTrial&&scene.stageIndex<STAGES.length-1&&!scene.endless?'Next stage':result.win?'Replay':'Retry',action(()=>result.win&&!scene.crownTrial&&scene.stageIndex<STAGES.length-1&&!scene.endless?scene.goStage(scene.stageIndex+1):scene.restart()),true);
 // Start at the painting, even though the panel focuses its first control (which may sit lower).
 queueMicrotask(()=>{p.main.scrollTop=0;});return p;}
// Capture a lethal source before the unit or projectile can be removed.
// Environmental losses can fall back only to a rival seen in this wave.
function resultArtUrl(scene,result){
 if(result.win)return victoryArtUrl(scene.ruler||Rn.ruler,scene.outfit||Rn.outfit||'base',scene.tier||1);
 const foes=(scene.enemies||[]).filter(e=>!e.dead&&defeatArtUrl(e.type));
 const id=defeatArtUrl(scene.finalSource)?scene.finalSource:
   foes.find(e=>e.def?.boss)?.type||scene.lastWaveFoe||foes.at(-1)?.type;
 if(!id)return null;
 const rival=courtRival(id);
 return rival?`screens/court/victory/${rival.id}.webp`:defeatArtUrl(id);
}
// First painted portrait listed for a villain (any outfit tier), or null.
function villainPortraitUrl(type){
 const tex=ENEMIES[type]?.tex;if(!tex)return null;
 for(const t of [1,2,3]){const url=[].concat(vr[`${tex}_${t}`]||[])[0];if(url)return url;}
 return null;
}
function showVillainCodex(scene){const p=legacyPanel(scene,'Villain Codex');const entries=codexEntries(Save.data);p.subtitle.textContent=`${entries.filter(e=>e.unlocked).length} / ${entries.length} discovered · Campaign & Endless`;
 legacyText(p.main,'Encounter villains during normal battles to reveal their abilities and actual in-game animations. Lab and practice encounters do not unlock entries.',true);
 const detail=document.createElement('div'),list=document.createElement('div');list.className='codex-list';p.main.append(list,detail);let timer=0,selected=null;
 const preview={previewActor:null};
 const stop=()=>{if(timer)cancelAnimationFrame(timer);timer=0;preview.previewActor?.s.destroy();preview.previewActor=null;releasePreviewFiles(scene);};p.cleanup=stop;
 const show=async e=>{stop();selected=e.type;for(const b of list.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.type===selected));detail.replaceChildren();
 const portraitUrl=villainPortraitUrl(e.type);let about=detail;
 const face=codexFace(e.type,'codex-face');
 if(face){const top=document.createElement('div');top.className='codex-top';about=document.createElement('div');top.append(face,about);detail.append(top);}
 else if(portraitUrl){const top=document.createElement('div');top.className='codex-top';const img=document.createElement('img');img.src=GW_ART[portraitUrl]||portraitUrl;img.alt=e.name+' portrait';img.decoding='async';about=document.createElement('div');top.append(img,about);detail.append(top);}
 legacyHeading(about,e.name+(e.boss?' · Boss':''));legacyText(about,FOE_INFO[e.type].text);legacyText(about,`Introduced in Stage ${e.stage} · Defeated ${legacyNumber(e.kills)} · Tracked encounters ${legacyNumber(e.encounters)}`,true);
 if(!e.encounters)legacyText(detail,'Discovered. Encounters are counted when you finish or leave a battle.',true);
 if(e.previewOnly)legacyText(detail,'No outfit was recorded. The preview shows the outfit from the introductory stage.',true);
 const label=document.createElement('label');label.className='codex-picker';label.textContent='Outfit';
 const outfits=document.createElement('select');outfits.setAttribute('aria-label',e.name+' outfit tier');
 for(const t of [1,2,3]){
   const opt=document.createElement('option');opt.value=String(t);opt.disabled=!e.tiers.includes(t);
   opt.textContent='Tier '+t+(opt.disabled?' · Unseen':e.previewOnly?' · Preview':t===e.tiers[0]?' · First look':'');outfits.append(opt);
 }
 outfits.value=String(e.tiers[0]);label.append(outfits);detail.append(label);
 const panel=document.createElement('div');panel.className='codex-preview';detail.append(panel);
 const loadLook=async tier=>{
 if(!e.tiers.includes(tier)||!panel.isConnected)return;
 stop();panel.replaceChildren();
 const waiting=legacyText(panel,'Loading animation…',true);
 try{await ensurePreviewFiles(scene,e.type,tier);}
 catch{
   if(selected===e.type&&waiting.isConnected)waiting.textContent='Animation preview unavailable on this device.';
   return;
 }
 if(selected!==e.type||!p.root.isConnected||!waiting.isConnected)return;
 waiting.remove();
 const sequences=labSequences(scene,e.type,tier);if(!sequences.length){legacyText(panel,'No animation available.',true);return;}
 const cv=document.createElement('canvas');cv.width=480;cv.height=300;cv.setAttribute('aria-label',e.name+' tier '+tier+' animation preview');panel.append(cv);
 const ctx=previewContext(cv);
 if(!ctx){cv.remove();legacyText(panel,'Animation preview unavailable on this device.',true);return;}
 const sel=document.createElement('select');sel.setAttribute('aria-label','Animation');for(let i=0;i<sequences.length;i++){const o=document.createElement('option');o.value=String(i);o.textContent=previewLabel(sequences[i]);sel.append(o);}panel.append(sel);const caption=legacyText(panel,'',true);let f=0,stamp=0,playing=true;
 const draw=()=>{const seq=sequences[Number(sel.value)||0];f=Math.max(0,Math.min(seq.frames.length-1,f));if(ctx.isContextLost?.()){
   playing=false;sel.disabled=true;controls.style.display='none';cv.style.display='none';caption.textContent='Animation preview unavailable on this device.';return;
 }ctx.clearRect(0,0,cv.width,cv.height);drawPreviewFrame(scene,preview,e.type,tier,ctx,cv,seq,f);caption.textContent=`Frame ${f+1} / ${seq.frames.length} · ${seq.frames.length===1?'Static artwork':previewRate(seq)+' FPS'}`;};
 const controls=document.createElement('div');controls.className='toolbar';panel.append(controls);
 const sequence=()=>sequences[Number(sel.value)||0];
 const schedule=()=>{if(!timer&&playing&&sequence().frames.length>1&&p.root.isConnected)timer=requestAnimationFrame(tick);};
 const tick=t=>{
   timer=0;if(!playing||!p.root.isConnected)return;
   const seq=sequence(),interval=1000/seq.fps;
   if(!stamp)stamp=t;
   const steps=Math.floor((t-stamp)/interval);
   if(steps>0){stamp+=steps*interval;f=(f+steps)%seq.frames.length;draw();}
   schedule();
 };
 const sync=()=>{
   if(timer)cancelAnimationFrame(timer);timer=0;stamp=0;
   play.disabled=sequence().frames.length<=1;play.textContent=playing&&!play.disabled?'Pause':'Play';schedule();
 };
 const play=legacyButton(controls,'Pause',()=>{playing=!playing;sync();});
 const step=delta=>{playing=false;const n=sequence().frames.length;f=(f+delta+n)%n;draw();sync();};
 legacyButton(controls,'Previous',()=>step(-1));legacyButton(controls,'Next frame',()=>step(1));
 sel.onchange=()=>{f=0;draw();sync();};draw();sync();
 };
 outfits.onchange=()=>loadLook(Number(outfits.value));
 await loadLook(e.tiers[0]);
 };
 for(const e of entries){const b=legacyButton(list,e.unlocked?e.name:`Undiscovered · Stage ${e.stage}`,()=>show(e));
 const thumb=e.unlocked?codexFace(e.type,'codex-thumb',0):null;if(thumb)b.prepend(thumb);b.dataset.type=e.type;b.disabled=!e.unlocked;b.setAttribute('aria-pressed','false');}
 const first=entries.find(e=>e.unlocked);if(first)show(first);else legacyText(detail,'Your Codex is empty. Start the campaign to discover Bandit Belle.',true);
 legacyButton(p.footer,'Close Codex',()=>p.close(),true);return p;}

function showMastery(scene){
 const p=legacyPanel(scene,'Character mastery','ROYAL LEGACY');p.subtitle.textContent='Permanent defender ranks · 1–10';
 legacyText(p.main,'Earn mastery XP by fighting in normal Campaign and Endless battles. Victories award more XP; practice, Developer Lab and abandoned battles award none. Bonuses apply to the next battle, not to your current run.');
 for(const role of Object.keys(MASTERY_ROLES)){
  const m=masteryProgress(Save.data,role),d=document.createElement('div');d.className='goal';d.dataset.role=role;
  const row=document.createElement('div');row.className='row';const name=document.createElement('strong');name.textContent=m.name;const rank=document.createElement('strong');rank.textContent=`Rank ${m.rank}/10`;row.append(name,rank);d.append(row);
  legacyText(d,m.next===null?`${m.xp} XP · Maximum rank`:`${m.xp} / ${m.next} total XP`,true);
  const bar=document.createElement('div');bar.className='bar';bar.setAttribute('role','progressbar');bar.setAttribute('aria-label',m.name+' rank progress');bar.setAttribute('aria-valuenow',String(Math.round(m.progress*100)));bar.setAttribute('aria-valuemin','0');bar.setAttribute('aria-valuemax','100');const fill=document.createElement('i');fill.style.width=(100*m.progress)+'%';bar.append(fill);d.append(bar);
  legacyText(d,'Active bonuses: '+masteryPerkText(role,m.rank));
  if(m.rank<10)legacyText(d,'Next rank: '+masteryPerkText(role,m.rank+1),true);
  const pic=masteryArtUrl(role)||victoryArtUrl(role,Save.data.outfit||'base',er());
  legacyArtCard(d,legacyArtThumb(p,pic,m.name,`Rank ${m.rank}/10`,{tall:true}));
  p.main.append(d);
 }
 legacyText(p.main,'Archer and guard mastery is shared by all recruits of that class. King and Queen XP is separate. Existing saves begin at Rank 1; no historical XP is assumed.',true);
 legacyButton(p.footer,'Close Mastery',()=>p.close(),true);return p;
}


// Equipment is a separate, scrollable inventory, not another cosmetic wardrobe.
function showEquipment(scene){
 Save.refresh();
 scene.walletText?.setText(legacyNumber(Save.data.gold));
 const p=legacyPanel(scene,'Royal equipment','ROYAL INVENTORY');
 const style=p.root.querySelector('style');style.textContent+=`
 #gw-legacy .gear-tabs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin:8px 0 12px}
 #gw-legacy .gear-tabs button[aria-pressed=true],#gw-legacy .gear-slots button[aria-pressed=true]{border-color:#edca85;background:#d9bd80;color:#17252f;font-weight:bold}
 #gw-legacy .gear-slots{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:10px 0}
 #gw-legacy .gear-slots button{padding:8px 3px;font-size:12px}
 #gw-legacy .gear-slots small{display:block;white-space:normal;font-size:10px;line-height:1.3;margin-top:4px}
 #gw-legacy .gear-item{border-left:3px solid var(--rarity);margin:8px 0;padding:11px 12px}
 #gw-legacy .gear-item .rarity{font-size:11px;color:var(--rarity);text-transform:uppercase;letter-spacing:.08em;font-weight:700}
 #gw-legacy .gear-item strong{font:700 18px/1.25 Georgia,serif;color:#f4e2b5}
 #gw-legacy .gear-item .row{align-items:flex-start}
 #gw-legacy .gear-item button{flex-shrink:0;max-width:40%;font-size:12px;min-height:42px;padding:8px 10px}
 #gw-legacy .gear-summary{background:#182a36;border:1px solid #d9bd8060;border-radius:10px;padding:12px;margin:10px 0}
 #gw-legacy .gear-summary b{color:#e6c987}
 #gw-legacy .gear-summary p{font-size:12px;margin:5px 0 0}
 `;
 const announce=panelAnnouncer(p);
 let role=Save.data.ruler==='king'?'king':'queen',slot='weapon',filter='all',notice='';
 const rarityColors={Common:'#c8d0d3',Uncommon:'#9dd6a6',Rare:'#9fc9f5',Epic:'#cbb0ed',Legendary:'#f3cb72'};
 const stamp=()=>JSON.stringify([Save.data.gold,Save.data.equipment]);
 let shown;
 const rerender=()=>{
  shown=stamp();
  const restore=restorePanelControl(p.main);
  const scroll=p.main.scrollTop,r=equipmentRecords(Save.data),load=r.equipped[role];
  p.subtitle.textContent=`${r.owned.length} / ${EQUIPMENT.length} gear unlocks · ${legacyNumber(Save.data.gold)} gold`;
  p.main.replaceChildren();
  legacyText(p.main,'Choose gear for each defender class. An unlocked item can be used by every compatible class. Bonuses apply next battle; outfits and firing lanes stay unchanged.',true);
  const tabs=document.createElement('div');tabs.className='gear-tabs';p.main.append(tabs);
  for(const [id,label] of Object.entries(EQUIPMENT_ROLES)){const b=legacyButton(tabs,label,()=>{role=id;notice='';p.main.scrollTop=0;rerender();});b.dataset.role=id;b.dataset.focusKey='role-'+id;b.setAttribute('aria-pressed',String(id===role));}
  const summary=document.createElement('section');summary.className='gear-summary';const heading=document.createElement('b');heading.textContent=EQUIPMENT_ROLES[role]+' · Equipped bonuses';summary.append(heading);legacyText(summary,equipmentStatText(equipmentBonuses(Save.data,role)));p.main.append(summary);
  const slots=document.createElement('div');slots.className='gear-slots';p.main.append(slots);
  for(const [id,label] of Object.entries(EQUIPMENT_SLOTS)){const b=legacyButton(slots,label,()=>{slot=id;notice='';p.main.scrollTop=0;rerender();});b.dataset.slot=id;b.dataset.focusKey='slot-'+id;b.setAttribute('aria-pressed',String(id===slot));const label2=document.createElement('small');label2.textContent=EQUIPMENT_BY_ID[load[id]]?.name||'Empty';b.append(label2);}
  if(notice){const msg=legacyText(p.main,notice,true);msg.classList.add('earned');}
  const selector=document.createElement('select');selector.dataset.focusKey='gear-filter';selector.setAttribute('aria-label','Filter equipment');for(const [v,l] of [['all','All compatible gear'],['owned','Owned gear'],['shop','Royal shop'],['boss','Boss loot']]){const o=document.createElement('option');o.value=v;o.textContent=l;selector.append(o);}selector.value=filter;selector.onchange=()=>{filter=selector.value;notice='';rerender();};p.main.append(selector);
  legacyHeading(p.main,EQUIPMENT_SLOTS[slot]+' collection');
  const entries=EQUIPMENT.filter(d=>d.slot===slot&&d.roles.includes(role)&&(filter==='all'||filter==='owned'&&r.owned.includes(d.id)||filter==='shop'&&d.cost||filter==='boss'&&d.boss));
  for(const d of entries){
   const owned=r.owned.includes(d.id),active=load[slot]===d.id,card=document.createElement('div');card.className='goal gear-item';card.dataset.item=d.id;card.style.setProperty('--rarity',rarityColors[d.rarity]);
   const row=document.createElement('div');row.className='row';const info=document.createElement('div');const rarity=document.createElement('div');rarity.className='rarity';rarity.textContent=d.rarity+(active?' · Equipped':owned?' · Owned':'');const name=document.createElement('strong');name.textContent=d.name;info.append(rarity,name);row.append(info);
   const chosenRole=role,chosenSlot=slot;
   const action=async()=>{
     if(p.dismissPicture||!p.root.isConnected)return;
     const ok=await Save.transact(account=>{
       if(active&&equipmentRecords(account).equipped[chosenRole][chosenSlot]!==d.id)return false;
       if(active||owned)return equipItem(account,chosenRole,chosenSlot,active?null:d.id);
       return buyEquipment(account,d.id);
     });
     if(scene.scene?.isActive?.()!==false)scene.walletText?.setText(legacyNumber(Save.data.gold));
     if(!p.root.isConnected)return;
     notice=ok?(active?d.name+' unequipped.':owned?d.name+' equipped.':d.name+' unlocked. Equip it when ready.'):'Equipment was not changed. Check the current balance and loadout.';
     if(ok)Sfx.play(active||owned?'pick':'buy');
     rerender();announce(notice);
   };
   const b=legacyButton(row,active?'Unequip':owned?'Equip':d.cost?`${d.cost} gold`:'Locked',action,!active&&owned);b.disabled=!owned&&(!d.cost||Save.data.gold<d.cost);b.dataset.focusKey='gear-'+d.id;b.dataset.action=active?'unequip':owned?'equip':d.cost?'buy':'locked';card.append(row);legacyText(card,equipmentStatText(d.stats));legacyText(card,owned?'Unlocked · '+equipmentSource(d):equipmentSource(d),true);
   const verb=active?'Unequip':owned?'Equip':d.cost?'Buy':'Locked';
   b.setAttribute('aria-label',verb+' '+d.name+(active?' from ':' for ')+EQUIPMENT_ROLES[chosenRole]+(!owned&&d.cost?' · '+d.cost+' gold':''));
   legacyArtCard(card,legacyArtThumb(p,gearArtUrl(d.id),d.name,d.rarity+' · '+equipmentStatText(d.stats),{square:true,large:d.boss?lootArtUrl(d.id):gearArtUrl(d.id)}));p.main.append(card);
  }
  if(!entries.length)legacyText(p.main,'No items in this category yet.',true);
  legacyHeading(p.main,'Boss reward rules');legacyText(p.main,'Win a full, unlocked boss stage from Wave 1 and defeat its boss to unlock one missing item. Two wins unlock both rewards. Practice, Endless, Developer Lab and abandoned runs do not award equipment.',true);
  legacyText(p.main,'Developer Lab uses baseline stats; normal and campaign practice battles use your saved loadout. Blocking remains capped at 70%.',true);
  restore();p.main.scrollTop=scroll;
 };
 p.cleanup=watchAccountView(()=>{
   if(!p.root.isConnected||shown===stamp())return;
   scene.walletText?.setText(legacyNumber(Save.data.gold));
   notice='';rerender();
 });
 rerender();legacyButton(p.footer,'Close Equipment',()=>p.close(),true);return p;
}

function restorePanelControl(main){
  const active=document.activeElement;
  const key=main.contains(active)?active.dataset.focusKey:null;
  return ()=>{
    if(!key)return;
    const target=Array.from(main.querySelectorAll('[data-focus-key]')).find(el=>el.dataset.focusKey===key&&!el.disabled);
    (target||main.querySelector('select,button:not(:disabled)'))?.focus({preventScroll:true});
  };
}
function panelAnnouncer(panel){
  const message=document.createElement('span');message.className='gw-screen-reader';
  message.setAttribute('role','status');message.setAttribute('aria-live','polite');panel.root.append(message);
  return text=>{message.textContent=text;};
}
function showAbilities(scene){
 Save.refresh();
 const p=legacyPanel(scene,'Royal powers','COMBAT LOADOUT'),announce=panelAnnouncer(p);
 const saved=()=>powerLoadout(Save.data.powers);
 const name=pair=>pair.map(id=>POWER_BY_ID[id].name).join(' + ');
 const samePair=(a,b)=>a[0]===b[0]&&a[1]===b[1];
 const stamp=()=>JSON.stringify([Save.data.ruler,...saved()]);
 let shown,desired=null,writing=false,conflict=false,failed=false,slotKey=null;
 const done=legacyButton(p.footer,'Done',()=>p.close(),true);
 const write=async expected=>{
   if(writing||!desired)return;
   const chosen=desired;
   writing=true;conflict=failed=false;
   render();
   const ok=await Save.transact(account=>{
     const current=powerLoadout(account.powers);
     // Never replace a power that changed after the player saw it.
     if(!samePair(current,expected)&&!samePair(current,chosen))return false;
     account.powers=[...chosen];return true;
   });
   writing=false;
   if(!p.root.isConnected)return;
   Save.refresh();
   const now=saved();
   if(samePair(now,chosen)){
     desired=null;
   }else{
     conflict=!samePair(now,expected);failed=!ok&&!conflict;
   }
   scene.refreshPowerNotice?.();
   render();
   if(!desired){
     announce('Equipped '+name(now)+'.');
     if(slotKey)p.main.querySelectorAll('[data-focus-key]').forEach(sel=>{
       if(sel.dataset.focusKey===slotKey)sel.focus({preventScroll:true});
     });
   }
 };
 const render=()=>{
  const restore=restorePanelControl(p.main),scroll=p.main.scrollTop;
  const loadout=desired||saved();
  shown=stamp();
  p.main.replaceChildren();
  done.disabled=!!desired;
  p.subtitle.textContent=writing?'Saving your powers…':'Equip two abilities before battle';
  if(conflict||failed){
    const latest=saved();
    const msg=failed?'Your choice could not be saved.':'Powers changed in another window.';
    legacyText(p.main,msg);
    legacyText(p.main,'Your choice · '+name(desired));
    legacyText(p.main,'Saved · '+name(latest));
    const keep=legacyButton(p.main,failed?'Retry save':'Keep my pair',()=>write(latest),true);
    keep.dataset.focusKey='powers-retry';
    legacyButton(p.main,'Use saved pair',()=>{
      Save.refresh();desired=null;conflict=failed=false;scene.refreshPowerNotice?.();
      render();announce('Using '+name(saved())+'.');done.focus({preventScroll:true});
    }).dataset.focusKey='powers-discard';
    announce(msg+' Your choice is '+name(desired)+'. Saved powers are '+name(latest)+'.');
  }
  legacyText(p.main,'Choose two powers for both rulers in Campaign and Endless Siege. Crown Trials always use '+trialPowers+'.');
  if(!loadout.includes('barrage'))legacyText(p.main,'Stage 1 · The optional Royal Power goal requires Royal Barrage.',true);
  const grid=document.createElement('div');grid.className='grid';p.main.append(grid);
  for(let i=0;i<2;i++){
   const card=document.createElement('div');card.className='goal';grid.append(card);
   legacyText(card,'SLOT '+(i+1),true);
   const sel=document.createElement('select');sel.setAttribute('aria-label','Power slot '+(i+1));sel.dataset.powerSlot=String(i);sel.dataset.focusKey='power-'+i;
   for(const d of POWERS){const o=document.createElement('option');o.value=d.id;o.textContent=d.name;sel.append(o);}
   sel.value=loadout[i];sel.disabled=!!desired;
   sel.onchange=()=>{
     if(desired||!sel.isConnected)return;
     slotKey=sel.dataset.focusKey;
     desired=choosePower(loadout,i,sel.value);
     return write(loadout);
   };card.append(sel);
  }
  legacyHeading(p.main,'Available powers');
  for(const d of POWERS){
   const card=document.createElement('div');card.className='goal';card.dataset.power=d.id;
   const row=document.createElement('div');row.className='row';const title=document.createElement('strong');title.textContent=d.name;row.append(title);
   const selected=loadout.indexOf(d.id);const tag=document.createElement('span');tag.className='small';tag.textContent=(selected>=0?'Slot '+(selected+1)+' · ':'')+(d.cooldown?d.cooldown+'s cooldown':'Charge-based');row.append(tag);card.append(row);legacyText(card,d.description);
   legacyArtCard(card,legacyArtThumb(p,powerArtUrl(Save.data.ruler,d.id),d.name,d.description,{square:true}));
   p.main.append(card);
  }
  legacyText(p.main,'Tap the power buttons in battle. Mark for Death waits for an enemy tap. Cooldowns advance only during active, unpaused waves.',true);
  if(conflict||failed){
    p.main.scrollTop=0;
    if(!p.dismissPicture)p.main.querySelector('button:not(:disabled)')?.focus({preventScroll:true});
  }else{
    restore();p.main.scrollTop=scroll;
  }
 };
 const sync=()=>{
   if(writing||!p.root.isConnected||shown===stamp())return false;
   scene.refreshPowerNotice?.();
   render();
   if(!desired)announce('Saved powers updated. '+name(saved())+'.');
   return true;
 };
 const close=p.close;
 p.close=()=>{
   if(desired)return;
   Save.refresh();
   // A quick Done or Escape can beat a pending storage event.
   if(sync()){p.subtitle.textContent='Saved powers changed. Review them before continuing.';return;}
   close();
 };
 const unwatch=watchAccountView(sync);
 p.cleanup=()=>{unwatch();scene.events.off('shutdown',close);};
 render();return p;
}

window.__gwLegacyUI={showVillainCodex,showLegacyObjectives,showMastery,masteryProgress,showEquipment,showAbilities,hasBarrage,trialPowers};
// Display-only battle UI models. Never mutate combat state or saves.
function battleRatio(value,max){return Number.isFinite(value)&&Number.isFinite(max)&&max>0?Math.max(0,Math.min(1,value/max)):0;}
function battleRoster(archers=[],guards=[],guardCapacity=1){
  const living=a=>a.filter(d=>d&&d.hp>0),a=living(archers),g=living(guards);
  const affected=[...a,...g].filter(d=>d.charmT>0||d.frozenT>0||d.defectT>0||d.asleep||d.lured).length;
  return `Archers ${a.length}/4   ·   Guards ${g.length}/${guardCapacity}${affected?`   ·   ${affected} disrupted`:''}`;
}
function warlordExposed(boss){return boss.warlord?.phase===3 && boss.warlord.mode==='rest';}
function battleBossSummary(boss){
  if(!boss||boss.dead)return null;
  const phase=boss.warlord?.phase||0;
  const recovery=boss.warlord?.mode==='rest'?(warlordExposed(boss)?' · Exposed':' · Recovering'):'';
  const suffix=phase?` · ${['','Conqueror','Battle Rage','Last Stand'][phase]||'Boss'}${recovery}`:'';
  const current=boss.airborne?'Swooping':boss.shieldUpT>0?'Shielded':
    boss.charging?(boss.state==='attack'?'Attacking':'Charging'):
    boss.lastStand?'Last stand':boss.phase2?'Reinforced':'';
  const label=boss.def.name+(suffix||(current?' · '+current:''))+(boss.bounty?' · Bounty':'');
  return {label,hp:Math.ceil(Math.max(0,boss.hp)),maxHp:Math.ceil(boss.maxHp),ratio:battleRatio(boss.hp,boss.maxHp),phase};
}
function battleCardRank(card,level,guardCapacity=1){
  if(card.requires)return {label:'EVOLUTION · UNLOCK',level:0,max:0};
  if(card.id==='feast')return {label:'RECOVERY',level:0,max:0};
  const max=Math.max(1,Math.min(5,card.id==='royalGuard'?guardCapacity:card.max||1));
  const n=Math.max(0,Math.min(max,Math.floor(level||0)));
  return {label:card.id==='ally'||card.id==='royalGuard'?`RECRUIT · ${n}/${max} DEPLOYED`:`RANK ${n} → ${Math.min(max,n+1)} / ${max}`,level:n,max};
}

// Navy-and-gold UI primitives; isolated from the battle HUD and upgrade cards.
const ROYAL_UI={bg:0x101b24,panel:0x1d303d,edge:0x607079,gold:0xd9bd80,cream:'#f3ead9',muted:'#b4c6cc',label:'#cfb984'};
function royalText(scene,x,y,value,size=36,color=ROYAL_UI.cream,opts={}){
  const t=scene.add.text(x,y,String(value),{fontFamily:opts.serif?'Georgia, "Times New Roman", serif':'"Trebuchet MS", Arial, sans-serif',fontSize:`${size}px`,fontStyle:opts.bold?'bold':'normal',color,align:opts.align||'left',wordWrap:opts.wrap?{width:opts.wrap}:undefined,lineSpacing:2}).setOrigin(opts.ox??.5,opts.oy??.5);
  if(opts.maxWidth&&t.width>opts.maxWidth)t.setScale(opts.maxWidth/t.width);
  return t;
}
function royalPanel(scene,x,y,w,h,opts={}){
  const g=scene.add.graphics();
  g.fillStyle(0x000000,.22).fillRoundedRect(x,y+5,w,h,18);
  g.fillStyle(opts.fill??ROYAL_UI.panel,opts.alpha??.98).fillRoundedRect(x,y,w,h,18);
  g.lineStyle(opts.selected?3:2,opts.selected?ROYAL_UI.gold:opts.edge??ROYAL_UI.edge,opts.selected?1:.65).strokeRoundedRect(x,y,w,h,18);
  return g;
}
function royalButton(scene,x,y,w,h,label,fn,opts={}){
  const c=scene.add.container(x,y),g=scene.add.graphics();let enabled=true,selected=!!opts.selected;
  const t=royalText(scene,0,0,label,opts.size??35,ROYAL_UI.cream,{bold:true,maxWidth:w-24});
  const paint=(hover=false)=>{g.clear();const gold=opts.primary||selected;g.fillStyle(!enabled?0x25323a:gold?(hover?0xf1d49a:ROYAL_UI.gold):hover?0x344956:ROYAL_UI.panel,1).fillRoundedRect(-w/2,-h/2,w,h,14);g.lineStyle(2,gold?0xe8ce98:ROYAL_UI.edge,enabled?.95:.4).strokeRoundedRect(-w/2,-h/2,w,h,14);t.setColor(!enabled?'#8b9ba1':gold?'#182730':ROYAL_UI.cream);};
  c.add([g,t]);c.label=t;c.setName(opts.name||'');c.setSize(w,h).setInteractive({useHandCursor:true});paint();
  c.setEnabled=v=>{enabled=!!v;paint();return c;};c.select=v=>{selected=!!v;paint();return c;};c.setLabel=v=>{t.setText(v).setScale(1);if(t.width>w-24)t.setScale((w-24)/t.width);return c;};
  c.on('pointerover',()=>paint(true));c.on('pointerout',()=>paint());
  const labelText=()=>typeof opts.accessibleLabel==='function'?opts.accessibleLabel(t.text):opts.accessibleLabel||(opts.name==='battle:pause'?'Pause battle':t.text);
  bindGameButton(scene,c,labelText,()=>{paint();Sfx.play('click');buzz('light');fn?.();},()=>enabled);return c;
}
function royalBackdrop(scene,H){
  scene.add.rectangle(0,0,W,H,ROYAL_UI.bg).setOrigin(0);
  if(scene.textures.exists('gw_painted_field'))gwCoverImage(scene,'gw_painted_field',W/2,H/2,W,H).setTint(0x506270).setAlpha(.37);
  const g=scene.add.graphics();for(let i=0;i<32;i++)g.fillStyle(0x0a1520,.56+.35*i/31).fillRect(0,H*i/32,W,H/32+1);
  g.lineStyle(2,0xcbb47d,.22).strokeRect(18,18,W-36,H-36);
}
function royalHeader(scene,M,title,subtitle,back){
  const {y,h}=M;
  royalButton(scene,93,y(67),94,h(82),'‹',back,{size:62,name:'nav:back'});
  royalText(scene,155,y(53),title,62,'#ecd39a',{serif:true,bold:true,ox:0,maxWidth:600});
  royalText(scene,157,y(108),subtitle,26,ROYAL_UI.muted,{ox:0,maxWidth:610});
  const wallet=scene.add.container(910,y(66));wallet.add(royalPanel(scene,-122,-h(36),244,h(72)));
  wallet.add(scene.add.image(-84,0,'coin').setDisplaySize(44,44));const label=royalText(scene,18,0,Save.data.gold,36,'#f1d499',{bold:true,maxWidth:155});wallet.add(label);
  wallet.set=v=>{label.setText(String(Math.floor(v))).setScale(1);if(label.width>155)label.setScale(155/label.width);};
  scene.add.graphics().lineStyle(2,0xc8ac72,.45).lineBetween(48,y(142),1032,y(142));return wallet;
}
function royalPhoto(scene,key,x,y,w,h,opts={}){
  if(!scene.textures.exists(key))return null;
  const im=scene.add.image(x,y,key);const sw=im.width,sh=im.height;
  // Crop the source to the card ratio, avoiding distortion.
  const ratio=w/h;let cw=sw,ch=sh;
  if(sw/sh>ratio)cw=sh*ratio;else ch=sw/ratio;
  im.setCrop((sw-cw)/2,(sh-ch)/2,cw,ch).setScale(w/cw,h/ch);
  // Phaser keeps the frame origin, so a centered crop remains centered.
  if(opts.tint)im.setTint(opts.tint);if(opts.mirror)im.setFlipX(true);if(opts.alpha!=null)im.setAlpha(opts.alpha);return im;
}

// Header keys are a function of the current look, never of the previous wave.
function upgradeTreeArt(ruler,outfit,tier){
  const look=outfit&&outfit!=='base'?outfit:'base'+tier;
  const king=ruler==='king';
  const bow=king?victoryArtUrl('king',outfit,tier):'screens/tree/bow-queen-'+look+'.webp';
  const crown=king?'screens/court/king-throne-'+look+'.webp':'screens/tree/crown-queen-'+look+'.webp';
  return {bow:'gw-tree:'+bow,crown:'gw-tree:'+crown};
}
const KING_CARD_ART=new Set(['power','rapid','multishot','crit','pierce','fire','frost','bomb','storm','phoenix','glacial',
  'ironWill','lgVolley','lgPhantom','lgWinter','lgMidas','lgBulwark']);

class GameScene extends Phaser.Scene {
  constructor() { super('Game'); }

  static knownEquipment(save){return equipmentRecords(save);}
  static validEquipment(eq){
    if(eq.owned?.some(id=>!Object.hasOwn(EQUIPMENT_BY_ID,id)))return false;
    return Object.entries(eq.equipped||{}).every(([role,slots])=>
      Object.hasOwn(EQUIPMENT_ROLES,role)&&Object.entries(slots).every(([slot,id])=>
        Object.hasOwn(EQUIPMENT_SLOTS,slot)&&(id==null||
          (EQUIPMENT_BY_ID[id]?.slot===slot&&EQUIPMENT_BY_ID[id].roles.includes(role)))));
  }

  init(data) {
    Save.refresh();
    this.battleId=Save.uniqueId();this.battleCampaignId=Save.data._gwCampaignId;
    this.pendingSettlement=null;this.stageStartFailed=false;
    // Never let a graphics setting, FX roll or menu reroll alter combat outcomes.
    this.crownTrial=!!(data?.trial&&data.mode==='campaign'&&Save.data.stars?.[data.stage]&&!(data.startWave>1));
    this.battleSeed=this.crownTrial?'crown/'+data.stage:(data?.seed??Math.floor(Math.random()*4294967296));
    this.combatRandom=rng(this.battleSeed+':combat');
    this.waveRandom=rng(this.battleSeed+':wave');
    this.rewardRandom=rng(this.battleSeed+':reward');
    this.mode = data?.mode === 'sandbox' ? (PLAYTEST_UNLOCK ? 'sandbox' : 'campaign') : (data?.mode || 'campaign');
    this.sandbox = this.mode === 'sandbox';
    this.labConfig = this.sandbox ? labSettings(data?.lab) : null;
    this.stageIndex = Math.max(0,Math.min(STAGES.length-1,Math.floor(Number(data?.stage)||0)));
    const requested = Math.floor(Number(data?.startWave)||1);
    this.startAtWave = PLAYTEST_UNLOCK && this.mode==='campaign' ? Math.max(1,Math.min(STAGES[this.stageIndex].waves,requested)) : 1;
    this.practiceRun = this.sandbox || PLAYTEST_UNLOCK && this.mode==='campaign' && (this.startAtWave>1 || this.stageIndex >= campaignOpenCount(Save.data));
  }

  preload() {
    const stage=STAGES[this.stageIndex];
    const types=this.mode==='campaign'?new Set([...stage.pool,stage.boss].filter(Boolean)):null;
    this.artLoadWarnings=0;
    ownBattleMedia(this);
    // Load the previous grounded Belle strip only after damage to a fall
    // page. A missing optional overlay never delays the primary drawing.
    const backupFall=file=>{
      const match=/^anim:sprites\/en_grunt_([123])_fall\.webp$/.exec(file?.key||'');
      if(!match)return;
      const sheet=Cr['en_grunt_'+match[1]],url=sheet?.legacyFallUrl;
      if(!url)return;
      const key=runnerSheetTex(url),wear=BATTLE_WEAR_ASSETS[key];
      for(const f of [{key,url,w:191,h:277},{key:'gw-wear:'+key,url:wear.url,w:wear.fw,h:wear.fh}]){
        if(this.textures.exists(f.key)||this.gwFileMap?.has(f.key))continue;
        battleTextures.get(this.textures)?.add(f.key);queueCombatImage(this,f);
      }
    };
    this.load.on('loaderror',backupFall);
    this.events.once('shutdown',()=>this.load.off('loaderror',backupFall));

    // A boss stage opens on its rival's painting (Royal Court pack, Loading/).
    const rival=this.mode==='campaign'?courtRival(stage.boss):null;
    if(rival&&!Save.data.stars?.[this.stageIndex]&&!this.textures.exists('gw-intro:'+rival.id))this.load.image('gw-intro:'+rival.id,artSrc(`screens/court/loading/${rival.id}.webp`));
    const treeTier=this.sandbox?this.labConfig.tier:outfitTier({stageIndex:this.stageIndex,wave:this.startAtWave||1,endless:this.mode==='endless'});
    this.treeArtKeys=upgradeTreeArt(this.sandbox?'queen':Save.data.ruler,Save.data.outfit,treeTier);
    for(const key of Object.values(this.treeArtKeys))if(!this.textures.exists(key))this.load.image(key,artSrc(key.slice(8)));
    if(!this.textures.exists('gw-tree:defenders'))this.load.image('gw-tree:defenders',artSrc('screens/tree/defenders.webp'));
    // Campaign opens with the portrait. Entrance strips are needed only for
    // the current Endless boss, and are released at the next break.

    if(!queueBattleFiles(this,types))return;
    let label,screen=null;
    try{const info=this.sandbox?null:battleLoadingArt(this.mode,this.stageIndex);if(info)screen=showBattleLoading(this,info);}catch{screen=null;}
    if(!screen)try{label=this.add.text(this.scale.width/2,this.scale.height/2,'Preparing battlefield…',{fontFamily:'system-ui',fontSize:'40px',color:'#f4e1ad'}).setOrigin(.5);}catch{}
    const progress=n=>{
      screen?.progress(n);
      if(!label)return;
      try{label.setText('Preparing battlefield · '+Math.round(n*100)+'%');}
      catch{label.destroy();label=null;}
    };
    const missed=()=>{this.artLoadWarnings++;};
    this.load.on('progress',progress);this.load.on('loaderror',missed);
    this.load.once('complete',()=>{this.load.off('progress',progress);this.load.off('loaderror',missed);label?.destroy();screen?.close();});
  }

  // ------------------------------------------------------------------ setup
  create() {
    flushCompactFrames(this);
    this.frameBlends=new Map(); // ghosts from a previous battle went with its display list
    try{this.createBattle();}
    catch(error){
      this.stageStartFailed=true;this.over=true;this.input.enabled=false;
      GW_ERROR(error,true);
    }
  }

  // Every battle uses the same arena for targeting, movement, flight and collisions.
  // At draw time distribute the distance between the top inset and the last post
  // across the available field. Keep the HUD in native screen space and retain
  // the original aspect ratio of the painted figures, their wear and their shadows.
  configureField(L) {
    this.wallTop=1360;
    this.fieldScale=1;
    this.fieldZoom=Math.max(.5,(L.H-L.bottom-L.top-420)/1500);
    L.wallTop=this.fieldY(this.wallTop);
    // Show the whole boss below the health strip, even on a short notched display.
    this.bossDrawScale=clamp((680*this.fieldZoom-254)/424,.57,1);
    if(this.fieldZoom===1&&!L.top)return;
    const actors=[],ys=[],scales=[],widths=[];
    const restore=()=>{
      for(let i=0;i<actors.length;i++){
        const s=actors[i];s.y=ys[i];
        if(scales[i]!==null)s.scaleY=scales[i];
        if(widths[i]!==null)s.scaleX=widths[i];
      }
      actors.length=ys.length=scales.length=widths.length=0;
    };
    const project=()=>{
      const k=this.fieldZoom;
      // Phaser has depth-sorted the scene by this point. Depth zero is the fitted
      // terrain. World sprites and absolute graphics are below the HUD at 70.
      for(const s of this.children.list){
        if(s.depth>=70)break;
        if(s.depth<=0||!s.visible||!s.active)continue;
        const fieldLayer=s.type==='Graphics'&&s.y===0||s.type==='ParticleEmitter';
        const compactBoss=s.gwBossPaint&&this.bossDrawScale<1;
        actors.push(s);ys.push(s.y);scales.push(fieldLayer||compactBoss?s.scaleY:null);widths.push(compactBoss?s.scaleX:null);
        s.y=this.fieldY(s.y);
        if(fieldLayer)s.scaleY*=k;
        if(compactBoss){s.scaleX*=this.bossDrawScale;s.scaleY*=this.bossDrawScale;}
      }
    };
    this.events.on('prerender',project);
    this.events.on('render',restore);
    this.events.once('shutdown',()=>{
      this.events.off('prerender',project);this.events.off('render',restore);
    });
  }
  fieldY(y){return this.L.top+y*this.fieldZoom;}
  worldY(y){return (y-this.L.top)/this.fieldZoom;}

  // Locations on the painted body are in native pixels relative to the feet.
  // Invert the field projection once here. Physics continues in arena units.
  paintedPoint(s, right, above) {
    const k=this.fieldZoom||1, size=s.gwBossPaint?(this.bossDrawScale||1):1;
    const x=right*size*(s.scaleX??1), y=-above*size*(s.scaleY??1);
    const angle=s.rotation||0, c=Math.cos(angle), sn=Math.sin(angle);
    return {x:s.x+x*c-y*sn, y:s.y+(x*sn+y*c)/k};
  }

  createBattle() {
    Sfx.setScene?.('battle');
    this.audioStepT=0;this.labAudio=Sfx;this.pauseWhenFree=false;this.appSuspended=false;this.frostHits=0;
    this.input.enabled = true;
    const L = this.L = layout(this);
    this.H = L.H;
    this.configureField(L);
    this.endless = this.mode === 'endless';
    this.stage = this.endless ? null : STAGES[this.stageIndex];
    this.cameras.main.fadeIn(220, 0, 0, 0);

    this.reducedEffects = Save.data.reducedEffects === true;
    this.arrowPool = [];
    this.perf = {arrowSpritesCreated:0, arrowSpritesReused:0, collisionTests:0, collisionRejected:0};
    this.fieldStage = this.sandbox ? this.labConfig.battlefield : this.endless ? 4 : this.stageIndex;
    this.fieldArt = livingField(this, W, L.H, L.wallTop, this.fieldStage);
    this.wallArt = livingWall(this, W, this.wallTop);
    this.wallConditionText=null;this.powerButtons=[];this.commandButtons=null;
    this.makeAtmosphere();

    // run state
    this.enemies = [];
    this.catapultSprite = null;
    this.tutorial = null;
    this.firstLesson=false;this.starterChoice=false;this.restoreStarter=false;this.treeTab=0;
    this.coinPeek=null;this.coinPreview=null;this.coinRecall=null;this.coinHintUntil=0;this.coinBossWave=false;
    this.upgradeCardView=this.marketRoot=this.trapAimRoot=null;
    this.bossIntro=this.bossEntranceRoot=this.dismissIntro=null;
    this.aimTrapByKey=this.dismissDeployment=null;
    this.arrows = [];
    this.allies = [];
    this.royalGuards = [];
    this.tacticalBreak = null;
    this.bountyWave=0;
    this.bossAlertText='';this.bossAlertUntil=0;
    this.bossEvents=[];
    this.queuedRank=null;
    this.crestPlan=this.mode==='campaign'&&!this.crownTrial&&!this.practiceRun?royalCrestPlan(this.stageIndex):null;
    this.siegeMark=null;this.wardHits=0;this.wardMisses=0;this.markPending=false;this.wardNotice=null;
    this.deploymentRoot = null;
    this.cardLv = {};this.cardRarity = {};this.fortuneId = null;this.goldNodeId = null;this.treeSel = null;
    this.physicianClock=0;this.battalionClock=6;
    this.wave = this.startAtWave - 1;
    this.hasStartedWave = false;
    this.picksDeferred = false;
    this.fieldCoins = []; this.heroOut = null; this.coinHintShown = false; this.shopBought = {}; this.towers = []; this.traps = []; this.trapAim = null; this.barricades = []; this.towerArrows = { fire: false, frost: false };
    this.spawnList = [];
    this.spawnClock = 0;
    this.waveActive = false;
    this.nextWaveIn = 0;
    this.xp = 0;
    this.level = 0;
    this.xpNeed = xpForLevel(0);
    this.pendingPicks = 0;
    this.runGold = 0;
    this.supplies = 0;
    this.pointsSpent = {};
    this.cashFlow = {collected:0, spent:0, stolen:0, bribes:0, supplies:0, redeemed:0};
    this.finalHit = null;this.finalSource=null;this.lastWaveFoe=null;
    this.goldRemainder = 0;
    this.kills = 0;
    this.legacy = newBattleLedger(); this.legacySettled = false; this.masterySettled = false; this.equipmentSettled = false;
    this.t = 0;this.activeSeconds=0;this.lastActiveFrame=undefined;this.battleCarryMs=0;
    this.powerState = newPowerState(this.sandbox||this.crownTrial ? undefined : Save.data.powers);
    this.powerG=this.add.graphics().setDepth(53.5);
    this.barrageCharge = BARRAGE.start;
    this.barrage = null;
    this.barrageUiKey = '';
    this.hitRings = [];
    this.noWallStance=null;
    this.defenderFalls = [];
    this.wearActors = new Map(); // scene-local overlays, including fading defeated sprites
    this.labWearPreview = null;
    this.impactG = this.add.graphics().setDepth(49);
    this.laneG = this.add.graphics().setDepth(6);
    this.heroMoveBlend = 0;
    this.heroRecoil = 0;
    // Independent defender health, reset per battle (not a persistent save migration).
    this.ruler = this.sandbox ? 'queen' : (Save.data.ruler || 'queen');
    this.masteryBuffs = masteryLoadout(Save.data,this.ruler,this.sandbox||this.crownTrial);
    this.equipmentBuffs = equipmentLoadout(Save.data,this.ruler,this.sandbox||this.crownTrial);
    const baseOnly=this.sandbox||this.crownTrial;
    const equipped=equipmentRecords(Save.data).equipped;
    this.entryLoadout={
      mode:this.crownTrial?'Crown Trial':this.practiceRun?'practice':this.mode,startWave:this.startAtWave,ruler:this.ruler,outfit:Save.data.outfit,
      armory:baseOnly?{}:{...Save.data.armory},
      gear:baseOnly?{}:Object.fromEntries([this.ruler,'archer','guard'].map(role=>[role,equipped[role]])),
      powers:[...this.powerState.equipped]
    };
    this.heroMaxHp = 100 + this.masteryBuffs.ruler.hp + this.equipmentBuffs.ruler.hp; this.heroHp = this.heroMaxHp;
    this.manualTarget = null; // tap-selected battlement enemy; never auto-acquired
    this.commandAim = null; this.focusTarget = null; this.commandHudKey = null;
    this.defeatReason = 'wall';
    this.breachG = this.add.graphics().setDepth(54);
    this.fireCd = 0.6;
    this.volleys = 0;
    this.catCd = 2.5;
    this.paused = false;
    this.modal = null;
    this.over = false;
    this.activeCoins = 0;
    this.foeQueue = [];
    this.practiceSeenFoes=new Set();
    this.waveBalance=null;
    this.foeNotice = null;
    this.foeNoticeT = 0;
    this.hudBanner=null;
    this.introducedBoss=null;
    this.battleTweens = new Set();
    this.battleFlights = new Set();
    this.hazards = [];
    this.pickWait = 0;
    this.heroVx = 0;
    this.heroStride = 0;
    this.heroDustCd = 0;
    this.heroLock = null;
    this.lastXpKey = this.lastWallKey = this.lastBossKey = null;
    this.shadowG = this.add.graphics().setDepth(9.2);
    this.trailG = this.add.graphics().setDepth(44.5);
    this.heroShadow = this.add.ellipse(W / 2, 0, 112, 26, 0x162016, 0.28).setDepth(38);
    this.heroCharmT = 0;
    this.heroChillT = 0;
    this.songSlow = 0;
    this.songG = this.add.graphics().setDepth(8.7);
    this.songAuraG = this.add.graphics().setDepth(38.8);
    this.warlordAuraG = this.add.graphics().setDepth(8.8);
    this.warlordWarningG = this.add.graphics().setDepth(53);
    this.warlordDefeats = 0;
    this.tier = this.sandbox ? this.labConfig.tier : outfitTier({ stageIndex: this.stageIndex, wave: this.startAtWave, endless: this.endless });
    this.seduce = seduction({ stageIndex: this.stageIndex, wave: this.startAtWave, endless: this.endless });

    const A = id => this.sandbox||this.crownTrial ? 0 : this.entryLoadout.armory?.[id]||0;
    this.permanentWalls = A('wall');
    this.wallMaxBase = Math.round(WALL_HP * (1 + 0.15 * this.permanentWalls));
    this.wallMax = this.wallMaxBase;
    this.wallHp = this.wallMax;
    this.refreshCastleAppearance();
    this.goldMult = (1 + 0.1 * A('gold')) * (this.endless ? ENDLESS_GOLD : 1) * (this.sandbox||this.crownTrial ? 1 : 1 + courtTribute(Save.data));
    this.rerolls = A('reroll');
    this.recompute();

    // hero
    this.heroBaseY = this.wallTop + 96;
    this.outfit = Save.data.outfit || 'base';
    this.hero = this.add.image(W / 2, this.heroBaseY, this.heroTex()).setOrigin(0.5, 0.946).setDepth(40);
    this.heroLookKey = this.heroTex();
    this.heroShotT = 9; this.heroCycle = 1; this.heroFace = 1; this.heroFaceT = 0;
    this.lastStrideDir=0;this.heroSmit=null;this.queenMoveDist=0;this.queenVisualAim=undefined;this.poseAim='forward';
    this.queenAim = 'forward'; this.queenReleasedAim = 'forward'; this.queenWalkPhase = 0; this.queenPreviousX=this.hero.x; this.queenGait='ready'; this.queenPlant=null; this.queenRelease=null; this.queenPivot=null; this.queenNock=0; this.queenReadyAt=null; this.queenRestFacing=0; this.queenFacing=0; this.queenDraw=0; this.queenWalking=false; this.heroPoseMode = 'idle';
    this.applyHeroLook();this.installFootwork();
    ensurePortrait(this, this.heroTex()); // ready for level-up / victory screens
    this.heroTargetX = W / 2;
    this.heroShadow.setPosition(this.heroTargetX, this.heroBaseY - 3);
    this.firingG = this.add.graphics().setDepth(8.9);
    this.firingArtKey = '';
    this.drawFiringLanes();
    // Just under the walkway, on the wall face: lower down, the phone command buttons cover it.
    CATAPULT_POS.y = this.wallTop + 205;

    this.makeFx();
    this.makeHud();
    this.setupInput();

    // lifecycle hooks
    const onHidden=()=>this.requestSafetyPause();
    // A visible window can lose focus independently of the native app or tab.
    // Each hold must clear before an explicit Resume is allowed.
    const holds=new Set();
    const hold=reason=>{
      holds.add(reason);this.appSuspended=true;
      onHidden();
    };
    const release=reason=>{
      holds.delete(reason);this.appSuspended=holds.size>0;
      this.keyboardControls?.sync(true);
    };
    const onAppPause=()=>hold('app'),onAppResume=()=>release('app');
    const onBlur=()=>hold('window'),onFocus=()=>release('window');
    const onVisibility=()=>{
      this.lastActiveFrame=null;this.battleCarryMs=0;
      if(document.hidden)onHidden();
      else this.keyboardControls?.sync(true);
    };
    document.addEventListener?.('visibilitychange',onVisibility);
    const onBack = () => gwBack(this);
    this.game.events.on('hidden', onHidden);
    this.game.events.on('apppause',onAppPause);
    this.game.events.on('appresume',onAppResume);
    this.game.events.on('blur',onBlur);
    this.game.events.on('focus',onFocus);
    this.game.events.on('backbutton', onBack);
    this.events.once('shutdown', () => {
      Sfx.setScene?.('menu');
      this.game.events.off('hidden', onHidden);
      this.game.events.off('apppause',onAppPause);
      this.game.events.off('appresume',onAppResume);
      this.game.events.off('blur',onBlur);
      this.game.events.off('focus',onFocus);
      this.game.events.off('backbutton', onBack);
      document.removeEventListener?.('visibilitychange',onVisibility);
      this.lab?.destroy(); this.lab=null;
      this.wearActors?.clear();
      this.castleSiege?.destroy(); this.castleSiege=null;
      this.arrowPool.length=0;
      if(this.sandbox){this.tweens.timeScale=1;this.time.timeScale=1;}
    });

    if(this.artLoadWarnings)this.toast('Some artwork is unavailable. Using fallback visuals.','#ffe4a3',W/2,this.wallTop-150,28);
    // The developer lab has no scheduled waves, auto-picks, or persistent rewards.
    if (this.sandbox) {
      this.wave=1;this.waveHp=1;this.waveActive=true;this.hasStartedWave=true;
      this.setLabSpeed();
      this.lab=new DeveloperLab(this);
      this.updateHud(true);
      this.lab.open();
      return;
    }
    // intro
    this.nextWaveIn = 0.65;
    const entry=practiceEntry(this.stageIndex,this.endless?1:this.startAtWave);
    this.level=entry.level;this.xp=entry.xp;this.xpNeed=xpForLevel(entry.level);
    this.pendingPicks += (this.endless?1:CAMPAIGN_START_PICKS[this.stageIndex]+entry.level)+A('start');
    for(let i=0;i<this.pendingPicks;i++)this.rollFortune();
    const begin=()=>{
      this.maybeShowTutorial();
      if(this.tutorial){this.picksDeferred=true;this.firstLesson=true;return;}
      if(this.pendingPicks>0)this.openCardPick(true);
    };
    if(!this.showBossIntro(begin))begin();
  }

  // Boss stages open on the rival's full-screen painting with her name and a taunt. The battle
  // waits, paused, until the player taps (or six seconds pass).
  // A boss takes the field: the battle pauses while her painted entrance plays (Crown & Conquest
  // pack, Entrances/: six 380 x 500 poses, ground line 478), then holds on her last pose.
  bossEntrance(type,done){
    // Keep the full introduction on a first campaign encounter. Later encounters
    // use the HUD cue so a wave of live threats never vanishes under a second card.
    if(this.introducedBoss===type||this.reducedEffects||(!this.endless&&Save.data.stars?.[this.stageIndex]))return false;
    const key='gw-entrance:'+type,r=courtRival(type);
    if(this.sandbox||this.over||this.modal||!r||!this.textures.exists(key))return false;
    this.modal='entrance';this.setBattlePaused(true);
    const H=this.H,root=this.bossEntranceRoot=this.add.container(0,0).setDepth(3000).setScrollFactor(0);
    const dim=this.add.rectangle(0,0,W,H,0x05030a,0).setOrigin(0);root.add(dim);
    this.tweens.add({targets:dim,fillAlpha:.78,duration:220});
    const floorY=H*.69,glow=this.add.ellipse(W/2,floorY,560,90,0xffb46a,0).setBlendMode(Phaser.BlendModes.ADD);root.add(glow);
    this.tweens.add({targets:glow,fillAlpha:.22,duration:500});
    const fig=this.add.image(W/2,floorY,key,0).setOrigin(.5,478/500);
    const sc=Math.min(H*.58/500,(W-80)/380);fig.setScale(sc*.9).setAlpha(0);root.add(fig);
    this.tweens.add({targets:fig,alpha:1,duration:160});
    this.tweens.add({targets:fig,scale:sc,duration:840,ease:'Sine.easeOut'});
    const t1=txt(this,W/2,floorY+70,courtTitle(r),74,'#f6dfa6',{strokeThickness:6});
    if(t1.width>W-80)t1.setScale((W-80)/t1.width);
    const t2=txt(this,W/2,floorY+150,'takes the field!',38,'#ff9a8a',{strokeThickness:4});
    [t1,t2].forEach((t,i)=>{t.setAlpha(0);this.tweens.add({targets:t,alpha:1,duration:300,delay:500+i*180});});
    root.add([t1,t2]);
    Sfx.play('boss');buzz('heavy');
    const seq=[[0,185],[1,135],[2,225],[3,155],[4,140],[5,1350]];
    let closed=false,at=0;
    const close=()=>{
      if(closed)return;closed=true;
      this.tweens.add({targets:root,alpha:0,duration:260,onComplete:()=>{
        root.destroy();
        this.bossEntranceRoot=this.dismissIntro=null;if(this.modal==='entrance')this.modal=null;
        this.setBattlePaused(false);done();
      }});
    };
    const next=i=>{
      if(closed||!root.active)return;
      if(i>=seq.length){close();return;}
      fig.setFrame(seq[i][0]);
      if(i===4)this.combatShake(160,.004);
      this.time.delayedCall(seq[i][1],()=>next(i+1));
    };
    next(0);
    const hit=this.add.rectangle(0,0,W,H,0,0).setOrigin(0).setInteractive();root.add(hit);
    this.dismissIntro=close;
    this.time.delayedCall(400,()=>{if(!closed&&hit.scene)bindGameButton(this,hit,'Skip entrance',close,()=>!closed,false);});
    return true;
  }

  // This is a paused dress rehearsal. It never moves the real ruler, changes a
  // battle seed or spends a resource. The side lanes use the live counter rule.
  showDrainPractice(done){
    this.modal='intro';this.setBattlePaused(true);
    const cy=(this.H+this.L.top-this.L.bottom)/2;
    const root=this.bossIntro=this.add.container(0,0).setDepth(3000);
    root.add(this.add.rectangle(0,0,W,this.H,0x06101b,.87).setOrigin(0).setInteractive());
    root.add(royalPanel(this,40,cy-648,W-80,1296,{selected:true,fill:0x132434}));
    const label=(dy,text,size,col=ROYAL_UI.cream,opts={})=>{
      const o=royalText(this,540,cy+dy,text,size,col,{maxWidth:898,align:'center',...opts});root.add(o);return o;
    };
    label(-586,'CROWN TRIAL    /    PRACTICE',31,ROYAL_UI.label,{bold:true});
    label(-514,'Break the drain',64,'#ffdda1',{serif:true,bold:true});
    label(-422,'Hold ← / → or A / D, or drag out of the pink lane.\nStay outside while the swoop pauses the bar.',35);
    // Reuse the current battle sheet. Cleared stages can skip loading the entrance.
    const key=enemyArtKey(this,ENEMIES.succubus,this.tier);
    const anim=animFor(this,key),bossKey=anim?animTex(anim):key;
    let rival;
    if(this.textures.exists(bossKey)){
      rival=this.add.image(540,cy-231,bossKey,anim?.walk?.[0]).setDisplaySize(198,260);
      root.add(rival);
    }else label(-230,'The Succubus',49,'#ff97c2',{serif:true});
    const lanes=this.add.graphics();root.add(lanes);
    const laneTop=cy-90;
    lanes.fillStyle(0x204437,1).fillRoundedRect(80,laneTop,920,222,18);
    lanes.fillStyle(0x732750,1).fillRect(540-DRAIN.radius,laneTop,2*DRAIN.radius,222);
    lanes.lineStyle(5,0xfe90be,1).strokeRect(540-DRAIN.radius,laneTop,2*DRAIN.radius,222);
    for(const x of [192,888]){
      root.add(royalText(this,x,laneTop+35,'SAFE',30,'#aaf4cf',{bold:true}));
    }
    const bar=this.add.graphics();root.add(bar);
    let avatar;
    if(this.hero.texture?.key){
      avatar=this.add.image(540,laneTop+211,this.hero.texture.key,this.hero.frame.name).setOrigin(.5,.94);
      avatar.setScale(Math.min(156/Math.max(1,avatar.width),178/Math.max(1,avatar.height)));
      root.add(avatar);
    }else avatar=label(5,'Your ruler',34);
    const surface=this.add.rectangle(540,cy+18,920,222,0,0).setInteractive();root.add(surface);
    const tip=label(232,'Move to either green side',38,'#ffe2a3',{bold:true});
    label(444,'Use Healing Light for your ruler. Spend battle gold\non a wall repair in the Market before the last wave.',32,'#d2dee8');
    const threat={x:540,def:ENEMIES.succubus,swoopT:DRAIN.firstSwoop};
    const state={x:540,target:540,v:0,breakAge:0,get age(){return this.breakAge;},success:false,owner:null,closed:false};
    this.drainPractice=state;
    const move=x=>{
      if(state.success||state.closed)return;
      state.keyboardMoving=false;
      state.target=clamp(x,80,W-80);
      if(state.target!==540)state.started=true;
    };
    const cancel=()=>{
      if(state.owner?.moved){state.target=state.x;state.v=0;}
      state.owner=null;
    };
    const drag=(p,released)=>{
      if(!ownsRulerPress(state.owner,p))return;
      if(!rulerButton(p,released))return cancel();
      const x=rulerDragX(state.owner,p);
      if(x!=null)move(x);
      if(released)state.owner=null;
    };
    const pointer=p=>drag(p,false),up=p=>drag(p,true);
    const outside=p=>{if(ownsRulerPress(state.owner,p))cancel();};
    const exit=(_,event)=>{if(gwLeftCanvas(this,state.owner,event))cancel();};
    const changed=p=>{if(!rulerButton(p))outside(p);};
    surface.on('pointerdown',p=>{
      if(!rulerButton(p))return outside(p);
      if(state.owner!==null||state.success)return;
      state.owner=startRulerPress(this,p,state.keyboardMoving?state.x:state.target);
    });
    this.input.on('pointerdown',changed);this.input.on('gameout',exit);this.input.on('gwcancelpress',cancel);
    this.input.on('pointermove',pointer);this.input.on('pointerup',up);this.input.on('pointerupoutside',outside);
    const goLeft=()=>move(192),goRight=()=>move(888);
    const close=()=>{
      if(state.closed||this.modal!=='intro')return;
      state.closed=true;
      this.input.off('pointerdown',changed);this.input.off('gameout',exit);this.input.off('gwcancelpress',cancel);
      this.input.off('pointermove',pointer);this.input.off('pointerup',up);this.input.off('pointerupoutside',outside);
      this.events.off('update',advance);
      root.destroy();this.drainPractice=this.dismissIntro=this.bossIntro=this.modal=null;
      this.setBattlePaused(false);done();
    };
    this.dismissIntro=close;
    root.add(royalButton(this,312,cy+335,420,110,'Move left',goLeft,{name:'trial:left',size:37}));
    root.add(royalButton(this,768,cy+335,420,110,'Move right',goRight,{name:'trial:right',size:37}));
    const start=royalButton(this,540,cy+557,876,112,'Skip practice and start',close,{primary:true,name:'trial:start',size:38});
    root.add(start);
    let status='',carry=0;
    const advance=(_,delta)=>{
      if(state.closed||state.success||gwCovered(this))return;
      // Sample the same Phaser keys as combat. A release brakes on the next
      // simulation tick, even if several ticks run in one rendered frame.
      const dir=!state.owner?.moved&&this.moveKeys?gwMoveDirection(this.moveKeys):0;
      if(dir)state.started=true;
      if(state.started)carry+=Math.min(250,Math.max(0,delta||0));
      while(carry+1e-7>=1000/60&&!state.success){
        carry-=1000/60;
        if(dir){state.keyboardMoving=true;state.target=dir<0?80:W-80;}
        else if(state.keyboardMoving){state.keyboardMoving=false;state.target=state.x;state.v=0;}
        const position=moveHero(state.x,state.v,state.target,1/60,80,W-80);
        state.x=avatar.x=position.x;state.v=position.v;
        state.success=tickDrainHold(state,threat,state.x,1/60);
        advanceSwoop(threat,1/60,true);
      }
      if(rival&&anim?.bossClips?.c)rival.setFrame(threat.swoopAge!=null?swoopFrame(threat,anim):anim.walk[0]);
      bar.clear();bar.fillStyle(0x081523,1).fillRoundedRect(196,cy+161,688,22,10);
      if(state.age>0)bar.fillStyle(state.holdPaused?0xffce80:0x94f0b8,1).fillRoundedRect(196,cy+161,688*state.age/DRAIN.hold,22,8);
      if(state.success){
        start.setLabel('Start Crown Trial');
        tip.setColor('#adffd0');
      }
      const text=state.success?DRAIN_CLEAR:state.started?drainCue(state):'Move to either green side';
      if(text!==status){
        status=text;tip.setText(text);
        if(this.keyboardControls?.live)this.keyboardControls.live.textContent=text;
      }
    };
    advance(0,0);this.events.on('update',advance);
    return true;
  }

  showBossIntro(done){
    if(this.crownTrial&&this.stage?.boss==='succubus')return this.showDrainPractice(done);
    const r=this.mode==='campaign'?courtRival(STAGES[this.stageIndex]?.boss):null;
    const key=r&&'gw-intro:'+r.id;
    if(!r||!this.textures.exists(key)||Save.data.stars?.[this.stageIndex])return false;
    this.introducedBoss=r.id;
    this.modal='intro';this.setBattlePaused(true);
    const H=this.H;
    const root=this.add.container(0,0).setDepth(3000).setScrollFactor(0);
    root.add(this.add.rectangle(0,0,W,H,0x05030a,1).setOrigin(0));
    const art=gwCoverImage(this,key,W/2,H/2,W,H);root.add(art);
    // Slow push-in on the painting.
    if(!this.reducedEffects)this.tweens.add({targets:art,scale:art.scale*1.06,duration:6000,ease:'Sine.easeOut'});
    const shade=this.add.graphics();
    for(let i=0;i<30;i++)shade.fillStyle(0x05030a,.9*i/29).fillRect(0,H*.56+H*.44*i/30,W,H*.44/30+1);
    root.add(shade);
    const stage=STAGES[this.stageIndex];
    const t0=txt(this,W/2,H*.755,`STAGE ${this.stageIndex+1}  ·  ${stage.name.toUpperCase()}`,30,'#d8c08a',{strokeThickness:0,shadow:false});
    const t1=txt(this,W/2,H*.805,courtTitle(r),78,'#f6dfa6',{strokeThickness:6});
    if(t1.width>W-80)t1.setScale((W-80)/t1.width);
    const t2=txt(this,W/2,H*.875,'“'+r.taunt+'”',34,'#efe6d6',{strokeThickness:4,wrap:900});
    const t3=txt(this,W/2,H*.945,'Tap to begin the battle',28,'#c9b27a',{strokeThickness:3});
    root.add([t0,t1,t2,t3]);
    [t0,t1,t2].forEach((t,i)=>{t.setAlpha(0);this.tweens.add({targets:t,alpha:1,duration:420,delay:250+i*260});});
    t3.setAlpha(0);this.tweens.add({targets:t3,alpha:{from:.35,to:1},duration:700,delay:1100,yoyo:true,repeat:-1});
    Sfx.play('boss');buzz('medium');
    let closed=false;
    const close=()=>{
      if(closed||this.modal!=='intro')return;closed=true;
      Sfx.play('click');
      this.tweens.add({targets:root,alpha:0,duration:320,onComplete:()=>{
        root.destroy();this.bossIntro=this.dismissIntro=null;
        if(this.textures.exists(key))this.textures.remove(key);
        if(this.modal==='intro')this.modal=null;
        this.setBattlePaused(false);done();
      }});
    };
    const hit=this.add.rectangle(0,0,W,H,0,0).setOrigin(0).setInteractive();root.add(hit);
    // Ignore a tap carried over from the menu for a moment.
    this.dismissIntro=close;
    this.time.delayedCall(450,()=>{if(!closed&&hit.scene)bindGameButton(this,hit,'Begin battle',close,()=>!closed,false);});
    this.time.delayedCall(6000,close);
    this.bossIntro=root;
    return true;
  }

  refreshCastleAppearance(announce=false) {
    const tier=castleTier(this.permanentWalls||0,this.cardLv?.masonry||0);
    const preview=this.sandbox?castlePreviewLevel(this.labConfig?.castlePreview):0;
    const old=this.wallArt?.level||1;
    const level=preview||tier;
    if(!applyCastleTexture(this,this.wallArt,level))return false;
    this.updateCastleSiege();
    if(announce && level>old && !preview) {
      this.toast?.(CASTLE_LEVELS[level-1].name+'!', '#ffdfa1', W/2, this.wallTop+175, 36);
    }
    return true;
  }

  setLabCastlePreview(value) {
    if(!this.sandbox||this.over)return false;
    this.labConfig.castlePreview=castlePreviewLevel(value);
    return this.refreshCastleAppearance();
  }

  setLabCastleDamagePreview(value) {
    if(!this.sandbox||this.over)return false;
    this.labCastleDamagePreview=castleDamagePreview(value);
    this.updateCastleSiege();
    return true;
  }

  updateCastleSiege() {
    if(!this.castleSiege||!Number.isFinite(this.wallHp)||!(this.wallMax>0))return;
    const actual=castleCondition(this.wallHp,this.wallMax);
    const shown=this.sandbox&&!this.over&&actual!==4&&this.labCastleDamagePreview!=null?this.labCastleDamagePreview:actual;
    this.castleSiege.sync(shown,this.t||0,this.reducedEffects);
    // Expose the gate on defeat, or when deliberately inspecting a damage state in the lab.
    const reveal=actual===4||this.sandbox&&this.labCastleDamagePreview!=null;
    if(this.siegeReveal!==reveal){this.siegeReveal=reveal;for(const b of this.powerButtons||[])b.c.setVisible(!reveal);for(const b of Object.values(this.commandButtons||{}))b.setVisible(!reveal);}

    const condition=CASTLE_CONDITIONS[actual];
    if(this.wallConditionText && this.wallConditionText.text!==`CASTLE · ${condition.name.toUpperCase()}`){
      this.wallConditionText.setText(`CASTLE · ${condition.name.toUpperCase()}`).setColor(condition.color);
    }
  }

  setLabBattlefield(value) {
    if(!this.sandbox||this.over)return false;
    const stage=battlefieldIndex(value);
    if(stage===this.fieldStage)return true;
    this.fieldArt?.destroy();
    this.fieldArt=livingField(this,W,this.H,this.L.wallTop,stage);
    this.fieldStage=stage;this.labConfig.battlefield=stage;
    this.resetFieldAtmosphere();
    return true;
  }

  setLabSpeed() {
    if(!this.sandbox)return;
    this.tweens.timeScale=this.labConfig.speed;
    this.time.timeScale=this.labConfig.speed;
  }

  labSpawn(type,count=1,position='center',distance='far') {
    if(!this.sandbox||this.over||!Object.hasOwn(ENEMIES,type))return 0;
    const available=Math.max(0,LAB_MAX_ENEMIES-this.enemies.filter(e=>!e.dead).length);
    const n=Math.min(available,Math.max(1,Math.min(10,Math.floor(Number(count)||1))));
    const def=ENEMIES[type], stop=stopDistance(def);
    const y=distance==='near'?Math.max(100,this.wallTop-(stop?stop*this.fieldScale:0)-42):Math.min(280,this.wallTop*.24);
    const center=position==='left'?210:position==='right'?870:W/2;
    for(let i=0;i<n;i++){
      const x=position==='spread'?(n===1?W/2:150+(W-300)*i/(n-1)):center+(i-(n-1)/2)*Math.min(85,320/Math.max(1,n-1));
      this.spawn(type,{x,y:Math.max(20,y-(i%3)*55)});
    }
    return n;
  }

  labUpgrade(id,max=false,slot='auto') {
    if(!this.sandbox||this.over)return 0;
    const c=CARDS.find(c=>c.id===id);if(!c)return 0;
    const count=()=>id==='ally'?this.allies.length:id==='royalGuard'?(this.royalGuards||[]).length:(this.cardLv[id]||0);
    const start=count();
    do {
      const before=count();if(before>=(id==='royalGuard'?this.guardCapacity():c.max)||!this.cardAvailable(c))break;
      this.applyCard(id,id==='ally'&&slot!=='auto'?Number(slot):undefined);
      if(count()<=before)break;
    }while(max);
    this.updateHud(true);return count()-start;
  }

  // Lab-only shortcut uses the same recruitment and upgrade rules as campaign picks.
  labUnlockEvolution(id,slot='auto') {
    if(!this.sandbox||this.over)return false;
    const card=CARDS.find(c=>c.id===id&&c.requires);
    if(!card||this.upgradeLevel(id))return false;
    for(const ingredient of card.requires)if(!this.upgradeLevel(ingredient))this.labUpgrade(ingredient,false,slot);
    return this.labUpgrade(id,false,slot)>0;
  }

  upgradeLevel(id) {
    if(id==='ally')return (this.allies||[]).length;
    if(id==='royalGuard')return (this.royalGuards||[]).length;
    return this.cardLv?.[id]||0;
  }

  guardCapacity() { return 1+(this.upgradeLevel('reinforcements')>0?1:0); }

  // Equipment and permanent guard mastery apply before the 70% cap.
  guardBlockPercent(rank=this.upgradeLevel('shieldMastery')) {
    const bonus=(this.masteryBuffs?.guard?.block||0)+(this.equipmentBuffs?.guard?.block||0);
    return Math.min(70,40+10*rank+Math.round(100*bonus));
  }

  shieldRankCap() { return Math.ceil((70-this.guardBlockPercent(0))/10); }

  cardAvailable(c) {
    if(!c)return false;
    if(c.id==='ally')return this.hasArcherSlot();
    if(c.id==='royalGuard')return this.upgradeLevel(c.id)<this.guardCapacity();
    if(c.id==='shieldMastery'&&this.upgradeLevel(c.id)>=this.shieldRankCap())return false;
    if(this.upgradeLevel(c.id)>=c.max)return false;
    if(c.requires&&!c.requires.every(id=>this.upgradeLevel(id)>0))return false;
    if(c.needs==='guard'&&!this.upgradeLevel('royalGuard'))return false;
    if(c.needs==='ally'&&!this.upgradeLevel('ally'))return false;
    if(c.id==='medic')return this.heroHp<this.heroMaxHp||[...(this.allies||[]),...(this.royalGuards||[])].some(a=>a.hp>0&&a.hp<a.maxHp);
    return true;
  }

  // These upgrades are battle-local, not persistent armory purchases.
  updatePhysician(dt) {
    const level=this.upgradeLevel('physician');if(!level||this.paused||this.over)return;
    this.physicianClock=(this.physicianClock||0)+dt;
    const ticks=Math.floor(this.physicianClock+1e-8);if(!ticks)return;
    this.physicianClock-=ticks;
    if(this.heroHp>0)this.heroHp=Math.min(this.heroMaxHp,this.heroHp+ticks*level);
    for(const a of [...(this.allies||[]),...(this.royalGuards||[])])if(a.hp>0)a.hp=Math.min(a.maxHp,a.hp+ticks*level);
  }

  charmResistance() { return 1-.15*this.upgradeLevel('ironWill'); }


  heroTex() {
    return heroKey(this.ruler, this.outfit, this.tier);
  }

  // Only rebind living stand-ins. Loading marks, portraits or another tier
  // must never reset an existing animation or disturb shot and attack clocks.
  restoreBattleLooks() {
    if(this.over||!this.hero?.scene)return;
    if(this.heroHp>0&&!this.heroAnim&&animFor(this,this.heroTex()))this.applyHeroLook();
    for(const a of this.allies||[]){
      if(a.hp>0&&a.s?.scene&&!a.anim&&animFor(this,'ally_'+this.tier))this.applyAllyLook(a);
    }
    const sheet=animFor(this,'royal_guard');
    if(sheet)for(const guard of this.royalGuards||[]){
      if(guard.hp<=0||!guard.s?.scene||guard.s.texture.key!=='royal_guard_icon')continue;
      guard.anim=sheet;
      guard.s.setTexture(animTex(sheet),sheet.idle[0]).setOrigin(sheet.ox,sheet.oy).setScale(1);
    }
  }

  // Base outfit and archers get bolder as the outfit tier rises (endless waves 8 and 16)
  refreshOutfits() {
    this.treeArtKeys=upgradeTreeArt(this.ruler,this.outfit,this.tier);
    if (this.outfit === 'base' && this.heroLookKey !== this.heroTex()) {
      this.heroLookKey = this.heroTex();
      this.applyHeroLook();
      this.fxBurst(this.fxHearts,10, this.hero.x, this.hero.y - 150);
      ensurePortrait(this, this.heroTex());
    }
    for (const a of this.allies) this.applyAllyLook(a);
  }

  // painted archer frames if this tier has a sheet, otherwise the drawn archer
  applyAllyLook(a) {
    const key = `ally_${this.tier}`, A = animFor(this, key);
    if (a.anim === A && (a.defense || a.lured || a.returning)) return;
    a.anim = A;
    const tex = A ? animTex(A) : key;
    if (a.s.texture.key === tex) return;
    a.s.setScale(1);
    if (A) a.s.setTexture(tex, A.shoot[0]).setOrigin(A.ox, A.oy);
    else a.s.setTexture(tex).setOrigin(0.5, 0.946).setFlipX(false);
  }

  // A rescued archer comes back downfield. The side-on frames bridge the
  // change of facing at either end, including a rescue during the outbound run.
  archerTravel(a,dt) {
    const A=a.anim,s=a.s,home=!!a.returning;
    const d=a.escort??={x:s.x,y:s.y,phase:0,time:0};
    const distance=Math.hypot(s.x-d.x,s.y-d.y);
    d.time+=dt;d.x=s.x;d.y=s.y;
    // Advance feet by actual displacement, not the shot clock. Cap the rapid
    // rescue at 24 poses per second so even a wide crossing keeps every step.
    d.phase=(d.phase+Math.min(distance/224,3*dt))%1;
    const frame=Math.floor(8*d.phase);
    const turn=runnerExtraTex(A,'defense');
    if(home&&(d.time<.075||d.time>=.565)&&turn&&this.textures.exists(turn)){
      this.defensePose(a,5,d.time>=.635?0:1,d.time<.635&&d.left);
      return;
    }
    const key=runnerExtraTex(A,'travel');
    if(key&&this.textures.exists(key)){
      const f=(home?8:0)+frame;
      if(s.texture.key!==key)s.setTexture(key,f).setOrigin(A.ox,A.oy).setScale(1);
      else if(Number(s.frame.name)!==f)s.setFrame(f);
      s.setFlipX(false);
    }else if(turn&&this.textures.exists(turn)){
      // An optional page can fail offline. Use the loaded step/recoil poses.
      this.defensePose(a,4,[0,1,2,1,0,1,2,1][frame],d.left);
    }
  }

  // Cupid changes a shot's target and timing, not the archer's draw sequence.
  // Map the first 600 ms and later 1.2 s cycles onto either painted sheet.
  turnedArcherPose(a) {
    const A=a.anim,release=A.release,n=A.shoot.length;
    const remain=Math.max(0,a.defCd),drawTime=.60,followTime=.42;
    let i;
    if(a.shotT<followTime){
      i=release+Math.floor((n-release)*a.shotT/followTime);
      a.draw=0;
    }else{
      const progress=clamp(1-remain/drawTime,0,1);
      // Do not start a last draw when the charm will expire before release.
      a.draw=a.defectT<=remain ? 0 : Math.min(release-1,Math.max(a.draw||0,progress*release));
      i=Math.floor(a.draw);
    }
    const f=A.shoot[i],key=animTex(A),s=a.s;
    if(s.texture.key!==key)s.setTexture(key,f).setOrigin(A.ox,A.oy).setScale(1);
    else if(Number(s.frame.name)!==f)s.setFrame(f);
    s.setFlipX(false);
  }

  animateAlly(a, dt) {
    const A = a.anim;
    if(a.lured||a.returning){this.archerTravel(a,dt);return;}
    if(a.defectT>0){this.turnedArcherPose(a);return;}
    if (a.s.texture && a.s.texture.key !== animTex(A)) a.s.setTexture(animTex(A), A.shoot[0]).setOrigin(A.ox, A.oy).setScale(1);
    const busy = a.asleep || a.charmT > 0 || a.frozenT > 0;
    if (!busy) {
      a.faceT -= dt;
      if (a.faceT <= 0) {
        a.faceT = 0.15;
        const t = this.pickTarget(a.x, false, true);
        if (t && Math.abs(t.x - a.x) > 25) a.face = t.x < a.x ? -1 : 1;
      }
    }
    const speed = this.powerActive('command') ? 1.35 : 1;
    const step = dt * (1 - (this.songSlow || 0)) * speed;
    const idle = busy || a.joining || (this.sandbox && !this.labConfig.fire);
    a.shotT = idle ? 9 : a.shotT + step;
    // Draw frames before the release as the next shot charges, release, then settle (any frame count).
    const n = A.shoot.length, release = A.release ?? Math.round(n * 7 / 12), rate = 30 * n / 12;
    const duration = (a.cycle || 1) / n, next = this.upgradeLevel('battalion') > 0
      ? Math.min(a.cd - step, (this.battalionClock ?? 6) * speed) : a.cd - step;
    let frame = 0;
    if (a.shotT < (n - release) * duration) {
      a.draw = 0;
      frame = release + Math.floor(a.shotT / duration);
    } else if (!idle && this.enemies.some(e => !e.dead)) {
      // Once poised, do not rock back a pose each time a target search retries.
      const goal = Math.max(a.draw || 0, Math.min(release - 1, release - next / duration));
      a.draw = Math.min(goal, (a.draw || 0) + step * rate);
      frame = Math.floor(a.draw);
    } else {
      a.draw = idle ? 0 : Math.max(0, (a.draw || 0) - step * rate);
      frame = Math.floor(a.draw);
    }
    const f = A.shoot[Math.max(0, Math.min(n - 1, frame))];
    if (Number(a.s.frame.name) !== f) a.s.setFrame(f);
    a.s.setFlipX(false);
  }

  // painted shooting frames if this ruler/outfit has a sheet, otherwise the drawn figure
  applyHeroLook() {
    const key = this.heroTex(), a = animFor(this, key);
    this.heroAnim = a;
    const tex = a ? animTex(a) : key;
    this.heroStrideTex = a && !a.directional ? buildQueenStride(this, a, tex) : null;
    this.hero.setFlipX(false);
    if (this.hero.texture.key === tex) return;
    if (a) this.hero.setTexture(tex, a.directional ? a.idle : a.shoot[0]).setOrigin(a.ox, a.oy);
    else this.hero.setTexture(tex).setOrigin(0.5, 0.946);
  }

  directionalAim(target) {
    if (!target) return 'forward';
    if (this.onBattlement(target)) return target.x < this.hero.x ? 'left' : 'right';
    return queenAimDirection(target.x-this.hero.x, this.hero.y-233-(target.y-target.def.hitY), this.queenAim);
  }

  // A stationary firing sheet has planted boots. Articulate the two boots
  // separately while strafing, leaving the upper body and grip untouched.
  // Reuse a single render surface. Neither gameplay nor the next draw ever
  // sees a different hit position, texture ID or body scale.
  installFootwork(){
    if(!this.events?.on||!this.textures?.createCanvas)return;
    const key='gw-side-step';
    let tex=null,source=null,hide=null,prev=null;
    const restore=()=>{
      if(!prev)return;
      if(this.hero?.scene)this.hero.setTexture(prev.key,prev.frame).setOrigin(prev.ox,prev.oy);
      if(hide?.scene)hide.setVisible(true);
      prev=hide=null;
    };
    const pose=()=>{
      if(this.over||!this.hero?.visible||this.heroOut||!this.queenWalking||Math.abs(this.heroVx)<65||
         !['aim-forward','shoot-forward'].includes(this.heroPoseMode))return;
      const h=this.hero,f=h.frame;
      if(!f?.source?.image||!this.heroAnim?.directional||h.texture.key!==animTex(this.heroAnim))return;
      if(!tex){
        tex=this.textures.createCanvas(key,400,340);if(!tex)return;
        source=document.createElement('canvas');source.width=400;source.height=340;
      }
      const a=source.getContext('2d'),b=tex.getContext();
      const stamp=(r,s)=>a.drawImage(r.source.image,r.cutX,r.cutY,r.gwCut?.w??r.cutWidth,r.gwCut?.h??r.cutHeight,
         r.x*s,r.y*s,(r.gwCut?.sw??r.cutWidth)*s,(r.gwCut?.sh??r.cutHeight)*s);
      a.clearRect(0,0,400,340);stamp(f,1);
      const worn=this.wearActors?.get(h)?.wear;
      if(worn?.visible&&worn.frame?.source?.image){
        a.globalAlpha=worn.alpha;stamp(worn.frame,2);a.globalAlpha=1;
        hide=worn;worn.setVisible(false);
      }
      const king=this.ruler==='king',gown=this.outfit==='ball'&&!king;
      const cloak=king&&!['leather','summer'].includes(this.outfit);
      const knee=cloak?295:gown?245:251;
      const centre=king?(this.outfit==='battle'?223:this.outfit==='ball'?181:201):this.outfit==='summer'?204:201;
      const amplitude=Math.min(1,Math.abs(this.heroVx)/370);
      const phase=Math.PI*this.queenWalkPhase/3;
      b.clearRect(0,0,400,340);
      b.drawImage(source,0,0,400,knee+1,0,0,400,knee+1);
      for(let i=0;i<(gown?1:2);i++){
        const left=i===0,lo=left?0:centre,ww=gown?400:left?centre:400-centre;
        const pivot=gown?202:centre+(left?-1:1)*(king?29:18);
        const step=phase+i*Math.PI;
        const lift=Math.max(0,Math.sin(step))*amplitude;
        const angle=amplitude*(gown?.064:cloak?.19:.155)*Math.cos(step)*Math.sign(this.heroVx);
        // Lower leg swings from the knee. The opposite foot supports the
        // body. The hem of the floor-length skirt conceals the two boots.
        const ankle=king?310:299,join=cloak||gown?5:3;
        b.save();b.translate(pivot,knee-lift*(gown?2:4));b.rotate(angle);
        b.drawImage(source,lo,knee-join,ww,ankle-knee+join+2,lo-pivot,-join,ww,ankle-knee+join+2);
        b.translate(0,ankle-knee);b.rotate(gown?0:-angle*.7+lift*.065*(left?1:-1));
        b.drawImage(source,lo,ankle-1,ww,341-ankle,lo-pivot,-1,ww,341-ankle);b.restore();
      }
      tex.refresh();
      prev={key:h.texture.key,frame:f.name,ox:h.originX,oy:h.originY};
      h.setTexture(key).setOrigin(.5,322/340);
    };
    this.events.on('prerender',pose);this.events.on('render',restore);
    this.events.once('shutdown',()=>{
      this.events.off('prerender',pose);this.events.off('render',restore);
      if(tex&&this.textures.exists(key))this.textures.remove(key);
      tex=source=prev=hide=null;
    });
  }

  showRulerPose(pose) {
    const h=this.hero,A=this.heroAnim;
    const key=pose.extra?runnerExtraTex(A,'smitten'):animTex(A);
    this.heroPoseMode=pose.mode;
    if(h.texture.key!==key)h.setTexture(key,pose.frame).setOrigin(A.ox,A.oy);
    else if(Number(h.frame.name)!==pose.frame)h.setFrame(pose.frame);
    h.setFlipX(false);
  }

  animateDirectionalQueen(dt,target) {
    const h=this.hero,A=this.heroAnim;
    const launch=this.heroShotT===0;
    this.heroShotT+=dt;
    this.queenAim=this.directionalAim(target);
    if(launch&&this.barrage)this.barrage.poseCancelled=true;
    if(!launch&&this.applyBarragePose(dt,target)){
      this.queenPreviousX=h.x;this.queenGait='ready';this.queenWalking=false;
      this.queenRelease=null;this.queenPlant=null;this.queenPivot=null;return;
    }
    const pose=queenPose(A,this,target,dt,launch);
    this.showRulerPose(pose);
  }

  // A slow does not disarm the ruler. Keep the live draw if an arrow is
  // due, otherwise turn into the dazed reaction and unwind it before firing.
  applySmittenPose(dt) {
    const A=this.heroAnim,h=this.hero;
    if(this.heroCharmT<=0||!A?.smittenUrl){this.heroSmit=null;return false;}
    const m=this.heroSmit||(this.heroSmit={age:0,cycle:-1});
    m.age+=dt;
    const cycle=Math.floor(m.age/3),age=m.age%3;
    const speed=Math.max(.1,(1-(this.songSlow||0))*(this.powerActive('command')?1.35:1));
    if(m.cycle!==cycle){m.cycle=cycle;m.start=null;m.stop=0;}
    if(m.start==null&&age<1.7&&this.heroShotT>.218&&this.heroCharmT>.74&&
       (!this.heroLock||this.fireCd/speed>.89)&&Math.abs(this.heroVx)<30){
      m.start=age;m.stop=.82;
    }
    const t=age-(m.start??age);
    if(!m.stop||t>=m.stop)return false;
    if(this.heroShotT===0||Math.abs(this.heroVx)>35||Math.abs(this.heroTargetX-h.x)>20||
       (this.barrage?.illustrated&&!this.barrage.poseCancelled)||!this.textures.exists(runnerExtraTex(A,'smitten'))){
      m.stop=0;return false;
    }
    if(this.heroLock&&this.fireCd<.21)m.stop=Math.min(m.stop,t+.14);
    const rest=m.stop-t;
    let pose;
    if(t<.128||rest<.135) {
      const angle=(this.ruler==='king'?1:-1)*Math.min(1,t/.128,rest/.135);
      this.queenFacing=angle;
      pose=rulerPivot(A,this,angle,'smitten-turn');
    } else {
      this.queenFacing=this.ruler==='king'?1:-1;
      pose={extra:true,frame:A.smitten[Math.min(5,Math.floor((t-.128)*10.75))],mode:'smitten'};
    }
    this.queenPreviousX=h.x;this.queenGait='ready';this.queenWalking=false;
    this.queenRelease=null;this.queenPivot=null;this.queenPlant=null;this.queenDraw=0;
    this.showRulerPose(pose);return true;
  }

  applyBarragePose(dt,target) {
    const b=this.barrage,A=this.heroAnim,h=this.hero;
    if(!b?.illustrated||!A?.barrage||b.poseCancelled)return false;
    // Once the player chooses to move or shoot an infiltrator, do not snap back into a cast pose.
    if(Math.abs(this.heroVx)>35||Math.abs(this.heroTargetX-h.x)>20||Math.abs(h.x-b.x)>35||target&&this.onBattlement(target)) {
      b.poseCancelled=true;return false;
    }
    const age=b.age+dt+1e-8;
    const i=Math.floor(age<b.release?age/b.release*A.barrageRelease:A.barrageRelease+(age-b.release)*A.barrageFps);
    if(i>=A.barrage.length)return false;
    const tex=runnerExtraTex(A,'barrage');
    if(!this.textures.exists(tex))return false;
    const frame=A.barrage[Math.max(0,i)];
    this.heroPoseMode='royal-barrage';
    this.queenFacing=b.x>W/2?-1:1; this.queenDraw=0;
    if(h.texture.key!==tex)h.setTexture(tex,frame).setOrigin(A.ox,A.oy);
    else if(Number(h.frame.name)!==frame)h.setFrame(frame);
    h.setFlipX(b.x>W/2); // face toward the middle of the battlefield; magic rains into the fixed lane
    return true;
  }

  // shot cycle: release -> recover -> reach for an arrow -> nock -> hold at full draw until the next shot
  animateHero(dt) {
    const h = this.hero, A = this.heroAnim, k = A.shoot;
    this.heroShotT += dt;
    this.heroFaceT -= dt;
    if (this.heroFaceT <= 0) {               // turn toward the side she'll shoot at next
      this.heroFaceT = 0.1;
      const t = this.pickTarget(h.x, true);
      if (t && this.heroShotT > 0.10 && Math.abs(t.x - h.x) > 25) this.heroFace = t.x < h.x ? -1 : 1;
    }
    const f = this.shotFrame(k, this.heroShotT, this.heroCycle);
    this.setHeroPose(f);
    h.setFlipX(this.heroFace < 0);
  }

  setHeroPose(f) {
    const stride = this.heroStrideTex && this.heroMoveBlend > .16;
    const key = stride ? this.heroStrideTex : animTex(this.heroAnim);
    const frame = stride ? `${f}:${Math.floor(this.heroStride * 6 / (Math.PI * 2)) % 6}` : f;
    if (this.hero.texture.key !== key) this.hero.setTexture(key, frame).setOrigin(this.heroAnim.ox, this.heroAnim.oy);
    else if (String(this.hero.frame.name) !== String(frame)) this.hero.setFrame(frame);
  }

  // frame for a shooter `t` seconds after her last shot, with `c` seconds between shots
  shotFrame(k, t, c) {
    const p = t / c;
    if (t > c + 0.5) return k[0];           // nothing to shoot: bow lowered
    if (k.length >= 12) {
      // 12-frame draw: 0 rest, 1 reach, 2-3 nock, 4-5 draw, 6-7 full draw, 8 release, 9 follow-through,
      // 10-11 recover. Each pose gets an even share of the cycle; the release lands on the shot.
      if (c < 0.45) return k[p < .16 ? 8 : p < .3 ? 9 : p < .44 ? 3 : p < .58 ? 4 : p < .72 ? 5 : p < .86 ? 6 : 7];
      return k[p < .07 ? 8 : p < .16 ? 9 : p < .26 ? 10 : p < .34 ? 11 : p < .42 ? 1 : p < .5 ? 2 : p < .58 ? 3 :
        p < .66 ? 4 : p < .74 ? 5 : p < .84 ? 6 : 7];
    }
    if (c < 0.45) return p < 0.25 ? k[4] : p < 0.55 ? k[2] : k[3];   // rapid fire: skip the reach
    return p < 0.12 ? k[4] : p < 0.3 ? k[5] : p < 0.5 ? k[1] : p < 0.7 ? k[2] : k[3];
  }

  // the picture shown the moment an arrow leaves the bow
  releaseFrame(k) { return k.length >= 12 ? k[8] : k[4]; }

  // Melee swing. atkT counts down to the blow and resets to 1 when it lands, so the strike
  // picture always shows on impact.
  meleeFrame(k, p) {
    if (k.length >= 10)   // 0 ready, 1 wind-up, 2-3 raise, 4 overhead, 5-6 downswing, 7-8 strike, 9 follow-through
      return k[p > .9 ? 7 : p > .82 ? 8 : p > .7 ? 9 : p > .56 ? 0 : p > .46 ? 1 : p > .37 ? 2 : p > .28 ? 3 :
        p > .15 ? 4 : p > .07 ? 5 : p > 0 ? 6 : 7];
    return p > 0.88 ? k[4] : p > 0.7 ? k[5] : p > 0.5 ? k[0] : p > 0.34 ? k[1] : p > 0.17 ? k[2] : p > 0 ? k[3] : k[4];
  }

  // Ranged villain: `since` seconds after her last shot, `left` seconds before the next.
  rangedFrame(k, since, left, cycle) {
    if (k.length >= 10) {  // 0 ready, 1-5 nock and draw, 6 full draw, 7 release, 8 follow-through, 9 back to ready
      if (cycle && since < .08) return k[7];
      if (cycle && since < .2) return k[8];
      if (cycle && since < .34) return k[9];
      return k[left > 1 ? 0 : left > .86 ? 1 : left > .72 ? 2 : left > .58 ? 3 : left > .44 ? 4 : left > .3 ? 5 : 6];
    }
    return cycle && since < .10 ? k[4] : cycle && since < .28 ? k[5] :
      left > .80 ? k[0] : left > .55 ? k[1] : left > .30 ? k[2] : k[3];
  }

  recompute() {
    const A = id => this.sandbox||this.crownTrial ? 0 : this.entryLoadout.armory?.[id]||0;
    const c = id => this.cardLv[id] || 0;
    this.st = {
      dmg: HERO.dmg * (1 + 0.10 * A('dmg')) * (1 + 0.25 * c('power')) * (1 + 0.12 * c('pierce')),
      rate: HERO.rate * (1 + 0.10 * A('rate')) * (1 + 0.22 * c('rapid')),
      arrows: 1 + c('multishot') + 3 * c('lgVolley'),
      pierce: c('pierce') + (c('lgPhantom') ? 99 : 0),
      crit: 0.12 * c('crit') + (c('executioner') ? .08 : 0),
      fire: c('fire'),
      frost: c('frost'),
      bomb: c('bomb'),
      catapult: c('catapult')
    };
  }

  // The guide is the actual targeting width, not a decorative wide cone.
  // Gold follows the ruler; muted teal marks the stationary allied archers.
  drawFiringLanes() {
    const g = this.firingG;
    if (!g) return;
    const allies = this.allies.filter(a => !a.joining && !a.lured && !a.returning && !a.asleep && a.charmT <= 0 && a.frozenT <= 0 && a.defectT <= 0 && !a.defense);
    const x = this.hero.x, aim = !!this.heroLock, moving = !!this.drag;
    const manual = this.manualInRange();
    const key = `${x.toFixed(1)}:${this.tier}:${aim}:${moving}:${manual}:${allies.map(a => a.x).join(',')}`;
    if (key === this.firingArtKey) return;
    this.firingArtKey = key;
    g.clear();
    const top = 0, bottom = this.wallTop + 24;
    const draw = (cx, ally) => {
      const lane = firingLane(cx, this.tier, ally);
      const left = Math.max(0, lane.left), right = Math.min(W, lane.right);
      const color = ally ? 0x99d8c2 : 0xffe7a7;
      g.fillStyle(color, ally ? .023 : moving ? .09 : .048).fillRect(left, top, right-left, bottom-top);
      g.lineStyle(ally ? 2 : 3, color, ally ? .17 : moving ? .55 : aim ? .32 : .25);
      g.lineBetween(left, top, left, bottom).lineBetween(right, top, right, bottom);
      g.lineStyle(4, color, ally ? .32 : .70).lineBetween(left, this.wallTop-5, right, this.wallTop-5);
    };
    for (const a of allies) draw(a.x, true);
    if (!manual) draw(x, false);
  }

  // Tiny, high-contrast symbols stay readable without a WebGL tint pass. The
  // circle, edge and glyph share one cached texture so each mark is one sprite.
  conditionTexture(kind) {
    const key='gw-condition-'+kind;
    if(this.textures.exists(key))return key;
    const tex=this.textures.createCanvas(key,64,64), p=tex.getContext();
    const color={sleep:'#d5c8ff',frost:'#98eeff',turned:'#ff8874',charm:'#ffa2cf',fire:'#ffac55',strike:'#fff0b0'}[kind];
    const disk=(x,y,r,fill)=>{p.fillStyle=fill;p.beginPath();p.arc(x,y,r,0,Math.PI*2);p.fill();};
    const line=(x,y,u,v)=>{p.beginPath();p.moveTo(x,y);p.lineTo(u,v);p.stroke();};
    p.lineJoin=p.lineCap='round';
    if(kind==='strike'){
      // Direct hits catch a glint at the point of impact, never a full-body flash.
      p.fillStyle=color;
      p.beginPath();
      for(let i=0;i<8;i++){
        const a=i*Math.PI/4, r=i%2?7:30;
        p.lineTo(32+Math.cos(a)*r,32+Math.sin(a)*r);
      }
      p.closePath();p.fill();disk(32,32,6,'#fffdee');
    }else{
      disk(32,32,32,'#0e141d'); disk(32,32,29,color);disk(32,32,25,'#142434');
      p.fillStyle=p.strokeStyle=color;
      if(kind==='sleep'){
        p.lineWidth=7;p.beginPath();p.moveTo(21,20);p.lineTo(43,20);p.lineTo(21,44);p.lineTo(43,44);p.stroke();
      }else if(kind==='frost'){
        p.lineWidth=4.7;
        p.save();p.translate(32,32);
        for(let i=0;i<6;i++){
          line(0,0,0,-19);line(0,-11,4.5,-15);line(0,-11,-4.5,-15);p.rotate(Math.PI/3);
        }
        p.restore();
      }else if(kind==='turned'){
        // Two hostile chevrons point back towards the wall.
        p.lineWidth=7;
        for(const y of [18,33]){
          p.beginPath();p.moveTo(18,y);p.lineTo(32,y+11);p.lineTo(46,y);p.stroke();
        }
      }else if(kind==='charm'){
        p.beginPath();p.moveTo(32,48);p.bezierCurveTo(-5,23,24,10,32,24);
        p.bezierCurveTo(40,10,69,23,32,48);p.fill();
      }else{
        p.beginPath();p.moveTo(30,11);p.quadraticCurveTo(33,20,21,30);p.bezierCurveTo(8,46,36,58,46,42);
        p.quadraticCurveTo(51,32,41,24);p.quadraticCurveTo(42,30,37,32);
        p.quadraticCurveTo(41,17,30,11);p.fill();
        p.fillStyle='#ffedb5';p.beginPath();p.moveTo(32,31);p.bezierCurveTo(44,51,19,51,32,31);p.fill();
      }
    }
    tex.refresh();return key;
  }

  conditionMark(kind,x,y,size,opacity=1) {
    const pool=this.conditionIcons, i=this.conditionCount++, key=this.conditionTexture(kind);
    const s=pool[i]||(pool[i]=this.add.image(x,y,key).setDepth(55.2));
    if(s.texture.key!==key)s.setTexture(key);
    s.setPosition(clamp(x,size/2,W-size/2),y).setScale(size/64).setAlpha(opacity).setVisible(true);
  }

  drawConditionArt() {
    if(!this.conditionIcons)return;
    const zoom=this.fieldZoom||1;
    this.conditionCount=0;
    if(!this.over){
      for(const e of this.enemies){
        if(e.dead||e.y<0)continue;
        const x=e.s.x,y=e.s.y,k=e.s.gwBossPaint?this.bossDrawScale:1;
        const cy=y-e.def.hitY*k/zoom;
        if(e.burnT>0||e.slowT>0){
          // Tuck ordinary marks against the health strip, keeping the stride
          // and torso visible even when many opponents share both effects.
          const size=e.def.boss?48:36;
          const ay=e.def.boss?cy:y-((e.s.displayHeight||240)*.95+8)/zoom+6;
          const dx=e.def.boss?110*k:.85*e.def.r+size/2+3;
          if(e.burnT>0)this.conditionMark('fire',x-dx,ay,size);
          if(e.slowT>0)this.conditionMark('frost',x+dx,ay,size);
        }
        if(e.flash>0&&!this.reducedEffects){
          const alpha=Math.min(1,e.flash/.10);
          this.conditionMark('strike',x-(e.hitDir||1)*Math.min(36,e.def.r*.45),cy,35+30*alpha,alpha);
        }
      }
      // Stack simultaneous conditions. Keep the ground-level health bar clear.
      const tag=(s,offset,height,sleep,frost,turned,charm)=>{
        const x=s.x+(s.x+offset>W-28?-offset:offset);
        let y=s.y-height/zoom;
        for(const k of [sleep&&'sleep',frost&&'frost',turned&&'turned',charm&&'charm']){
          if(k){this.conditionMark(k,x,y,54);y-=56/zoom;}
        }
      };
      if(this.heroHp>0&&(this.heroChillT>0||this.heroCharmT>0))
        tag(this.hero,112,178,false,this.heroChillT>0,false,this.heroCharmT>0);
      for(const a of this.allies){
        if(a.hp<=0||a.joining||a.returning)continue;
        if(a.asleep||a.frozenT>0||a.defectT>0||a.charmT>0||a.lured)
          tag(a.s,72,126,a.asleep,a.frozenT>0,a.defectT>0,a.charmT>0||a.lured);
      }
      for(const t of this.towers||[]){
        const x=t.x+(t.x<W/2?-77:77);
        if(this.towerArrows?.fire)this.conditionMark('fire',x,t.y-125/zoom,50);
        if(this.towerArrows?.frost)this.conditionMark('frost',x,t.y-(this.towerArrows.fire?73:125)/zoom,50);
        if(t.glow){
          const pulse=this.reducedEffects?0:Math.sin(this.t*3.49);
          t.glow.setAlpha(.76+pulse*.17).setScale(1.28+pulse*.14);
        }
      }
    }
    for(let i=this.conditionCount;i<this.conditionIcons.length;i++)if(this.conditionIcons[i].visible)this.conditionIcons[i].setVisible(false);
  }

  // Soft, coloured particles work in local Canvas files, where particle tint
  // is ignored. Reuse their source textures across scenes and both renderers.
  softParticle(name,centre,edge) {
    const key='gw-soft-'+name;
    if(!this.textures.exists(key)){
      const tex=this.textures.createCanvas(key,32,32),p=tex.getContext();
      const fade=p.createRadialGradient(16,16,0,16,16,16);
      fade.addColorStop(0,centre);fade.addColorStop(.35,edge);fade.addColorStop(1,'rgba(0,0,0,0)');
      p.fillStyle=fade;p.fillRect(0,0,32,32);tex.refresh();
    }
    return key;
  }

  makeFx() {
    this.conditionIcons=[];
    const dust=this.softParticle('dust','rgba(254,238,207,.51)','rgba(224,205,184,.29)');
    const spark=this.softParticle('spark','#fffdeb','#ffe191');
    const fire=this.softParticle('fire','#fff1a4','#ff872d');
    const frost=this.softParticle('frost','#ffffff','#91e8ff');
    const base = { lifespan: 450, speed: { min: 80, max: 300 }, scale: { start: 0.9, end: 0 }, emitting: false };
    this.fxPuff = this.add.particles(0, 0, dust, { ...base, tint: [0xffffff, 0xe8e0d0, 0xcfc6b8], lifespan: 500, speed: { min: 60, max: 220 }, scale: { start: 1.3, end: 0 } }).setDepth(50);
    this.fxSpark = this.add.particles(0, 0, spark, { ...base, tint: [0xfff59d, 0xffd54f, 0xffffff], lifespan: 250, scale: { start: 0.45, end: 0 } }).setDepth(51);
    this.fxFire = this.add.particles(0, 0, fire, { lifespan: 500, speedY: { min: -140, max: -60 }, speedX: { min: -30, max: 30 }, scale: { start: 0.7, end: 0 }, tint: [0xff7043, 0xffb74d, 0xffd54f], emitting: false }).setDepth(51);
    this.fxBlast = this.add.particles(0, 0, fire, { lifespan: 650, speed: { min: 200, max: 700 }, scale: { start: 2.2, end: 0 }, tint: [0xff7043, 0xffb74d, 0xffeb3b, 0x8d6e63], emitting: false }).setDepth(52);
    this.fxDebris = this.add.particles(0, 0, 'px', { lifespan: 700, speed: { min: 150, max: 500 }, gravityY: 900, rotate: { min: 0, max: 360 }, scale: { start: 1.6, end: 0.6 }, tint: [0x8a8a8a, 0x6d4c41, 0xbdbdbd], emitting: false }).setDepth(52);
    this.fxFrost = this.add.particles(0, 0, frost, { ...base, tint: [0xb3e5fc, 0xffffff, 0x81d4fa], lifespan: 400, scale: { start: 0.6, end: 0 } }).setDepth(51);

    this.fxHearts = this.add.particles(0, 0, 'heart', { lifespan: 900, speedY: { min: -90, max: -40 }, speedX: { min: -30, max: 30 }, scale: { start: 0.7, end: 0.2 }, alpha: { start: 1, end: 0 }, emitting: false }).setDepth(56);
    const paintedNotes = this.textures.exists('gw-fx-notes');
    this.fxNotes = this.add.particles(0, 0, paintedNotes ? 'gw-fx-notes' : 'note', { ...(paintedNotes ? { frame: [0, 1, 2, 3] } : {}), lifespan: 1300, speedY: { min: -110, max: -60 }, speedX: { min: -40, max: 40 }, rotate: { min: -20, max: 20 }, scale: { start: 0.9, end: 0.4 }, alpha: { start: 1, end: 0 }, emitting: false }).setDepth(56);
    // Particle budgets prevent late waves from flooding the renderer. Status effects retain their own emitters.
    for(const [emitter,cap] of [[this.fxPuff,96],[this.fxSpark,144],[this.fxFire,96],[this.fxBlast,112],[this.fxDebris,96],[this.fxFrost,96],[this.fxHearts,64],[this.fxNotes,48]])emitter.maxAliveParticles=cap;
    this.battleParticles=[this.fxPuff,this.fxSpark,this.fxFire,this.fxBlast,this.fxDebris,this.fxFrost,this.fxHearts,this.fxNotes];
    this.bars = this.add.graphics().setDepth(55);
    this.dmgPool = [];
    for (let i = 0; i < 36; i++) this.dmgPool.push(txt(this, -100, -100, '', 38, '#ffffff').setDepth(60).setVisible(false));
    this.dmgIdx = 0;
  }

  // One run of a painted effect sheet (FX_SHEETS) at x,y; false if the sheet isn't loaded.
  playFx(key, x, y, { scale = 1, depth = 52, fps = 18, originY = 0.5, alpha = 1 } = {}) {
    if (!this.textures.exists(key)) return false;
    const frames = this.textures.get(key).frameTotal - 1;
    const s = this.add.image(x, y, key, 0).setOrigin(0.5, originY).setScale(scale).setDepth(depth).setAlpha(alpha);
    this.battleTween({ targets: s, from: 0, to: frames, duration: frames / fps * 1000,
      onUpdate: tw => s.setFrame(Math.min(frames - 1, Math.floor(tw.getValue()))),
      onComplete: () => s.destroy(), onStop: () => s.destroy() }, true);
    return true;
  }

  // Healing glow at a defender's feet (Healing Light, Field Medic).
  healGlow(a) {
    const s = this.defenderSprite(a);
    if (s) this.playFx('gw-fx-heal', s.x, s.y + 6, { originY: 0.62, scale: 0.85, depth: (s.depth || 40) + 0.5, fps: 14 });
  }

  fxBurst(emitter,count,x,y) {
    // Keep at least one particle for each status cue in reduced-effects mode.
    return emitter?.explode(this.reducedEffects?Math.max(1,Math.ceil(count*.4)):count,x,y);
  }

  combatShake(duration,intensity) {
    if(!this.reducedEffects)this.cameras.main.shake(duration,intensity);
  }

  combatFlash(duration,r,g,b) {
    if(!this.reducedEffects)this.cameras.main.flash(duration,r,g,b);
  }

  setReducedEffects(value) {
    this.reducedEffects=!!value;
    if(value&&this.frameBlends)this.updateFrameBlends(0);
    if(value)for(const e of this.enemies||[])e.flash=0;
    if(this.conditionIcons)this.drawConditionArt();
    this.airG?.clear();
    this.trailG?.clear();
    this.updateCastleSiege();
  }

  makeAtmosphere() {
    this.airG = this.add.graphics().setDepth(5);
    this.resetFieldAtmosphere();
    this.labCastleDamagePreview=null;this.siegeReveal=null;
    this.castleSiege=new CastleSiegeVisual(this,this.wallArt);
  }
  resetFieldAtmosphere() {
    this.weather=battlefieldWeather(this.fieldStage);
    this.airG?.clear();
    this.air=Array.from({length:this.weather.count},(_,i)=>({x:(i*173+51)%W,y:(i*239+82)%Math.max(1,this.wallTop),speed:12+i%6*5,phase:i*.89,r:2+i%3}));
  }

  updateAtmosphere(dt) {
    const g=this.airG;g.clear();const w=this.weather||battlefieldWeather(this.fieldStage);
    for (const p of this.reducedEffects?[]:this.air) {
      p.x += dt*p.speed*w.vx; p.y += dt*(7*w.vy+Math.sin(this.t+p.phase)*8);
      if(p.x>W+100)p.x=-100;
      if(p.y>this.wallTop+30)p.y=-20;
      if(p.y< -30)p.y=this.wallTop;
      const alpha=w.alpha*(.5+.5*Math.sin(this.t*1.4+p.phase));
      g.fillStyle(w.color,alpha);
      if(w.weather==='fog')g.fillEllipse(p.x,p.y,130+p.r*35,20+p.r*8);
      else if(w.weather==='leaves')g.fillEllipse(p.x,p.y,p.r*2.6,p.r*1.2);
      else if(w.weather==='wind'||w.weather==='river')g.fillEllipse(p.x,p.y,p.r*3,p.r);
      else g.fillCircle(p.x,p.y,p.r);
    }

  }

  // ------------------------------------------------------------------ HUD
  makeHud() {
    const {top,bottom,H}=this.L;
    const y0=top+65;
    royalPanel(this,22,top+14,W-44,145,{fill:ROYAL_UI.bg,alpha:.93}).setDepth(70);
    royalPanel(this,22,H-bottom-147,W-44,130,{fill:ROYAL_UI.bg,alpha:.95}).setDepth(70);
    this.waveText=royalText(this,48,y0+6,'',46,ROYAL_UI.cream,{ox:0,bold:true,serif:true}).setDepth(71);
    this.subText=royalText(this,49,y0-33,this.sandbox?'DEVELOPER LAB':this.endless?`ENDLESS SIEGE · BEST ${Save.data.bestWave}`:(this.crownTrial?'TRIAL · ':this.practiceRun?'PRACTICE · ':'')+this.stage.name.toUpperCase(),31,ROYAL_UI.label,{ox:0,bold:true,maxWidth:625}).setDepth(71);
    this.stageHeading=this.subText.text;
    this.lastHeading=null;
    // Compact treasury with a stable coin-flight destination.
    const wallet=this.add.container(800,y0).setDepth(72);
    wallet.add(royalPanel(this,-116,-34,232,68,{fill:0x172530}));
    const coin=this.add.image(-80,0,'coin').setDisplaySize(44,44),coinLabel=royalText(this,20,0,'0',36,'#f4deb0',{bold:true,maxWidth:140});
    wallet.add([coin,coinLabel]);wallet.set=v=>{coinLabel.setText(String(Math.floor(v))).setScale(1);if(coinLabel.width>140)coinLabel.setScale(140/coinLabel.width);};
    const cs=coin.scaleX,ct=coin.scaleY;wallet.bump=()=>{this.tweens.killTweensOf(coin);coin.setScale(cs*1.18,ct*1.18);this.tweens.add({targets:coin,scaleX:cs,scaleY:ct,duration:140});};
    wallet.iconWorld=()=>({x:720,y:this.worldY(y0)});this.goldUi=wallet;
    // Reuse the purse slot for Recall, keeping all commands and the boss heading available.
    this.coinRecall=royalButton(this,800,y0,224,88,'Recall',()=>this.recallRuler(),{
      name:'battle:coin-recall',size:37,primary:true,accessibleLabel:'Recall ruler from gold trip'
    }).setDepth(74).setVisible(false);
    this.pauseBtn=royalButton(this,980,y0,126,124,'',()=>this.openPause(),{size:48,name:'battle:pause'}).setDepth(73);
    const pauseBars=this.add.graphics();pauseBars.fillStyle(0xffebbe,1).fillRoundedRect(-22,-26,15,52,3).fillRoundedRect(7,-26,15,52,3);
    this.pauseBtn.add(pauseBars);
    this.xpY=top+127;this.xpG=this.add.graphics().setDepth(71);
    this.lvText=royalText(this,76,this.xpY,'LV 1',30,ROYAL_UI.label,{bold:true}).setDepth(73);
    this.bossG=this.add.graphics().setDepth(71);
    this.bossText=royalText(this,60,top+195,'',31,ROYAL_UI.cream,{ox:0,bold:true,serif:true}).setDepth(72).setVisible(false);
    this.bossHpText=royalText(this,1020,top+195,'',26,ROYAL_UI.cream,{ox:1,bold:true}).setDepth(72).setVisible(false);
    this.wallBarY=H-bottom-85;
    this.wallG=this.add.graphics().setDepth(71);this.defenderG=this.add.graphics().setDepth(71);
    this.wallConditionText=royalText(this,49,this.wallBarY-31,'CASTLE INTEGRITY',30,ROYAL_UI.label,{ox:0,bold:true,maxWidth:282}).setDepth(72);
    royalText(this,566,this.wallBarY-31,this.ruler==='queen'?'QUEEN HEALTH':'KING HEALTH',30,ROYAL_UI.label,{ox:0,bold:true}).setDepth(72);
    this.wallText=royalText(this,514,this.wallBarY-31,'',26,ROYAL_UI.cream,{ox:1,bold:true}).setDepth(72);
    this.defenderText=royalText(this,1030,this.wallBarY-31,'',26,ROYAL_UI.cream,{ox:1,bold:true}).setDepth(72);
    this.rosterText=royalText(this,49,H-bottom-41,'',24,ROYAL_UI.muted,{ox:0,bold:true,maxWidth:980}).setDepth(72);
    this.lastDefenderKey='';this.lastRosterKey='';
    this.songText=royalText(this,W/2,this.L.wallTop-248,'',29,'#d9c8f5',{bold:true,maxWidth:970}).setDepth(72).setVisible(false);
    this.songText.setStroke('#101b24',5);
    this.wallShown=this.wallHp;
    this.buildBar=this.add.container(0,0).setDepth(72);this.buildKey='';
    this.makeUpgradeButton();
    this.makeMarketButton();
    this.makeBarrageButton();this.makeCommandHud();this.updateHud(true);
  }

  upgradeBadgeKey(card){return gwUpgradeSymbol(this,card);}

  // A single hit target replaces tiny individual hit zones. Keep the pause
  // menu underneath so Back, Escape or leaving the app cannot resume combat.
  showUpgradeGuide(fromBar=false) {
    if(this.over||this.sandbox||this.legacyPanel)return;
    if(fromBar){
      if(this.modal||this.paused||this.coinPeek)return;
      this.openPause();
    }
    if(this.modal!=='pause')return;
    const p=legacyPanel(this,'Upgrade guide','BATTLE PAUSED');
    const active=this.heldUpgrades();
    p.subtitle.textContent=active.length+' battle upgrade'+(active.length===1?'':'s')+' active';
    const tabs=document.createElement('div');tabs.className='toolbar';p.main.append(tabs);
    const group=document.createElement('div');p.main.append(group);
    const row=(card,level=this.upgradeLevel(card.id),badge=card.id)=>{
      const entry=document.createElement('div');
      entry.style.cssText='display:flex;align-items:center;gap:14px;padding:9px 0;border-bottom:1px solid #314654';
      const icon=document.createElement('canvas');icon.width=icon.height=128;icon.setAttribute('aria-hidden','true');
      icon.style.cssText='display:block;flex:none;width:42px;height:42px;margin:0;background:none;border:0';
      const ctx=previewContext(icon);if(ctx)drawUpgradeSymbol(ctx,badge);
      const copy=document.createElement('div');copy.style.minWidth='0';
      const label=document.createElement('strong');label.textContent=card.name;
      if(level)label.textContent+=card.max===1&&level===1?' · Active':' · '+(card.id==='ally'||card.id==='royalGuard'?'Deployed ':'Rank ')+level;
      copy.append(label);
      const first=typeof card.desc==='function'?card.desc(0):card.desc;
      legacyText(copy,first.replace(/\n/g,' '));
      entry.append(icon,copy);group.append(entry);
    };
    const show=all=>{
      equipped.setAttribute('aria-pressed',String(!all));catalog.setAttribute('aria-pressed',String(all));
      equipped.className=all?'':'primary';catalog.className=all?'primary':'';
      group.replaceChildren();
      legacyText(group,'Descriptions show the first rank. Active ranks appear beside each name.',true);
      if(this.queuedRank)legacyText(group,this.queuedRankText()+' · Next ordinary level. Cancel in Pause.');
      if(this.crownTrial){
        legacyHeading(group,'Disabled for this Trial');
        const ranks=te.filter(card=>Save.level(card.id)).map(card=>card.name+' '+Save.level(card.id));
        legacyText(group,'Saved Armory ranks · '+(ranks.join(', ')||'None')+'. Equipment and mastery bonuses are off.',true);
        legacyHeading(group,'Trial loadout');
        legacyText(group,this.entryLoadout.powers.map(id=>POWER_BY_ID[id].name).join(' and ')+' · Base Armory');
      }
      if(!all){
        for(const card of active)row(card);
      }else{
        for(const branch of this.treeBranches()){
          legacyHeading(group,branch.title);
          for(const id of branch.tiers.flat())row(this.treeNode(id));
        }
        legacyHeading(group,'Legendary');
        for(const card of CARDS)if(card.legendary)row(card);
        if(!this.crownTrial){
          legacyHeading(group,'Armory');
          for(const card of te)row(card,this.entryLoadout.armory[card.id]||0);
        }
        legacyHeading(group,'Market');
        for(const item of this.marketItems(true))row(item,0,marketBadgeId(item.id));
      }
      p.main.scrollTop=0;
    };
    const equipped=legacyButton(tabs,'Equipped',()=>show(false)),catalog=legacyButton(tabs,'All upgrades',()=>show(true));
    equipped.disabled=!active.length;show(!active.length);
    legacyButton(p.footer,'Back to pause',p.close);
    if(fromBar)legacyButton(p.footer,'Resume battle',()=>{p.close();this.closePause();},true);
  }

  heldUpgrades(){
    return Object.keys(this.cardLv||{}).map(id=>upgradeById.get(id))
      .filter(c=>c&&this.upgradeLevel(c.id)>0);
  }

  refreshBuildBar() {
    if(!this.buildBar)return;
    const rare=this.cardRarity||{},lv=this.cardLv||{};
    const held=Object.keys(lv).filter(id=>lv[id]>0&&upgradeById.has(id));
    const key=held.map(id=>id+lv[id]+(rare[id]||'')).join(',');
    if(key===this.buildKey)return;
    const active=this.heldUpgrades();
    const before=new Set(this.buildKey.split(',').map(k=>k.replace(/\d+.*$/,'')));
    this.buildKey=key;this.buildBar.removeAll(true);
    if(active.length&&!this.sandbox){
      const target=this.add.container(484,this.L.top+82).setSize(364,76).setName('battle:guide').setInteractive({useHandCursor:true});
      bindGameButton(this,target,'Upgrade guide. Equipped '+active.map(c=>c.name+' '+lv[c.id]).join(', '),()=>this.showUpgradeGuide(true),()=>!this.modal&&!this.paused&&!this.coinPeek,false);
      this.buildBar.add(target);
    }
    const max=6,shown=held.length>max?held.slice(-(max-1)):held,x0=334,y=this.L.top+84,size=55,pitch=60;
    shown.forEach((id,i)=>{
      const card=upgradeById.get(id),r=rare[id]||(card.legendary?'legendary':null);
      const ring=r==='legendary'?0xffa94d:r==='gold'?0xf3d27a:card.requires?0xe7c16e:0x6e7f88;
      const icon=this.add.container(x0+i*pitch,y),g=this.add.graphics();
      g.fillStyle(0x0d1922,1).fillRoundedRect(-size/2,-size/2,size,size,8);g.lineStyle(r?3:2,ring,1).strokeRoundedRect(-size/2,-size/2,size,size,8);
      icon.add(g);
      const art=this.upgradeBadgeKey(card),rank=card.max>1;
      if(this.textures.exists(art))icon.add(this.add.image(rank?-6:0,rank?-6:0,art).setDisplaySize(size-7,size-7));
      if(rank){
        const badge=this.add.graphics().fillStyle(0x09141d,.94).fillCircle(17,17,18);
        const n=royalText(this,17,17,String(lv[id]),34,'#ffffff',{bold:true,maxWidth:33});
        icon.add([badge,n]);
      }
      this.buildBar.add(icon);
      if(!this.reducedEffects&&!before.has(id)&&this.buildKey){icon.setScale(0);this.tweens.add({targets:icon,scale:1,duration:260,ease:'Back.easeOut'});}
    });
    if(held.length>max){const more=royalText(this,x0+(max-1)*pitch,y,'+'+(held.length-max+1),32,ROYAL_UI.label,{bold:true,maxWidth:60});this.buildBar.add(more);}
  }

  updateHud(force, dt = 1 / 60) {
    this.updateCastleSiege();
    this.refreshBuildBar?.();
    this.refreshUpgradeButton?.();
    this.refreshMarketButton?.();
    const shownWave=this.hasStartedWave?this.wave:(this.startAtWave||1);
    const waveStr=this.sandbox?`Lab · ${Math.round(this.game.loop.actualFps||0)} FPS`:this.endless?`Wave ${shownWave}`:`Wave ${shownWave} / ${this.stage.waves}`;
    if(force||this.waveText.text!==waveStr){
      this.waveText.setText(waveStr).setScale(1);
      if(this.waveText.width>250)this.waveText.setScale(250/this.waveText.width);
    }
    const bar=(g,x,y,w,h,p,color)=>{g.fillStyle(0x09151f).fillRoundedRect(x,y,w,h,h/2);if(p>0){const n=w*p;g.fillStyle(color).fillRoundedRect(x,y,n,h,Math.min(h/2,n/2));}};
    const xpKey=`${this.level}:${this.xp}:${this.xpNeed}`;
    if(force||xpKey!==this.lastXpKey){this.lastXpKey=xpKey;const g=this.xpG;g.clear();bar(g,131,this.xpY-6,899,12,battleRatio(this.xp,this.xpNeed),0xc1a1e3);this.lvText.setText(`LV ${this.level+1}`);}
    this.wallShown=damp(this.wallShown,this.wallHp,10,dt);
    if(Math.abs(this.wallShown-this.wallHp)<.1)this.wallShown=this.wallHp;
    const wp=battleRatio(this.wallHp,this.wallMax),sp=battleRatio(this.wallShown,this.wallMax),wy=this.wallBarY,wh=20;
    const wallKey=`${this.wallHp}:${this.wallMax}:${Math.round(this.wallShown*4)}`;
    if(force||wallKey!==this.lastWallKey){
      this.lastWallKey=wallKey;const g=this.wallG;g.clear();bar(g,49,wy-10,465,wh,sp,0xb2b4a8);
      if(wp>0){const n=465*wp;g.fillStyle(wp>.5?0x6eb693:wp>.25?0xd6ae61:0xd67468).fillRoundedRect(49,wy-10,n,wh,Math.min(10,n/2));}
      this.wallText.setText(`${Math.ceil(Math.max(0,this.wallHp))} / ${this.wallMax}`);
    }
    const trail=battleRatio(this.defenderTrailHp(this.hero,this.heroHp),this.heroMaxHp);
    const dk=`${this.heroHp}:${this.heroMaxHp}:${Math.round(trail*464)}`;
    if(force||this.lastDefenderKey!==dk){this.lastDefenderKey=dk;const hp=battleRatio(this.heroHp,this.heroMaxHp),g=this.defenderG;g.clear();bar(g,566,wy-10,464,wh,trail,0xeeb093);if(hp>0){const n=464*hp;g.fillStyle(hp>.5?0xd4b573:hp>.25?0xd6965e:0xd67468).fillRoundedRect(566,wy-10,n,wh,Math.min(10,n/2));}this.defenderText.setText(`${Math.ceil(Math.max(0,this.heroHp))} / ${this.heroMaxHp}`);}
    const coinNote=this.coinPeek?(this.coinPeek.byKey?'G cycles piles · F confirms · No shots until return':'Tap again · No shots on trips · Free at wave end')
      :this.heroOut?(this.heroOut.phase==='out'?'No shots while away · Tap empty ground to recall':'Returning to the wall…')
      :this.t<this.coinHintUntil?'Tap gold to collect early · Free at wave end':'';
    const roster=coinNote||battleRoster(this.allies,this.royalGuards,this.guardCapacity());
    if(force||this.lastRosterKey!==roster){
      this.lastRosterKey=roster;
      this.rosterText.setText(roster).setScale(coinNote?1.32:1).setColor(coinNote?'#ffdf92':ROYAL_UI.muted);
      if(this.rosterText.width*this.rosterText.scaleX>980)this.rosterText.setScale(980/this.rosterText.width);
    }
    this.refreshCoinHud();
    const songStr=this.songSlow>0?`Fire rate −${Math.round(this.songSlow*100)}%`:'';
    if(this.songText.text!==songStr)this.songText.setText(songStr).setVisible(!!songStr);
    this.updateBarrageButton(force);this.updateCommandHud();this.refreshHudNotice();
    const boss=this.enemies.find(e=>e.def.boss&&!e.dead),bs=battleBossSummary(boss);
    const key=bs?`${bs.label}:${bs.hp}:${bs.maxHp}:${boss.challenge?.done}`:'';
    if(!force&&this.lastBossKey===key)return;
    this.lastBossKey=key;this.bossG.clear();this.bossText.setVisible(!!bs);this.bossHpText.setVisible(!!bs);
    if(bs){
      const g=this.bossG;g.fillStyle(ROYAL_UI.bg,.94).fillRoundedRect(22,this.L.top+172,W-44,88,16);g.lineStyle(2,0xb99a67,.7).strokeRoundedRect(22,this.L.top+172,W-44,88,16);
      this.bossHpText.setText(`${bs.hp.toLocaleString()} / ${bs.maxHp.toLocaleString()}`).setScale(1);if(this.bossHpText.width>270)this.bossHpText.setScale(270/this.bossHpText.width);
      const labelWidth=945-this.bossHpText.width*this.bossHpText.scaleX;
      this.bossText.setText(bs.label+(boss.challenge&&!boss.challenge.done?' · Half damage':'')).setScale(1);
      if(this.bossText.width>labelWidth)this.bossText.setScale(labelWidth/this.bossText.width);
      const x=49,y=this.L.top+226,w=982;bar(g,x,y,w,20,bs.ratio,bs.phase===3?0xe38c59:0xc96660);
      if(bs.phase)for(const f of [.3,.7])g.lineStyle(3,0xeed49b,.9).lineBetween(x+w*f,y,x+w*f,y+20);
    }
  }

  // Two independent combat buttons. Retain the original Barrage charge and cast path.
  makeBarrageButton() {
    for(const b of this.powerButtons||[])b.c.destroy(true);
    this.powerButtons=[];this.barrageBtn=null;this.barrageBtnG=null;
    const y=this.H-this.L.bottom-235;
    this.powerState.equipped.forEach((id,i)=>{
      const d=POWER_BY_ID[id],c=this.add.container(282+i*516,y).setDepth(74).setName('battle:'+id);
      // The power's painting fills the button (a band across the ruler's face and the power's symbol,
      // with rounded corners); the name sits in a dark strip along the bottom and the status in a pill
      // at the top right, clear of the face.
      const pic=this.powerButtonArt(id),art=pic?this.add.image(0,0,pic):null;
      const g=this.add.graphics(),label=royalText(this,0,pic?23:-23,d.name.toUpperCase(),35,'#f6e8bd',{bold:true,serif:true,maxWidth:445});
      const status=royalText(this,pic?218:0,pic?-28:19,'',35,ROYAL_UI.muted,{bold:true,maxWidth:445});
      if(pic)status.setOrigin(1,.5);
      const strip=pic?this.add.graphics():null;
      if(strip){strip.fillStyle(0x07111a,.85).fillRoundedRect(-244,0,488,58,{tl:0,tr:0,bl:18,br:18});}
      c.add([art,strip,g,label,status].filter(Boolean));c.setSize(488,116).setInteractive({useHandCursor:true});
      gwPress(this,c,()=>this.castPower(id),()=>!this.modal&&!this.over&&!this.paused);
      addKeyboardControl(this,c,()=>d.name+' · '+status.text,()=>this.castPower(id),(()=>this.waveActive&&!this.paused&&!this.over&&(id==='barrage'?this.barrageCharge>=100&&!this.barrage:powerReady(this.powerState,id))));
      this.powerButtons.push({id,c,g,label,status,art,key:''});c.setVisible(!this.siegeReveal);
      if(id==='barrage'){this.barrageBtn=c;this.barrageBtnG=g;this.barrageLabel=label;this.barrageStatus=status;}
    });
    this.updateBarrageButton(true);
  }

  // Button-sized copy of the ruler's painting for a power: a 488x116 band across the picture,
  // with rounded corners. Returns the texture key, or null if the painting isn't loaded.
  powerButtonArt(id) {
    const src='gw-power:'+rulerArtId(Rn.ruler)+'_'+id,key='gw-power-button:'+rulerArtId(Rn.ruler)+'_'+id;
    if(this.textures.exists(key))return key;
    if(!this.textures.exists(src))return null;
    const img=this.textures.get(src).getSourceImage(),tex=this.textures.createCanvas(key,488,116);
    if(!tex)return null;
    const ctx=tex.getContext(),bandH=img.width*116/488,top=Math.max(0,Math.min(img.height-bandH,img.height*.33-bandH/2));
    ctx.save();ctx.beginPath();ctx.roundRect?ctx.roundRect(0,0,488,116,18):ctx.rect(0,0,488,116);ctx.clip();
    ctx.fillStyle='#14232d';ctx.fillRect(0,0,488,116);
    ctx.drawImage(img,0,top,img.width,bandH,0,0,488,116);ctx.restore();tex.refresh();
    return key;
  }

  updateBarrageButton(force=false) {
    for(const b of this.powerButtons||[]){
      const d=POWER_BY_ID[b.id],isBarrage=b.id==='barrage',p=this.powerState;
      const cd=p.cooldowns[b.id]||0,active=p.effects[b.id]||0;
      const n=isBarrage?Math.max(0,Math.min(100,Math.floor(this.barrageCharge))):Math.max(0,Math.min(100,Math.floor(100*(1-cd/d.cooldown))));
      const ready=this.waveActive&&!this.paused&&!this.over&&!this.modal&&(isBarrage?n>=100&&!this.barrage:powerReady(p,b.id));
      const aiming=b.id==='mark'&&p.aiming;
      const status=this.over?'BATTLE ENDED':this.paused||this.modal?'PAUSED':!this.waveActive?'BETWEEN WAVES':aiming?(gwShowKeyHints()?'↑ ↓ AIM · F MARK':'TAP FOE · CANCEL HERE'):isBarrage?(this.barrage?'VOLLEY UNLEASHED':n>=100?'READY':`${n}% · Charging`):active>0?`ACTIVE · ${Math.ceil(active)}s`:cd>0?`${Math.ceil(cd)}s · Cooldown`:'READY';
      const key=`${n}:${ready}:${status}`;if(!force&&b.key===key)continue;b.key=key;
      const g=b.g,lit=ready||aiming||active>0;g.clear();
      if(b.art){
        // A real overlay works identically on Canvas and WebGL.
        if(!lit)g.fillStyle(0x07121e,.59).fillRoundedRect(-244,-58,488,116,18);
        b.status.setText(status).setColor(ready?'#14232d':'#fff8e8').setScale(1);
        const space=ready?378:414;
        if(b.status.width>space)b.status.setScale(space/b.status.width);
        const pw=b.status.width*b.status.scaleX+(ready?72:33),left=234-pw;
        g.fillStyle(ready?0xffe099:0x07111a,.96).fillRoundedRect(left,-51,pw,46,21);
        if(ready)g.lineStyle(7,0x10432c,1).lineBetween(left+15,-28,left+25,-17).lineBetween(left+25,-17,left+43,-38);
        g.fillStyle(0x09151f).fillRoundedRect(-219,43,438,9,4);
        if(n>0)g.fillStyle(d.color,1).fillRoundedRect(-219,43,438*n/100,9,Math.min(4,219*n/100));
        g.lineStyle(ready||aiming?5:2,ready||aiming?d.color:0x72818a,ready||aiming?1:.8).strokeRoundedRect(-244,-58,488,116,18);
        continue;
      }
      g.fillStyle(ready?0x51452c:ROYAL_UI.bg,.96).fillRoundedRect(-244,-58,488,116,18);
      g.lineStyle(ready||aiming?4:2,ready||aiming?d.color:0x72818a,ready||aiming?1:.7).strokeRoundedRect(-244,-58,488,116,18);
      g.fillStyle(0x09151f).fillRoundedRect(-224,41,448,7,3.5);
      if(n>0)g.fillStyle(d.color,1).fillRoundedRect(-224,41,448*n/100,7,Math.min(3.5,224*n/100));
      b.status.setText(status).setColor(lit?'#fff0c9':ROYAL_UI.muted).setScale(1);
      if(b.status.width>440)b.status.setScale(440/b.status.width);
    }
  }

  powerActive(id){return powerActive(this.powerState,id);}

  castPower(id){
    if(this.paused||this.modal||this.over||!this.waveActive||!powerEquipped(this.powerState,id))return false;
    if(id==='barrage')return this.castBarrage();
    const p=this.powerState;
    if(!powerReady(p,id))return false;
    if(id==='mark'){
      this.clearCoinPreview();this.commandAim=null;
      p.aiming=!p.aiming;this.keyAimMode=null;this.keyAimTarget=null;
      this.toast(p.aiming?(gwShowKeyHints()?'Click foe or use ↑ ↓ and F':'Tap a visible enemy'):'Mark cancelled','#f3d8a4',W/2,this.wallTop-150,33);
      this.updateBarrageButton(true);return true;
    }
    if(id==='healing'){
      const targets=[...(this.allies||[]),...(this.royalGuards||[])].filter(a=>a.hp>0);
      if(this.heroHp>=this.heroMaxHp&&!targets.some(a=>a.hp<a.maxHp)){this.toast('Defenders already healthy','#c1e7c9',W/2,this.wallTop-150,33);return false;}
      this.heroHp=powerHeal(this.heroHp,this.heroMaxHp);
      for(const a of targets)a.hp=powerHeal(a.hp,a.maxHp);
      for(const a of [this.hero,...targets]){const s=this.defenderSprite(a);this.addImpact(s.x,s.y-65,0x89d8ac,100);this.healGlow(a);}
    }
    if(!startPower(p,id))return false;
    if(id==='frostStorm')this.playFx('gw-fx-frost',W/2,this.wallTop*.5,{scale:5.5,depth:53,fps:12,alpha:.9});
    const d=POWER_BY_ID[id];this.toast(d.name.toUpperCase(), '#ffe5a1',W/2,this.wallTop-150,38);
    Sfx.play(id==='frostStorm'?'frost':'levelup');buzz('light');this.updateBarrageButton(true);return true;
  }

  // Use the projected playfield edge for deliberate targeting. Spawning
  // enemies can already have a positive world y while hidden by a HUD strip.
  visibleTarget(e){
    if(!e||e.dead||e.s?.visible===false||!this.enemies.includes(e))return false;
    const edge=this.enemies.some(a=>!a.dead&&a.def.boss)?260:159;
    const y=this.fieldY(e.y);
    if(y<=this.L.top+edge)return false;
    // The cursor is centred at the enemy's feet. The side buttons move
    // below the boss strip, and Upgrade pulses as points become available.
    const covers=b=>b?.visible&&Math.abs(e.x-b.x)<=b.width*Math.abs(b.scaleX??1)/2&&
      Math.abs(y-b.y)<=b.height*Math.abs(b.scaleY??1)/2;
    if(covers(this.marketBtn)||covers(this.upgradeBtn))return false;
    if(y>=this.H-this.L.bottom-420){
      if(Object.values(this.commandButtons||{}).some(covers)||this.powerButtons?.some(b=>covers(b.c)))return false;
    }
    return true;
  }

  selectPowerTarget(x,y){
    const p=this.powerState;if(!p?.aiming||!powerReady(p,'mark')||this.paused||this.modal||this.over||!this.waveActive)return false;
    const targets=this.enemies.filter(e=>this.visibleTarget(e)&&Math.abs(x-e.x)<=Math.max(64,e.def.r+20)&&y>=e.y-((e.s?.displayHeight||260)*(e.def.boss?this.bossDrawScale:1)+10)/this.fieldZoom&&y<=e.y+26/this.fieldZoom);
    targets.sort((a,b)=>Math.hypot(x-a.x,y-a.y+(a.def.hitY||0))-Math.hypot(x-b.x,y-b.y+(b.def.hitY||0)));
    const target=targets[0];if(!target)return false;
    return this.markEnemy(target);
  }
  markEnemy(target){
    const p=this.powerState;
    if(!p?.aiming||this.paused||this.modal||this.over||!this.waveActive||!this.visibleTarget(target))return false;
    if(!startPower(p,'mark',target))return false;
    this.toast('MARKED!','#ffc2a3',target.x,target.y-(target.s?.displayHeight||260)-26,36);Sfx.play('levelup');this.updateBarrageButton(true);return true;
  }

  setLabPowers(ids){
    if(!this.sandbox||this.over)return false;
    this.powerState=newPowerState(ids);this.barrage=null;this.makeBarrageButton();return true;
  }

  drawPowerArt(){
    const p=this.powerState,g=this.powerG;if(!p||!g)return;g.clear();
    if(this.powerActive('castleShield')){
      g.fillStyle(0x87baff,.12).fillRect(0,this.wallTop+20,W,120);
      g.lineStyle(5,0x9ecfff,.8).lineBetween(0,this.wallTop+20,W,this.wallTop+20);
      for(let i=0;i<7;i++)g.lineStyle(2,0xb7d9ff,.5).strokeEllipse(i*170+30,this.wallTop+72,135,80);
    }
    if(this.powerActive('frostStorm')){
      g.fillStyle(0x9bdfff,.09).fillRect(0,0,W,this.wallTop);
      for(const e of this.enemies)if(!e.dead&&!this.onBattlement(e)&&e.y>0)g.lineStyle(3,0xc0ecff,.8).strokeEllipse(e.x,e.y,Math.max(65,e.def.r*2),24);
    }
    if(this.powerActive('command'))for(const a of [this.hero,...(this.allies||[]),...(this.royalGuards||[])])if(this.defenderAlive(a)){
      const s=this.defenderSprite(a);g.lineStyle(4,0xffdc86,.85).strokeEllipse(s.x,s.y,114,28);
    }
    const target=p.target;if(target&&!target.dead&&this.powerActive('mark')){
      const y=target.y-(target.s?.displayHeight||260)-35,x=target.x;
      g.lineStyle(5,0xff9778,.95).strokeEllipse(x,target.y,Math.max(90,target.def.r*2.7),32).strokeCircle(x,y,19);
      g.lineBetween(x-26,y,x+26,y).lineBetween(x,y-26,x,y+26);
    }
  }

  castBarrage() {
    if((this.powerState&&!powerEquipped(this.powerState,'barrage'))||this.paused||this.modal||this.over||this.barrage||this.barrageCharge<100||!this.waveActive)return false;
    this.barrageCharge=0;
    if(this.legacy)this.legacy.barrages++;
    const A=this.heroAnim;
    const illustrated=!!(A?.directional&&A.barrageUrl&&this.textures?.exists(runnerExtraTex(A,'barrage')));
    // All outfits use the same impact time. Map the illustrated wind-up onto that interval.
    const release=.12;
    // In dense lanes an auto-volley can arrive before the cast wind-up
    // finishes. Keep the aimed body and give the cast its own clear cue.
    const volleySoon=this.heroLock && this.fireCd<.75;
    if(volleySoon)this.addImpact?.(this.hero.x,this.hero.y-172,0xffd474,122);
    this.barrage={x:this.hero.x,remaining:BARRAGE.pulses,clock:release,release,age:0,visual:[],dmg:this.st.dmg*BARRAGE.damage,illustrated,poseCancelled:!!volleySoon};
    this.fxBurst(this.fxSpark,18,this.hero.x,this.hero.y-115);
    this.toast('ROYAL BARRAGE!','#ffe5a1',W/2,this.wallTop-150,43);
    Sfx.play('levelup');buzz('medium');
    this.updateBarrageButton(true);
    return true;
  }

  updateBarrage(dt) {
    if(this.waveActive&&!this.barrage) this.barrageCharge=chargeBarrage(this.barrageCharge,dt*BARRAGE.perSecond*(1+(this.equipmentBuffs?.ruler.charge??0)));
    const b=this.barrage;if(!b)return;
    b.age+=dt;b.clock-=dt;
    for(const v of b.visual)v.life-=dt;
    b.visual=b.visual.filter(v=>v.life>0);
    if(b.remaining>0&&b.clock<=1e-8) {
      b.clock+=BARRAGE.interval;b.remaining--;
      const targets=barrageTargets(this.enemies,b.x,this.wallTop);
      let landed=false;
      for(const e of targets) {
        const x=e.x,y=e.y-e.def.hitY;
        const dealt=this.damage(e,b.dmg,{blast:false,barrage:true,sourceX:b.x});
        if(!dealt){
          if(e.airborne)b.visual.push({x,y,life:.22,passThrough:true});
          continue;
        }
        landed=true;
        this.fxBurst(this.fxSpark,5,x,y);this.addImpact(x,y,0xffd78b,64);
        b.visual.push({x,y,life:.22});
      }
      // Cosmetic arrows across the lane, even if the player misses all targets.
      for(let i=0;i<9;i++) b.visual.push({x:Phaser.Math.Clamp(b.x+(Math.random()-.5)*BARRAGE.halfWidth*2,25,W-25),y:80+Math.random()*(this.wallTop-50),life:.22});
      Sfx.play('shoot');if(landed)this.combatShake(85,.0018);
    }
    if(b.remaining===0&&b.visual.length===0)this.barrage=null;
  }

  addImpact(x,y,color,r=45,weapon=null) {
    if(this.hitRings.length<40)this.hitRings.push({x,y,color,r,life:.25,weapon});
  }

  // ------------------------------------------------------------------ tactical commands (run-local, no save mutations)
  makeCommandHud(){
    const y=this.H-this.L.bottom-350;
    this.commandButtons={};
    for(const [i,id,label] of [[0,'focus','Focus Fire'],[1,'post','Guard Post'],[2,'assist','Assist']]){
      this.commandButtons[id]=royalButton(this,196+i*344,y,320,96,label,()=>this.issueBattleCommand(id),{size:32,name:'battle:command:'+id}).setDepth(74);
    }
    this.commandAlert=royalText(this,W/2,this.L.top+189,'',30,'#ffe1a1',{bold:true,maxWidth:356,align:'center'}).setDepth(73).setStroke('#101b24',6).setVisible(false);
  }

  focusEligible(e){
    return this.visibleTarget(e)&&!this.onBattlement(e);
  }

  // A HUD button can briefly cover a moving target. Recheck visibility
  // when acquiring a lock, but keep a confirmed order while the foe is live.
  focusRetained(e){
    return !!e&&!e.dead&&e.s?.visible!==false&&this.enemies.includes(e)&&!this.onBattlement(e);
  }

  archerDanger(a){
    if(!this.defenderAlive(a))return null;
    const foes=this.enemies.filter(e=>!e.dead&&this.onBattlement(e)&&(e.defenderTarget===a||(!this.defenderAlive(e.defenderTarget)&&Math.abs(e.x-a.x)<=155)));
    const threat=foes.sort((e,f)=>Math.abs(e.x-a.x)-Math.abs(f.x-a.x))[0]||null;
    const hp=a.hp/a.maxHp;
    if(!threat&&hp>.40)return null;
    return {a,threat,hp,score:(threat?2:0)+(1-hp)+(foes.length-1)*.10};
  }

  mostAtRiskArcher(){
    return (this.allies||[]).map(a=>this.archerDanger(a)).filter(Boolean).sort((a,b)=>b.score-a.score)[0]||null;
  }

  issueBattleCommand(id){
    if(this.paused||this.modal||this.over)return false;
    if(id==='focus'||id==='post'){
      this.clearCoinPreview();
      this.hoverPostX=this.keyPostPlan=null;
      if(id==='post'&&!(this.royalGuards||[]).some(g=>this.defenderAlive(g))){this.toast('Recruit a Royal Guard first','#ffca9d',W/2,this.wallTop-170,30);return false;}
      if(id==='focus'&&this.focusRetained(this.focusTarget)&&this.commandAim!=='focus'){
        this.focusTarget=null;this.heroLock=null;this.commandAim=null;return true;
      }
      this.commandAim=this.commandAim===id?null:id;this.keyAimMode=null;this.keyAimTarget=null;
      if(this.powerState)this.powerState.aiming=false;
      return true;
    }
    if(id!=='assist')return false;
    const danger=this.mostAtRiskArcher();
    if(!danger)return false;
    const guards=(this.royalGuards||[]).filter(g=>this.defenderAlive(g));
    // An already engaged guard finishes her current swing; avoid stealing a second guard's target.
    const claimed=danger.threat&&guards.find(g=>g.target===danger.threat);
    const g=claimed||guards.sort((a,b)=>((a.target?600:0)+Math.abs(a.x-danger.a.x))-((b.target?600:0)+Math.abs(b.x-danger.a.x)))[0];
    if(!g){this.toast('No guard available — use your ruler','#ffca9d',W/2,this.wallTop-170,30);return false;}
    g.assist=danger.a;g.assistT=8;this.commandAim=null;
    if(this.powerState)this.powerState.aiming=false;
    if(g.mode!=='attack'&&g.target?.defenderTarget!==g)g.target=null;
    this.toast('Guard dispatched!','#d9ecba',danger.a.x,this.wallTop-160,31);
    return true;
  }

  focusEnemy(e){
    if(!this.focusEligible(e))return false;
    this.focusTarget=e;this.manualTarget=null;this.heroLock=null;this.commandAim=null;
    this.toast('Focus fire · in-lane bows only','#ffde9c',e.x,e.y-(e.s?.displayHeight||260)-24,29);
    return true;
  }

  guardPostPlan(x){
    x=clamp(x,125,W-125);
    const guards=(this.royalGuards||[]).filter(g=>this.defenderAlive(g));
    const sentry=guards.filter(g=>g.postX!=null)
      .sort((a,b)=>Math.abs(a.postX-x)-Math.abs(b.postX-x)||a.postX-b.postX)[0];
    if(sentry&&Math.abs(sentry.postX-x)<=POST_RADIUS){
      return {guard:sentry,kind:'release',title:'Resume patrol at '+Math.round(sentry.postX)};
    }
    // Keep assigned posts intact. Prefer a free patrol, then another unposted
    // guard. If every post is taken, measure from the posts, not moving sprites.
    const busy=g=>!!(g.assistT>0||g.target||g.mode==='attack');
    const free=guards.filter(g=>g.postX==null)
      .sort((a,b)=>busy(a)-busy(b)||Math.abs(a.x-x)-Math.abs(b.x-x))[0];
    if(free)return {guard:free,kind:'assign',title:'Post guard at '+Math.round(x)};
    if(sentry)return {guard:sentry,kind:'move',title:'Move post '+Math.round(sentry.postX)+' → '+Math.round(x)};
    return null;
  }

  selectCommandTarget(x,y,preview=null){
    if(this.paused||this.modal||this.over||!this.commandAim)return false;
    if(this.commandAim==='focus'){
      const e=this.enemies.filter(e=>this.focusEligible(e)&&Math.abs(x-e.x)<=Math.max(64,e.def.r+20)&&y>=e.y-((e.s?.displayHeight||260)*(e.def.boss?this.bossDrawScale:1)+10)/this.fieldZoom&&y<=e.y+26/this.fieldZoom)
        .sort((a,b)=>Math.hypot(x-a.x,y-a.y+(a.def.hitY||0))-Math.hypot(x-b.x,y-b.y+(b.def.hitY||0)))[0];
      return this.focusEnemy(e);
    }
    if(this.commandAim==='post'){
      if(y<this.wallTop-28||y>this.heroBaseY+50||x<0||x>W)return false;
      x=clamp(x,125,W-125);
      const plan=this.guardPostPlan(x);
      if(!plan){this.commandAim=null;return false;}
      if(preview&&(preview.kind!==plan.kind||(plan.kind!=='assign'&&preview.guard!==plan.guard))){
        this.commandAim=this.keyAimMode=this.keyAimTarget=this.keyPostPlan=null;
        this.toast('Posts changed · choose again','#fff0c0',W/2,this.wallTop-140,30);
        return true;
      }
      const g=plan.guard;
      g.postX=plan.kind==='release'?null:x;g.assist=null;g.assistT=0;
      if(g.mode!=='attack'&&g.target?.defenderTarget!==g)g.target=null;
      this.commandAim=this.keyPostPlan=this.hoverPostX=null;
      const result=plan.kind==='release'?'Resume patrol':plan.kind==='move'?'Post moved to '+Math.round(x):'Guard post assigned';
      this.toast(result,'#e8d39a',x,this.wallTop-140,30);
      if(this.keyboardControls?.live)this.keyboardControls.live.textContent=result;
      return true;
    }
    return false;
  }

  updateBattleCommands(dt){
    if(this.paused||this.over)return;
    if(this.focusTarget&&!this.focusRetained(this.focusTarget)){this.focusTarget=null;this.heroLock=null;}
    for(const g of this.royalGuards||[]){
      if(!(g.assistT>0))continue;
      g.assistT=Math.max(0,g.assistT-dt);
      if(!this.defenderAlive(g.assist)||g.assistT<=0){g.assist=null;g.assistT=0;}
    }
  }

  updateCommandHud(){
    if(!this.commandButtons)return;
    const guards=(this.royalGuards||[]).filter(g=>this.defenderAlive(g));
    const danger=this.mostAtRiskArcher(),focus=this.focusRetained(this.focusTarget);
    const active=!this.paused&&!this.over&&!this.modal;
    const posts=guards.filter(g=>g.postX!=null).length,aid=guards.some(g=>g.assistT>0);
    let message='';
    if(this.commandAim==='focus')message=gwShowKeyHints()?'↑ ↓ aim · F select':'Tap foe in lane';
    else if(this.commandAim==='post'){
      const plan=this.hoverPostX!=null?this.guardPostPlan(this.hoverPostX):this.keyPostPlan;
      message=plan?.title||(gwShowKeyHints()?(posts&&this.keyAimMode!=='post'?'F · Resume patrol':'↑ ↓ aim · F select'):'Tap path or post');
    }
    else if(danger){const slot=ALLY_SLOTS.indexOf(danger.a.x)+1;message=`Archer ${slot||''} · ${danger.threat?'Attacked':Math.ceil(danger.hp*100)+'% HP'}`;}
    else if(aid)message='Guard assisting';
    else if(focus)message=this.focusTarget.airborne?'Wait for landing':
      bodyOverlapsLane(this.focusTarget,firingLane(this.hero.x,this.tier))?'Focus in lane':'Align your lane';
    else if(posts)message='Post · intercept';
    const key=[active,this.commandAim,focus,posts,aid,guards.length,!!danger,message].join(':');
    if(key!==this.commandHudKey){
      this.commandHudKey=key;
      const b=this.commandButtons;
      b.focus.setLabel(this.commandAim==='focus'?'Cancel Focus':focus?'Clear Focus':'Focus Fire').select(this.commandAim==='focus'||focus).setEnabled(active);
      b.post.setLabel(this.commandAim==='post'?'Cancel Post':posts?`Guard Post (${posts})`:'Guard Post').select(this.commandAim==='post'||posts>0).setEnabled(active&&guards.length>0);
      b.assist.setLabel(aid?'Assisting':danger?'Assist Archer':'Assist').select(!!danger&&guards.length>0).setEnabled(active&&!!danger&&guards.length>0);
      this.commandAlert.setText(message).setScale(1).setColor(danger&&!this.commandAim?'#ffb69b':'#ffe1a1').setVisible(!!message);
      if(this.commandAlert.width>352)this.commandAlert.setScale(352/this.commandAlert.width);
    }
    const boss=this.enemies.some(e=>!e.dead&&e.def.boss);
    const cy=this.L.top+(boss?307:205);
    this.commandAlert.setY(cy-(this.songSlow>0?18:0));
    this.songText.setY(cy+(message?18:0));
  }

  drawCommandArt(g){
    // The instruction line stays centered. A separate cursor follows the
    // pending selection so identical enemies can be distinguished by sight.
    const mode=this.powerState?.aiming?'mark':this.commandAim||'infiltrator',pending=this.keyAimTarget;
    if(!this.paused&&this.keyAimMode===mode&&pending!=null&&this.aimEligible(mode,pending)){
      const x=mode==='post'?pending:pending.x,y=mode==='post'?this.heroBaseY+30:pending.y;
      g.lineStyle(9,0x101b24,.9).strokeEllipse(x,y,98,32);
      g.lineStyle(5,0x96edff,1).strokeEllipse(x,y,98,32);
    }
    const e=this.focusTarget;
    if(this.focusEligible(e)&&!e.airborne){
      const r=Math.max(40,e.def.r+12),y=e.y-e.def.hitY;
      g.lineStyle(4,0xf4da80,.92).strokeCircle(e.x,y,r);
      g.lineStyle(2,0xf4da80,.75).strokeCircle(e.x,y,r+10);
      g.fillStyle(0xf4da80,1).fillTriangle(e.x-10,y-r-25,e.x+10,y-r-25,e.x,y-r-8);
    }
    for(const a of this.allies||[]){
      const danger=this.archerDanger(a);if(!danger)continue;
      const y=a.s.y-4;g.lineStyle(4,0xffa17a,.8).strokeEllipse(a.x,y,118,34);
    }
    for(const guard of this.royalGuards||[]){
      if(!this.defenderAlive(guard))continue;
      if(guard.postX!=null){const x=guard.postX,y=this.heroBaseY+30;
        g.lineStyle(3,0xe5c479,.9).strokeEllipse(x,y,86,24);
        if(guard.mode==='hold'&&!guard.assistT){
          // The rail spans the protection radius and refills during the cooldown.
          g.lineStyle(6,0x1f1621,.9).lineBetween(x-160,y+16,x+160,y+16);
          g.lineStyle(4,0xf9dc7c,.95).lineBetween(x-160,y+16,x+160-64*(guard.interceptT||0),y+16);
        }
        g.fillStyle(0xe5c479,.95).fillTriangle(x-12,y-25,x+12,y-25,x,y-8);
      }
      if(guard.assistT>0&&this.defenderAlive(guard.assist))g.lineStyle(3,0xa6d6b8,.75).strokeEllipse(guard.assist.x,guard.assist.s.y+1,132,38);
    }
  }

  // ------------------------------------------------------------------ input
  // Desktop commands go through the same enabled controls as pointer selection.
  // The field keeps its original coordinates. Only spare side space hosts a rail.
  setupDesktopCommands(keys) {
    const commands=[
      ['Q','Focus Fire',()=>this.commandButtons?.focus],
      ['W','Guard Post',()=>this.commandButtons?.post],
      ['E','Assist',()=>this.commandButtons?.assist],
      ['U','Upgrades',()=>this.upgradeBtn],
      ['M','Market',()=>this.marketBtn]
    ];
    const allowed=()=>!this.modal&&!this.paused&&!this.over&&!this.legacyPanel&&!this.tutorial&&
      !this.lab?.root&&!this.sandbox&&this.input?.enabled&&!gwCovered(this);
    const invoke=(obj,ev)=>{
      if(ev?.repeat||!gwGameKey(ev)||!allowed())return;
      const ui=this.keyboardControls;
      const entry=ui?.entries.get(obj);
      if(!entry)return;
      ui.sync(true);
      if(!entry.button.hidden&&!entry.button.disabled)entry.button.click();
    };
    for(const [key,,get] of commands)keys?.on('keydown-'+key,e=>invoke(get(),e));
    const canvas=this.game?.canvas;
    if(!canvas||!window.matchMedia?.('(any-pointer: fine)')?.matches||!document.body)return;
    const rail=document.createElement('aside');
    rail.id='gw-desktop';rail.hidden=true;rail.setAttribute('aria-label','Battle shortcuts');
    const title=document.createElement('h2');title.textContent='Battle commands';rail.append(title);
    const rows=commands.map(([key,caption,get])=>{
      const btn=document.createElement('button'),hint=document.createElement('kbd'),name=document.createElement('span');
      btn.type='button';btn.tabIndex=-1;btn.setAttribute('aria-keyshortcuts',key);
      hint.textContent=key;name.textContent=caption;btn.append(name,hint);rail.append(btn);
      btn.addEventListener('mousedown',e=>e.preventDefault());
      btn.addEventListener('click',e=>invoke(get(),e));
      return {btn,name,get,caption,key};
    });
    const hints=document.createElement('dl');
    for(const [label,key] of [['Move','A / D'],['Choose target','↑ / ↓'],['Confirm','F'],['Powers','1 / 2'],['Select gold','G'],['Recall','R'],['Pause','Esc']]){
      const dt=document.createElement('dt'),dd=document.createElement('dd');
      dt.textContent=label;dd.textContent=key;hints.append(dt,dd);
    }
    rail.append(hints);document.body.append(rail);
    let last=-Infinity;
    const update=()=>{
      if(!allowed()){rail.hidden=true;return;}
      const now=performance.now();
      if(now-last<100)return;
      last=now;
      const r=canvas.getBoundingClientRect(),space=window.innerWidth-r.right;
      rail.hidden=!(space>=262&&r.width>0&&window.innerHeight>=570);
      if(rail.hidden)return;
      const offset=Math.round(r.right+Math.min(48,(space-230)/2))+'px';
      if(rail.style.left!==offset)rail.style.left=offset;
      for(const {btn,name,get,caption,key} of rows){
        const o=get(),e=this.keyboardControls?.entries.get(o);
        const disabled=!e||e.button.disabled||e.button.hidden||!o.visible;
        if(btn.disabled!==disabled)btn.disabled=disabled;
        const value=(!btn.disabled&&o.label?.text)||caption;
        if(name.textContent!==value)name.textContent=value;
        if(e&&e.button.getAttribute('aria-keyshortcuts')!==key)e.button.setAttribute('aria-keyshortcuts',key);
      }
    };
    this.events.on('postupdate',update);
    this.events.once('shutdown',()=>{this.events.off('postupdate',update);rail.remove();});
  }

  setupInput() {
    this.drag=this.fieldTap=null;
    this.keyAimMode=this.keyAimTarget=null;
    this.moveKeys=this.input.keyboard?.addKeys?.('LEFT,RIGHT,A,D');
    this.keyboardMoving=false;
    const keys=this.input.keyboard;
    this.setupDesktopCommands(keys);
    const bind=(code,act,repeat=false)=>keys?.on('keydown-'+code,e=>{
      if(!gwGameKey(e)||(!repeat&&e?.repeat)||gwCovered(this)||this.legacyPanel||this.lab?.root)return;
      act(e);
    });
    for(const dir of ['Left','Right','Up','Down']){
      bind(dir.toUpperCase(),e=>{
        if(this.modal==='trapAim'){
          // The DOM mirror handles its own events. A pointer-opened trap
          // must also accept the first arrow even if focus is on the canvas.
          if(!e?.target||!this.keyboardControls?.root?.contains(e.target))this.aimTrapByKey?.('Arrow'+dir);
        }else if(dir==='Up'||dir==='Down')this.keyboardTarget(dir==='Up'?-1:1);
      },true);
    }
    bind('F',()=>this.keyboardTarget(0,true));
    bind('ESC',()=>gwBack(this));
    bind('SPACE',()=>this.castBarrage());
    for(const [slot,code] of ['ONE','TWO'].entries()){
      bind(code,()=>this.castPower(this.powerState.equipped[slot]));
    }
    bind('R',()=>this.recallRuler());
    bind('G',()=>{
      if(this.paused||this.over||this.modal||this.tutorial||!this.fieldCoins.length)return;
      const i=this.fieldCoins.indexOf(this.coinPeek?.pile);
      this.clearCoinPreview();
      this.previewOrCollect(this.fieldCoins[(i+1)%this.fieldCoins.length],true);
    });
    const owns=ownsRulerPress;
    const previewPost=p=>{
      const y=this.worldY(p.y);
      this.hoverPostX=y>=this.wallTop-28&&y<=this.heroBaseY+50&&p.x>=0&&p.x<=W?p.x:null;
    };
    const cancelPress=p=>{
      if(owns(this.fieldTap,p))this.fieldTap=null;
      if(owns(this.drag,p)){
        if(this.drag.moved)this.cancelDrag();
        else this.drag=null;
      }
    };
    this.input.on('pointerdown', (p, over=[]) => {
      if(!rulerButton(p))return cancelPress(p);
      if (this.modal || this.paused || this.over || over.length) return;
      // A command already pressed on a target keeps its original owner.
      // A finger holding or dragging the field leaves the second thumb free.
      const aimedPress=this.drag&&!this.drag.moved&&(this.drag.aim||this.drag.mark);
      if(this.fieldTap||owns(this.drag,p)||aimedPress)return;
      const press=startRulerPress(this,p,this.keyboardMoving?this.hero.x:this.heroTargetX);
      press.aim=this.commandAim;press.mark=!!this.powerState?.aiming;
      if(press.aim==='post'){
        previewPost(p);
        if(this.hoverPostX!=null)press.postPlan=this.guardPostPlan(p.x);
      }
      if(this.drag)this.fieldTap=press;
      else this.drag=press;
    });
    this.input.on('pointermove', p => {
      if(this.commandAim==='post'&&!p.isDown&&!p.wasTouch)previewPost(p);
      if(!rulerButton(p))return cancelPress(p);
      if (this.modal || this.paused || this.over || !p.isDown) return;
      const tap=this.fieldTap;
      if(owns(tap,p)){
        if(Math.abs(p.x-tap.sx)>=tap.slop||Math.abs(p.y-tap.sy)>=tap.slop*1.8)tap.moved=true;
      }else if(owns(this.drag,p))this.applyDrag(p);
    });
    this.input.on('pointerup', p => {
      const secondary=owns(this.fieldTap,p),d=secondary?this.fieldTap:this.drag;
      if(!owns(d,p))return;
      if(!rulerButton(p,true))return cancelPress(p);
      if(secondary)this.fieldTap=null;
      else{
        // Some touch browsers deliver the final coordinate only on pointerup.
        if(!this.modal&&!this.paused&&!this.over)this.applyDrag(p);
        this.drag=null;
      }
      if(!d.moved && !d.tapConsumed && !this.modal && !this.paused && !this.over && d.aim===this.commandAim && d.mark===!!this.powerState?.aiming &&
        Math.abs(p.x-d.sx)<d.slop && Math.abs(p.y-d.sy)<d.slop*1.8) {
        if(secondary&&this.drag)this.drag.tapConsumed=true;
        // Keep aimed taps anchored to the pressed target under small vertical drift.
        const x=d.sx,y=this.worldY(d.sy);
        if(d.mark&&this.selectPowerTarget(x,y))return;
        if(d.aim&&this.selectCommandTarget(x,y,d.postPlan))return;
        const pile=this.coinAt(x,y);
        if(pile&&!d.mark&&!d.aim)this.previewOrCollect(pile);
        else if(!pile&&this.heroOut)this.recallRuler();
        else if(!d.mark&&!d.aim){this.clearCoinPreview();this.selectInfiltrator(x,y);}
      }
    });
    this.input.on('pointerupoutside', p => {
      if(owns(this.fieldTap,p))this.fieldTap=null;
      if(owns(this.drag,p))this.cancelDrag();
    });
    const onExit=(_,event)=>{
      this.hoverPostX=null;
      if(gwLeftCanvas(this,this.fieldTap,event))this.fieldTap=null;
      if(gwLeftCanvas(this,this.drag,event))this.cancelDrag();
    };
    const observeMove=e=>onExit(null,e);
    this.input.on('gameout',onExit);
    document.addEventListener?.('touchmove',observeMove,{capture:true,passive:true});
    this.events.once('shutdown',()=>document.removeEventListener?.('touchmove',observeMove,true));
  }

  aimEligible(mode,target){
    if(mode==='post')return Number.isFinite(target);
    if(mode==='focus')return this.focusEligible(target);
    return this.visibleTarget(target)&&(mode==='mark'||this.onBattlement(target));
  }

  keyboardTarget(step,confirm=false){
    if(this.paused||this.modal||this.over)return;
    if(this.keyAimHint?.scene){
      this.tweens.killTweensOf(this.keyAimHint);
      this.keyAimHint.destroy();
    }
    this.keyAimHint=null;
    if(this.coinPeek?.byKey){
      if(confirm){this.confirmCoinTrip(this.coinPeek.pile);return;}
      this.clearCoinPreview();
    }
    const mode=this.powerState?.aiming?'mark':this.commandAim||'infiltrator';
    let list,posts;
    if(mode==='post'){
      posts=this.royalGuards.filter(g=>this.defenderAlive(g)&&g.postX!=null).map(g=>g.postX).sort((a,b)=>a-b);
      // F immediately releases the first posted guard. Arrow navigation
      // includes each exact post and skips locations that would clear it.
      if(confirm&&this.keyAimMode!=='post'&&posts.length){
        this.selectCommandTarget(posts[0],this.wallTop);
        return;
      }
      const free=ALLY_SLOTS.map(x=>clamp(x,125,W-125)).filter(x=>!posts.some(p=>Math.abs(p-x)<=POST_RADIUS));
      list=free.concat(posts).sort((a,b)=>a-b);
    }else list=this.enemies.filter(e=>this.aimEligible(mode,e)).sort((a,b)=>a.x-b.x);
    let i=this.keyAimMode===mode?list.indexOf(this.keyAimTarget):-1;
    if(confirm&&i<0){
      const message=list.length?'Choose a target with the arrow keys.':'No eligible target.';
      this.keyAimHint=this.toast(message,'#fff0c0',W/2,this.wallTop-130,30);
      if(this.keyboardControls?.live)this.keyboardControls.live.textContent=message;
      return;
    }
    if(!list.length)return;
    i=i<0?(step<0?list.length-1:0):(i+step+list.length)%list.length;
    const chosen=list[i];
    this.keyAimMode=mode;this.keyAimTarget=chosen;
    const x=mode==='post'?chosen:chosen.x,y=mode==='post'?this.wallTop:chosen.y-Math.min(32,chosen.def.hitY||1);
    if(confirm){
      if(mode==='mark')this.markEnemy(chosen);
      else if(mode==='focus')this.focusEnemy(chosen);
      else if(mode==='infiltrator')this.lockInfiltrator(chosen);
      else this.selectCommandTarget(x,y,this.keyPostPlan);
      return;
    }
    this.hoverPostX=null;
    this.keyPostPlan=mode==='post'?this.guardPostPlan(x):null;
    const title=mode==='post'?(this.keyPostPlan?.title||'No guard available'):chosen.def.name;
    const msg=title+' · '+(i+1)+' of '+list.length+' · F to select';
    this.keyAimHint=this.toast(msg,'#fff0c0',W/2,this.wallTop-130,30);
    if(this.keyboardControls?.live)this.keyboardControls.live.textContent=msg;
  }

  applyDrag(p) {
    const d=this.drag;if(!d||this.heroOut)return;
    const x=rulerDragX(d,p);
    if(x==null)return;
    this.keyboardMoving=false;this.heroTargetX=x;
    if(this.tutorial)this.hideTutorial();
  }

  updateKeyboardMovement() {
    if(!this.moveKeys||this.drag?.moved||this.modal||this.paused||this.over)return;
    const dir=gwMoveDirection(this.moveKeys);
    if(dir){this.keyboardMoving=true;this.heroTargetX=dir<0?80:W-80;if(this.tutorial)this.hideTutorial();}
    else if(this.keyboardMoving){this.keyboardMoving=false;this.heroTargetX=this.hero.x;this.heroVx=0;}
  }

  manualInRange() {
    const e=this.manualTarget;
    return !!(e && !e.dead && this.onBattlement(e) && Math.abs(e.x-this.hero.x)<=480);
  }

  selectInfiltrator(x,y) {
    const candidates=this.enemies.filter(e=>!e.dead && this.onBattlement(e) &&
      Math.abs(x-e.x)<=Math.max(64,e.def.r+20) && y>=e.y-((e.s?.displayHeight||260)*(e.def.boss?this.bossDrawScale:1)+10)/this.fieldZoom && y<=e.y+26/this.fieldZoom);
    candidates.sort((a,b)=>Math.abs(x-a.x)-Math.abs(x-b.x));
    return this.lockInfiltrator(candidates[0]);
  }

  lockInfiltrator(enemy){
    this.keyAimMode=this.keyAimTarget=null;
    this.manualTarget=enemy||null;
    if(this.manualTarget) {
      this.focusTarget=null;this.heroLock=null;
      this.toast(this.manualInRange()?'Target locked':'Move closer to target','#ffde9c',this.manualTarget.x,this.manualTarget.y-310,32);
    }
    return this.manualTarget;
  }

  cancelDrag() {
    this.drag = null;
    this.keyboardMoving=false;
    this.heroTargetX = this.hero.x;
    this.heroVx = 0;
  }

  // Gameplay flights, joins, strikes and windups use the same clock as collisions.
  // UI and purely decorative tweens stay on Phaser's independent render clock.
  battleTween(config, counter = false, flight = false) {
    const target=config.targets, props=[];
    if(!counter)for(const key of ['x','y','scaleX','scaleY','alpha','angle']){
      const val=config[key];
      if(val!=null)props.push([key,val.from??target[key],val.to??val]);
    }
    const duration=Math.max(.001,config.duration||0),from=config.from??0,to=config.to??1;
    let elapsed=0, value=from, paused=this.paused, finished=false;
    const clean=()=>{finished=true;this.battleTweens.delete(tw);this.battleFlights.delete(tw);};
    const tw={
      target, pause(){paused=true;}, resume(){paused=false;},
      get remaining(){return duration-elapsed;},
      stop(){if(!finished){clean();config.onStop?.(tw);}},
      getValue(){return value;},
      advance:ms=>{
        if(paused||finished)return;
        elapsed+=ms;
        const p=elapsed+1e-7>=duration?1:elapsed/duration;
        const t=config.ease==='Sine.inOut'?(1-Math.cos(Math.PI*p))/2:
          config.ease==='Back.out'?1+(p-1)**2*(2.70158*(p-1)+1.70158):
          config.ease==='Sine.out'?Math.sin(p*Math.PI/2):config.ease==='Quad.in'?p*p:p;
        value=from+(to-from)*t;
        for(const [key,a,b] of props)target[key]=a+(b-a)*t;
        config.onUpdate?.(tw);
        if(p===1&&!finished){clean();if(!this.over||tw.victoryFadeRate)config.onComplete?.(tw);}
      }
    };
    this.battleTweens.add(tw);
    if(flight)this.battleFlights.add(tw);
    return tw;
  }

  stopActorTweens(actor) {
    this.tweens.killTweensOf(actor);
    for(const tw of this.battleTweens)if(tw.target===actor)tw.stop();
  }

  // A panel close can finish after a phone rotates or goes to the
  // background. Keep the interruption until pause owns the screen.
  requestSafetyPause(){
    if(this.over)return;
    this.fieldTap=null;
    this.keyAimMode=this.keyAimTarget=null;
    if(this.powerState)this.powerState.aiming=false;
    for(const key of Object.values(this.moveKeys||{})){
      if(key.reset)key.reset();
      else key.isDown=false;
    }
    this.pauseWhenFree=this.modal!=='pause'&&this.modal!=='lab';
    if(this.modal)this.setBattlePaused(true);
    else this.openPause();
    this.keyboardControls?.sync(true);
  }

  setBattlePaused(paused) {
    if(!paused&&(this.pauseWhenFree||gwCovered(this))){
      this.pauseWhenFree=true;paused=true;
    }
    if(paused)this.input?.emit?.('gwcancelpress');
    if(this.paused!==paused){this.lastActiveFrame=null;this.battleCarryMs=0;}
    this.paused = paused;
    if(paused){this.fieldTap=null;this.commandAim=null;this.clearCoinPreview();}
    Sfx.pauseBattle?.(paused);
    for(const emitter of this.battleParticles||[])emitter.setActive(!paused);
    this.cancelDrag();
    for (const tw of this.battleTweens) {
      if (paused) tw.pause(); else tw.resume();
    }
  }

  maybeShowTutorial() {
    // The playtest unlock switch must not hide onboarding from a new player.
    if(this.sandbox||this.practiceRun||this.endless||this.stageIndex!==0||this.hasStartedWave||this.modal||this.tutorial||Save.data.seenTutorial)return;
    this.showTutorial();
  }

  showTutorial() {
    const y = this.fieldY(this.wallTop - 500);
    const c = this.add.container(W / 2, y).setDepth(75);
    const g = this.add.graphics();
    g.fillStyle(0x101b24, 0.93).fillRoundedRect(-410, -96, 820, 192, 26);
    g.lineStyle(2,0xd9bd80,.75).strokeRoundedRect(-410,-96,820,192,26);
    g.fillStyle(0xe4cf9b).fillTriangle(-380, 0, -337, -26, -337, 26).fillTriangle(380, 0, 337, -26, 337, 26);
    c.add(g);
    c.add(txt(this, 0, -55, 'Drag left or right', 44, '#fff2ce', {strokeThickness:1}));
    c.add(txt(this, 0, 4, 'Your bow fires automatically.\nKeep enemies in the gold lane.', 30, '#e5ecd9', {align:'center',strokeThickness:0,shadow:false}));
    if (gwShowKeyHints()) c.add(txt(this, 0, 67, 'Desktop: ← → or A / D', 25, '#e7ca91', {strokeThickness:0,shadow:false}));
    c.add(royalButton(this,0,179,392,112,'Skip lesson',()=>{
      if(!this.tutorial||this.paused||this.modal)return;
      this.firstLesson=false;this.hideTutorial();
      if(this.pendingPicks>0)this.openCardPick(true);
    },{name:'battle:skipLesson',size:36}));
    this.tutorial=c;
    if(this.keyboardControls?.live)this.keyboardControls.live.textContent='Drag sideways or use A and D. The bow fires automatically.';
  }

  hideTutorial() {
    const c = this.tutorial;
    this.tutorial = null;
    if(!c)return;
    Save.data.seenTutorial = true;
    Save.persist();
    this.tweens.add({ targets: c, alpha: 0, duration: 300, onComplete: () => c.destroy() });
  }

  // ------------------------------------------------------------------ main loop
  update(time, delta) {
    if(this.stageStartFailed)return;
    if(!this.over){
      if(gwCovered(this)&&!this.paused)this.requestSafetyPause();
      if(this.pauseWhenFree&&!this.modal)this.openPause();
      if(gwCovered(this))return;
    }
    const running=!this.paused&&!this.over&&!document.hidden;
    const elapsed=running?(this.lastActiveFrame==null?(delta<=250?delta:0):Math.max(0,time-this.lastActiveFrame)):0;
    this.lastActiveFrame=running?time:null;
    if(document.hidden)return;
    // Exact 60 Hz combat, including on high-refresh screens. Bank short stalls
    // without an unbounded catch-up loop. Hidden and paused time never accrues.
    let frameDt=0;
    if(running){
      const tickMs=1000/60,speed=this.sandbox?this.labConfig.speed:1;
      if(!this.tutorial)this.activeSeconds+=Math.max(0,elapsed)/1000;
      this.battleCarryMs=Math.min(2000*speed,this.battleCarryMs+elapsed*speed);
      for(let n=0;n<Math.ceil(15*Math.max(1,speed))&&this.battleCarryMs+1e-7>=tickMs&&!this.paused&&!this.over;n++){
        this.battleCarryMs=Math.max(0,this.battleCarryMs-tickMs);
        this.stepBattle(1/60);frameDt+=1/60;
      }
    }
    // Combat stops at the lethal hit. Use elapsed visible time for the fall
    // and final frame dissolve while the result is waiting to appear.
    const presentationDt=this.over?Math.min(1.1,Math.max(0,delta)/1000):frameDt;
    // The tick that ended combat already advanced the falls. From the next
    // visible frame only the enemy fades released at victory keep running.
    if(this.over&&!running&&this.battleTweens?.size){
      for(const tw of this.battleTweens)if(tw.victoryFadeRate)tw.advance(presentationDt*1000*tw.victoryFadeRate);
    }
    this.renderBattleFrame(presentationDt,running);
  }

  stepBattle(dt) {
    if (!this.paused && !this.over) {
      this.t += dt;
      // Newly scheduled effects begin on the next tick, even on a slow frame.
      if(this.battleTweens.size)for(const tw of [...this.battleTweens]){
        tw.advance(dt*1000);
        if(this.paused||this.over)return;
      }
      this.updateWaves(dt);
      if (!this.paused && !this.over) {
        if(this.waveActive)tickPowers(this.powerState,dt);
        else if(this.powerState)this.powerState.aiming=false;
        this.refreshSongSlow();
        this.updateBattleCommands(dt);
        this.updatePhysician(dt);
        this.clearDefenderHitLean();
        this.updateHero(dt);
        this.updateRoyalGuards(dt);
        this.updateAllies(dt);
        this.updateCatapult(dt);
        this.updateTowers(dt);
        this.updateTowerRepair(dt);
        this.updateTraps(dt);
        this.updateArrows(dt);
        this.updateBarrage(dt);
        this.updateEnemies(dt);
        this.updateDefenderHitArt(dt);
        if (this.enemies.some(e => e.dead)) this.enemies = this.enemies.filter(e => !e.dead);
        if (!this.over) {
          this.updateFoeNotice(dt);
          // Starting picks open by themselves. Level-up picks wait for the player to tap the
          // Upgrade button (refreshUpgradeButton), so the battle is never interrupted.
          if (!this.sandbox && this.pendingPicks > 0 && !this.hasStartedWave && !this.picksDeferred && !this.barrage && !this.warlordDefeats) {
            this.pickWait += dt;
            if (!this.waveActive || this.pickWait >= 4 ||
                (this.pickWait >= 0.7 && !this.enemies.some(e => e.y > this.wallTop - 420))) {
              this.openCardPick(!this.hasStartedWave);
            }
          }
        }
      }
    }
  }

  renderBattleFrame(dt,wasRunning){
    if(wasRunning&&this.heroAnim?.directional){
      const resting=this.heroPoseMode==='idle'||this.heroPoseMode?.startsWith('aim-')||this.heroPoseMode?.startsWith('shoot-');
      this.queenBreath=damp(this.queenBreath||0,resting?1:0,9,dt);
      this.hero.scaleY=1+(1-Math.cos(this.t*2.65))*.0036*this.queenBreath;
    }
    if(wasRunning){
      this.updateAtmosphere(dt);
      this.updateImpactArt(dt);
      this.drawBattlePolish();
      this.drawFiringLanes();
      this.drawBars();
      this.drawBreachArt(dt);
      this.drawSirenArt();
      this.drawWarlordArt();
      this.drawPowerArt();
    }
    if(!this.paused||this.over)this.updateDefenderFalls(dt);
    if(wasRunning||this.over)this.drawConditionArt();
    this.updateBattleWearArt();
    this.updateFrameBlends(dt);
    Sfx.syncBattle?.({paused:this.paused,over:this.over,boss:this.enemies.some(e=>!e.dead&&e.def.boss),siren:this.enemies.some(e=>this.sirenSinging(e))});
    if(!this.paused&&!this.over){
      this.audioStepT=Math.max(0,(this.audioStepT||0)-dt);
      const heavy=this.enemies.some(e=>!e.dead&&e.y>30&&e.state==='walk'&&(e.amazon||e.warlord));
      const moving=Math.abs(this.heroVx||0)>130||(this.royalGuards||[]).some(g=>g.mode==='patrol'||g.mode==='pursue');
      if(this.audioStepT<=0&&(heavy||moving)){Sfx.play('footstep',{gain:heavy?1:.62,rate:heavy?.83:1.12});this.audioStepT=heavy?.38:.28;}
    }
    this.updateHud(false, dt);
  }

  // A short in-sheet dissolve is appropriate only within the same silhouette.
  // Never double expose a turn, grip, thrown prop or change of costume.
  updateFrameBlends(dt) {
    const blends=this.frameBlends||(this.frameBlends=new Map());
    if(this.reducedEffects){
      for(const record of blends.values())record.ghost.destroy();
      blends.clear();return;
    }
    const live=new Set();
    const track=s=>{if(s&&s.active&&s.scene&&s.texture&&s.frame)live.add(s);};
    // The ruler has authored transitions and release poses. Keep their edges crisp.
    for(const a of this.allies||[])if(a.anim)track(a.s);
    for(const g of this.royalGuards||[])track(g.s);
    for(const e of this.enemies||[])if(!e.dead&&!e.torn&&e.anim&&!e.rig&&e.state!=='climb'&&e.type!=='wench'&&!e.amazon?.planted&&!e.iceRelease&&!e.cannonStarts&&!e.articulatedFall)track(e.s);
    for(const [s,r] of blends)if(!live.has(s)){r.ghost.destroy();blends.delete(s);}
    const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
    for(const s of live){
      const key=s.texture.key,frame=s.frame.name,flip=s.flipX;
      let r=blends.get(s);
      if(!r){
        r={ghost:this.add.image(s.x,s.y,key,frame).setVisible(false),key,frame,flip,ox:s.originX,oy:s.originY,at:this.t,gap:.1,age:1,dur:0,peak:0};
        blends.set(s,r);continue;
      }
      if(key!==r.key||frame!==r.frame||flip!==r.flip){
        // Pictures held longer get a fuller dissolve; fast sequences (walks with many frames)
        // only get a light trail so they stay crisp.
        r.gap=r.gap*.6+clamp(this.t-r.at,1/120,.5)*.4;
        if(r.key===key&&r.flip===flip&&r.ox===s.originX&&r.oy===s.originY&&
           Math.abs((r.sx??s.scaleX)-s.scaleX)<.04&&Math.abs((r.sy??s.scaleY)-s.scaleY)<.04&&this.textures.exists(r.key)){
          r.ghost.setTexture(r.key,r.frame).setOrigin(r.ox,r.oy).setFlip(r.flip,false);
          r.dur=clamp(r.gap*.45,.025,.065);r.peak=.36*clamp(r.gap/.09,.3,1);r.age=0;
        }else {r.dur=0;r.peak=0;r.age=1;r.ghost.setVisible(false);}
        r.sx=s.scaleX;r.sy=s.scaleY;
        r.key=key;r.frame=frame;r.flip=flip;r.ox=s.originX;r.oy=s.originY;r.at=this.t;
      }
      const g=r.ghost;g.gwBossPaint=s.gwBossPaint;
      if(r.age>=r.dur||!s.visible||s.alpha<=0){if(g.visible)g.setVisible(false);continue;}
      r.age+=dt;
      const u=Math.min(1,r.age/r.dur),k=(1-u)*(1-u*.4);
      if(s.parentContainer&&g.parentContainer!==s.parentContainer)s.parentContainer.addAt(g,s.parentContainer.getIndex(s)+1);
      // Between the body and its damage overlay (which sits at depth + .000001).
      const depth=s.depth+.0000005;
      if(g.depth!==depth)g.setDepth(depth);
      g.setVisible(u<1).setAlpha(s.alpha*r.peak*k).setPosition(s.x,s.y).setRotation(s.rotation)
        .setScale(s.scaleX,s.scaleY).setBlendMode(s.blendMode);
      if(s.isTinted){g.setTint(s.tintTopLeft,s.tintTopRight,s.tintBottomLeft,s.tintBottomRight);g.tintFill=s.tintFill;}
      else if(g.isTinted)g.clearTint();
    }
  }

  updateImpactArt(dt) {
    const g=this.impactG;g.clear();
    const lane=this.laneG;lane.clear();
    const b=this.barrage;
    if(b || ((!this.powerState||powerEquipped(this.powerState,'barrage')) && this.barrageCharge>=100 && this.waveActive)) {
      const x=b?b.x:this.hero.x,left=Math.max(0,x-BARRAGE.halfWidth),right=Math.min(W,x+BARRAGE.halfWidth);
      lane.fillStyle(0xf8d68a,b ? .085 : .025).fillRect(left,35,right-left,this.wallTop-15);
      lane.lineStyle(3,0xffd48a,b ? .5 : .20).lineBetween(left,35,left,this.wallTop).lineBetween(right,35,right,this.wallTop);
      if(b)for(const v of b.visual){
        const fade=v.life/.22;
        if(v.passThrough){
          // The cool streak continues beneath the flying boss without a flash.
          const travel=this.reducedEffects ? .65 : 1-fade,xx=v.x+64*travel,yy=v.y+175*travel;
          g.lineStyle(4,0xace6ff,.75*fade).lineBetween(xx-38,yy-104,xx,yy);
          continue;
        }
        g.lineStyle(8,0xffcd6d,fade*.28).lineBetween(v.x-64*fade,v.y-175*fade,v.x,v.y);
        g.lineStyle(3,0xfff0b4,fade*.85).lineBetween(v.x-64*fade,v.y-175*fade,v.x,v.y);
      }
    }
    if(b?.illustrated){
      // The bow gathers light, then the magic ascends from the fixed cast location.
      // Keep this effect independent of the heroine so she can dodge while the rain continues.
      const p=Math.min(1,b.age/b.release), tail=Math.max(0,1-Math.max(0,b.age-b.release)/.55);
      const y=this.heroBaseY-8,glow=Math.sin(p*Math.PI*.5)*tail;
      if(glow>0){
        g.lineStyle(5,0xffbd61,.34*glow).strokeEllipse(b.x,y,158+36*p,44+12*p);
        g.lineStyle(2,0xffefbd,.9*glow).strokeEllipse(b.x,y,134+36*p,34+12*p);
        for(let i=0;i<8;i++){
          const a=i*Math.PI/4+b.age*3.5,xx=b.x+Math.cos(a)*76,yy=y-34-Math.sin(a)*19-100*p;
          g.fillStyle(0xffd58c,.8*glow).fillCircle(xx,yy,3+3*p);
        }
        const q=Math.max(0,(b.age-b.release)/.24);
        if(q>0&&q<1)for(let i=-1;i<=1;i++){
          const yy=y-235-q*430,xx=b.x+i*34;
          g.lineStyle(10,0xffbb59,(1-q)*.4).lineBetween(xx,yy+94,xx,yy);
          g.lineStyle(3,0xfff3c6,(1-q)*.9).lineBetween(xx,yy+85,xx,yy);
        }
      }
    }
    for(const hit of this.hitRings){
      hit.life-=dt;if(hit.life<=0)continue;
      const p=1-hit.life/.25;
      if(hit.weapon)this.drawAmazonImpact(g,hit,p);
      else g.lineStyle(3,hit.color,(1-p)*.72).strokeEllipse(hit.x,hit.y,hit.r*(.35+p),hit.r*(.28+p*.8));
    }
    this.hitRings=this.hitRings.filter(hit=>hit.life>0);
  }

  drawBattlePolish() {
    const g = this.shadowG;
    g.clear();
    for (const e of this.enemies) {
      if (e.dead || e.y < 0 || e.type === 'bat') continue;
      const w = e.def.r * 2.15, ground=e.amazon?.planted ? e.s.y : e.y;
      if(!this.reducedEffects)g.fillStyle(0x132013, 0.11).fillEllipse(e.x, ground - 2, w * 1.35, w * 0.44);
      g.fillStyle(0x132013, 0.19).fillEllipse(e.x, ground - 2, w, w * 0.28);
      if(this.fieldStage>=13&&this.fieldStage<=15)g.fillStyle(0x211521,.34).fillEllipse(e.x,ground-2,w*.82,w*.17);
    }
    // Wall is above world shadows; the small reticle stays under the enemy.
    const lock = this.heroLock;
    if (lock && !lock.dead && lock.y > 30) {
      g.lineStyle(3, 0xffe5a0, 0.55).strokeEllipse(lock.x, (lock.amazon?.planted ? lock.s.y : lock.y) - 2, lock.def.r * 2.3, 27);
    }
    const trail = this.trailG;
    trail.clear();
    for (const a of this.arrows) {
      if (a.dead||a.contact) continue;
      const c = a.bomb ? 0xffa65c : a.crit ? 0xffe598 : a.color;
      // Do not draw an extra shaft behind the release point.
      const length=a.grip?Math.min(100, Math.hypot(a.s.x-a.grip.x,a.s.y-a.grip.y)):100;
      if(length<2)continue;
      const dx = a.vx / HERO.arrowSpeed, dy = a.vy / HERO.arrowSpeed, x=a.s.x, y=a.s.y;
      if(!this.reducedEffects)trail.lineStyle(a.bomb ? 8 : 4, c, 0.22).lineBetween(x - dx * length, y - dy * length, x, y);
      const short=Math.min(length,55);
      trail.lineStyle(a.bomb ? 4 : 2, c, 0.65).lineBetween(x - dx * short, y - dy * short, x, y);
    }
  }

  updateWaves(dt) {
    if(this.coinPeek&&(this.coinPeek.until<=this.t||!this.fieldCoins.includes(this.coinPeek.pile)))this.clearCoinPreview();
    if(this.sandbox||this.tutorial)return;
    if(this.firstLesson&&this.hasStartedWave&&this.wave===1&&(this.kills>0||this.spawnClock>8)){
      this.firstLesson=false;
      if(this.pendingPicks>0&&!this.modal){this.starterChoice=true;this.openCardPick(false);return;}
    }
    if (this.waveActive) {
      // Limit scheduled crowds without discarding enemies or accumulating overdue spawns.
      // Reserve four extra places for boss summons.
      if(this.endless&&this.enemies.length>=22&&this.enemies.filter(e=>!e.dead).length>=22)return;
      this.spawnClock += dt;
      if(this.markPending||this.siegeMark)this.tickSiegeMark(dt);
      if(this.over)return;
      while (this.spawnList.length && this.spawnList[0].t <= this.spawnClock) {
        const order=this.spawnList.shift();
        if(ENEMIES[order.type].boss){
          // Start under the health strip when the entrance closes. No offscreen DPS race.
          this.spawn(order.type,{x:W/2,y:Math.min(680,this.wallTop-385),encounter:true});
        }else this.spawn(order.type, Number.isFinite(order.x)?{x:order.x,y:-60,formation:order.formation,escort:order.escort}:null);
        if(this.paused || this.endless&&this.enemies.length>=22)break;
      }
      if (!this.siegeMark && !this.spawnList.length && !this.enemies.some(e => !e.dead) && this.battleFlights.size === 0 && !this.hazards?.length && !this.barrage) {
        this.waveActive = false;
        // Clearing the entire formation before it signals is also a successful defence.
        if(this.markPending){this.wardHits++;this.markPending=false;}
        // In-flight shots resolve before the break. Cupid's influence ends
        // with her wave, including before testing who can be repositioned.
        for(const a of this.allies)if(a.defectT>0){
          a.defectT=a.defCd=a.defectDmg=0;this.tintAlly(a);
        }
        if(this.legacy&&this.waveWatch?.some(a=>a.hp>0&&(this.allies.includes(a)||this.royalGuards.includes(a))))this.legacy.watchWaves++;
        this.waveWatch=[];
        this.sweepFieldCoins();
        if (this.heroOut) { this.heroOut.phase = 'back'; this.heroOut.pile = null; }
        if (!this.endless && this.wave >= this.stage.waves) this.victory();
        else {
          this.nextWaveIn = (this.allies||[]).some(a=>this.canRepositionArcher(a)) ? 4.5 : 0.9;
          if(this.endless&&endlessBoss(this.wave+1))this.nextWaveIn=7;
          this.recoverDefenders();
          if(this.endless&&F({wave:this.wave,endless:true})!==F({wave:this.wave+1,endless:true})){
            this.prepareTierArt(this.wave+1);
            this.tierWait=4;
            this.tierNotice=false;
          }
          // A small free repair rewards surviving a wave. No repair in Endless.
          if(!this.endless&&this.stage&&this.wallHp>0){
            const before=this.wallHp;
            this.wallHp=Math.min(this.wallMax,this.wallHp+Math.round(this.wallMax*.05));
            if(this.castleSiege&&this.wallHp>before)this.toast?.(`Castle repaired +${Math.round(this.wallHp-before)} HP`,'#d2eac2',W/2,this.wallTop+185,30);
            this.updateCastleSiege();
          }
          if(this.nextWaveIn>1 && this.add?.container)this.showTacticalBreak();
          const mason=this.cardLv?.masonry||0;
          if(mason&&this.wallHp>0&&this.wallHp<this.wallMax){
            const before=this.wallHp;this.wallHp=Math.min(this.wallMax,this.wallHp+this.wallMax*.05*mason);
            this.toast?.(`Masons repair +${Math.round(this.wallHp-before)} HP`,'#d9d2bd',W/2,this.wallTop+225,28);this.updateCastleSiege();
          }
          if (this.wave > 0) this.toast('Wave cleared!', '#c5e1a5');
        }
      }
    } else if (this.nextWaveIn > 0) {
      if (this.pendingPicks > 0 && !this.hasStartedWave && !this.picksDeferred) return;
      // Give a slow device a bounded chance to decode a new tier during
      // the break. Failed files never hold an Endless run indefinitely.
      if(this.endless&&this.tierWait>0&&this.nextWaveIn<=dt&&this.tierQueued?.size&&this.load?.isLoading?.()){
        if(!this.tierNotice){this.tierNotice=true;this.toast('Preparing the next wave…','#ffda95');}
        this.tierWait-=dt;return;
      }
      this.nextWaveIn -= dt;
      if (this.nextWaveIn <= 0) this.startWave();
      else if(this.tacticalBreak)this.refreshTacticalBreak();
      else if(this.hasStartedWave&&this.allies?.some(a=>this.canRepositionArcher(a)))this.showTacticalBreak();
    }
  }

  // A siege mark targets the leading enemy lane once on selected non-boss waves.
  // Its clock runs on combat time only. It cannot move after the warning appears.
  tickSiegeMark(dt){
    if(this.markPending&&this.spawnClock>=3.1){
      this.markPending=false;
      let lead=null;
      for(const e of this.enemies)if(!e.dead&&!e.airborne&&(!lead||e.y>lead.y))lead=e;
      const lane=lead?.x??this.spawnList.find(o=>Number.isFinite(o.x))?.x??(this.wave%2?360:720);
      const duration=this.stageIndex<5?6:this.stageIndex<10?5:4.25;
      this.siegeMark={x:clamp(lane,218,W-218),age:0,duration,left:duration,hold:.4,radius:96};
    }
    const m=this.siegeMark;if(!m)return;
    const posted=this.royalGuards.some(a=>this.guardHoldingPost(a)&&Math.abs(a.postX-m.x)<=m.radius&&Math.abs(a.x-m.x)<=m.radius);
    const inside=!this.heroOut&&Math.abs(this.hero.x-m.x)<=m.radius;
    m.age=posted||inside?m.age+dt:0;
    m.left=Math.max(0,m.left-dt);
    const stopped=m.age+1e-7>=m.hold||this.powerActive('castleShield');
    if(!stopped&&m.left>1e-7)return;
    this.siegeMark=null;
    if(stopped){
      this.wardHits++;
      this.addImpact(m.x,this.wallTop-35,0x98ffdf,82);
      Sfx.play('shield');
      this.wardNotice={text:'Intercepted · Crest '+this.wardHits+'/'+this.crestPlan.goal,until:this.t+1.6};
    }else{
      this.wardMisses++;
      const amount=[0,0,18,23,30,40,44,48,52,56,60,66,72,78,84,90,96][this.stageIndex];
      const lost=this.hurtWall(amount,m.x,true,'Siege mark');
      this.wardNotice={text:'Siege mark · −'+Math.ceil(lost)+' wall HP',until:this.t+1.6};
    }
  }

  drawSiegeMark(g){
    const m=this.siegeMark,x=m.x,held=m.age>0;
    // The paving below the merlons is clear of enemy attacks and above the
    // defender health bars. Keep the marker legible as the field is projected.
    const zoom=this.fieldZoom||1, scale=Math.min(1/zoom,1.35);
    const y=this.wallTop+69*Math.min(1,1/zoom);
    const rim=held?0x9ff1d4:0xffc267, ink=0x10202c, wing=m.radius-31;
    const remaining=wing*clamp(m.left/m.duration,0,1);
    const progress=wing*clamp(m.age/m.hold,0,1);
    // The two ends show the exact lane limits. The upper rails count down
    // towards the arrow. The lower rails fill from the middle while guarding.
    g.fillStyle(ink,.96).fillRoundedRect(x-m.radius,y-16*scale,2*m.radius,32*scale,8);
    g.lineStyle(3,rim,1).strokeRoundedRect(x-m.radius+2,y-14*scale,2*m.radius-4,28*scale,6);
    for(const dir of [-1,1]){
      const start=x+dir*23;
      const rail=(dy,w,col)=>g.fillStyle(col,1).fillRect(start-(dir<0?w:0),y+dy*scale,w,7*scale);
      rail(-9,wing,0x70563b);rail(2,wing,0x27535a);
      if(remaining>0)rail(-9,remaining,m.left<1?0xff886c:0xffc267);
      if(progress>0)rail(2,progress,0x9ff1d4);
    }
    g.fillStyle(ink,1).fillRoundedRect(x-24,y-22*scale,48,44*scale,10);
    g.lineStyle(4,rim,1).strokeRoundedRect(x-22,y-20*scale,44,40*scale,8);
    g.fillStyle(rim,1).fillTriangle(x-14,y-8*scale,x+14,y-8*scale,x,y+12*scale);
  }

  combatChoice(list){return list[Math.floor(this.combatRandom()*list.length)];}
  combatOffset(radius){return Math.floor(this.combatRandom()*(radius*2+1))-radius;}

  startWave() {
    this.hideTacticalBreak();
    retryCombatArt(this);
    this.waveWatch=[...(this.allies||[]),...(this.royalGuards||[])].filter(a=>a.hp>0);
    this.hasStartedWave = true;
    this.wave++;
    const w = buildWave({rnd:this.waveRandom, stageIndex: this.stageIndex, wave: this.wave, endless: this.endless });
    const plan=planWaveFormations(w.list,{rnd:this.waveRandom,stageIndex:this.stageIndex,wave:this.wave,endless:this.endless});
    this.spawnList = plan.list;
    this.coinBossWave = !!w.boss;
    if(this.firstLesson&&this.wave===1&&this.spawnList.length){
      const first=this.spawnList[0];
      first.t=0;first.x=this.heroTargetX<=W/2?280:800;
      for(let j=1;j<this.spawnList.length;j++)this.spawnList[j].t+=2.5;
    }
    this.waveHp = w.hpMult;
    this.waveBalance = w.profile||null;
    this.tier = outfitTier({ stageIndex: this.stageIndex, wave: this.wave, endless: this.endless });
    this.seduce = seduction({ stageIndex: this.stageIndex, wave: this.wave, endless: this.endless });
    this.prepareTierArt();
    this.refreshOutfits();
    for (const a of this.allies) if (a.asleep) { a.asleep = false; a.s.clearTint(); }
    this.spawnClock = 0;
    this.waveSpawnIndex = 0;this.lastWaveFoe=null;
    this.markPending=!!this.crestPlan?.waves.includes(this.wave);
    this.waveActive = true;
    const last = !this.endless && this.wave === this.stage.waves;
    this.banner(`WAVE ${this.wave}`, w.boss ? `${FOE_INFO[w.boss].title} approaches...` : (last?'Final wave · ':'')+plan.name);
    Sfx.play('wave');
    this.updateHud(true);
  }

  spawn(type, at = null) {
    if(this.sandbox&&this.enemies.filter(e=>!e.dead).length>=LAB_MAX_ENEMIES)return;
    if(this.endless&&this.enemies.length>=26&&this.enemies.filter(e=>!e.dead).length>=26)return;
    const def = ENEMIES[type];
    const spread = this.waveRandom() < 0.55 ? 300 : 760;
    const opening = !at && !def.boss && this.wave === 1 && (this.endless || this.stageIndex === 0)
      ? openingLaneX(this.waveSpawnIndex++,this.waveRandom) : null;
    const x = at ? Phaser.Math.Clamp(at.x, 90, W - 90) : def.boss ? W / 2 : opening ?? Phaser.Math.Clamp(W / 2 + (this.waveRandom() - 0.5) * spread, 110, W - 110);
    const y = at ? at.y : -60;
    const stats=enemyWaveStats(def,this.waveHp,this.waveBalance);
    const bounty=!!(def.boss && this.endless && this.bountyWave===this.wave);
    const hp=bounty?Math.round(stats.hp*1.3):stats.hp;
    const texKey = enemyArtKey(this, def, this.tier);
    const anim = animFor(this, texKey);
    const rig = !anim && VillainRig.available(this,type,texKey) ? new VillainRig(this,type,texKey,x,y,def.boss) : null;
    const s = rig ? rig.root : anim
      ? this.add.image(x, y, animTex(anim), anim.walk[0]).setOrigin(anim.ox, anim.oy).setDepth(10)
      : this.add.image(x, y, texKey).setOrigin(0.5, def.noTier ? 0.6 : 0.935).setDepth(10);
    if(def.boss)s.gwBossPaint=true;
    const stop = stopDistance(def);
    const e = {
      type, def, s, x, y, hp, maxHp: hp, usurperSummon:!!at?.usurperSummon,
      fallbackArt:!anim&&!rig&&gwBackupLooks.has(texKey)?texKey:null,
      speed: def.speed * this.fieldScale * (.9+this.waveRandom()*.22),
      dmg: stats.dmg, armor: stats.armor,
      state: 'walk', atkT: 0, lunge: 0,
      stopY: stop ? this.wallTop - stop * this.fieldScale + Math.floor(this.waveRandom()*81)-40 : this.wallTop + 22,
      ranged: stop != null, baseX: x, shieldHp: 0, shieldMax: 0,
      batT: 3, novaT: 5, maidT: 0, yankT: 1.2, phase2: false,
      burnT: 0, burnDps: 0, burnAcc: 0, fireFx: 0,
      slowT: 0, slowMul: 1, flash: 0, flashCd: 0,
      phase: this.waveRandom() * Math.PI * 2, dead: false, kick: 0, swingDir: this.waveRandom() < 0.5 ? -1 : 1,
      rig, paintedMotion: !!anim && (['grunt','runner','archer'].includes(type) || !!anim.act || !!anim.bossClips),
      anim, walkPh: this.waveRandom() * 6, driftX: x, crowdX: 0, formation: at?.formation??null, escort: !!at?.escort
    };
    if (rig) {
      rig.phase=e.phase;
      sampleVillain(e,1,0,0);
      rig.apply();
    }
    if(type==='brute')this.initAmazon(e);
    if(type==='boss')this.initWarlord(e);
    if(at?.encounter && def.boss){
      e.bounty=bounty;
      // Retain enough walking room for the first counter, even on short displays.
      e.stopY=Math.max(e.stopY,e.y+191);
      this.beginBossChallenge(e);
    }
    if (def.song) this.initSiren(e);
    this.enemies.push(e);
    if(defeatArtUrl(type))this.lastWaveFoe=type;
    if(this.legacy&&!e.usurperSummon)legacyFoe(this.legacy,type,'encounters',this.tier);
    if (!this.sandbox && !def.noIntro) {
      if(this.practiceRun) {
        this.practiceSeenFoes??=new Set();
        if(!this.practiceSeenFoes.has(type)){this.practiceSeenFoes.add(type);this.foeQueue.push(type);}
      } else if(Save.discover(type,this.tier)) {
        this.foeQueue.push(type);
      }
    }
    if (def.boss) {
      const arrive=entered=>{
        if(this.over)return;
        if(!entered){Sfx.play('boss'); buzz('heavy');}
        this.combatShake(400, 0.006);
        this.combatFlash(250, 120, 0, 0);
        this.banner(FOE_INFO[type].title.replace(/^The /, '').toUpperCase() + '!', 'Bring her down!', '#ff8a80');
        this.bossCard(type);
      };
      if(!this.bossEntrance(type,()=>arrive(true)))arrive(false);
    }
  }

  updateHero(dt) {
    const h = this.hero;
    if (this.heroOut) { this.updateHeroOut(dt); return; }
    this.updateKeyboardMovement();
    const move = moveHero(h.x, this.heroVx, this.heroTargetX, dt, 80, W - 80);
    h.x = move.x; this.heroVx = move.v;
    const motion = Math.min(1, Math.abs(move.v) / 1200);
    this.heroMoveBlend=damp(this.heroMoveBlend,motion,13,dt);
    this.heroStride=(this.heroStride+Math.abs(move.v)*dt/155)%(Math.PI*2*120);
    this.heroRecoil=damp(this.heroRecoil,0,17,dt);
    if (this.heroAnim?.directional) {
      h.y=this.heroBaseY-Math.abs(Math.sin(this.queenWalkPhase*Math.PI/3))*2*this.heroMoveBlend;
      h.rotation=damp(h.rotation,Math.max(-.035,Math.min(.035,move.v/70000)),18,dt);
    } else {
      h.y=this.heroBaseY-Math.abs(Math.sin(this.heroStride))*9*this.heroMoveBlend+Math.sin(this.t*3)*1.4+this.heroRecoil*5;
      h.rotation=damp(h.rotation,move.v/18000+this.heroRecoil*.027*this.heroFace,18,dt);
    }
    this.heroShadow.setPosition(h.x, this.heroBaseY - 3);
    this.pickTarget(h.x, true);
    this.heroDustCd -= dt;
    if (motion > 0.30 && this.heroDustCd <= 0) {
      this.heroDustCd = 0.10;
      this.fxBurst(this.fxPuff,1, h.x - Math.sign(move.v) * 32, this.heroBaseY - 4);
    }
    if (this.heroCharmT > 0) {
      this.heroCharmT -= dt;
      h.setTint(0xff9ccf);
      if (!this.reducedEffects && Math.random() < dt * 3) this.fxBurst(this.fxHearts,1, h.x + (Math.sin(this.t*10)>0?84:-84), h.y - 184/(this.fieldZoom||1));
      if (this.heroCharmT <= 0) h.clearTint();
    }
    if (this.heroChillT > 0) {
      this.heroChillT -= dt;
      if (this.heroCharmT <= 0) h.setTint(0x9fe8ff);
      if (Math.random() < dt * 4) this.fxBurst(this.fxFrost,1, h.x + Phaser.Math.Between(-30, 30), h.y - h.displayHeight * 0.6);
      if (this.heroChillT <= 0 && this.heroCharmT <= 0) h.clearTint();
    }
    // No automatic melee counterattack. Tap a Rogue to shoot along the wall.
    if (this.manualTarget && (this.manualTarget.dead || !this.onBattlement(this.manualTarget))) this.manualTarget=null;
    this.fireCd = Math.max(0,this.fireCd) - dt * (1 - (this.songSlow || 0)) * (this.powerActive('command')?1.35:1);
    if (this.fireCd <= 1e-9 && (!this.sandbox || this.labConfig.fire)) {
      const target = this.pickTarget(h.x, true);
      if (target) {
        this.fireCd += 1 / (this.st.rate * (this.masteryBuffs?.ruler.rateMult ?? 1) * (1+(this.equipmentBuffs?.ruler.rate??0)) * (this.heroCharmT > 0 ? 0.5 : 1) * (this.heroChillT > 0 ? 0.5 : 1));
        if (this.heroAnim?.directional) {
          // Capture the released direction; the next target cannot change the release pose.
          const aim=this.directionalAim(target);
          this.queenAim=this.queenReleasedAim=aim;
          this.queenVisualAim=rulerView(this,target,this.poseAim||'forward');
          this.heroShotT=0; this.heroCycle=this.fireCd;
          const dx=target.x-h.x;
          // Projectiles remain inside the existing narrow lane. Use a small aim-aligned
          // offset for side shots instead of launching from outside the lane.
          const sx=h.x+Math.max(-40,Math.min(40,dx*.35));
          const shotY=this.heroAnim.shotY;
          const sy=h.y-(shotY?shotY[aim]:aim==='forward'?233:aim==='left'?201:190);
          if(this.onBattlement(target)) this.fireManualArrow(sx,sy,target); else this.volley(sx,sy,target);
        } else if (this.heroAnim) {          // legacy painted shooting sheet
          if (Math.abs(target.x - h.x) > 25) this.heroFace = target.x < h.x ? -1 : 1;
          this.heroShotT = 0; this.heroCycle = this.fireCd;
          this.setHeroPose(this.heroAnim.shoot[4]);h.setFlipX(this.heroFace < 0);
          const sx=h.x + this.heroAnim.bow[0]*this.heroFace, sy=h.y-this.heroAnim.bow[1];
          if(this.onBattlement(target))this.fireManualArrow(h.x,sy,target);else this.volley(sx,sy,target);
        } else if(this.onBattlement(target)) this.fireManualArrow(h.x,h.y-h.displayHeight*.70,target);
        else this.volley(h.x, h.y - h.displayHeight * 0.83, target);
      } else this.fireCd = 0.05;
    }
    if (this.applySmittenPose(dt)) {}
    else if (this.heroAnim?.directional) this.animateDirectionalQueen(dt,this.heroLock);
    else if (this.heroAnim) this.animateHero(dt);
  }

  // Entry is measured at the feet, even if a projectile already overlaps the hit circle.
  hasEnteredField(e) { return e.y >= (e.type==='bat' && e.def.minion ? 60 : 20); }

  // Most advanced enemy whose body intersects this unit's fixed-width firing lane.
  pickTarget(fromX, lockHero = false, ally = false) {
    if(lockHero && !ally && this.manualInRange()) {this.heroLock=this.manualTarget;return this.manualTarget;}
    const lane = firingLane(fromX, this.tier, ally);
    const focus=this.focusTarget;
    if(this.focusRetained(focus)&&this.hasEnteredField(focus)&&!focus.airborne&&this.heroBaseY-(focus.y-focus.def.hitY)>0&&bodyOverlapsLane(focus,lane)){
      if(lockHero)this.heroLock=focus;
      return focus;
    }
    let best = null, by = -Infinity, lockedScore = -Infinity;
    for (const e of this.enemies) {
      if (e.dead || e.airborne || this.onBattlement(e) || !this.hasEnteredField(e)) continue;
      const dy = this.heroBaseY - (e.y - e.def.hitY);
      if (dy <= 0 || !bodyOverlapsLane(e, lane)) continue;
      // what's right in front of you first; Sirens and Seductresses get extra priority
      const score = e.y - 1.2 * Math.abs(e.x - fromX) + (e.def.boss ? 40 : 0) + (PRIORITY[e.type] || 0);
      if (score > by) { by = score; best = e; }
      if (lockHero && e === this.heroLock) lockedScore = score;
    }
    if (lockHero) {
      if (lockedScore !== -Infinity && lockedScore >= by - 75) best = this.heroLock;
      this.heroLock = best;
    }
    return best;
  }

  movementSlow(e) {
    const chill = e.slowT > 0 ? e.slowMul : 1;
    const storm = this.powerActive('frostStorm') && !this.onBattlement(e) && e.state !== 'climb';
    const winter = this.cardLv?.lgWinter ? (e.def.boss ? .85 : .7) : 1;
    const caught = e.trapT > 0 ? (e.def.boss ? .5 : .08) : 1;   // held by a spike trap
    return Math.min(chill, storm ? .5 : 1, winter, caught);
  }

  aimAt(sx, sy, e, lane) {
    const tx = laneAimX(e.x, lane), ty0 = e.y - e.def.hitY;
    const dist = Phaser.Math.Distance.Between(sx, sy, tx, ty0);
    const time = dist / HERO.arrowSpeed;
    const speed = e.speed * this.movementSlow(e);
    const moving = e.state === 'walk' ? speed : e.state === 'flee' ? -1.3*speed : e.state === 'retreat' ? -.8*speed : 0;
    return Math.atan2(ty0 + moving * time - sy, tx - sx);
  }

  volley(sx, sy, target) {
    this.volleys++;
    const storm=this.upgradeLevel('storm')>0&&this.volleys%4===0;
    const n = this.st.arrows+(storm?2:0);
    const lane = firingLane(this.hero.x, this.tier);
    sx = Phaser.Math.Clamp(sx, lane.left + 4, lane.right - 4);
    const base = this.aimAt(sx, sy, target, lane);
    const spread = HERO.spreadDeg * Math.PI / 180;
    const distance = Math.max(60, Math.abs((target.y - target.def.hitY) - sy));
    const bombNow = this.st.bomb > 0 && this.volleys % bombEvery(this.st.bomb) === 0;
    for (let i = 0; i < n; i++) {
      // 0, +1, -1, +2, -2 ... so one arrow always flies dead-on at the target
      const k = i === 0 ? 0 : (i % 2 ? 1 : -1) * Math.ceil(i / 2);
      const raw = base + k * spread;
      // Keep extra arrows within the lane at the aim distance. A real fan
      // is still visible and piercing still works, but multishot isn't a range upgrade.
      const travelY = Math.sign(Math.sin(base) || -1) * distance;
      const offsetX = Math.cos(raw) / Math.max(.15, Math.abs(Math.sin(raw))) * distance;
      const endpoint = Phaser.Math.Clamp(sx + offsetX, lane.left + 1, lane.right - 1);
      const ang = i === 0 ? base : Math.atan2(travelY, endpoint - sx);
      this.shootArrow(sx, sy, ang, {
        lane, dmg: this.st.dmg*(this.masteryBuffs?.ruler.arrowMult ?? 1)*(1+(this.equipmentBuffs?.ruler.arrow??0))*(i>=this.st.arrows ? .65 : 1),
        pierce: this.st.pierce+(this.equipmentBuffs?.ruler.pierce??0),
        stormBonus:storm && i>=this.st.arrows && !!this.heroAnim?.directional, bomb: bombNow && i === 0
      });
    }
    if (!this.heroAnim) {
      this.stopActorTweens(this.hero);
      this.battleTween({ targets: this.hero, scaleY: { from: 0.975, to: 1 }, scaleX: { from: 1.025, to: 1 }, duration: 110, ease: 'Sine.out' });
    }
    if(storm&&!this.heroAnim?.directional)this.addImpact?.(sx,sy,0xffd273,62);
    this.heroRecoil=1;
    if(!this.heroAnim?.directional)this.fxBurst(this.fxSpark,3, sx, sy);
    Sfx.play('shoot');
  }

  fireManualArrow(sx,sy,target) {
    // One focused shot at the selected infiltrator. No normal lane widening, no splash on defenders.
    if(target!==this.manualTarget || !this.manualInRange()) return false;
    const ang=Math.atan2(target.y-target.def.hitY-sy,target.x-sx);
    this.shootArrow(sx,sy,ang,{dmg:this.st.dmg*(this.masteryBuffs?.ruler.arrowMult ?? 1)*(1+(this.equipmentBuffs?.ruler.arrow??0)),manualTarget:target});
    this.heroRecoil=1;
    if(!this.heroAnim?.directional)this.fxBurst(this.fxSpark,3,sx,sy); Sfx.play('shoot');
    return true;
  }

  acquireArrowSprite(x,y,angle) {
    const reused=this.arrowPool?.pop();
    const s=reused||this.add.image(x,y,'arrow').setDepth(45);
    if(this.perf)this.perf[reused?'arrowSpritesReused':'arrowSpritesCreated']++;
    if(reused)s.setActive(true).setVisible(true).setPosition(x,y).setScale(1).clearTint().setAlpha(1);
    return s.setRotation(angle+Math.PI/2);
  }

  shootArrow(sx, sy, ang, o) {
    if(this.legacy)this.legacy.arrows++;
    // Both side grips sit well beyond the collision lane. Keep those offsets visual.
    const k=this.fieldZoom||1;
    let grip=null;
    if(o.ally&&o.bowSprite)grip=this.paintedPoint(o.bowSprite,0,o.bowHeight??214);
    else if(!o.ally&&this.heroAnim?.directional){
      const aim=this.queenVisualAim||this.queenReleasedAim||'forward', A=this.heroAnim, king=this.ruler==='king';
      const ox=aim==='left'?(king?-100:-105):aim==='right'?(king?100:97):(A.rearGripX??231)-400*(A.ox??.5);
      const height=aim==='forward'?(A.shotY?.forward??233):king?201:aim==='left'?211:207;
      grip=this.paintedPoint(this.hero,ox,height);
    }
    const s=this.acquireArrowSprite(grip?.x??sx,grip?.y??sy,Math.atan2(Math.sin(ang)*k,Math.cos(ang)));
    // A point-blank infiltrator is already inside the illustrated grip.
    // Show the drawn shot and the real hit without a shaft past the target.
    const contact=!!o.manualTarget&&!!grip&&Math.abs(this.hero.x-o.manualTarget.x)<Math.abs(grip.x-this.hero.x);
    if(contact)s.setVisible(false);
    if (o.bomb) s.setScale(1.5).setTint(0xff8a50);
    else if (this.st.fire && !o.ally) s.setTint(0xffc09f);
    else if (this.st.frost && !o.ally) s.setTint(0xb3e5fc);
    else if (o.stormBonus) s.setTint(0xffd273);
    if (o.ally) s.setScale(0.85);
    const tipLv=(this.cardLv?.power||0)+(this.cardLv?.pierce||0);
    if (tipLv||this.cardLv?.lgPhantom) s.setScale(s.scaleX*(1+.07*Math.min(8,tipLv)+(this.cardLv?.lgPhantom?.15:0)));
    if (this.cardLv?.lgPhantom && !o.bomb) s.setTint(0xd5b8ff);
    else if (!o.bomb && !this.st.fire && !this.st.frost && !o.stormBonus && (this.cardLv?.power||0)>=3) s.setTint(0xffe08a);
    // A later upgrade cannot alter an arrow, even between hits of one piercing shot.
    this.arrows.push({
      s, x: sx, y: sy, grip, contact, startX:sx, startY:sy,
      vx: Math.cos(ang) * HERO.arrowSpeed, vy: Math.sin(ang) * HERO.arrowSpeed,
      lane: o.lane, manualTarget: o.manualTarget || null, dmg: o.dmg, pierce: o.pierce || 0, bomb: !!o.bomb, ally: !!o.ally,
      crit: this.combatRandom() < Math.min(1,this.st.crit+(this.equipmentBuffs?.[o.ally?'archer':'ruler']?.crit??0)), critMultiplier:this.upgradeLevel('executioner')?2.75:2,
      burnDps:this.st.fire?this.arrowBurnDps(this.st.fire):0, frost:this.st.frost,
      glacial:!!this.cardLv.glacial, phoenix:!!this.cardLv.phoenix, battalion:!!this.cardLv.battalion,
      color: this.st.fire ? 0xffbb87 : this.st.frost ? 0xa9eaff : 0xfff1bc,
      hit: new Set(), dead: false
    });
  }

  recordArrowHit(arrow,target){
    if(!this.legacy)return;
    // A piercing arrow may land on a summon before reaching an eligible target.
    if(!arrow.landed){this.legacy.arrowHits++;arrow.landed=true;}
    if(!arrow.goalHit&&!target.usurperSummon){this.legacy.goalArrowHits++;arrow.goalHit=true;}
  }

  updateArrows(dt) {
    this.trailBudget=8;
    for (const a of this.arrows) {
      if (a.dead) continue;
      const px = a.x, py = a.y;
      const fraction = laneStepFraction(px, px + a.vx * dt, a.lane);
      a.x += a.vx * dt * fraction; a.y += a.vy * dt * fraction;
      let x=a.x,y=a.y;
      if(a.grip){
        // Arrows move once in the tick they spawn. Present the launch at the
        // painted grip, then merge into the original flight over a short arc.
        const distance=Math.hypot(x-a.startX,y-a.startY);
        const step=HERO.arrowSpeed/60;
        const t=clamp((distance-step)/210,0,1);
        if(t<1){
          const w=(1-t)*(1-t);
          x+=(a.grip.x-a.startX-a.vx/60)*w;
          y+=(a.grip.y-a.startY-a.vy/60)*w;
          if(distance<=step+1e-5){x=a.grip.x;y=a.grip.y;}
        }else a.grip=null;
      }
      a.s.setPosition(x,y);
      if(!a.contact&&!a.ally&&(a.burnDps||a.frost)&&(this.trailBudget??0)>0){
        a.trailT=(a.trailT||0)-dt;
        if(a.trailT<=0){a.trailT=.045;this.trailBudget--;(a.burnDps?this.fxFire:this.fxFrost)?.emitParticleAt(x,y,1);}
      }
      // Cheap swept bounding-box rejection before the exact circular intersection.
      // Uses the same collision radius, lane clipping and nearest-first hit order.
      const left=Math.min(px,a.x),right=Math.max(px,a.x),top=Math.min(py,a.y),bottom=Math.max(py,a.y);
      let hits=null;
      for (const e of this.enemies) {
        if (e.dead || e.airborne || !this.hasEnteredField(e) || a.hit.has(e) || (a.lane && !bodyOverlapsLane(e, a.lane))) continue;
        if(a.manualTarget ? e!==a.manualTarget || !this.onBattlement(e) : this.onBattlement(e)) continue;
        const cy=e.y-e.def.hitY,r=e.def.r+8;
        if(e.x+r<left||e.x-r>right||cy+r<top||cy-r>bottom){if(this.perf)this.perf.collisionRejected++;continue;}
        if(this.perf)this.perf.collisionTests++;
        const t = segmentHit(px, py, a.x, a.y, e.x, cy, r);
        if (t !== null) (hits??=[]).push({ e, t });
      }
      // Resolve the nearest hit first, even at low frame rates or with piercing.
      if(hits?.length>1)hits.sort((a, b) => a.t - b.t);
      for (const {e, t} of hits||[]) {
        if (e.dead) continue;
        const x = px + (a.x - px) * t, y = py + (a.y - py) * t;
        if (a.bomb) {
          this.recordArrowHit(a,e);
          this.explode(x,y,160,a.dmg*1.8,{source:'arrow',shot:a,damageSource:a.ally?'archer':'ruler',directTarget:e,critical:a.crit,critMultiplier:a.critMultiplier});
          this.applyDirectArrowEffects(e,a,x,y);this.killArrow(a);break;
        }
        a.hit.add(e);
        if (e.def.dodge && this.combatRandom() < e.def.dodge) { this.dmgNumber(e.x, e.y - e.s.displayHeight * 0.85, 'Miss!', false, true); e.lunge = 0.4; signalVillain(e,'dodge'); continue; }
        this.recordArrowHit(a,e);
        if(a.crit)this.addImpact(x,y,0xffda8b,78);
        e.hitDir=Math.sign(a.vx)||1;
        this.damage(e, a.dmg * (1 + 0.2 * Math.min(5, a.passed || 0)) * (e.frozenHitT > 0 ? 1.3 : 1), { crit: a.crit, arrow: true, shot:a, source:a.ally?'archer':'ruler', critMultiplier:a.critMultiplier });
        a.passed = (a.passed || 0) + 1;
        this.fxBurst(this.fxSpark,a.crit ? 12 : 5, x, y);
        this.applyDirectArrowEffects(e,a,x,y);
        if (--a.pierce < 0) { this.killArrow(a); break; }
      }
      if (!a.dead && (fraction < 1 || a.y < -120 || a.x < -120 || a.x > W + 120 || a.y > this.H)) this.killArrow(a);
    }
    // Compact the live array in place, avoiding a second allocation each volley.
    let live=0;for(const a of this.arrows)if(!a.dead)this.arrows[live++]=a;
    this.arrows.length=live;
  }

  arrowBurnDps(rank){return this.st.dmg*(.30+.22*(rank-1));}
  applyDirectArrowEffects(e,a,x,y) {
    if(e.airborne)return;
    const burnDps=a.burnDps??(this.st.fire?this.arrowBurnDps(this.st.fire):0), frost=a.frost??this.st.frost;
    if (burnDps && !e.dead) this.applyBurn(e,burnDps,3,'magic');
    if (frost && !e.dead) {
      e.slowMul = Math.min(e.slowT>0 ? e.slowMul : 1, 1 - (0.4 + 0.1 * (frost - 1)));
      e.slowT = Math.max(e.slowT||0, 3);
      this.frostHits = (this.frostHits || 0) + 1;
      if (this.frostHits % 4 === 0) {
        // Keep frost vulnerability on every proc. Bosses need a recovery window
        // between immobilizations so a rapid volley cannot lock out all attacks.
        e.frozenHitT = e.def.boss ? .35 : 1.2;
        if(!(e.freezeRecovery>1e-7)){
          e.evoStagger = Math.max(e.evoStagger || 0, e.frozenHitT);
          if(e.def.boss)e.freezeRecovery=1.5;
          this.dmgNumber(e.x, e.y - e.s.displayHeight * 0.85, 'Frozen!', false, true);
        }
        this.playFx('gw-fx-frost', e.x, e.y - e.def.hitY, { scale: 0.9, depth: 52, fps: 22 });
      }
      if (!a.ally) {
        this.fxBurst(this.fxFrost,4, x, y);
        if (this.time.now - (this.frostFxAt || 0) > 140) { this.frostFxAt = this.time.now; this.playFx('gw-fx-frost', x, y, { scale: 0.55, depth: 52, fps: 22 }); }
      }
    }
  }

  killArrow(a) {
    if(a.dead)return;
    a.dead=true;
    if(this.arrowPool&&this.arrowPool.length<96){a.s.setVisible(false).setActive(false);this.arrowPool.push(a.s);}
    else a.s.destroy();
  }

  updateEnemies(dt) {
    this.updateHazards(dt);
    separateCrowd(this.enemies, dt, 70, W - 70);
    for (const e of this.enemies) {
      if (this.over) break;
      if (e.dead) continue;
      const startX=e.x, startY=e.y;
      if (e.rig && (e.def.yank || e.def.knockout)) {
        e.hasArcherTarget=this.freeAllies().length>0;
      }
      if(e.amazon)e.amazon.walkDistance=0;
      // status effects
      if (e.burnT > 0) {
        if(e.burnSourcePower!==e.burnDps)e.burnSource=null;
        const active=Math.min(dt,e.burnT);
        e.burnT = Math.max(0,e.burnT-dt);
        e.fireFx -= dt;
        if (e.fireFx <= 0 && !this.reducedEffects) { e.fireFx = .20; this.fxBurst(this.fxFire,1, e.x + Phaser.Math.Between(-20, 20), e.y - e.def.hitY); }
        this.damage(e,e.burnDps*active,{burn:true,source:e.burnSource});
        if(e.dead)continue;
      }
      if (e.burnT<=0)e.burnSource=null;
      if (e.slowT > 0) e.slowT -= dt;
      if (e.frozenHitT > 0) e.frozenHitT = Math.max(0,e.frozenHitT-dt);
      if (e.freezeRecovery > 0) e.freezeRecovery = Math.max(0,e.freezeRecovery-dt);
      if (e.trapT > 0) e.trapT -= dt;
      const slow = this.movementSlow(e);
      if (e.flash > 0) e.flash -= dt;
      if (e.flashCd > 0) e.flashCd -= dt;

      const phaseReady=e.def.boss&&!counterPaused(e)&&(!e.challenge||e.challenge.started||e.challenge.done);
      if(phaseReady)this.beginBossPhase(e);
      if(e.challenge&&!e.challenge.done)this.updateBossChallenge(e,dt);
      if(this.over)return;
      if(e.evoStagger>0){e.evoStagger=Math.max(0,e.evoStagger-dt);this.animateEnemy(e,0,e.bossLockT>0?0:dt);continue;}
      if(e.bossLockT>0){
        // Sample cell zero immediately. Freeze the remaining cooldown at
        // zero if the attack came due on this tick, then release it once.
        if(phaseReady){
          if(e.state==='attack'||e.state==='shoot')e.atkT=Math.max(0,e.atkT-dt*slow);
        }else e.bossLockT=Math.max(0,e.bossLockT-dt);
        e.stepDistance=0;this.animateEnemy(e,1,dt);continue;
      }
      this.bossAbilities(e, dt);
      if (e.dead) continue;
      if (e.warlord) {
        this.updateWarlord(e, dt * slow);
        if(e.dead || this.over) continue;
      } else if (e.amazon && (e.amazon.breakT > 0 || e.amazon.staggerT > 0)) {
        // Shield shattering and critical staggers briefly interrupt locomotion / wall attacks.
      } else if (e.state === 'walk') {
        // A protected caster stays behind its living shield bearer, rather than outrunning it.
        const leader=e.escort && this.enemies.find(o=>!o.dead && o.type==='brute' && o.formation===e.formation && o.state==='walk' && o.y>=e.y-10);
        const step=e.speed*slow*dt;
        e.y += leader ? Math.min(step,Math.max(0,leader.y-e.y-88)) : step;
        this.barricadeBlock(e, dt * slow);
        this.towerSiege(e, dt * slow);
        // Occupied tower slots already separate attackers. Extra steering can push both out of reach.
        if (e.siegeT && !e.blockB && !e.airborne) e.crowdX=0;
        else if (e.def.weave) e.driftX = e.baseX + Math.sin(this.t * 2.2 + e.phase) * e.def.weave;
        else e.driftX += Math.sin(this.t * (e.type === 'bat' ? 6 : 1.3) + e.phase) * (e.type === 'bat' ? 90 : 14) * dt;
        e.driftX = Phaser.Math.Clamp(e.driftX, 70, W - 70);
        e.x = Phaser.Math.Clamp(damp(e.x, e.driftX + e.crowdX, 12, dt), 70, W - 70);
        if (e.y >= e.stopY) { e.y = e.stopY; this.arrive(e); if (e.dead) continue; }
      } else if (e.state==='climb' || this.onBattlement(e)) {
        this.updateInfiltrator(e,dt,slow);
      } else if (e.state === 'attack' && e.amazon) {
        this.updateAmazonAttack(e, dt * slow);
      } else if (e.state === 'attack') {
        e.atkT -= dt * slow;
        if (e.atkT <= 0) {
          e.atkT += 1;
          e.lunge = 1;
          // Succubus: every third blow is a draining kiss instead of a tail lash.
          if (e.def.drainKiss && (e.bossHits=(e.bossHits||0)+1)%3===0) { signalVillain(e,'drain'); this.succubusDrain(e); }
          else {
          signalVillain(e);
          const removed=this.hurtWall(e.dmg, e.x, e.def.boss, e.def.name);
          if(e.def.drain && removed>0)this.heal(e,removed*e.def.drain);
          }
        }
        if (e.def.yank) {
          e.yankT -= dt;
          if (e.yankT <= 0) { e.yankT = e.def.yank.cd; this.whipYank(e); }
        }
      } else if (e.state === 'shoot' && e.def.song) {
        this.updateSiren(e, dt * slow);
      } else if (e.state === 'shoot') {
        e.atkT -= dt * slow;
        if (e.atkT <= 0) {
          const d = e.def;
          signalVillain(e);
          const tw = d.ranged && this.towerInReach(e);
          if (tw && this.combatRandom() < .55) { e.atkT += d.ranged.cd; this.shootTower(e, tw); }
          else if (d.ranged) { e.atkT += d.ranged.cd; this.enemyShoot(e); }
          else if (d.charm) { e.atkT += d.charm.cd / (0.8 + 0.2 * this.seduce); this.blowKiss(e); }
          else if (d.shield) { e.atkT += d.shield.cd; this.castShields(e); }
          else if (d.freeze) { e.atkT += d.freeze.cd / (0.8 + 0.2 * this.seduce); this.iceShard(e); }
          else if (d.love) { e.atkT += d.love.cd / (0.8 + 0.2 * this.seduce); this.loveArrow(e); }
          else if (d.lure) { e.atkT += d.lure.cd; if (!e.luring) this.lure(e); }
          else if (d.bribe) { e.atkT += d.bribe.cd / (0.8 + 0.2 * this.seduce); this.coinToss(e); }
          else if (d.steam) { e.atkT += d.steam.cd; this.hotWater(e); }
          else if (d.mug) { e.atkT += d.mug.cd; this.mugToss(e); }
          else if (d.command) { e.atkT += d.command.cd; this.usurperCast(e); }
          else if (d.cannon) {
            e.atkT += d.cannon.cd * (e.hp < e.maxHp / 2 ? 0.7 : 1) * (e.cannonRate || 1);
            e.shots = (e.shots || 0) + 1;
            e.barrageNow = e.hp < e.maxHp / 2 && e.shots % 3 === 0;
            if (e.barrageNow) this.pirateBarrage(e); else this.cannonball(e);
          }
          e.shotCycle = e.atkT;               // painted shooters time their draw to this
        }
      } else if (e.state === 'flee' || e.state === 'retreat') {
        if (e.grabT > 0) { e.grabT -= dt * slow; }
        else {
          e.y -= e.speed * (e.state === 'flee' ? 1.3 : 0.8) * dt * slow;
          if (e.state === 'flee' && e.fleeVx) e.x = Phaser.Math.Clamp(e.x + e.fleeVx * dt * slow, 70, W - 70);
        }
        if (e.y < -90) { this.escape(e); continue; }
      }
      if (!e.warlord && (e.state === 'attack' || e.state === 'shoot')) {
        e.x = Phaser.Math.Clamp(damp(e.x, e.driftX + e.crowdX, 10, dt), 70, W - 70);
      }
      // A live spike hold pins the planted lane, including foes already
      // steering to a tower. The usual slow still controls forward progress.
      if(e.trapT>0&&!e.airborne)e.x=startX;
      e.lunge = Math.max(0, e.lunge - dt * 5);

      // Advance the Amazon gait by actual travel, not by an independent bob timer.
      if(e.amazon)e.amazon.walkDistance=Math.abs(e.y-startY);
      if (e.rig || e.paintedMotion) e.stepDistance=Math.hypot(e.x-startX,e.y-startY);
      // Draw after simulation so a release is visible on the same update as its effect.
      this.animateEnemy(e, slow, dt);
      if(e.amazon){
        const a=e.amazon;
        for(const key of ['breakT','blockT','hitT','staggerT'])a[key]=Math.max(0,a[key]-dt*slow);
      }
      e.s.setDepth(e.state==='climb'||this.onBattlement(e) ? 41+e.y/10000 : 10+e.y/10000);
      if (e.rig) e.rig.tint(e.slowT>0 ? 0x9fd8ff : e.burnT>0 ? 0xffb08a : null,false);
      else if (e.slowT > 0) e.s.setTint(0x9fd8ff);
      else if (e.burnT > 0) e.s.setTint(0xffb08a);
      else if(e.warlord?.phase===3)e.s.setTint(0xffdfc4);
      else e.s.clearTint();
    }
  }

  // Structure damage is continuous. Queue one visual step only at real
  // contact and use the same slowed clock as the damage calculation.
  structureContact(e,target,dt) {
    let attack=e.structureAttack;
    if(!attack||attack.target!==target){
      if(attack?.mirrored)e.s.setFlipX(false);
      attack=e.structureAttack={target,age:0,clock:0,direction:target.x<e.x?-1:1};
    }
    attack.contact=true;
    attack.clock+=dt;
  }

  structureImpact(e,target) {
    const fence=target.half!=null;
    const x=clamp(e.x,target.x-(fence?100:58),target.x+(fence?100:58));
    const y=target.y-(fence?61:97)/(this.fieldZoom||1);
    this.addImpact(x,y,0xffce86,fence?39:46);
    if(!this.reducedEffects)this.fxBurst(this.fxDebris,4,x,y);
    if(target.hp<=0)return;
    if(!fence){this.flashTower(target);return;}
    if(this.reducedEffects||target.shake)return;
    target.shake=this.battleTween({targets:target.s,x:{from:target.x+4,to:target.x},duration:90,
      onComplete:()=>{target.shake=null;}});
  }

  // A structure uses a visual attack only. Never advance the enemy's wall
  // combo, release a projectile or restart a special to show this contact.
  poseStructureAttack(e,attack) {
    const a=e.anim, target=attack.target, dt=attack.clock;
    attack.contact=false;attack.clock=0;
    if(e.dead||e.airborne||e.state!=='walk'||target.hp<=0){e.structureAttack=null;return;}
    const f=Number(e.s.frame?.name);
    // Continue the strike after a real defensive pose or cast finishes.
    if(e.evoStagger>0||e.bossLockT>0||e.bossClip||e.swoopAge!=null||
       (e.warlord&&(e.warlord.mode!=='walk'||e.warlord.hitT>0))||
       (e.amazon&&(e.amazon.breakT>0||e.amazon.hitT>0||e.amazon.blockT>0||e.amazon.staggerT>0))||
       (e.actClip==='dodge'&&e.actAge<.62)||(e.siren?.hitT>0||e.allureHitT>0)||
       (a?.bossClips&&!a.walk.includes(f)&&!a.charge?.includes(f)))return;
    let seq,release,seconds=e.def.boss?1.18:e.type==='runner' ? .70 : .9;
    if(a?.amazon){seq=e.amazon.hp>0?a.bash:a.exposedAttack;release=6;seconds=1.1;}
    else if(a?.warlord){seq=a.overhead;release=8;}
    else if(a?.bossClips){
      const clip=e.type==='usurper'&&e.charging?a.bossClips.d:a.bossClips.a;
      seq=clip.frames;release=clip.release;
    }else if(a?.attack){seq=a.attack;release=seq.length>=10?7:4;}
    else if(a?.act){
      // Keep the burglar facing the barricade, away from the escape frames.
      seq=a.kind==='steal'?[a.act[0],a.act[1],a.act[2],a.act[3],a.act[4],a.act[3],a.act[2],a.act[1]]:a.act;
      release=a.kind==='steal'?4:a.release??Math.floor(seq.length/2);
    }else if(a?.shoot){seq=a.shoot;release=6;}
    else if(a?.siren){seq=a.sing;release=6;}
    else if(a?.allure){seq=a.allure;release=5;}
    const n=seq?.length||8,hit=release??4;
    const old=attack.age,now=old+dt/seconds,land=hit/n;
    attack.age=now%1;
    const strike=old+1e-9<land&&now+1e-9>=land;
    const frame=strike?hit:Math.min(n-1,Math.floor(attack.age*n+1e-9));
    if(seq){
      if(f!==seq[frame])e.s.setFrame(seq[frame]);
      if(attack.direction<0&&(a.attack||a.amazon||a.kind==='whip')){
        e.s.setFlipX(true);attack.mirrored=true;
      }
    }else if(e.rig&&strike&&(!e.gesture||e.gestureAge>=.7))signalVillain(e);
    else if(!e.rig){
      // Bats own a flap strip only. Dive toward the wood at contact.
      const dive=Math.pow(Math.sin(attack.age*Math.PI),5);
      e.s.x+=attack.direction*dive*13;e.s.y+=dive*20;
    }
    if(strike)this.structureImpact(e,target);
  }

  animateEnemy(e,slow,dt) {
    const attack=e.structureAttack;
    if(attack?.mirrored){e.s.setFlipX(false);attack.mirrored=false;}
    if(attack&&!attack.contact)e.structureAttack=null;
    this.animateEnemyBody(e,slow,dt);
    if(attack?.contact)this.poseStructureAttack(e,attack);
  }

  animateEnemyBody(e, slow, dt) {
    if (e.rig) {
      sampleVillain(e,slow,dt,slow ? e.stepDistance || 0 : 0);
      e.s.setPosition(e.x,e.y);
      e.rig.apply();
      return;
    }
    if (e.paintedMotion) {
      this.animatePaintedVillain(e,slow,dt);
      // Align on the release tick, once lean, stagger and sprite position are final.
      if(e.cannonStarts){
        const held=e.cannonStarts.filter(align=>align());
        e.cannonStarts=held.length?held:null;
      }
      return;
    }
    if (e.anim) { this.animateFrames(e, slow, dt); return; }
    const moving = e.state === 'walk' || e.state === 'flee' || e.state === 'retreat' || e.state==='climb' || e.state==='infiltrate';
    e.walkPh += dt * (e.state === 'flee' ? 13 : 9) * slow;
    const ph = Math.sin(e.walkPh + e.phase);
    if (e.type === 'bat') {
      e.s.setPosition(e.x, e.y).setRotation(ph * 0.07).setScale(1, 0.75 + Math.abs(ph) * 0.35);
      return;
    }
    const big = e.def.boss ? 0.6 : 1;
    let rot = 0, sx = 1, sy = 1, dy = 0;
    if (moving) {
      const stride = Math.abs(ph);          // 0 = foot down, 1 = mid-stride
      dy = -stride * 4 * big;
      rot = ph * 0.035 * big;                // hip sway
      const land = 1 - stride;              // little squash on each footfall
      sx = 1 + land * 0.018; sy = 1 - land * 0.018;
    } else {
      const breath = Math.sin(this.t * 2.6 + e.phase); // idle breathing
      sy = 1 + breath * 0.018; sx = 1 - breath * 0.01;
    }
    if ((e.state === 'attack'||e.state==='dagger') && e.atkT < 0.35) { // wind-up before each blow
      const w = 1 - Math.max(0, e.atkT) / 0.35;
      rot -= w * 0.16 * big * e.swingDir; sy *= 1 + w * 0.05; dy -= w * 4;
    }
    if (e.lunge > 0) {                      // the strike (melee) or a cast pulse (ranged)
      const melee = e.state === 'attack'||e.state==='dagger';
      rot += e.lunge * (melee ? 0.22 : 0.05) * big * e.swingDir;
      sx *= 1 + e.lunge * 0.08; sy *= 1 - e.lunge * 0.08;
      dy += e.lunge * (melee ? 14 : -6);
    }
    if (e.kick > 0) {                       // flinch back when an arrow lands
      dy -= e.kick * 10 * big; sx *= 1 - e.kick * 0.06; sy *= 1 + e.kick * 0.04;
      e.kick = Math.max(0, e.kick - dt * 8);
    }
    e.s.setPosition(e.x, e.y + dy).setRotation(rot).setScale(sx, sy);
  }

  // The three early painted foes keep their illustrated silhouettes and battlement sheets.
  animatePaintedVillain(e, slow, dt) {
    const A=e.anim, onWall=this.onBattlement(e), distance=slow ? e.stepDistance||0 : 0;
    if (e.state==='climb' || onWall) {
      // Let the battlement method pick the directional sheet and locked impact frame.
      this.animateRogueBattlement(e,A,slow,dt);
    } else {
      let f=A.walk[0];
      if (A.act) {
        f=this.villainActionFrame(e,A,dt,slow,distance);
      } else if (A.bossClips) {
        f=this.bossActionFrame(e,A,dt,slow,distance);
      } else if (e.state==='walk') {
        const stride=e.type==='runner'?73:e.type==='grunt'?65:78;
        e.walkPh=(e.walkPh+distance*A.walk.length/stride)%A.walk.length;
        f=A.walk[Math.floor(e.walkPh)];
      } else if (e.state==='attack') {
        const p=e.atkT, k=A.attack;
        f=k.length>=10?this.meleeFrame(k,p):p>.90?k[4]:p>.74?k[5]:p>.47?k[0]:p>.29?k[1]:p>.13?k[2]:k[3];
      } else if (e.state==='shoot') {
        f=e.type==='archer'?this.huntressFrame(e):this.rangedFrame(A.shoot,(e.shotCycle||0)-e.atkT,e.atkT,e.shotCycle);
      }
      if (Number(e.s.frame.name)!==f) e.s.setFrame(f);
      if (A.act) e.s.setFlipX(e.state==='flee' && A.kind==='steal' && (e.fleeVx||0)<0 && e.actAge>=.56);
      const plant=e.state==='walk'?Math.sin(e.walkPh*2*Math.PI/A.walk.length):0;
      const load=e.state==='attack' && e.atkT<.3 ? 1-e.atkT/.3 : 0;
      const impact=e.lunge||0;
      e.s.setPosition(e.x+plant*1.5,e.y+impact*(e.type==='archer'?-2:8))
        .setRotation(plant*.012+e.swingDir*(impact*.052-load*.045)).setScale(1,1);
    }
    const hit=villainRecoil(e,dt), dir=e.recoilDir||1;
    if (hit) {
      // Bosses use their own hit clip; action villains only flinch while on their walk row.
      if (e.state==='walk' && e.recoilAge<.18 && hit>.30 && !A.bossClips && (!A.act || A.walk.includes(Number(e.s.frame.name)))) {
        const brace=A.keys?.flinch??(e.type==='archer'?A.shoot[5]:e.type==='runner'?A.attack[5]:A.attack[1]);
        e.s.setFrame(brace);
      }
      e.s.x+=dir*hit*8;e.s.y-=hit*5;e.s.rotation+=dir*hit*.082;
      e.s.scaleX*=1+hit*.037;e.s.scaleY*=1-hit*.036;
    }
    e.kick=0;
  }

  releaseEnemyFall(tw) {
    if(this.battleFlights.delete(tw))tw.landed=true;
  }

  playFieldFall(e) {
    // Wall and climb deaths keep their existing scale and directional sheet.
    if(e.rig||e.state==='climb'||this.onBattlement(e))return false;
    const a=e.anim,s=e.s,key=fieldFallKey(this,a);
    if(!key)return false;
    const entry=Number(s.frame.name);
    // Skip the part of the wind-down already shown on the field. Keep
    // impact and release on their existing clock, including interrupted turns.
    const first=e.type==='grunt'&&entry>=19?2:
      e.type==='dancer'&&entry>13&&entry<22?[1,2,3,4,4,5,5,6][entry-14]:0;
    const reaction=fallReaction(e);
    const {start,release,fade,total}=fallTiming(e.type,reaction.length);
    const boss=e.type==='boss',scale=boss?1.12:1,dir=e.recoilDir||e.swingDir||1;
    const from={x:s.x,y:s.y,r:s.rotation||0,sx:s.scaleX,sy:s.scaleY,flip:!!s.flipX};
    const previous=this.frameBlends?.get(s);
    if(previous){previous.ghost?.destroy();this.frameBlends.delete(s);}
    s.clearTint();this.rememberBattleWear(e,s);
    let closed=false;
    const finish=()=>{
      if(closed)return;
      closed=true;
      const record=this.wearActors?.get(s);
      if(record){record.wear?.destroy();record.shield?.destroy();this.wearActors.delete(s);}
      s.destroy();
      if(boss)this.warlordDefeats=Math.max(0,this.warlordDefeats-1);
    };
    this.battleTween({from:0,to:1,duration:total,onUpdate:tw=>{
      const ms=tw.getValue()*total;
      if(ms<start){
        const p=ms/start,u=p*p*(3-2*p),kick=Math.sin(Math.PI*p);
        const f=reaction[Math.min(reaction.length-1,Math.floor(p*reaction.length))];
        if(Number(s.frame.name)!==f)s.setFrame(f);
        s.setPosition(from.x+(e.x-from.x)*u+dir*7*kick,from.y+(e.y-from.y)*u-5*kick)
          .setRotation(from.r*(1-u)+dir*.045*kick)
          .setScale(from.sx+(scale-from.sx)*u,from.sy+(scale-from.sy)*u);
        return;
      }
      // Only one body exists. Exchange its sheet at the heel anchor, then
      // allow the authored pose, contact and rest to play without extra warps.
      const f=Math.min(11,first+Math.floor((ms-start)*(12-first)/(release-start)));
      if(s.texture.key!==key){
        s.setTexture(key,f).setOrigin(.5,a.fallGround/a.defeatFh).setPosition(e.x,e.y)
          .setRotation(0).setScale(scale).setFlipX(from.flip);
      }else if(Number(s.frame.name)!==f)s.setFrame(f);
      if(ms+.001>=release)this.releaseEnemyFall(tw);
      s.setAlpha(Math.max(0,Math.min(1,(total-ms)/fade)));
    },onStop:finish,onComplete:finish},true,true);
    return true;
  }

  playVillainDefeat(e) {
    const s=e.s, rig=e.rig;
    if(this.playFieldFall(e))return;
    if(e.type==='grunt'&&!rig){this.playBelleFall(e);return;}
    if (!rig && e.anim?.defeat) {
      this.clearRippedPanel(s);
      const F=e.anim.defeat, step=e.anim.defeatStep||83, hold=900, fade=500, total=F.length*step+hold+fade;
      s.clearTint(); s.setRotation(0).setScale(1).setFlipX(false);
      this.battleTween({from:0,to:1,duration:total,ease:'Linear',onUpdate:tw=>{
        const ms=tw.getValue()*total, f=F[Math.min(F.length-1,Math.floor(ms/step))];
        if (Number(s.frame.name)!==f) s.setFrame(f);
        // Bodies can rest and fade independently of flight hazards. Give bosses
        // a brief result beat after impact before advancing the scene.
        if(ms+.001>=F.length*step+(e.def.boss?240:0))this.releaseEnemyFall(tw);
        s.setAlpha(ms>total-fade?Math.max(0,(total-ms)/fade):1);
      },onComplete:()=>s.destroy(),onStop:()=>s.destroy()},true,true);
      return;
    }
    if(!rig){this.playFallingActor(e);return;}
    const start={...rig.pose};
    rig.tint(null);
    this.battleTween({from:0,to:1,duration:e.def.boss?1120:750,onUpdate:tw=>{
      defeatVillainPose(e,start,tw.getValue());
    },onComplete:()=>s.destroy(),onStop:()=>s.destroy()},true,true);
  }

  playFallingActor(e) {
    const s=e.s,climbing=e.state==='climb',boss=!!e.def.boss;
    const start={x:s.x,y:s.y,angle:s.rotation||0,f:Number(s.frame.name)};
    const pose=climbing?null:createFallSurface(this,e);
    const dir=e.recoilDir||e.swingDir||1;
    const flight=boss?1120:e.type==='runner'?620:750;
    const hold=boss?320:150, fade=220, total=flight+hold+fade;
    const finish=()=>{s.destroy();if(boss)this.warlordDefeats=Math.max(0,this.warlordDefeats-1);};
    s.clearTint();
    this.battleTween({from:0,to:1,duration:total,onUpdate:tw=>{
      const ms=tw.getValue()*total, p=Math.min(1,ms/flight);
      const hit=Math.sin(Math.PI*Math.min(1,p/.23));
      if(climbing) {
        // A climber loses her grip before reaching the parapet. Keep the climb
        // texture and its normalized scale rather than changing to a field pose.
        const drop=Math.max(0,(p-.14)/.86),seq=e.anim.climb;
        s.setFrame(seq[Math.max(0,start.f-Math.floor(drop*seq.length))]);
        s.setPosition(start.x+dir*(8*hit+18*drop),start.y-7*hit+140*drop*drop);
        s.setAlpha(Math.min(1,(1-p)*2.25));
      } else {
        if(boss&&ms>=38&&ms<275){
          s.setScale(1.12).setFrame(e.anim.hit[Math.min(4,1+Math.floor((ms-38)/60))]);
        }else if(pose&&ms>=(boss?275:70)){
          pose(boss?(ms-275)/(flight-275):p);
        }
        else s.setPosition(start.x+dir*hit*7,start.y-hit*6).setRotation(start.angle+hit*dir*.06);
        s.setAlpha(Math.min(1,Math.max(0,(total-ms)/fade)));
      }
      if(ms+.001>=flight)this.releaseEnemyFall(tw);
    },onComplete:finish,onStop:finish},true,true);
  }

  // painted frame-by-frame figures: walk cycle paced to her speed, attack synced to each blow
  animateFrames(e, slow, dt) {
    const A = e.anim;
    if (A.warlord && e.warlord) { this.animateWarlord(e); return; }
    if (A.amazon && e.amazon) { this.animateAmazon(e, slow, dt); return; }
    if (A.siren) { this.animateSiren(e, slow, dt); return; }
    if (e.type === 'seductress' && A.allure) { this.animateAllure(e, slow, dt); return; }
    if (e.type === 'runner' && (e.state === 'climb' || this.onBattlement(e)) && (A.climbUrl || A.wallUrl)) {
      this.animateRogueBattlement(e, A, slow, dt);
      return;
    }
    let f;
    if ((e.state === 'attack'||e.state==='dagger') && A.attack) {
      // atkT counts down to the blow and resets to 1 when it lands, so the strike frame shows on impact
      f = this.meleeFrame(A.attack, e.atkT);
    } else if (e.state === 'shoot' && A.shoot) {
      // atkT counts down to the next shot; the release frame shows as the arrow leaves
      const c = e.shotCycle || e.def.ranged?.cd || 1.5;
      f = e.type==='archer' ? this.huntressFrame(e) : this.shotFrame(A.shoot, Math.max(0, c - e.atkT), c);
    } else {
      const pace = e.speed / (e.def.speed * this.fieldScale) * (e.state === 'flee' ? 1.4 : 1);
      if (e.state === 'walk' || e.state === 'flee' || e.state === 'retreat' || e.state==='climb' || e.state==='infiltrate') e.walkPh += dt * slow * A.fps * pace;
      f = e.state === 'shoot' || e.state === 'attack'||e.state==='dagger' ? A.walk[0] : A.walk[Math.floor(e.walkPh) % A.walk.length];
    }
    if (Number(e.s.frame.name) !== f) e.s.setFrame(f);
    let dy = 0, sx = 1, sy = 1, rot = 0;
    if (e.kick > 0) {                       // flinch back when an arrow lands
      dy -= e.kick * 10; sx = 1 - e.kick * 0.045; sy = 1 + e.kick * 0.035; rot=e.kick*.04*(e.hitDir||1);
      e.kick = Math.max(0, e.kick - dt * 8);
    }
    if(e.state==='climb') { dy-=Math.sin(Math.PI*e.climbProgress)*24; rot-=.08; }
    const reach=e.state==='dagger' ? e.lunge*12*(e.daggerDir||1) : 0;
    const k=A.scale||1;
    e.s.setPosition(e.x+reach, e.y + dy).setRotation(rot).setScale(sx*k, sy*k);
  }

  // Siren: only an active song slows bows. All phase clocks advance on simulation time.
  initSiren(e) { e.siren={phase:'walk',elapsed:0,hitT:0,pulseIndex:-1}; }

  sirenSinging(e) { return !e.dead && e.state==='shoot' && e.siren?.phase==='sing'; }

  refreshSongSlow() {
    const n=(this.enemies||[]).filter(e=>this.sirenSinging(e)).length;
    this.songSlow=Math.min(.5,n*songSlowEach(this.seduce||1))*this.charmResistance();
  }

  setSirenPhase(e,phase) {
    const m=e.siren; m.phase=phase;m.elapsed=0;m.hitT=0;m.pulseIndex=-1;
    this.refreshSongSlow();
  }

  updateSiren(e,dt) {
    if(e.dead || e.state!=='shoot')return;
    if(!e.siren)this.initSiren(e);
    const m=e.siren, d=e.def.song;
    if(m.phase==='walk')this.setSirenPhase(e,'prepare');
    const next={prepare:'sing',sing:'recover',recover:'rest',rest:'prepare',interrupted:'rest'};
    let remaining=Math.max(0,dt);
    // Carry phase overflow forward, rather than losing time at each frame boundary.
    while(remaining>1e-8) {
      const duration=d[m.phase]||.8;
      const step=Math.min(remaining,Math.max(0,duration-m.elapsed));
      m.elapsed+=step;remaining-=step;
      if(m.phase==='sing') {
        const pulse=Math.floor(Math.min(m.elapsed,duration-1e-7)/d.pulse);
        while(m.pulseIndex<pulse) {
          m.pulseIndex++;
          this.fxBurst(this.fxNotes,2,e.x,e.y-205);
        }
      }
      if(m.elapsed>=duration-1e-8)this.setSirenPhase(e,next[m.phase]||'prepare');
      else break;
    }
  }

  interruptSiren(e) {
    if(!e.siren || !['prepare','sing'].includes(e.siren.phase))return false;
    this.setSirenPhase(e,'interrupted');
    Sfx.play('interrupt');
    this.toast('Song interrupted!','#d9c1ff',e.x,e.y-305,32);
    this.addImpact(e.x,e.y-e.def.hitY,0xdcc4ff,65);
    return true;
  }

  animateSiren(e,slow,dt) {
    if(!e.siren)this.initSiren(e);
    const A=e.anim,m=e.siren,d=e.def.song;
    let f;
    const frame=(seq,p)=>seq[Math.max(0,Math.min(seq.length-1,Math.floor(p*seq.length)))];
    if(m.phase==='interrupted')f=frame(A.interrupt,m.elapsed/d.interrupted);
    else if(m.phase==='prepare')f=frame(A.prepare,m.elapsed/d.prepare);
    else if(m.phase==='sing')f=A.sing[Math.floor(m.elapsed*10)%A.sing.length];
    else if(m.hitT>0)f=frame(A.hit,1-m.hitT/.64);
    else if(m.phase==='recover')f=frame(A.recover,m.elapsed/d.recover);
    else if(e.state==='walk') {
      e.walkPh=((e.walkPh||0)+dt*slow*A.fps)%A.walk.length;
      f=A.walk[Math.floor(e.walkPh)];
    } else f=A.idle[Math.floor(m.elapsed*5)%A.idle.length];
    m.hitT=Math.max(0,m.hitT-dt*slow);
    e.kick=Math.max(0,(e.kick||0)-dt*8);
    if(Number(e.s.frame.name)!==f)e.s.setFrame(f);
    e.s.setPosition(e.x,e.y).setRotation(0).setScale(1,1);
  }

  drawSirenArt() {
    if(!this.songG||!this.songAuraG)return;
    const g=this.songG, aura=this.songAuraG;g.clear();aura.clear();
    for(const e of this.enemies) {
      if(e.dead || !e.siren || e.state!=='shoot')continue;
      const m=e.siren;
      if(m.phase==='prepare') {
        const p=m.elapsed/e.def.song.prepare;
        g.lineStyle(3,0xa4dfd9,.25+.4*p).strokeEllipse(e.x,e.y-3,108+30*p,37+12*p);
      } else if(this.sirenSinging(e)) {
        g.lineStyle(4,0xceadff,.6).strokeEllipse(e.x,e.y-3,120,40);
        const period=e.def.song.pulse;
        for(let i=0;i<3;i++) {
          const age=(m.elapsed%period)+i*period;
          if(age>m.elapsed||age>1.8)continue;
          const radius=75+age*530,alpha=.30*(1-age/1.9);
          g.lineStyle(5,0xcfadff,alpha).strokeEllipse(e.x,e.y-5,radius*2,radius*1.35);
          g.lineStyle(2,0x8ed8d6,alpha*.8).strokeEllipse(e.x,e.y-5,radius*2+18,radius*1.35+12);
        }
      }
    }
    if(this.songSlow>0) {
      const defenders=[this.hero,...this.allies.filter(a=>this.defenderAlive(a)).map(a=>a.s)];
      for(const s of defenders)if(s) {
        const p=.6+.4*Math.sin(this.t*4);
        aura.fillStyle(0xa67bed,.14).fillEllipse(s.x,s.y-3,112,34);
        aura.lineStyle(3,0xd6b7ff,.55+.2*p).strokeEllipse(s.x,s.y-3,112+10*p,34+4*p);
      }
    }
  }

  // Warlord Queen: one simulation clock for movement, phase changes, warnings,
  // damage and artwork. Phase changes and reaction states cannot produce extra hits.
  initWarlord(e) {
    e.warlord={phase:1,mode:'walk',elapsed:0,duration:0,baseSpeed:e.speed,baseArmor:e.armor,
      walkPhase:0,attackCount:0,struck:false,kind:'overhead',hitT:0,hitCooldown:0,
      arrowCooldown:0,chargeCooldown:2.6,reinforceT:3,reinforced:false,warningX:e.x};
  }

  warlordMode(e,mode,duration=0) {
    const m=e.warlord;m.mode=mode;m.elapsed=0;m.duration=duration;m.struck=false;m.hitT=0;
  }

  warlordPhase(e,phase) {
    const m=e.warlord;m.phase=phase;
    e.speed=m.baseSpeed*(phase===2?1.42:1.68);
    e.armor=phase===3?0:m.baseArmor;
    this.warlordMode(e,phase===2?'rage':'lastStand',phase===2?1.0:1.5);
    Sfx.play('rage');
    this.banner(phase===2?'BATTLE RAGE':'LAST STAND',phase===2?'Watch for sweeping axe attacks':'Dodge the sweep, strike during recovery','#ffc18e');
    this.addImpact(e.x,e.y-90,0xff9160,145);
  }

  beginWarlordAttack(e) {
    const m=e.warlord;
    e.state='attack';
    m.kind=m.phase===1?'overhead':m.attackCount%2===0?'sweep':'overhead';
    m.attackCount++;
    m.warningX=e.x;
    this.warlordMode(e,'attack',m.phase===1?2.0:m.phase===2?1.75:1.45);
    e.atkT=m.duration;
  }

  warlordResume(e) {
    if(e.y>=e.stopY || e.state==='attack'){
      e.state='attack';this.warlordMode(e,'rest',e.warlord.phase===3?1.0:.72);
    }else {e.state='walk';this.warlordMode(e,'walk');}
  }

  warlordStrike(e) {
    const m=e.warlord;if(m.struck||e.dead||this.over)return;
    m.struck=true;e.lunge=1;
    const sweep=m.kind==='sweep';
    const damage=Math.max(1,Math.round(e.dmg*(sweep?.55:m.phase===3?1.18:1.0)));
    this.hurtWall(damage,e.x,true,e.def.name);
    Sfx.play('axe');
    this.addImpact(e.x,this.wallTop+15,0xffcb85,sweep?190:110);
    if(sweep && !this.over){
      const radius=m.phase===3?184:148;
      for(const a of [this.hero,...(this.allies||[]),...(this.royalGuards||[])]){
        if(this.over)break;
        if(this.defenderAlive(a)&&this.onWall(a)&&Math.abs(this.defenderSprite(a).x-m.warningX)<=radius)
          this.hurtDefender(a,m.phase===3?14:10,{sourceX:m.warningX,kind:'sweep',melee:true});
      }
    }
  }

  updateWarlord(e,dt) {
    const m=e.warlord;
    if(!m||e.dead||this.over)return;
    for(const key of ['arrowCooldown','hitCooldown','chargeCooldown','hitT'])m[key]=Math.max(0,m[key]-dt);
    if(!['rage','lastStand'].includes(m.mode)){
      if(m.phase===1&&e.hp<=e.maxHp*.70)this.warlordPhase(e,2);
      else if(m.phase===2&&e.hp<=e.maxHp*.30)this.warlordPhase(e,3);
    }
    // One bounded reinforcement call, and never when dead or in a transition.
    if(!e.challenge && !m.reinforced && m.phase===1 && e.y>150){
      m.reinforceT-=dt;
      if(m.reinforceT<=0){m.reinforced=true;for(const d of [-150,150])this.spawn('grunt',{x:e.x+d,y:Math.max(20,e.y-100)});this.toast('Reinforcements!','#ffd0a1',e.x,e.y-390,34);}
    }
    if(['rage','lastStand','arrow','rest'].includes(m.mode)){
      m.elapsed=Math.min(m.duration,m.elapsed+dt);
      if(m.elapsed+1e-8>=m.duration){
        if(m.mode==='rest')this.beginWarlordAttack(e);
        else this.warlordResume(e);
      }
      return;
    }
    if(m.mode==='attack'){
      m.elapsed=Math.min(m.duration,m.elapsed+dt);e.atkT=m.duration-m.elapsed;
      // Overhead impact is frame 8/12; sweep contact is frame 6/12.
      if(!m.struck && m.elapsed>=m.duration*(m.kind==='sweep'?.50:8/12))this.warlordStrike(e);
      if(!this.over && m.elapsed+1e-8>=m.duration)this.warlordResume(e);
      return;
    }
    if(m.mode==='walk' && m.phase>=2 && m.chargeCooldown<=0 && e.stopY-e.y>180){
      this.warlordMode(e,'charge',1.2);m.chargeCooldown=4.4;
    }
    const charging=m.mode==='charge';
    e.state='walk';m.elapsed+=dt;
    e.y=Math.min(e.stopY,e.y+e.speed*(charging?3.1:1)*dt);
    this.barricadeBlock(e,dt);
    m.walkPhase=(m.walkPhase+dt*(e.anim?.fps||12)*(m.phase===1?1:1.24))%12;
    if(e.y>=e.stopY)this.beginWarlordAttack(e);
    else if(charging && m.elapsed>=m.duration)this.warlordMode(e,'walk');
  }

  reactWarlord(e,o) {
    const m=e.warlord;
    if(o.burn || ['rage','lastStand','arrow'].includes(m.mode))return;
    // Actual critical arrows, not explosion/burn damage, may trigger the removal sequence.
    // Phase thresholds take precedence, and an already landed strike is not replayed.
    if((m.phase===1&&e.hp<=e.maxHp*.70)||(m.phase===2&&e.hp<=e.maxHp*.30))return;
    if(o.crit&&o.arrow&&!o.blast&&m.arrowCooldown<=0){
      m.arrowCooldown=6;this.warlordMode(e,'arrow',1.32);
      this.toast('Critical hit!','#ffcf9e',e.x,e.y-390,32);
    }else if(m.mode==='walk'&&m.hitCooldown<=0){m.hitT=.48;m.hitCooldown=1.35;}
  }

  animateWarlord(e) {
    const A=e.anim,m=e.warlord;
    const frame=(seq,p)=>seq[Math.max(0,Math.min(seq.length-1,Math.floor(p*seq.length)))];
    let f;
    if(m.mode==='attack')f=frame(A[m.kind],m.elapsed/m.duration);
    else if(m.mode==='rage'||m.mode==='lastStand'||m.mode==='arrow'||m.mode==='charge')f=frame(A[m.mode],m.elapsed/m.duration);
    else if(m.hitT>0&&m.mode==='walk')f=frame(A.hit,1-m.hitT/.48);
    else if(m.mode==='rest')f=A.idle[Math.floor(m.elapsed*4)%A.idle.length];
    else f=A.walk[Math.floor(m.walkPhase)%A.walk.length];
    if(Number(e.s.frame.name)!==f)e.s.setFrame(f);
    // Consistent scale and foot anchor; the axe gets room above the head.
    e.s.setPosition(e.x,e.y).setRotation(0).setScale(1.12,1.12);
  }

  drawWarlordArt() {
    const aura=this.warlordAuraG,warning=this.warlordWarningG;
    if(!aura||!warning)return;aura.clear();warning.clear();
    for(const e of this.enemies){
      if(e.dead||!e.warlord)continue;const m=e.warlord;
      if(m.phase>=2){
        const p=.5+.5*Math.sin(this.t*6),col=m.phase===3?0xff773e:0xe7644d;
        aura.fillStyle(col,.09+.07*p).fillEllipse(e.x,e.y-2,224,65);
        aura.lineStyle(4,col,.48+.24*p).strokeEllipse(e.x,e.y-2,220+14*p,58+8*p);
      }
      if(m.mode==='attack'&&!m.struck){
        const sweep=m.kind==='sweep',r=sweep?(m.phase===3?184:148):100;
        const progress=m.elapsed/(m.duration*(sweep?.50:8/12));
        const x=m.warningX, y=this.wallTop+(sweep?30:-32);
        warning.fillStyle(0xe7573a,.10+.14*Math.min(1,progress)).fillRoundedRect(x-r,y,2*r,sweep?100:62,14);
        warning.lineStyle(4,0xffad79,.85).strokeRoundedRect(x-r,y,2*r,sweep?100:62,14);
      }
      if(warlordExposed(e)){aura.lineStyle(3,0xf9dc8c,.8).strokeEllipse(e.x,e.y-3,245,73);}
    }
  }

  playBelleFall(e) {
    const s=e.s,key=runnerExtraTex(e.anim,'legacyFall');
    if(!key||!this.textures.exists(key)){this.playFallingActor(e);return;}
    const pose=createFallSurface(this,e);
    const start={x:s.x,y:s.y,rotation:s.rotation||0},dir=e.recoilDir||e.swingDir||1;
    const finish=()=>s.destroy();
    this.battleTween({from:0,to:1,duration:1230,onUpdate:tw=>{
      const ms=tw.getValue()*1230;
      // Enter on the field model and keep its skirt and legs through the buckle.
      // The old standing and trouser poses are skipped, retaining the drawn
      // hands, forearms and forward landing in the last cells.
      if(ms<368){
        if(pose&&ms>=64)pose(ms/650);
        else{
          const impulse=Math.sin(Math.PI*Math.min(1,ms/180));
          s.setPosition(start.x+dir*6*impulse,start.y-6*impulse).setRotation(start.rotation+dir*.056*impulse);
        }
        return;
      }
      const i=ms<500?7:ms<635?8:9;
      if(s.texture.key!==key){
        s.gwFallRig=false;
        s.setTexture(key,i).setOrigin(e.anim.ox,261/277).setPosition(e.x,e.y)
          .setRotation(0).setScale(1).setFlipX(false);
      }else if(Number(s.frame.name)!==i)s.setFrame(i);
      if(ms>=750)this.releaseEnemyFall(tw);
      s.setAlpha(Math.min(1,(1230-ms)/175));
    },onStop:finish,onComplete:finish},true,true);
  }

  playWarlordDefeat(e) {
    this.warlordDefeats=(this.warlordDefeats||0)+1;
    if(!this.playFieldFall(e))this.playFallingActor(e);
  }

  // The physical shield is independent of magical shieldHp from the Enchantress.
  initAmazon(e) {
    const hp=Math.max(1,Math.round(e.maxHp*.35));
    e.amazon={hp,maxHp:hp,breakT:0,blockT:0,hitT:0,staggerT:0,elapsed:0,
      attackKind:'bash',count:0,struck:false};
  }

  // The wall art is in front of the soldiers. Plant the boots just outside its
  // top edge. The final approach distance is spent bracing for the first blow.
  // World coordinates still govern aiming, tower pursuit, slows and damage.
  amazonGround(e) {
    return Math.min(e.y,this.wallTop-6/(this.fieldZoom||1));
  }

  // Shield rim and spear tips measured on the three 320 px paintings at
  // contact (cells 18, 30, 78). Keep the stone chips on the same strike line.
  amazonContact(e,bash) {
    const z=this.fieldZoom||1,bare=e.amazon.hp<=0;
    const dx=bash?(e.s.gwWallSource?68:61):bare?51:-80;
    const x=e.x+dx,y=this.amazonGround(e)-(bash?130:bare?101:117)/z;
    // The four painted parapets share a 108-pixel pitch and 52-pixel caps.
    // Keep the chips on masonry even when a strike lines up with a gap.
    const dest=clamp(x+(bash?12:bare?49:-62),12,W-12);
    const pitch=this.wallArt?.painted?108:88;
    const offset=this.wallArt?.painted?0:31;
    const center=Math.round((dest-offset)/pitch)*pitch+offset;
    const wallX=clamp(clamp(dest,center-18,center+18),12,W-12);
    return {x,y,wallX,wallY:this.wallTop+10/z,bash};
  }

  drawAmazonImpact(g,hit,p) {
    // Spark on the leading metal edge and a separate burst of stone chips.
    const {x,y,wallX:u,wallY:v,bash}=hit.weapon;
    const z=this.fieldZoom||1,fade=1-p,tint=hit.color;
    const core=tint===0xa7e7ff?0xe0fbff:0xfff4ce;
    const r=hit.r*fade;
    for(const dir of [-1,1]){
      g.fillStyle(tint,.86*fade).fillTriangle(x-2,y-6/z,x+2,y+6/z,x+dir*r,y-4*dir/z);
      g.fillStyle(core,.95*fade).fillTriangle(x-4,y+1/z,x+4,y-1/z,x+dir*5,y+dir*r*.64/z);
    }
    g.fillStyle(core,fade).fillCircle(x,y,3+fade*4);
    g.lineStyle(4,tint,.88*fade).lineBetween(u-15,v+2/z,u+15,v+2/z);
    if(this.reducedEffects)return;
    // A short rim glint accents the shield drive. It does not cover the face.
    if(bash){
      const a=1.40,rad=47+p*13;
      let px=0,py=0;
      for(let j=0;j<=10;j++){
        const angle=a+(j-5)*.2;
        const xx=x-8+Math.cos(angle)*rad, yy=y+(Math.sin(angle)*rad-43)/z;
        if(j)g.lineStyle(4,core,.7*fade).lineBetween(px,py,xx,yy);
        px=xx;py=yy;
      }
    }
    for(let i=-2;i<=2;i++){
      const d=12+(i%2?44:32)*Math.sqrt(p),sx=i*.48,sy=(1.1-Math.abs(i)*.31)/z;
      g.lineStyle(3,tint,fade).lineBetween(u+sx*d*.39,v-sy*d*.39,u+sx*d,v-sy*d);
    }
  }

  // Two heavy shield bashes precede a shielded spear thrust. Exposed Amazons
  // never return to a shielded animation. Damage occurs exactly at the lunge pose.
  amazonAttackDuration(e) {
    return e.amazon.hp<=0 ? .95 : e.amazon.attackKind==='bash' ? 1.45 : 1.30;
  }

  updateAmazonAttack(e,dt) {
    const a=e.amazon;
    let duration=this.amazonAttackDuration(e);
    if(a.elapsed>=duration) {
      a.elapsed=0;a.struck=false;a.count++;
      a.attackKind=a.hp<=0?'exposedAttack':a.count%3===2?'thrust':'bash';
      duration=this.amazonAttackDuration(e);
    }
    a.elapsed=Math.min(duration,a.elapsed+dt);
    e.atkT=duration-a.elapsed;
    if(!a.struck&&a.elapsed>=duration*.50) {
      a.struck=true;e.lunge=1;
      const bash=a.hp>0&&a.attackKind==='bash';
      const point=e.anim?.amazon?this.amazonContact(e,bash):null;
      const damage=Math.max(1,Math.round(e.dmg*(a.hp<=0?1.05:bash?1.4:1.3)));
      this.hurtWall(damage,e.x,bash,e.def.name,point);
      if(point){
        const color=this.powerActive('castleShield')?0xa7e7ff:bash?0xffbf55:0xffdb87;
        this.addImpact(point.x,point.y,color,bash?38:26,point);
      }else this.addImpact(e.x,this.wallTop+15,0xffcf8b,bash?84:58);
    }
  }

  // Return remaining health damage; excess shield damage carries through, and
  // fire/explosions bypass the shield. Magical shields are resolved before this.
  absorbAmazonShield(e,d,o) {
    const a=e.amazon;if(!a||a.hp<=0||o.burn||o.blast||o.melee)return d;
    const absorbed=Math.min(a.hp,d);a.hp-=absorbed;
    this.rememberBattleWear(e,e.s);
    const x=e.x+24,y=e.y-e.def.hitY;
    this.fxBurst(this.fxSpark,3,x,y);
    if(!o.silent)this.shieldNumber(e,x,e.y-e.s.displayHeight*.86,absorbed);
    Sfx.play('shield');
    if(a.hp<=0) {
      Sfx.play('shieldbreak');
      a.hp=0;a.breakT=.8;a.blockT=a.hitT=a.staggerT=0;
      e.armor=0;e.speed*=1.22;
      a.elapsed=0;a.struck=false;a.attackKind='exposedAttack';e.atkT=.95;
      this.fxBurst(this.fxSpark,12,x,y);this.addImpact(x,y,0xffdb8a,84);
      this.toast('Shield broken!','#ffe3a6',e.x,e.y-e.s.displayHeight-40,36);
    } else if(o.crit && a.staggerT<=0) {
      a.hitT=.64;a.staggerT=.64;
      // A critical hit interrupts the wind-up, not a blow that already landed.
      if(e.state==='attack'&&!a.struck)a.elapsed=0;
    } else if(e.state==='walk'&&a.hitT<=0&&a.blockT<=0) a.blockT=.56;
    return d-absorbed;
  }

  // Play the shield action over its two-foot stance. Only the legs between
  // the belt and the boots come from the planted cell (12). The head, arms,
  // shield and spear come from each actual guard and drive pose. Render the
  // same joints on the dirt and shield damage layers so they cannot drift.
  amazonStanceAtlas(source) {
    const tm=this.textures, key='gw-plant:'+source;
    if(!tm.getFrame)return source;
    if(tm.exists(key))return key;
    if(this.noWallStance?.has(source))return source;
    const base=tm.getFrame(source,12);
    if(!base?.source?.image||!tm.createCanvas)return source;
    const fw=base.gwCut?.sw??base.cutWidth,fh=base.gwCut?.sh??base.cutHeight;
    if(fw>400||fh>400)return source;
    // Register the moving torso at the belt. Shaft boundary keeps the bottom
    // of the spear visible as the shield comes forward.
    const joints=[
      [14,170,163,115,-.065],[15,170,160,115,-.09],[16,174,162,115,-.06],
      [17,169,157,122,.035],[18,166,162,130,.18],[19,178,164,126,.12],
      [20,172,155,121,.055],[21,175,154,118,.018],[22,178,153,115,0],
      [36,168,159,127,0],[37,168,159,127,0],[38,168,159,127,0],
      [39,168,159,127,0],[40,168,159,127,0],[41,168,159,127,0],[42,168,159,127,0]
    ];
    try{
      const tex=tm.createCanvas(key,4*fw,4*fh),c=tex.getContext();
      const draw=f=>c.drawImage(f.source.image,f.cutX,f.cutY,f.gwCut?.w??f.cutWidth,f.gwCut?.h??f.cutHeight,0,0,320,320);
      for(let i=0;i<joints.length;i++){
        const [n,bx,by,spear,lean]=joints[i],f=tm.getFrame(source,n);
        const x=i%4*fw,y=Math.floor(i/4)*fh;
        c.save();c.translate(x,y);c.scale(fw/320,fh/320);
        c.beginPath();c.rect(0,0,320,320);c.clip();
        c.save();c.beginPath();c.rect(119,146,96,170);c.clip();draw(base);c.restore();
        c.translate(176,152);c.rotate(lean);c.translate(-bx,-by);
        const left=n>=36?99:12;
        const top=n===17||n===22?23:13;
        c.beginPath();c.moveTo(left,top);c.lineTo(310,top);c.lineTo(320,238);
        c.lineTo(bx+44,217);c.lineTo(bx+30,by+12);
        c.lineTo(bx+16,by+5);c.lineTo(bx,by+21);c.lineTo(bx-19,by+5);
        c.lineTo(bx-35,by+16);c.lineTo(spear,by+20);c.lineTo(spear,271);
        c.lineTo(left,271);c.closePath();c.clip();draw(f);
        c.restore();tex.add(n,0,x,y,fw,fh);
      }
      tex.refresh();
      battleTextures.get(tm)?.add(key);
      return key;
    }catch(error){
      if(tm.exists(key))tm.remove(key);
      // On a failed allocation keep the original painted sequence available.
      (this.noWallStance??=new Set()).add(source);
      return source;
    }
  }

  amazonWallFrame(e) {
    const A=e.anim,a=e.amazon,bare=a.hp<=0;
    if(e.state!=='attack'){
      const ground=this.amazonGround(e);
      const progress=clamp((e.y-ground)/Math.max(1,e.stopY-ground),0,1);
      return bare?A.exposedAttack[progress<.6?0:1]:A.block[Math.min(3,Math.floor(progress*4))];
    }
    const p=a.elapsed/this.amazonAttackDuration(e);
    if(!bare&&a.attackKind==='bash'){
      // Plant, raise the guard, pull the shield back, then drive it forward.
      // The walking leg cycle never runs during a bash. Keep the contact
      // pose for a tenth of a second before recovering behind the shield.
      if(p<.33)return A.block[p<.095?3:p<.19?4:p<.26?5:6];
      if(p<.50)return A.bash[2+Math.min(3,Math.floor((p-.33)*4/.17))];
      if(p<.76)return A.bash[p<.58?6:p<.63?7:p<.69?8:p<.73?9:10];
      return A.block[p<.81?0:p<.875?1:p<.945?2:3];
    }
    // Hold the aim, drive the spear into the blow and give the recoil time.
    const attack=bare?A.exposedAttack:A.thrust;
    const i=p<.12?0:p<.22?1:p<.30?2:p<.39?3:p<.45?4:p<.5?5:
      p<.57?6:p<.65?7:p<.73?8:p<.81?9:p<.90?10:11;
    return attack[i];
  }

  animateAmazon(e,slow,dt) {
    const A=e.anim,a=e.amazon,tick=dt*slow;let f;
    const frame=(seq,p)=>seq[Math.max(0,Math.min(seq.length-1,Math.floor(p*seq.length)))];
    const original=a.hp<=0?A.exposedWalk:A.walk;
    const seq=(a.hp<=0?A.smoothExposedWalk:A.smoothWalk)||original;
    // Live simulation supplies actual world distance. Standalone pose preview calls
    // can omit it and retain the normal nominal 30/36 fps inspection speed.
    const travel=a.walkDistance;delete a.walkDistance;
    const ground=this.amazonGround(e);
    a.planted=e.state==='attack'||(e.state==='walk'&&e.y>=this.wallTop-6/(this.fieldZoom||1));
    const moving=!a.planted&&(e.state==='walk'||e.state==='flee'||e.state==='retreat');
    if(moving) {
      const rate=a.hp<=0?12:10;
      const spacing=e.def.speed*(a.hp<=0?1.22:1)/rate;
      const advance=Number.isFinite(travel)?Math.max(0,travel)/spacing:tick*rate;
      e.walkPh=((e.walkPh||0)+advance)%original.length;
    }
    if(a.breakT>0) f=frame(A.break,1-a.breakT/.8);
    else if(a.hp>0&&a.hitT>0&&(e.state==='walk'||a.staggerT>0)) f=frame(A.hit,1-a.hitT/.64);
    else if(a.planted) f=this.amazonWallFrame(e);
    else if(a.hp>0&&a.blockT>0) f=frame(A.block,1-a.blockT/.56);
    else f=seq[Math.floor((e.walkPh||0)*seq.length/original.length)%seq.length];

    const kick=!a.planted&&a.hp<=0&&a.breakT<=0?Math.min(1,e.kick||0):0;
    e.kick=Math.max(0,(e.kick||0)-dt*8);
    const s=e.s,source=s.gwWallSource||s.texture.key;
    const brace=a.planted&&((f>=14&&f<=22)||(f>=36&&f<=42));
    const key=brace?this.amazonStanceAtlas(source):source;
    s.gwWallSource=key===source?null:source;
    if(s.texture.key!==key)s.setTexture(key,f).setOrigin(A.ox,A.oy);
    else if(Number(s.frame.name)!==f)s.setFrame(f);
    // The illustrations themselves carry the weight transfer. Do not add a
    // second vertical lift, scale pulse, or rotation to an ordinary walking step.
    // Keep the existing brief exposed hit reaction separate from locomotion.
    e.s.setPosition(e.x,ground-kick*5).setRotation(kick*.025*(e.hitDir||1)).setScale(1,1);
  }

  playAmazonDefeat(e) {
    // The first six collapse poses have an attached shield. After the shield
    // is destroyed, bridge from the exposed pose to two shield-free final poses.
    const s=e.s,A=e.anim,exposed=e.amazon.hp<=0,seq=A.defeat,feet=this.amazonGround(e);
    if(s.gwWallSource){s.setTexture(s.gwWallSource,seq[0]).setOrigin(A.ox,A.oy);s.gwWallSource=null;}
    s.clearTint().setPosition(e.x,feet).setRotation(0).setScale(1,1).setFrame(exposed?(e.amazon.planted?A.exposedAttack[0]:A.exposedWalk[0]):seq[0]);
    this.battleTween({from:0,to:1,duration:exposed?720:880,ease:'Linear',onUpdate:tw=>{
      const p=tw.getValue();
      if(exposed) {
        if(p<.38) s.setRotation(p*.13).setPosition(e.x,feet).setScale(1,1-.32*p/.38);
        else s.setRotation(0).setScale(1,1).setFrame(A.exposedDefeat[p<.63?0:1]);
      } else s.setFrame(seq[Math.min(seq.length-1,Math.floor(p*seq.length))]);
      if(p>.72)s.setAlpha(Math.max(0,1-(p-.72)/.28));
    },onComplete:()=>s.destroy()},true,true);
  }

  // Wind-up uses five poses; release launches the real charm projectile on pose six.
  // The final two poses reform the gown before the idle cycle resumes.
  animateAllure(e, slow, dt) {
    const A=e.anim, tick=dt*slow;
    let f;
    if (e.state==='shoot' && (e.allureReleaseT||0)>0) {
      const elapsed=.48-e.allureReleaseT;
      f=A.allure[elapsed<.16?5:elapsed<.32?6:7];
    } else if (e.state==='shoot' && e.atkT<=.9) {
      f=A.allure[Math.min(4,Math.max(0,Math.floor((.9-e.atkT)/.18)))];
    } else if ((e.allureHitT||0)>0) {
      f=A.hit[Math.min(A.hit.length-1,Math.max(0,Math.floor((.48-e.allureHitT)/.48*A.hit.length)))];
    } else {
      const seq=e.state==='shoot'?A.idle:A.walk;
      if (e.state!=='shoot' && A.walkByDistance) {
        // One walk cycle per second of travel at her normal speed (about 12 fps); slower when slowed.
        const moved=Math.hypot(e.x-(e.lastAllureX??e.x),e.y-(e.lastAllureY??e.y));
        e.walkPh=(e.walkPh||0)+moved*seq.length/Math.max(1,e.def.speed*this.fieldScale);
      } else e.walkPh=(e.walkPh||0)+tick*(e.state==='shoot'?5:A.fps);
      f=seq[Math.floor(e.walkPh)%seq.length];
    }
    e.lastAllureX=e.x; e.lastAllureY=e.y;
    e.allureReleaseT=Math.max(0,(e.allureReleaseT||0)-tick);
    e.allureHitT=Math.max(0,(e.allureHitT||0)-tick);
    e.kick=Math.max(0,e.kick-dt*8);
    if (Number(e.s.frame.name)!==f)e.s.setFrame(f);
    e.s.setPosition(e.x,e.y).setRotation(0).setScale(1,1);
  }

  playAllureDefeat(e) {
    const s=e.s, seq=e.anim.defeat;
    s.setPosition(e.x,e.y).setRotation(0).setScale(1,1).clearTint().setFrame(seq[0]);
    this.battleTween({from:0,to:1,duration:850,ease:'Linear',onUpdate:tw=>{
      const p=tw.getValue();
      s.setFrame(seq[Math.min(seq.length-1,Math.floor(p*seq.length))]);
      if(p>.78)s.setAlpha(Math.max(0,1-(p-.78)/.22));
    },onComplete:()=>s.destroy()},true,true);
  }

  animateRogueBattlement(e, A, slow, dt) {
    let tex = animTex(A), frame = A.walk[0], ox = A.ox, oy = A.oy;
    const dir = e.state === 'dagger' ? (e.daggerDir || 1) : (e.wallDir || 1);
    if (e.state === 'climb' && A.climbUrl && this.textures.exists(runnerExtraTex(A,'climb'))) {
      tex = runnerExtraTex(A, 'climb'); ox = A.climbOx ?? 0.5; oy = A.climbOy ?? A.oy;
      const seq = A.climb || [0];
      frame = seq[Math.min(seq.length - 1, Math.floor(Math.min(.999, e.climbProgress || 0) * seq.length))];
    } else if (e.state === 'dagger' && A.wallUrl && this.textures.exists(runnerExtraTex(A,'wall'))) {
      tex = runnerExtraTex(A, 'wall'); ox = A.wallOx ?? 0.5; oy = A.wallOy ?? A.oy;
      const k = dir < 0 ? (A.wallAttackLeft || A.wallAttackRight) : (A.wallAttackRight || A.wallAttackLeft);
      const p = e.atkT;
      frame = p > .88 ? k[4] : p > .76 ? k[5] : p > .68 ? k[6] : p > .58 ? k[7] : p > .46 ? k[0] : p > .32 ? k[1] : p > .16 ? k[2] : k[3];
      e.wallDir = dir;
    } else if (e.state!=='climb' && e.state!=='dagger' && A.wallUrl && this.textures.exists(runnerExtraTex(A,'wall'))) {
      tex = runnerExtraTex(A, 'wall'); ox = A.wallOx ?? 0.5; oy = A.wallOy ?? A.oy;
      e.wallDir = dir || e.wallDir || 1;
      const seq = (e.wallDir || 1) < 0 ? (A.wallWalkLeft || A.wallWalkRight) : (A.wallWalkRight || A.wallWalkLeft);
      e.walkPh += e.paintedMotion ? (slow ? e.stepDistance||0 : 0)*seq.length/86 : dt * slow * (A.wallFps || A.fps || 10);
      frame = seq[Math.floor(e.walkPh) % seq.length];
    }
    if(tex===animTex(A)&&A.walk?.length){
      e.walkPh+=dt*slow*(A.fps||10);
      const fallback=e.state==='dagger'&&A.attack?.length?A.attack:A.walk;
      frame=fallback[Math.floor(e.walkPh)%fallback.length];
    }
    if (e.s.texture.key !== tex) e.s.setTexture(tex, frame).setOrigin(ox, oy);
    else if (Number(e.s.frame.name) !== frame) e.s.setFrame(frame);
    let dy = 0, sx = 1, sy = 1, rot = 0;
    if (!e.paintedMotion && e.kick > 0) {
      dy -= e.kick * 10; sx = 1 - e.kick * 0.045; sy = 1 + e.kick * 0.035; rot = e.kick * .04 * (e.hitDir || 1);
      e.kick = Math.max(0, e.kick - dt * 8);
    }
    if (e.state === 'climb' && tex!==animTex(A)) {
      // The supplied climb is drawn at 432 px standing height, compared
      // with 256 on the walkway. Keep the hands on the coping for cells
      // 0–3, then transfer contact to the leading boot and land at wall Y.
      // This only moves the paint. Combat still follows e.x/y and progress.
      const p=Math.max(0,Math.min(1,((e.climbProgress||0)-.46)/.39));
      const grip=e.climbStart??e.y,landing=this.heroBaseY??e.y;
      dy+=grip+(landing-grip)*p*p*(3-2*p)-e.y;
      sx*=256/432; sy*=256/432;
    }
    const reach = e.state === 'dagger' ? e.lunge * 8 * (e.daggerDir || e.wallDir || 1) : 0;
    e.s.setPosition(e.x + reach, e.y + dy).setRotation(rot).setScale(sx, sy);
  }

  // A defender is a live entity, not the castle's health pool. Keep the specific
  // target locked for a ranged projectile; it cannot magically hit someone else.
  defenderAlive(a) {
    return a===this.hero ? this.heroHp>0 : !!a && ((this.allies||[]).includes(a)||(this.royalGuards||[]).includes(a)) && a.hp>0 && !a.lured && !a.returning && !a.joining;
  }

  defenderSprite(a) { return a===this.hero ? this.hero : a.s; }

  chooseDefender(x, preferArchers=false, wallOnly=false) {
    const eligible=a=>this.defenderAlive(a)&&(!wallOnly||this.onWall(a));
    const allies=(this.allies||[]).filter(eligible);
    const guards=(this.royalGuards||[]).filter(eligible);
    const choices=preferArchers&&allies.length ? allies : [...allies,...guards,...(eligible(this.hero)?[this.hero]:[])];
    return choices.reduce((best,a)=>!best || Math.abs(this.defenderSprite(a).x-x)<Math.abs(this.defenderSprite(best).x-x) ? a : best,null);
  }

  defenderAim(a) {
    const s=this.defenderSprite(a);
    // While changing stance, keep the original defensive target point
    // independent of which painted bow/knife pose is currently displayed.
    const height=a.defense&&a.anim?.defenseFh||s.displayHeight;
    return {x:s.x,y:s.y-height*.54};
  }

  // Wear is battle-local and purely cosmetic. The real frame, hitbox and stats never change.
  rememberBattleWear(actor,sprite) {
    if(!this.wearActors || !sprite?.scene || this.wearActors.has(sprite))return;
    if(actor===this.hero)loadRulerMarks(this);
    this.wearActors.set(sprite,{actor,wear:null,shield:null});
  }

  repairDefenderWear(full=false) {
    for(const a of [this.hero,...(this.allies||[]),...(this.royalGuards||[])]){
      if(!a||(a===this.hero?this.heroHp:a.hp)<=0)continue;
      a.battleWear=full?0:repairWear(a.battleWear);
    }
  }

  setLabWearPreview(value) {
    if(!this.sandbox||this.over)return false;
    this.labWearPreview=value===null?null:[0,1,2].includes(value)?value:null;
    this.updateBattleWearArt();return true;
  }

  battleWearLevels(actor) {
    if(this.sandbox&&this.labWearPreview!=null)return {wear:this.labWearPreview,shield:actor.amazon?.hp>0?this.labWearPreview:0};
    return {
      wear:Math.max(wearLevel(actor.battleWear),actor.warlord?.phase===3?2:actor.warlord?.phase===2?1:0),
      shield:actor.amazon?shieldWearLevel(actor.amazon.hp,actor.amazon.maxHp):0
    };
  }

  // Static legacy character fallback: use the actual texture, mask scratches to
  // opaque non-skin material, and cache one small texture per original frame.
  staticWearTexture(s) {
    const f=s.frame,src=f?.source?.image;
    if(!src||!f.cutWidth||!f.cutHeight||String(f.name)!=='__BASE'||!this.textures.createCanvas)return null;
    const key='gw-wear:static:'+s.texture.key;
    if(this.textures.exists(key))return key;
    const w=Math.max(1,Math.round(f.cutWidth*.5)),h=Math.max(1,Math.round(f.cutHeight*.5));
    try{
      const tex=this.textures.createCanvas(key,w,h);if(!tex)return null;
      const ctx=tex.getContext();ctx.drawImage(src,f.cutX,f.cutY,f.cutWidth,f.cutHeight,0,0,w,h);
      const base=ctx.getImageData(0,0,w,h).data;ctx.clearRect(0,0,w,h);
      for(let j=0;j<18;j++){
        const x=w*(.30+((j*43)%101)/101*.36),y=h*(.46+((j*37)%103)/103*.44),dx=w*.07,dy=h*.025;
        ctx.lineWidth=Math.max(1,h*.012);ctx.strokeStyle='rgba(42,32,24,.86)';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+dx*.5,y-dy*.7);ctx.lineTo(x+dx,y-dy);ctx.stroke();
        ctx.lineWidth=1;ctx.strokeStyle='rgba(225,204,163,.7)';ctx.beginPath();ctx.moveTo(x,y+1);ctx.lineTo(x+dx,y-dy+1);ctx.stroke();
      }
      const img=ctx.getImageData(0,0,w,h),p=img.data;
      for(let i=0;i<p.length;i+=4){const r=base[i],g=base[i+1],b=base[i+2];const skin=r>117&&r-g>13&&g-b>8&&r-b>31&&g>65;if(base[i+3]<210||skin)p[i+3]=0;}
      ctx.putImageData(img,0,0);tex.refresh();return key;
    }catch(err){this.textures.remove(key);return null;}
  }

  syncBattleWearLayer(record,slot,key,frame,level,s) {
    let layer=record[slot];
    if(!level||!key||!this.textures.exists(key)){
      if(layer)layer.setVisible(false);
      return;
    }
    if(s.gwWallSource)key=this.amazonStanceAtlas(key);
    if(!layer){layer=this.add.image(s.x,s.y,key,frame);record[slot]=layer;}
    else if(layer.texture.key!==key||String(layer.frame.name)!==String(frame))layer.setTexture(key,frame);
    // Match actual drawn transform; never animate an independent body or shield.
    if(s.gwRippedPanel&&layer.mask!==s.gwRippedPanel.mask)layer.setMask(s.gwRippedPanel.mask);
    layer.gwBossPaint=s.gwBossPaint;
    const depth=s.depth+(slot==='shield'?.000002:.000001);
    if(layer.depth!==depth)layer.setDepth(depth);
    layer.setPosition(s.x,s.y).setOrigin(s.originX,s.originY).setRotation(s.rotation)
      .setScale(s.scaleX*s.width/layer.width,s.scaleY*s.height/layer.height)
      .setFlip(s.flipX,s.flipY).setAlpha(s.alpha*(slot==='shield'?(level===2?1:.85):(level===2?1:.53))).setVisible(s.visible);
    if(s.isTinted)layer.setTint(s.tintTopLeft,s.tintTopRight,s.tintBottomLeft,s.tintBottomRight);
    else layer.clearTint();
  }

  updateBattleWearArt() {
    if(!this.wearActors)return;
    if(this.sandbox&&this.labWearPreview!=null){
      for(const a of [this.hero,...(this.allies||[]),...(this.royalGuards||[])])if(a)this.rememberBattleWear(a,this.defenderSprite(a));
      for(const e of this.enemies||[])if(!e.dead)this.rememberBattleWear(e,e.s);
    }
    // Retain layers through defeat/flee tweens, then release them with the source sprite.
    for(const [s,record] of this.wearActors){
      if(!s.scene){record.wear?.destroy();record.shield?.destroy();this.wearActors.delete(s);continue;}
      if(s.gwFallRig){
        record.wear?.setVisible(false);record.shield?.setVisible(false);
        continue;
      }
      const levels=this.battleWearLevels(record.actor),key=s.gwWallSource||s.texture?.key,spec=BATTLE_WEAR_ASSETS[key];
      if (record.actor.rig) {record.actor.rig.setWear(levels.wear);continue;}
      if(!levels.wear&&!levels.shield&&!record.wear&&!record.shield)continue;
      const f=s.frame?.name;
      const overlay=spec?'gw-wear:'+key:levels.wear?this.staticWearTexture(s):null;
      this.syncBattleWearLayer(record,'wear',overlay,spec?f:'__BASE',levels.wear,s);
      this.syncBattleWearLayer(record,'shield',spec?.shield?(levels.shield===1&&spec.shieldLight?'gw-shield-light:':'gw-shield:')+key:null,f,levels.shield,s);
    }
  }

  // Cosmetic reactions never alter simulation coordinates, movement or attack cooldowns.
  // The painted archer/guard melee sequences still own their existing reaction timing.
  startDefenderHitArt(a, before, hp, options, block) {
    const s=this.defenderSprite(a),old=a.hitArt;
    const source=Number.isFinite(options.sourceX)?options.sourceX:s.x;
    const away=Math.sign(s.x-source)||((s.x||0)<W/2?-1:1);
    a.hitArt={elapsed:0,before:Math.max(before,old?this.defenderTrailHp(a,before):before),hp,
      away,block,kind:options.kind||(options.melee?'dagger':'hit'),flashed:!!old?.flashed};
  }

  defenderTrailHp(a,hp) {
    const r=a?.hitArt;if(!r)return hp;
    const p=Math.max(0,Math.min(1,(r.elapsed-.12)/.50));
    return Math.max(hp,r.before+(hp-r.before)*p);
  }

  clearDefenderHitLean() {
    for(const a of [this.hero,...(this.allies||[]),...(this.royalGuards||[])]){
      if(!a?.hitLean)continue;
      const s=this.defenderSprite(a);s.setRotation?.((s.rotation||0)-a.hitLean);a.hitLean=0;
    }
  }

  restoreDefenderTint(a) {
    const s=this.defenderSprite(a);
    if(a===this.hero){
      if(this.heroCharmT>0)s.setTint?.(0xff9ccf);
      else if(this.heroChillT>0)s.setTint?.(0x9fe8ff);
      else s.clearTint?.();
    }else if((this.allies||[]).includes(a)){
      if(s.clearTint&&s.setTint)this.tintAlly(a);
    }else s.clearTint?.();
  }

  updateDefenderHitArt(dt) {
    for(const a of [this.hero,...(this.allies||[]),...(this.royalGuards||[])]){
      if(!a?.hitArt||!this.defenderAlive(a))continue;
      const r=a.hitArt,s=this.defenderSprite(a);r.elapsed=Math.min(.62,r.elapsed+Math.max(0,dt));
      const status=a===this.hero?this.heroCharmT>0||this.heroChillT>0:a.asleep||a.frozenT>0||a.charmT>0||a.defectT>0;
      if(r.elapsed<.10&&!status){s.setTint?.(r.block?0xffe3a1:0xffb3a1);r.flashed=true;}
      else if(r.flashed){this.restoreDefenderTint(a);r.flashed=false;}
      // Rapid ease-out and damped recovery: rotate around the planted feet, never hop.
      // Existing drawn melee recoil is already expressive; only add a small accent there.
      const p=Math.min(1,r.elapsed/.34),envelope=p<.18?p/.18:(1-p)/.82;
      const strength=r.block?.055:a.defense||a.reactionT>0?.055:.16;
      a.hitLean=r.away*strength*envelope*envelope;
      s.setRotation?.((s.rotation||0)+a.hitLean);
      if(r.elapsed>=.62){a.hitArt=null;a.hitLean=0;}
    }
  }

  // A defeated unit stops participating immediately. Its visual is allowed to finish
  // even when a lethal ruler hit freezes combat; ordinary pauses freeze the visual too.
  queueDefenderFall(a, kind) {
    const s=this.defenderSprite(a);
    if(!s||a.fallQueued)return;
    a.fallQueued=true;
    const dir=a.hitArt?.away||((s.x||0)<W/2?-1:1);
    a.hitArt=null;a.hitLean=0;
    this.defenderFalls||=[];
    this.defenderFalls.push({s,kind,dir,elapsed:0,duration:kind==='guard'?1.05:.88,
      rotation:s.rotation||0,sx:s.scaleX??1,sy:s.scaleY??1,alpha:s.alpha??1,
      frames:kind==='guard'?a.anim?.defeat:null});
  }

  updateDefenderFalls(dt) {
    if(!this.defenderFalls?.length)return;
    for(const f of this.defenderFalls){
      f.elapsed+=Math.max(0,dt);const p=Math.min(1,f.elapsed/f.duration),s=f.s;
      if(f.frames?.length){s.setFrame?.(f.frames[Math.min(f.frames.length-1,Math.floor(p*f.frames.length))]);s.setRotation?.(0);}
      else if(!this.reducedEffects) {
        // Ease the last combat pose into its fall. Reduced effects use tint and fade.
        const q=Math.min(1,p/.78),ease=q*q*(3-2*q);
        s.setRotation?.(f.rotation*(1-ease)+f.dir*1.13*ease);
        s.setScale?.(f.sx*(1-.12*ease),f.sy*(1-.20*ease));
      }
      if(f.kind!=='ruler')s.setAlpha?.(f.alpha*Math.max(0,1-Math.max(0,p-.78)/.22));
      else s.setAlpha?.(f.alpha*(1-.15*p));
      if(p>=1&&f.kind!=='ruler')s.destroy?.();
    }
    this.defenderFalls=this.defenderFalls.filter(f=>f.elapsed<f.duration);
  }

  hurtDefender(a, amount, options={}) {
    if(this.over||this.paused||(this.sandbox && this.labConfig.invincible)||!this.defenderAlive(a))return false;
    const isHero=a===this.hero, old=isHero?this.heroHp:a.hp;
    const royal=(this.royalGuards||[]).includes(a);
    const block=royal && options.melee && a.mode!=='attack';
    const gear=this.equipmentBuffs?.[isHero?'ruler':royal?'guard':'archer'];
    const hp=Math.max(0,old-Math.max(1,Math.round(amount*(1-(gear?.resist??0))*(block?(100-this.guardBlockPercent())/100:1))));
    const at=this.defenderAim(a);
    if(isHero&&this.legacy)this.legacy.rulerDamage+=old-hp;
    if(isHero&&hp<=0)this.finalSource=options.sourceType||({sweep:'boss',dagger:'runner',arrow:'archer',steam:'maiden',splash:'wench'})[options.kind];
    if(isHero&&hp<=0)this.finalHit=({sweep:'Warlord sweep',field:'Field contact during collection',dagger:'Rogue dagger',arrow:'Huntress bolt',steam:'Bathhouse steam',splash:'Tavern mug',drain:options.sourceType==='vampire'?'Vampire Countess drain':'Succubus drain'})[options.kind]||'Enemy strike';
    if(isHero)this.heroHp=hp;else {a.hp=hp; if(a.defense) a.defense.recoil=.40;}
    if(royal){a.reactionT=.32;a.reaction=block?'block':'hit';if(block)this.toast('Blocked!','#f5d89b',a.x,a.s.y-235,27);}
    a.battleWear=wearAfterHit(a.battleWear,old-hp,isHero?this.heroMaxHp:a.maxHp);
    this.rememberBattleWear(a, this.defenderSprite(a));
    this.startDefenderHitArt(a,old,hp,options,block);
    if(block){this.fxBurst(this.fxSpark,8,at.x,at.y);this.addImpact(at.x,at.y,0xffd384,70);}
    else {this.fxBurst(this.fxPuff,4,at.x,at.y);this.addImpact(at.x,at.y,0xff8b78,options.kind==='sweep'?72:48);}
    this.dmgNumber(at.x,at.y-65,-(old-hp),false,true);
    Sfx.play(block?'shield':options.melee&&options.kind!=='sweep'?'dagger':'hit');
    if(isHero) {this.combatShake(85,.0025);buzz('light');if(hp<=0){this.queueDefenderFall(a,'ruler');this.defeatReason='ruler';this.defeat();}}
    else if(hp<=0){if(royal)this.removeRoyalGuard(a);else this.removeAlly(a,'Archer defeated!',true);}
    return true;
  }

  recoverDefenders() {
    // Modest between-wave healing; fallen archers are not resurrected.
    if(this.heroHp>0)this.heroHp=Math.min(this.heroMaxHp,this.heroHp+15+(this.equipmentBuffs?.ruler.heal??0));
    for(const a of [...(this.allies||[]),...(this.royalGuards||[])])if(a.hp>0)a.hp=Math.min(a.maxHp,a.hp+12+(this.equipmentBuffs?.[(this.royalGuards||[]).includes(a)?'guard':'archer']?.heal??0));
    this.repairDefenderWear();
  }

  onBattlement(e) {return e.state==='infiltrate'||e.state==='dagger';}

  updateInfiltrator(e,dt,slow) {
    if(e.state==='climb') {
      e.climbProgress=Math.min(1,e.climbProgress+dt*slow/1.25);
      const p=e.climbProgress, ease=p*p*(3-2*p);
      e.y=e.climbStart+(this.heroBaseY-e.climbStart)*ease;
      if(p>=1){
        e.state='infiltrate';e.defenderTarget=null;e.atkT=.55;
        // Begin on a planted wall frame, facing the approach to the
        // nearest defender instead of inheriting the field walk phase.
        const next=this.chooseDefender(e.x,true,true);
        e.wallDir=Math.sign((next?this.defenderSprite(next).x:W/2)-e.x)||1;
        e.walkPh=0;
        this.toast('Tap Rogue to target!','#ffc59a',e.x,this.heroBaseY-310/this.fieldZoom,34);
      }
      return;
    }
    // A guard may challenge only the infiltrator she is actually intercepting.
    const interceptor=(this.royalGuards||[]).find(g=>this.defenderAlive(g)&&g.target===e&&Math.abs(g.x-e.x)<=165);
    if(interceptor && e.defenderTarget!==interceptor){e.defenderTarget=interceptor;e.state='infiltrate';e.atkT=.55;}
    if(!this.defenderAlive(e.defenderTarget)||!this.onWall(e.defenderTarget)) {
      e.defenderTarget=this.chooseDefender(e.x,true,true);
      e.state='infiltrate'; e.atkT=.55;
    }
    const target=e.defenderTarget;
    if(!target){
      // Wait in a planted wall pose until a defender is actually available.
      e.walkPh=0;e.driftX=e.x;e.y=this.heroBaseY;
      return;
    }
    const tx=this.defenderSprite(target).x,dx=tx-e.x;
    const gap=112, maxReach=140;
    if(e.state==='infiltrate') {
      // Stand beside the defender, not inside her sprite. Pick the available side near edges.
      let dir=Math.sign(dx)||e.daggerDir||1;
      if(tx-dir*gap<70 || tx-dir*gap>W-70) dir=-dir;
      const goal=Math.max(70,Math.min(W-70,tx-dir*gap));
      const delta=goal-e.x;
      const step=Math.sign(delta)*Math.min(Math.abs(delta),Math.max(125,e.speed*1.6)*slow*dt);
      e.x+=step;
      if(step) e.wallDir=Math.sign(step);
      if(Math.abs(goal-e.x)<=7) {e.state='dagger';e.atkT=.65;e.daggerDir=dir;e.wallDir=dir;}
    } else {
      const facing=e.daggerDir||1;
      // Preserve the facing through the swing; reposition if the defender crosses us.
      if(dx*facing<55) {e.state='infiltrate';e.atkT=.55;}
      else {
        e.atkT-=dt*slow;
        if(e.atkT<=0) {
          if(Math.abs(dx)<=maxReach && this.defenderAlive(target) && this.onWall(target)) {
            e.lunge=1;e.atkT+=1;
            if(this.hurtDefender(target,Math.min(12,e.dmg),{melee:true,sourceX:e.x,kind:'dagger'})) {
              const name=target===this.hero?(this.ruler==='king'?'King':'Queen'):(this.royalGuards||[]).includes(target)?'Guard':'Archer';
              this.toast(`Rogue hit ${name}!`,'#ff9b8c',tx,this.heroBaseY-285,32);
            }
          } else {e.state='infiltrate';e.atkT=.55;}
        }
      }
    }
    e.driftX=e.x;
    e.y=this.heroBaseY;
  }

  // Painted villains with a walk row and one 12-frame action row. Casters and wall fighters wind up
  // through the frames before the release, show the release on the frame the effect lands, then
  // settle back to standing (0.07 s a frame). Between actions they breathe on the standing frames.
  villainActionFrame(e, A, dt, slow, distance) {
    const act=A.act, R=A.release, step=A.step||.07, n=act.length;
    e.actAge=(e.actAge??9)+dt*slow;
    // The first release drawing already contains a flying mug. Hold it until
    // the independent projectile takes ownership, even under Frost and in HD.
    if(e.mugPending&&R!=null)return act[R];
    // The first two Witch cells own the projectile. Drive those cells from
    // the shot itself so chilling the caster cannot create a second shard.
    if(e.iceRelease){
      const cast=e.iceRelease;
      // Standalone pose previews advance actors without advancing missiles.
      cast.previewMs=cast.previewMs==null?0:cast.previewMs+dt*1000;
      if(cast.held&&cast.previewMs+1e-6<cast.until)return act[R+(cast.previewMs<cast.until/2?0:1)];
      e.iceRelease=null;
      e.actAge=Math.max(e.actAge,2*step);
    }
    if (e.actClip==='dodge' && e.actAge<.62) return act[Math.min(n-1,Math.floor(e.actAge/.62*n))];
    if (e.state==='flee' && A.kind==='steal') {
      // The grab lock already lasts .56 s. Fit all eight grab poses and
      // five unique pivot poses inside it, so movement starts back-facing.
      // Anchor this to grabT rather than the action clock, including slows.
      if(A.run&&A.turn?.length){
        if(e.grabT>0){
          const count=8+A.turn.length;
          const i=Math.min(count-1,Math.floor(count*Math.max(0,1-e.grabT/.56)));
          e.walkPh=1; // final pivot cell = first running cell
          return i<8?act[i]:A.turn[i-8];
        }
        e.walkPh=((e.walkPh||0)+distance*A.run.length/150)%A.run.length;
        return A.run[Math.floor(e.walkPh)];
      }
      // Older art can still fall back to its diagonal escape.
      if (e.actAge<.56) return act[Math.min(7,Math.floor(e.actAge/step))];
      if (!A.run) { e.walkPh=((e.walkPh||0)+distance*4/120)%4; return act[8+Math.floor(e.walkPh)]; }
      if (e.actAge<.66) return act[8];
      e.walkPh=((e.walkPh||0)+distance*A.run.length/150)%A.run.length;
      return A.run[Math.floor(e.walkPh)];
    }
    if (e.state==='flee' || e.state==='retreat') {
      const wl=A.walk.length; e.walkPh=(((e.walkPh||0)-distance*wl/A.stride)%wl+wl)%wl;   // backing away
      return A.walk[Math.floor(e.walkPh)];
    }
    if (e.state==='walk') {
      // Femme Fatale starts her kiss just before she reaches the wall, so it lands on arrival.
      if (A.kind==='kiss' && e.def.knockout && R!=null) {
        const eta=(e.stopY-e.y)/Math.max(1,e.speed*slow);
        if (eta<R*step && this.freeAllies().length) return act[Math.max(0,Math.min(R-1,Math.floor((1-eta/(R*step))*R)))];
      }
      e.walkPh=((e.walkPh||0)+distance*A.walk.length/A.stride)%A.walk.length;
      return A.walk[Math.floor(e.walkPh)];
    }
    if (e.state==='attack' && A.kind==='twirl') {
      return act[Math.min(11,Math.floor((1-Math.max(0,Math.min(1,e.atkT)))*12))];
    }
    if (e.state==='attack' || e.state==='shoot') {
      if (R!=null && e.actClip==='basic' && e.actAge<(n-R)*step) { e.idleOn=false; return act[R+Math.floor(e.actAge/step)]; }
      const holding=e.type==='temptress' && e.luring;
      if (R!=null && !holding && e.atkT<=R*step) { e.idleOn=false; return act[Math.max(0,Math.min(R-1,Math.floor((1-e.atkT/(R*step))*R)))]; }
      // Wall pose only when the wait is long enough to read; a short gap holds the end of the action.
      if (A.idle && (e.idleOn || R==null || holding || e.atkT-R*step>.25)) {
        if (!e.idleOn) { e.idleOn=true; e.idlePh=0; }
        e.idlePh=((e.idlePh||0)+dt*slow*(A.idleRate||8))%A.idle.length; return A.idle[Math.floor(e.idlePh)];
      }
      if (A.idle) return act[n-1];
      e.idlePh=((e.idlePh||0)+dt*slow*2.4)%4;
      return act[[0,11,10,11][Math.floor(e.idlePh)]];
    }
    return A.walk[0];
  }

  // Painted bosses: walk row plus clips a/b/c (12 frames), hit (8) and last stand (10).
  // Each attack or power winds up over the frames before its release, shows the release on the
  // update the effect happens, then plays out (0.07 s a frame). A hit reaction never interrupts.
  bossActionFrame(e, A, dt, slow, distance) {
    const C=A.bossClips, step=A.step||.07, tick=dt*(slow||1), type=e.type;
    e.hitCd=Math.max(0,(e.hitCd||0)-dt);
    if(type==='succubus' && e.swoopAge!=null && (e.airborne || e.pendingSignal!=='last'&&e.bossClip!=='last')){
      // The swoop has its own unscaled clock. Match pose to the exact tick when
      // arrows start or stop passing underneath, even when Frost is active.
      if(e.pendingSignal==='hit')e.hitQueued=1.2;
      e.pendingSignal=null;
      e.bossClip=null;
      return swoopFrame(e,A);
    }
    // Airborne fireballs painted into the barrage travel on the shot clock.
    // Frost still slows the attack timer, wind-up and remaining recovery.
    if (e.bossClip) e.bossAge+=type==='pirate'&&e.bossClip==='c'&&e.cannonStarts?dt:tick;
    e.sinceShot=(e.sinceShot??9)+tick;
    const next=[];
    const q=e.challenge;
    if(q&&!q.done&&q.clip)next.push([q.clip,q.left]);
    if (type==='vampire') { if (e.state==='attack') next.push([((e.bossHits||0)+1)%3===0?'b':'a',e.atkT]); next.push(['c',e.batT]); }
    else if (type==='pirate') { if (e.state==='shoot') next.push([e.hp<e.maxHp/2&&((e.shots||0)+1)%3===0?'c':'b',e.atkT]); }
    else if (type==='empress') { if (e.state==='attack') next.push(['a',e.atkT]); next.push(['b',e.novaT]); if (e.phase2) next.push(['c',e.maidT]); }
    else if (type==='usurper') { if (e.state==='shoot') next.push([((e.casts||0)+1)%2?'b':'a',e.atkT]); else if (e.state==='attack') next.push(['d',e.atkT]); }
    else if (type==='succubus') { if (e.state==='attack') next.push([((e.bossHits||0)+1)%3===0?'b':'a',e.atkT]); }
    let wind=null;
    for (const [name,t] of next) { const r=C[name].release; if (t!=null && t>=0 && t<=r*step && (!wind || t<wind[1])) wind=[name,t]; }
    const start=(name,fromRelease)=>{ e.bossClip=name; e.bossAge=0; e.bossFrom=fromRelease?C[name].release:0; };
    const sig=e.pendingSignal; e.pendingSignal=null;
    e.hitQueued=Math.max(0,(e.hitQueued||0)-tick);
    if (sig==='hit') e.hitQueued=1.2;                 // shown at the next gap, never over a wind-up
    else if (sig && e.bossClip!=='last') {
      if (sig==='last') start('last',false);
      else if (sig==='bats' || sig==='maidens') start('c',true);
      else if (sig==='nova') start('b',true);
      else if (sig==='kiss' || sig==='drain') start('b',true);
      else if (sig==='command') start('a',true);
      else if (sig==='guard' || sig==='swoop') start('c',false);
      else if (type==='usurper') start(e.charging?'d':'a',true);
      else if (type==='vampire') { e.bossHits=(e.bossHits||0)+1; start(e.bossHits%3===0?'b':'a',true); }
      else if (type==='pirate') { start(e.barrageNow?'c':'b',true); e.sinceShot=0; e.taunted=false; }
      else start('a',true);
    }
    // Usurper (Duo Sprites): she plants her feet when she stops to cast.
    if (C.plant) { if (e.state==='shoot' && e.prevBossState==='walk' && !e.bossClip) start('plant',false); e.prevBossState=e.state; }
    if (e.bossClip) {
      const clip=C[e.bossClip]; let i=e.bossFrom+Math.floor(e.bossAge/step);
      const h=clip.frames.length*3/8;                                  // Usurper holds her shield up
      if (e.bossClip==='c' && e.shieldUpT>0 && i>2*h-1) i=h+(i-h)%h;
      // Finish the approach drain before spending a queued hit reaction.
      // Regular wall strikes retain their earlier recovery windows.
      const tether=type==='vampire'&&e.state==='walk'&&e.bossClip==='b';
      const settling=e.bossClip==='hit' || (e.bossClip!=='last' && !tether && i>clip.release);
      if (i>=clip.frames.length && e.bossClip==='c' && C.step && !e.charging) { start('step',false); return C.step.frames[0]; }  // steps out of her guard
      if (i>=clip.frames.length || (wind && settling)) e.bossClip=null;
      else if (e.hitQueued>0 && !wind && settling && e.bossClip!=='hit') { e.hitQueued=0; start('hit',false); }
      else return clip.frames[i];
    }
    if (e.hitQueued>0 && !wind) { e.hitQueued=0; start('hit',false); }
    if (e.bossClip==='hit') return C.hit.frames[0];
    if (wind) { const [name,t]=wind, r=C[name].release; return C[name].frames[Math.max(0,Math.min(r-1,Math.floor((1-t/(r*step))*r)))]; }
    if (e.state==='walk' || e.state==='retreat' || e.state==='flee') {
      const steps=e.charging&&A.charge?A.charge:A.walk;      // the Usurper's last-phase charge
      e.walkPh=((e.walkPh||0)+distance*steps.length/A.stride)%steps.length;
      return steps[Math.floor(e.walkPh)];
    }
    // Pirate Queen: a saber flourish between shots when there is time for it.
    if (type==='pirate' && e.state==='shoot' && !e.taunted && e.sinceShot>1 && e.atkT>12*step+C.b.release*step+.2) {
      e.taunted=true; e.bossClip='a'; e.bossAge=0; e.bossFrom=0; return C.a.frames[0];
    }
    e.idlePh=((e.idlePh||0)+tick*2.4)%4;
    const lastA=C.a.frames[C.a.frames.length-1], lastB=C.b.frames[C.b.frames.length-1];
    return [C.a.frames[0],lastA,lastB,lastA][Math.floor(e.idlePh)];
  }

  // Crossbow Huntress: she holds aim, raises the crossbow over the last half-second,
  // then shows the release (shoot frame 6) and three settle frames, 0.08 s each.
  huntressFrame(e) {
    const frames=e.anim.shoot;
    const elapsed=e.shotCycle-e.atkT;
    if(e.shotCycle && elapsed>=0 && elapsed<.32) return frames[6+Math.floor(elapsed/.08)];
    const windup=e.shotCycle?0.5:0.35;
    const W=e.anim.wallIdle;   // between bolts she waits in her wall pose
    if(W && e.atkT>windup+.08 && (!e.shotCycle || elapsed>=.32)) return W[Math.floor((Number.isFinite(elapsed)?Math.max(0,elapsed-.32):this.t||0)*(e.anim.idleRate||10))%W.length];
    const pose=Math.floor(6*(1-e.atkT/windup));
    return frames[Math.max(0,Math.min(5,pose))];
  }

  guardHoldingPost(g){
    return g.mode==='hold'&&g.postX!=null&&this.defenderAlive(g)&&!(g.assistT>0)&&Math.abs(g.x-g.postX)<=2;
  }

  // A posted guard can intercept single-target shots on the walkway. Area damage
  // still requires moving out of the decal. No interception while fighting or away.
  tryGuardIntercept(target) {
    if(!this.defenderAlive(target)||!this.onWall(target))return false;
    const {x,y}=this.defenderAim(target);
    const guard=this.royalGuards?.find(g=>this.guardHoldingPost(g)&&
      !(g.reactionT>0||g.interceptT>1e-7)&&Math.abs(g.postX-x)<=160);
    if(!guard)return false;
    guard.interceptT=5;
    this.addImpact(x,y,0xffdd84,90);
    Sfx.play('shield');
    this.toast('Intercepted!', '#ffe1a1',x,y-82,30);
    return true;
  }

  // A moving crosshair with a tether means a locked missile, unlike a fixed oval.
  trackedFlight(sprite,target,sx,sy,duration,onHit,kiss=false,cast=null) {
    const mark=this.add.graphics().setDepth(48);
    const clean=()=>{if(cast)cast.held=false;sprite.destroy();mark.destroy();};
    const draw=p=>{
      const {x,y}=this.defenderAim(target);
      let turn=1;
      if(cast){
        const ms=p*duration;
        if(cast.held){
          if(cast.actor.dead||!cast.actor.s?.scene)cast.until=Math.min(cast.until,ms);
          else {
            cast.cell=ms<cast.until/2?0:1;
            const grip=this.paintedPoint(cast.actor.s,cast.cell?7:14,cast.cell?53:113);
            sx=grip.x;sy=grip.y;
          }
          cast.held=ms+1e-6<cast.until;
          sprite.setVisible(!cast.held);
        }
        // Keep the warning and the original arrival tick, including when
        // the caster dies or the target moves during the handoff.
        p=clamp((ms-cast.until)/Math.max(.001,duration-cast.until),0,1);
        const a=clamp((ms-cast.until)/90,0,1);turn=a*a*(3-2*a);
        if(cast.shard)sprite.setScale(1.16-.46*turn);
      }
      const px=sx+(x-sx)*p+(kiss?40*Math.sin(p*Math.PI*3):0),py=sy+(y-sy)*p;
      sprite.setPosition(px,py);
      if(kiss)sprite.setScale(.6+.5*Math.sin(Math.PI*p));
      else if(cast)sprite.setRotation(Math.PI+turn*Math.atan2(sx-x,(y-sy)*(this.fieldZoom||1)));
      else sprite.setRotation(Math.atan2(y-sy,x-sx)+Math.PI/2);
      mark.clear();
      for(const [width,color] of [[8,0x251227],[4,0xffccf2]]){
        mark.lineStyle(width,color,.85).lineBetween(px,py,x,y).strokeCircle(x,y,40);
        for(const d of [-1,1]){
          mark.lineBetween(x+d*25,y,x+d*55,y);
          mark.lineBetween(x,y+d*25,x,y+d*55);
        }
      }
    };
    if(!this.defenderAlive(target)){clean();return;}
    draw(0);
    return this.battleTween({from:0,to:1,duration,ease:kiss?'Sine.inOut':'Linear',
      onUpdate:tw=>{if(!this.defenderAlive(target))tw.stop();else draw(tw.getValue());},
      onStop:clean,onComplete:()=>{
        clean();
        if(!this.defenderAlive(target)||this.tryGuardIntercept(target))return;
        const {x,y}=this.defenderAim(target);
        onHit(x,y);
      }},true,true);
  }

  // The bolt flies straight down her lane to a marked spot in front of the wall and hits
  // whichever defender is standing there, so the ruler can step out of the lane.
  fireHuntressBolt(e) {
    const x=e.x, top=e.y-(e.anim?.bow?.[1]??98);
    const landing=this.heroBaseY-140;
    if(landing<=top)return;
    const origin=e.y-(e.anim?.bow?.[1]??98)/(this.fieldZoom||1);
    const bolt=this.add.image(x,origin,'gw-huntress-bolt').setDepth(44);
    const mark=this.add.ellipse(x,landing,104,48,0xc64c38,.16).setStrokeStyle(3,0xffa789,.85).setDepth(48);
    const cleanup=()=>{bolt.destroy();mark.destroy();};
    Sfx.play('shoot',{gain:.8,rate:.92});
    this.battleTween({
      targets:bolt,y:landing,duration:Math.max(550,(landing-top)/.85),
      onStop:cleanup,
      onComplete:()=>{
        cleanup();
        if(this.over)return;
        let target=null, nearest=Infinity;
        for(const actor of [this.hero,...(this.allies||[]),...(this.royalGuards||[])]) {
          if(!this.defenderAlive(actor)||!this.onWall(actor))continue;
          const pos=this.defenderAim(actor), distance=Math.abs(pos.x-x);
          if(distance<=52 && distance<nearest && Math.abs(pos.y-landing)<=90) { target=actor; nearest=distance; }
        }
        if(target&&!this.tryGuardIntercept(target))this.hurtDefender(target,Math.min(16,e.dmg),{sourceX:x,kind:'arrow'});
        else this.fxBurst(this.fxPuff,2,x,landing);
      }
    },false,true);
  }

  enemyShoot(e) {
    if(e.type==='archer')return this.fireHuntressBolt(e);
    // Other shooters aim at the nearest defender's current position. A visible landing
    // marker and travel time make the attack avoidable by moving the ruler.
    const target=this.chooseDefender(e.x);
    if(!target)return;
    const {x:tx,y:ty}=this.defenderAim(target);
    const bow=e.anim&&e.anim.bow;
    const sx=bow?e.x+bow[0]:e.x,sy=bow?e.y-bow[1]:e.y-70;
    const a=this.add.image(sx,sy,'enemy_arrow').setDepth(44).setTint(0xffb7a4).setRotation(Math.atan2(ty-sy,tx-sx)+Math.PI/2);
    const mark=this.add.ellipse(tx,ty,100,48,0xc64c38,.16).setStrokeStyle(3,0xffa789,.85).setDepth(48);
    e.lunge=.6;
    Sfx.play('shoot',{gain:.8,rate:.92});
    const dur=Math.max(550,Phaser.Math.Distance.Between(sx,sy,tx,ty)/.85);
    this.battleTween({targets:a,x:tx,y:ty,duration:dur,onComplete:()=>{
      a.destroy();mark.destroy();
      if(this.over||!this.defenderAlive(target))return;
      const pos=this.defenderAim(target);
      if(Math.abs(pos.x-tx)<=52&&Math.abs(pos.y-ty)<=90&&!this.tryGuardIntercept(target))this.hurtDefender(target,Math.min(16,e.dmg),{sourceX:sx,kind:'arrow',sourceType:e.type});
      else this.fxBurst(this.fxPuff,2,tx,ty);
    }},false,true);
  }

  // Seductress: a heart flies to an archer (or the king if none) and charms them.
  blowKiss(e, toRuler = false) {
    const free = toRuler ? [] : this.freeAllies().filter(a => !(a.charmT > 0));
    const ally = free.length ? this.combatChoice(free) : null;
    const tx = ally ? ally.x : this.hero.x, ty = (ally ? ally.s.y : this.hero.y) - 150;
    const allure=e.type==='seductress' && e.anim?.allure;
    if (allure) e.allureReleaseT=.48;
    const sx = e.x + (allure?100:20), sy = e.y - (allure?186:e.def.boss?400:175);
    const h = this.add.image(sx, sy, 'heart').setDepth(46).setScale(0.6);
    e.lunge = 0.5;
    Sfx.play('kiss');
    const dur = Phaser.Math.Distance.Between(sx, sy, tx, ty) / 0.7;
    this.trackedFlight(h,ally||this.hero,sx,sy,dur,(tx,ty)=>{
        const secs = charmSeconds(this.seduce)*this.charmResistance();
        this.fxBurst(this.fxHearts,6, tx, ty);
        if (ally && this.defenderAlive(ally)) { ally.charmT = Math.max(ally.charmT, secs); this.tintAlly(ally); this.toast('Charmed!', '#ff80ab', tx, ty - 60); }
        else if (!ally) { this.heroCharmT = Math.max(this.heroCharmT, secs); this.toast(`The ${this.ruler} is smitten!`, '#ff80ab', tx, ty - 80); }
        buzz('light');
    },true);
  }

  hurtWall(d, x, heavy, cause='Wall attack',contact=null) {
    if (this.over || this.paused || (this.sandbox && this.labConfig.invincible)) return 0;
    if(this.powerActive('castleShield')){if(!contact)this.addImpact?.(x,this.wallTop+20,0x9cbafa,72);Sfx.play('shield');return 0;}
    const removed=Math.min(this.wallHp,Math.max(0,d));
    if(this.legacy)this.legacy.wallDamage+=removed;
    const previousCondition=castleCondition(this.wallHp,this.wallMax);
    this.wallHp = Math.max(0,this.wallHp - removed);
    this.updateCastleSiege();
    Sfx.play('wall');
    this.fxBurst(this.fxDebris,heavy ? 10 : 3, contact?.wallX??x, contact?.wallY??(this.wallTop+20));
    if (heavy) { this.combatShake(180, 0.008); buzz('heavy'); }
    else if (d >= 12) { this.combatShake(90, 0.003); buzz('light'); }
    if(this.castleSiege&&castleCondition(this.wallHp,this.wallMax)>previousCondition){
      const condition=castleCondition(this.wallHp,this.wallMax);
      this.fxBurst(this.fxDebris,condition===4?32:12,W/2,this.wallTop+120);
      this.fxBurst(this.fxPuff,condition===4?18:5,W/2,this.wallTop+172);
      if(condition===3&&!this.over)this.toast?.('Castle critical!','#ffb398',W/2,this.wallTop-100,38);
    }
    if (this.wallHp <= 0) {
      this.finalHit=cause;
      const source=Object.keys(ENEMIES).find(type=>ENEMIES[type].name===cause);
      this.finalSource=source==='bat'?'vampire':source||({'Pirate cannonball':'pirate','Turned archer':'cupid'})[cause];
      this.wallHp=0;this.defeat();
    }
    return removed;
  }

  // Return actual HP and shield damage so feedback can distinguish misses.
  damage(e, amount, o = {}) {
    if (e.dead || this.over) return 0;
    if (e.airborne && !o.burn) return 0;          // the Succubus is out of reach mid-swoop
    let d = amount, shieldDamage=0;
    if (!o.burn && !o.blast) d = d - e.armor;
    if (o.crit) d *= o.arrow?(o.critMultiplier??(this.upgradeLevel('executioner')?2.75:2)):2;
    // A piercing shot, blast or volley may reach the boss again before
    // updateBossChallenge. Credit the completed objective before that hit.
    if(e.challenge&&!e.challenge.done&&!this.creditBossCounter(e))d*=.5;
    if (warlordExposed(e)) d *= 1.25;
    if(this.powerActive('mark')&&this.powerState.target===e)d*=1.30;
    if(o.burn){
      // Keep the fraction after modifiers, even when a ward starts or ends
      // midway through a burn. No minimum single-point damage per frame.
      const pending=(e.burnAcc||0)+d;
      d=Math.floor(pending+1e-8);e.burnAcc=Math.max(0,pending-d);
      if(!d)return 0;
      if(o.silent===undefined)o.silent=Math.random()>.35;
    }else d = Math.max(1, Math.round(d));
    const credited=this.legacy&&!e.usurperSummon;
    // The two formation evolutions get a boss role only after the counter window.
    if(e.def.boss&&e.challenge?.done&&!o.burn){
      if(o.source==='archer'&&(o.shot?.battalion??this.cardLv.battalion)){
        if(this.t>=(e.volleyReset||0)){e.volleyReset=this.t+1;e.volleyProcs=0;}
        if(e.volleyProcs<2){d+=Math.round(e.maxHp*.025);e.volleyProcs++;}
      }
      if(o.source==='catapult'&&o.heavyShell&&(o.shot?.siege??this.cardLv.siege))d+=Math.round(e.maxHp*.14);
    }
    if (e.shieldUpT > 0 && !o.burn) d = Math.max(1, Math.round(d * (1 - e.def.guard.cut)));   // Usurper's aegis
    // Orders counts direct ruler hits, including arrows caught by an Enchantress shield.
    if(e.challenge&&!e.challenge.done&&e.type==='usurper'&&o.arrow&&o.source==='ruler')e.challenge.hits++;
    if (e.shieldHp > 0 && !o.burn) {
      // A fully blocked critical still lands. Partial blocks reach the normal hit path.
      if(e.siren && o.crit && d<=e.shieldHp)this.interruptSiren(e);
      const ab = Math.min(e.shieldHp, d);
      e.shieldHp -= ab; d -= ab; shieldDamage+=ab;
      Sfx.play('shield',{gain:.8});
      if (d <= 0) { reactVillain(e,o,true); if(credited)legacyDamage(this.legacy,0,shieldDamage,o); if (!o.silent) this.dmgNumber(e.x, e.y - e.s.displayHeight * 0.85, 'Blocked', false, true); return shieldDamage; }
    }
    if(e.amazon) {
      const beforeShield=d; d=this.absorbAmazonShield(e,d,o); shieldDamage+=beforeShield-d;
      if(d<=0){if(credited)legacyDamage(this.legacy,0,shieldDamage,o);return shieldDamage;}
      if(!o.burn) {
        if(e.amazon.hp>0 && e.amazon.hitT<=0)e.amazon.hitT=.64;
        if(o.crit&&e.amazon.staggerT<=0&&e.amazon.breakT<=0)e.amazon.staggerT=.20;
      }
    }
    const hpDamage=Math.min(Math.max(0,e.hp),d);
    if(credited)legacyDamage(this.legacy,hpDamage,shieldDamage,o);
    e.battleWear=wearAfterHit(e.battleWear,hpDamage,e.maxHp);
    this.rememberBattleWear(e,e.s);
    e.hp -= d;
    if (e.hp > 0 && !e.torn && e.anim?.tornUrl && !e.def.command && e.hp <= e.maxHp / 2) this.tearCostume(e);
    reactVillain(e,o);
    if(e.warlord && e.hp>0) this.reactWarlord(e,o);
    if(e.siren && e.hp>0 && !o.burn) {
      if(!(o.crit && this.interruptSiren(e)) && !['prepare','sing','interrupted'].includes(e.siren.phase) && e.siren.hitT<=0)e.siren.hitT=.64;
    }
    if (!o.burn && e.anim?.allure) e.allureHitT=.48;
    if (!o.burn && e.anim?.bossClips && e.hp>0) {
      e.hitAcc=(e.hitAcc||0)+d;
      if ((e.hitCd||0)<=0 && ((o.crit && d>=e.maxHp*.02) || e.hitAcc>=e.maxHp*.06)) { e.hitAcc=0; e.hitCd=2.5; if(!e.pendingSignal) e.pendingSignal='hit'; }
    }
    if (!o.burn) e.kick = Math.min(1.4, e.kick + (e.def.boss ? 0.3 : o.crit || o.blast ? 1.15 : 0.65));
    if (!o.burn && !this.reducedEffects && e.flashCd <= 0) { e.flash = .12; e.flashCd = .2; }
    if (!o.silent) this.dmgNumber(e.x + Phaser.Math.Between(-24, 24), e.y - e.s.displayHeight * 0.85, d, o.crit, o.burn);
    if (!o.burn) Sfx.play(o.melee?(o.weapon==='sword'?'hit':'dagger'):o.crit?'crit':e.armor>0?'armour':'hit');
    if (e.hp <= 0) {
      const shatter=o.arrow&&!o.evolution&&(o.shot?.glacial??this.upgradeLevel('glacial'))&&e.slowT>0&&!this.onBattlement(e);
      this.killEnemy(e);
      if(shatter&&!this.over)this.glacialBurst(e,amount);
    }
    return hpDamage+shieldDamage;
  }

  killEnemy(e) {
    if (e.dead || this.over) return;
    e.dead = true;
    if(e.siren)this.refreshSongSlow();
    // The Usurper's fixed payout covers her whole retinue. Summons stay
    // dangerous even if she repeats a command, but never pay for stalling.
    if(e.usurperSummon){
      if(this.legacy)this.legacy.summonsDefeated=(this.legacy.summonsDefeated||0)+1;
    }else{
      this.kills++;
      if(this.legacy)legacyFoe(this.legacy,e.type,'kills');
      this.barrageCharge=chargeBarrage(this.barrageCharge??0,BARRAGE.perKill*(1+(this.equipmentBuffs?.ruler.charge??0)));
    }
    if (e.luring) this.releaseAlly(e.luring);
    if (e.stolen) { this.dropCoins(e.x, e.y, e.stolen, false); this.toast(`${e.stolen} gold dropped!`, '#ffe082', e.x, e.y - 160); }
    const x = e.x, y = e.y - e.def.hitY;
    this.fxBurst(this.fxPuff,e.def.boss ? 30 : 8, x, y);
    const s = e.s;
    const dir = Math.random() < 0.5 ? -1 : 1;
    if(e.drainStream)e.drainStream.setVisible(false);
    if(e.warlord && e.anim?.warlord) this.playWarlordDefeat(e);
    else if(e.amazon && e.anim?.defeat) this.playAmazonDefeat(e);
    else if((e.anim?.allure || e.anim?.siren) && e.anim.defeat) this.playAllureDefeat(e);
    else if(e.rig || e.paintedMotion) this.playVillainDefeat(e);
    else {
    s.setTint(0xffffff);
    this.tweens.add({
      targets: s, angle: dir * (e.def.boss ? 25 : 18), x: s.x + dir * (e.def.boss ? 20 : 24), y: s.y - 12,
      scaleX: s.scaleX * 0.94, scaleY: s.scaleY * 0.87, alpha: 0, duration: e.def.boss ? 650 : 260, ease: 'Quad.out',
      onComplete: () => s.destroy()
    });
    }
    Sfx.play('kill');
    if(e.usurperSummon)return;
    // Integer subdivision covers tenths (Tax Office), hundredths (Court),
    // and both half factors (Endless and Bounty), including all combinations.
    const units=4000;
    this.goldRemainder+=Math.round(e.def.gold*(e.bounty?1.5:1)*this.goldMult*(this.cardLv?.lgMidas?2:1)*units);
    const g=Math.floor(this.goldRemainder/units);
    this.goldRemainder%=units;
    if (g > 0) this.dropCoins(e.x, e.y, g, !!e.def.boss);
    // xp
    this.xp += e.def.xp;
    while (this.xp >= this.xpNeed) {
      this.xp -= this.xpNeed;
      this.level++;
      this.xpNeed = xpForLevel(this.level);
      if(!this.sandbox){
        this.pendingPicks++;this.rollFortune();
        const applied=this.spendQueuedPoint();
        if(this.hasStartedWave&&!applied){Sfx.play('levelup');buzz('light');this.toast?.('Upgrade ready!','#ffdc91',W/2,this.wallTop-120,36);}
      }
    }
    // The battle loop schedules upgrade picks at a natural break.
    if (e.def.boss) {
      if(e.challenge&&!e.challenge.done)this.finishBossChallenge(e,true);
      this.foeQueue=this.foeQueue.filter(t=>t!==e.type);
      if(this.foeNotice?.title===FOE_INFO[e.type].title){this.foeNotice=null;this.foeNoticeT=0;}
      this.hudBanner=null;this.bossAlertText='Boss defeated';this.bossAlertUntil=this.t+1.45;
      this.combatShake(500, 0.01);
      this.fxBurst(this.fxBlast,40, x, y);
      Sfx.play('boom'); buzz('heavy');
      this.toast(`${FOE_INFO[e.type].title.replace(/^The /, '')} has fallen!`, '#ffd54f');
    }
  }

  // ---- Field coins: kills drop gold where the foe fell. Tap a pile and the ruler leaves the wall
  // to fetch it (no shooting while out, and foes can hit her). Piles left on the field are swept
  // into the purse when the wave is cleared.
  dropCoins(x, y, value, big) {
    if (value <= 0 || this.over) return;
    if (!this.fieldCoins) this.fieldCoins = [];
    // Reserve the boss controls before the opening. The hit circle extends 105 above
    // the pile, and the lane flags start 217 above the wall. Leave both clear.
    const boss=this.coinBossWave||this.enemies.some(e=>e.def?.boss&&!e.dead);
    const world=py=>this.worldY?.(py)??py;
    // Share the same travel bounds on short and tall arenas. Keep the HUD
    // exclusions as a second guard for unusually large device insets.
    const minY=Math.max(boss?620:480,world(this.L.top+(boss?460:360)));
    const maxY=Math.max(minY,Math.min(boss?930:1220,world(this.L.wallTop-(boss?316:100))));
    let cx=Phaser.Math.Clamp(x+this.combatOffset(18),96,W-96);
    const cy=Phaser.Math.Clamp(y+this.combatOffset(10),minY,maxY);
    // Escorts often fall in the middle just before the boss enters there.
    if(boss&&cy<810&&Math.abs(cx-W/2)<225)cx=W/2+(cx<W/2?-225:225);
    let nearest=null,distance=Infinity;
    for(const c of this.fieldCoins){
      const d=Math.hypot(c.x-cx,c.y-cy);
      if(d<distance){nearest=c;distance=d;}
    }
    if(nearest&&(distance<118||this.fieldCoins.length>=40)){
      nearest.value+=value;nearest.big=nearest.big||big;this.coinPileLook(nearest);
      if(this.coinPeek?.pile===nearest)this.refreshCoinHud();
      return;
    }
    const pile = { x: cx, y: cy, value, big, root: this.add.container(cx, cy).setDepth(9.5) };
    this.coinPileLook(pile);
    pile.root.setScale(0.2);
    this.tweens.add({ targets: pile.root, scale: 1, y: cy, duration: 260, ease: 'Back.out' });
    this.fieldCoins.push(pile);
    if (!this.coinHintShown && this.hasStartedWave) {
      this.coinHintShown = true;
      if(!this.firstLesson)this.coinHintUntil=this.t+4;
    }
  }

  coinPileLook(pile) {
    const r = pile.root; this.tweens.killTweensOf(r.list);r.removeAll(true);
    const k = 50 / (this.textures.get('coin').getSourceImage().width || 50);
    const n = Math.min(pile.big ? 7 : 4, 1 + Math.floor(Math.log2(1 + pile.value)));
    const glow = this.add.ellipse(0, 8, 120 + n * 10, 44, 0xffd54f, .3); r.add(glow);
    if(!this.reducedEffects)this.tweens.add({ targets: glow, alpha: { from: .16, to: .46 }, duration: 520, yoyo: true, repeat: -1 });
    for (let i = 0; i < n; i++) {
      const c = this.add.image((i % 3 - 1) * 24 + (i > 2 ? 12 : 0), -Math.floor(i / 3) * 16 - 8, 'coin').setScale(0.85 * k);
      r.add(c);
    }
    const t = txt(this, 0, -58, `${pile.value}`, 32, '#ffe082', { strokeThickness: 6 }); r.add(t);
  }

  coinAt(x, y) {
    let best = null, bd = 95;
    for (const c of this.fieldCoins || []) { const d = Math.hypot(c.x - x, (c.y - 10) - y); if (d < bd) { bd = d; best = c; } }
    return best;
  }

  clearCoinPreview(){
    if(!this.coinPeek&&!this.coinPreview)return;
    this.coinPeek?.button?.destroy();this.coinPreview?.destroy();
    this.coinPreview=null;this.coinPeek=null;
    this.buildBar?.setVisible(true);
  }

  refreshCoinHud(){
    const out=this.heroOut?.phase==='out'&&!this.over;
    this.coinRecall?.setVisible(out);
    this.goldUi?.setVisible?.(!out);
    const peek=this.coinPeek;
    if(!peek)return;
    const p=peek.pile;
    if(!this.fieldCoins.includes(p)||this.t>=peek.until){this.clearCoinPreview();return;}
    if(peek.fromX!==this.hero.x||peek.fromY!==this.hero.y||peek.chill!==this.heroChillT){
      peek.fromX=this.hero.x;peek.fromY=this.hero.y;peek.chill=this.heroChillT;
      // Predict only movement, using the same fixed step and pickup turn
      // as the live trip. Simulated steps never collect gold or take damage.
      const h={x:peek.fromX,y:peek.fromY},o={phase:'out',pile:p,elapsed:0};
      let chill=peek.chill;
      do{chill-=1/60;}while(!this.stepCoinTrip(h,o,1/60,chill));
      peek.seconds=o.elapsed.toFixed(1);
    }
    const label='Get '+p.value+' gold · ~'+peek.seconds+'s';
    if(label!==peek.label){peek.label=label;peek.button.setLabel(label);}
  }

  previewOrCollect(pile,byKey=false) {
    if(!pile||this.modal||this.paused||this.over||this.tutorial||!this.fieldCoins.includes(pile))return;
    if(this.coinPeek?.pile===pile&&this.coinPeek.until>this.t)return this.confirmCoinTrip(pile);
    this.clearCoinPreview();
    this.commandAim=null;if(this.powerState)this.powerState.aiming=false;
    // Only a thin selection ring is drawn on the field. The confirmation temporarily
    // occupies the rank icons in the permanent header, clear of the counter lanes.
    const ring=this.coinPreview=this.add.graphics().setPosition(pile.x,pile.y).setDepth(64);
    ring.lineStyle(5,0xffda86,1).strokeCircle(0,0,66);
    this.buildBar?.setVisible(false);
    const button=royalButton(this,492,this.L.top+83,352,60,'',()=>this.confirmCoinTrip(pile),
      {name:'battle:coin-confirm',size:33,primary:true}).setDepth(74);
    this.coinPeek={pile,button,until:this.t+4,byKey};
    this.refreshCoinHud();
    if(this.keyboardControls?.live)this.keyboardControls.live.textContent=this.coinPeek.label+'. No shots while away. Free at wave end. R recalls.';
  }

  confirmCoinTrip(pile){
    if(this.paused||this.over||this.modal||this.coinPeek?.pile!==pile||
       this.t>=this.coinPeek.until||!this.fieldCoins.includes(pile))return false;
    this.clearCoinPreview();
    return this.sendRulerForCoins(pile);
  }

  recallRuler(){
    if(!this.heroOut||this.paused||this.modal||this.over)return false;
    this.clearCoinPreview();
    this.commandAim=null;if(this.powerState)this.powerState.aiming=false;
    Object.assign(this.heroOut,{phase:'back',pile:null});
    this.refreshCoinHud();
    return true;
  }

  sendRulerForCoins(pile) {
    if (!pile || this.over || this.heroHp <= 0) return false;
    if (!this.heroOut) {
      this.heroOut = { homeDepth: this.hero.depth, hitT: 0 };
      this.manualTarget = null; this.heroLock = null;
    }
    Object.assign(this.heroOut,{phase:'out',pile,elapsed:0});
    this.refreshCoinHud();
    Sfx.play('click');
    return true;
  }

  pickUpCoins(x, y, radius) {
    let got = 0;
    for (const c of this.fieldCoins) if (Math.hypot(c.x - x, c.y - y) <= radius) { got += c.value; c.taken = true; }
    if (!got) return 0;
    for (const c of this.fieldCoins) if (c.taken) this.collectPile(c);
    this.fieldCoins = this.fieldCoins.filter(c => !c.taken);
    this.addGold(got);
    this.toast(`+${got} gold`, '#ffe082', x, y - 230, 30);
    return got;
  }

  collectPile(c) {
    const r = c.root, target = this.goldUi.iconWorld();
    r.setDepth(65);
    this.tweens.killTweensOf(r.list);
    this.tweens.add({ targets: r, x: target.x, y: target.y, scale: 0.4, alpha: .2, duration: 480, ease: 'Quad.in', onComplete: () => r.destroy() });
  }

  // Wave cleared (or battle won): everything still on the field goes into the purse.
  sweepFieldCoins() {
    if (!this.fieldCoins?.length) return;
    let total = 0;
    this.fieldCoins.forEach((c, i) => { total += c.value; this.time.delayedCall(i * 30, () => this.collectPile(c)); });
    this.fieldCoins = [];
    this.clearCoinPreview();
    this.addGold(total);
    this.toast(`+${total} gold collected`, '#ffe082', W / 2, this.wallTop - 210, 30);
  }

  stepCoinTrip(h,o,dt,chill){
    o.elapsed=(o.elapsed||0)+dt;
    const outward=o.phase==='out'&&o.pile;
    const tx=outward?o.pile.x:clamp(h.x,80,W-80),ty=outward?o.pile.y+6:this.heroBaseY;
    const dx = tx - h.x, dy = ty - h.y, dist = Math.hypot(dx, dy);
    const speed = 640 * (chill>0 ? .6 : 1);
    if (dist > 4) {
      const step = Math.min(dist, speed * dt);
      h.x += dx / dist * step; h.y += dy / dist * step;
      if (Math.abs(dx) > 6) o.face = dx < 0 ? -1 : 1;
    }
    if(outward&&Math.hypot(h.x-o.pile.x,h.y-o.pile.y)<=COIN_PICKUP_RADIUS){
      o.pile=null;o.phase='back';
    }
    // Twelve seconds exceeds a chilled round trip on the tallest arena.
    return (o.phase==='back'&&Math.hypot(h.x-clamp(h.x,80,W-80),h.y-this.heroBaseY)<=4)||o.elapsed>=12;
  }

  // The ruler away from the wall: run to the pile, grab what is near, run home.
  updateHeroOut(dt) {
    const h = this.hero, o = this.heroOut, A = this.heroAnim, oldX=h.x, oldY=h.y;
    if (this.heroCharmT > 0) { this.heroCharmT -= dt; h.setTint(0xff9ccf); if (this.heroCharmT <= 0) h.clearTint(); }
    if (this.heroChillT > 0) { this.heroChillT -= dt; if (this.heroCharmT <= 0) h.setTint(0x9fe8ff); if (this.heroChillT <= 0 && this.heroCharmT <= 0) h.clearTint(); }
    if(o.pile&&!this.fieldCoins.includes(o.pile)){o.pile=null;o.phase='back';}
    const home=this.stepCoinTrip(h,o,dt,this.heroChillT);
    this.pickUpCoins(h.x,h.y,COIN_PICKUP_RADIUS);
    if(home){
      h.x=clamp(h.x,80,W-80);h.y=this.heroBaseY;h.rotation=0;h.setDepth(o.homeDepth??40);
      this.heroTargetX=h.x;this.heroVx=0;this.heroOut=null;
      this.queenPreviousX=h.x;this.queenGait='ready';this.queenPivot=null;this.queenWalking=false;
      this.queenPlant=null;this.queenRelease=null;this.queenDraw=0;this.queenFacing=o.face||1;this.heroShotT=9;
      if(A?.directional)this.showRulerPose(rulerPivot(A,this,this.queenFacing,'return-to-wall'));
      this.heroShadow.setPosition(h.x,this.heroBaseY-3);
      this.refreshCoinHud();
      return;
    }
    h.setDepth(h.y < this.heroBaseY - 30 ? 10 + h.y / 10000 + .00005 : o.homeDepth ?? 40);
    h.rotation = 0;
    this.heroShadow.setPosition(h.x, h.y - 3);
    // Only a strike starts the contact cooldown. Sampling empty space at
    // half-second intervals can skip an entire crossing between samples.
    o.hitT = Math.max(0,o.hitT-dt);
    if (o.hitT <= 1e-8) {
      let hit = 0,contact=null,strongest=0;
      for (const e of this.enemies) {
        if (e.dead || e.airborne || !e.def.dps || this.onBattlement(e) || e.state === 'climb') continue;
        if (Math.abs(e.x - h.x) <= 85 && Math.abs(e.y - h.y) <= 70) {
          const amount=Math.min(14,e.dmg*.5);hit+=amount;
          if(amount>strongest){strongest=amount;contact=e.type;}
        }
      }
      if (hit > 0) {
        o.hitT=.5;
        this.hurtDefender(this.hero, hit, { melee: true, sourceX: h.x, kind: 'field', sourceType:contact });
      }
    }
    // The trip and recall use the same stride length for both rulers.
    if(A?.directional){
      const step=Math.hypot(h.x-oldX,h.y-oldY);
      o.travel=(o.travel||0)+step;
      const returning=o.phase==='back';
      if(returning&&!o.turned){
        o.turned=true;o.pivot=0;o.travel=0;
      }
      if(!returning){o.turned=false;o.pivot=0;}
      const extra=this.textures.exists(runnerExtraTex(A,'smitten'));
      const dir=o.face||1;
      const phase=(o.travel/232)%1;
      let pose;
      if(returning&&o.pivot<.116){
        o.pivot+=dt;
        pose=rulerPivot(A,this,dir*Math.min(1,o.pivot/.116),'turn-at-pile');
      }else if(extra){
        const strip=returning?A.runHome:A.runOut;
        pose={extra:true,frame:strip[Math.floor(phase*strip.length)],mode:returning?'run-home':'run-out'};
      }else{
        const seq=dir<0?A.walkLeft:A.walkRight;
        pose={frame:seq[Math.floor(phase*seq.length)],mode:returning?'run-home':'run-out'};
      }
      this.showRulerPose(pose);
    }
  }

  // Attacks that strike the wall walkway cannot reach a ruler who is out on the field.
  onWall(a) { return a !== this.hero || !this.heroOut; }

  flyCoins(x, y, visual, amount) {
    this.addGold(amount);
    const target = this.goldUi.iconWorld();
    for (let i = 0; i < visual && this.activeCoins < 24; i++) {
      this.activeCoins++;
      const k = 50 / (this.textures.get('coin').getSourceImage().width || 50);
      const c = this.add.image(x + Phaser.Math.Between(-30, 30), y, 'coin').setDepth(65).setScale(0.8 * k);
      this.tweens.add({
        targets: c, y: y - 60, duration: 140, ease: 'Quad.out',
        onComplete: () => this.tweens.add({
          targets: c, x: target.x, y: target.y, scale: 0.6 * k, duration: 420, ease: 'Quad.in', delay: i * 25,
          onComplete: () => { c.destroy(); this.activeCoins--; }
        })
      });
    }
  }

  addGold(n) {
    if (n <= 0) return;
    if(this.cashFlow)this.cashFlow.collected+=n;
    this.runGold += n;
    this.goldUi.set(this.runGold);
    this.goldUi.bump();
    Sfx.play('coin');
  }

  dmgNumber(x, y, v, crit, burn) {
    const t = this.dmgPool[this.dmgIdx];
    this.dmgIdx = (this.dmgIdx + 1) % this.dmgPool.length;
    this.tweens.killTweensOf(t);
    t.mergeOwner = null;
    const word = typeof v === 'string';
    t.setText(crit ? `${v}!` : String(v))
      .setFontSize(crit ? 56 : burn ? 30 : 38)
      .setColor(word ? '#e1bee7' : crit ? '#ffd54f' : burn ? '#ffab91' : '#ffffff')
      .setPosition(x, y).setAlpha(1).setVisible(true).setScale(crit ? 1.25 : 1);
    this.tweens.add({ targets: t, y: y - 80, scale: 1, duration: 600, ease: 'Quad.out' });
    this.tweens.add({ targets: t, alpha: 0, delay: 380, duration: 260, onComplete: () => t.setVisible(false) });
    return t;
  }

  // Repeated shield hits on one Amazon add up on a single rising label instead of stacking new ones.
  shieldNumber(e, x, y, amount) {
    const now = this.time.now, l = e.shieldLabel;
    if (l && l.t.visible && l.t.mergeOwner === e && now - l.at < 520) {
      const t = l.t; l.total += amount; l.at = now;
      this.tweens.killTweensOf(t);
      t.setText('Shield −' + l.total).setPosition(x, y).setAlpha(1).setScale(1.08);
      this.tweens.add({ targets: t, y: y - 80, scale: 1, duration: 600, ease: 'Quad.out' });
      this.tweens.add({ targets: t, alpha: 0, delay: 380, duration: 260, onComplete: () => t.setVisible(false) });
      return;
    }
    const t = this.dmgNumber(x, y, 'Shield −' + amount, false, true);
    if (t) { t.mergeOwner = e; e.shieldLabel = { t, total: amount, at: now }; }
  }

  // Evolutions use the same field hit coordinates as ordinary projectiles. Secondary
  // bursts never target wall infiltrators and cannot recursively trigger themselves.
  evolutionTargets(x,y,r) {
    return this.enemies.filter(e=>!e.dead&&!e.airborne&&!this.onBattlement(e)&&this.hasEnteredField(e)&&Math.hypot(e.x-x,e.y-e.def.hitY-y)<=r+e.def.r*.5);
  }

  glacialBurst(origin,damage) {
    Sfx.play('frost');
    const x=origin.x,y=origin.y-origin.def.hitY;
    this.fxBurst(this.fxFrost,8,x,y);this.addImpact?.(x,y,0x9de6ff,240);
    this.playFx('gw-fx-frost', x, y, { scale: 145 * 2.2 / 192, depth: 52 });
    for(const e of this.evolutionTargets(x,y,145))this.damage(e,damage*.65,{blast:true,evolution:true,sourceX:x});
  }

  // Overlapping burns keep the stronger rate and source until the later expiry.
  applyBurn(e,dps,seconds,source) {
    if(e.dead||e.airborne)return;
    if(!(e.burnT>0)||dps>=(e.burnDps||0)){e.burnDps=dps;e.burnSource=source;e.burnSourcePower=dps;}
    e.burnT=Math.max(e.burnT||0,seconds);
  }

  phoenixSpread(x,y,r,damage) {
    Sfx.play('fire');
    this.fxBurst(this.fxFire,12,x,y);this.addImpact?.(x,y,0xff8d44,r*2);
    for(const e of this.evolutionTargets(x,y,r+65)){
      this.applyBurn(e,damage*.27,3,'magic');
      e.burnAcc=e.burnAcc||0;e.fireFx=0;
    }
  }

  siegeFollowup(x,y,r,damage) {
    const victims=this.evolutionTargets(x,y,r+125);
    for(const e of victims)if(!e.def.boss)e.evoStagger=Math.max(e.evoStagger||0,.25);
    const other=victims.filter(e=>Math.hypot(e.x-x,e.y-e.def.hitY-y)>r*.65)
      .sort((a,b)=>Math.hypot(a.x-x,a.y-a.def.hitY-y)-Math.hypot(b.x-x,b.y-b.def.hitY-y))[0];
    if(other)this.explode(other.x,other.y-other.def.hitY,105,damage*.45,{source:'chain',fieldOnly:true});
  }

  explode(x, y, r, dmg, options={}) {
    this.fxBurst(this.fxDebris,10, x, y);
    this.addImpact(x,y,0xffb96a,r*2);
    if (!this.playFx('gw-fx-explosion', x, y, { scale: r * 2.4 / 256, depth: 52, fps: 20 })) {
      this.fxBurst(this.fxBlast,22, x, y);
      const ring = this.add.image(x, y, 'glow').setDepth(49).setTint(0xffb74d).setScale(0.5);
      this.tweens.add({ targets: ring, scale: (r * 2) / 64, alpha: 0, duration: 320, onComplete: () => ring.destroy() });
    }
    this.combatShake(110, 0.0025);
    Sfx.play('boom'); buzz('medium');
    for (const e of this.enemies) {
      if (e.dead || !this.hasEnteredField(e) || (options.fieldOnly&&this.onBattlement(e))) continue;
      const d = Phaser.Math.Distance.Between(x, y, e.x, e.y - e.def.hitY);
      if (d < r + e.def.r * 0.5) {
        const direct = e === options.directTarget;
        this.damage(e,direct&&e.frozenHitT>0?dmg*1.3:dmg,{blast:true,shot:options.shot,heavyShell:options.source==='catapult',arrow:direct,crit:direct && options.critical,critMultiplier:options.critMultiplier,
          sourceX:x,source:options.damageSource||(options.source==='catapult'||options.source==='chain'?'catapult':'magic')});
      }
    }
    if(!this.over&&options.source==='arrow'&&(options.shot?.phoenix??this.upgradeLevel('phoenix')))this.phoenixSpread(x,y,r,dmg);
    if(!this.over&&options.source==='catapult'&&(options.shot?.siege??this.upgradeLevel('siege')))this.siegeFollowup(x,y,r,dmg);
  }

  // ------------------------------------------------------------------ allies & catapult
  addAlly(slot) {
    if (!this.hasArcherSlot()) return false;
    const x = slot===undefined ? ALLY_SLOTS.find(sx => !this.allies.some(a => a.x === sx)) : slot;
    if (!ALLY_SLOTS.includes(x) || this.allies.some(a=>a.x===x)) return false;
    const s = this.add.image(x, this.wallTop + 250, `ally_${this.tier}`).setOrigin(0.5, 0.946).setDepth(39).setAlpha(0);
    const maxHp=40+8*(this.cardLv.guard||0)+(this.masteryBuffs?.archer.hp ?? 0)+(this.equipmentBuffs?.archer.hp??0);
    const a = { s, x, hp:maxHp, maxHp, cd: 0.5 + this.combatRandom() * 0.5, baseY: this.wallTop + 92, phase: this.combatRandom() * 6, charmT: 0, frozenT: 0, defectT: 0, defCd: 0, asleep: false, lured: null,
      anim: null, shotT: 9, cycle: 1, face: x < W / 2 ? -1 : 1, faceT: 0 };
    a.joining = true;
    this.applyAllyLook(a);
    this.allies.push(a);
    if(this.legacy)this.legacy.recruited.archer++;
    this.battleTween({ targets: s, y: a.baseY, alpha: 1, duration: 360, ease: 'Sine.out', onComplete: () => { a.joining = false; } });
    this.toast('+1 Archer', '#a5d6a7', x, this.wallTop - 80);
    return true;
  }

  // Royal Guard is an independent melee defender, not an archer or wall HP bonus.
  addRoyalGuard() {
    this.royalGuards ||= [];
    if(this.royalGuards.length>=this.guardCapacity())return false;
    const sheet=animFor(this,'royal_guard');
    const A=sheet||{idle:['__BASE'],walk:['__BASE'],attack:['__BASE'],ox:.5,oy:.9};
    const x=this.royalGuards.length?(this.royalGuards[0].x<W/2?W*.75:W*.25):W/2, y=this.heroBaseY+9, hp=80+8*(this.cardLv.guard||0)+(this.masteryBuffs?.guard.hp ?? 0)+(this.equipmentBuffs?.guard.hp??0);
    const s=this.add.image(x,y,sheet?animTex(A):'royal_guard_icon',A.idle[0]).setOrigin(A.ox,A.oy).setDepth(40.7);
    if(!sheet)s.setDisplaySize(114,145);
    const g={s,anim:A,x,baseY:y,hp,maxHp:hp,face:1,patrolDir:this.royalGuards.length?-1:1,mode:'patrol',time:0,walkPhase:0,target:null,hit:false,reactionT:0,reaction:'hit',postX:null,assist:null,assistT:0};
    this.royalGuards.push(g); if(this.legacy)this.legacy.recruited.guard++; this.toast('Royal Guard recruited!','#f5d89b',x,this.wallTop-115,34);
    return true;
  }

  royalGuardTarget(g) {
    // Lock one living infiltrator, never a climber or an enemy on the field.
    const claimed=e=>(this.royalGuards||[]).some(other=>other!==g&&other.hp>0&&other.target===e);
    const assist=g.assistT>0&&this.defenderAlive(g.assist)?g.assist:null;
    const home=assist?assist.x:g.postX;
    const valid=e=>e&&!e.dead&&this.onBattlement(e)&&this.enemies.includes(e)&&!claimed(e)&&
      (home==null||Math.abs(e.x-home)<=280||e.defenderTarget===g||(assist&&e.defenderTarget===assist));
    if(valid(g.target))return g.target;
    let nearest=null,dist=Infinity;
    for(const e of this.enemies)if(valid(e)){
      const a=e.defenderTarget;
      const priority=assist&&a===assist?320:(this.allies||[]).includes(a)&&this.defenderAlive(a)?(1-a.hp/a.maxHp)*120:0;
      const score=Math.abs(e.x-g.x)-priority;
      if(score<dist){nearest=e;dist=score;}
    }
    return nearest;
  }

  royalGuardPose(g,sequence,frame) {
    const frames=g.anim[sequence]||g.anim.idle;
    const f=frames[Math.max(0,Math.min(frames.length-1,frame))];
    g.s.setFrame(f).setFlipX(g.face<0).setPosition(g.x,g.baseY);
  }

  updateRoyalGuards(dt) {
    if(this.paused||this.over)return;
    for(const g of this.royalGuards||[]) {
      if(!this.defenderAlive(g))continue;
      if(g.interceptT>0)g.interceptT=Math.max(0,g.interceptT-dt);
      const canFire=!(this.sandbox&&!this.labConfig.fire);
      if(g.reactionT>0){
        g.reactionT=Math.max(0,g.reactionT-dt);
        this.royalGuardPose(g,g.reaction,Math.floor((1-g.reactionT/.32)*8));
        continue;
      }
      if(g.mode==='attack') {
        if(!canFire){g.mode='patrol';g.time=0;g.hit=false;}
        else {
          const previous=g.time;g.time+=dt*(this.powerActive('command')?1.35:1);
          this.royalGuardPose(g,'attack',Math.floor(g.time/1.05*g.anim.attack.length));
          // The actual sword sweep is the sixth/seventh illustrated frame.
          if(!g.hit&&previous<.53&&g.time>=.53){
            g.hit=true;const e=g.target,dx=e?e.x-g.x:0;
            if(e&&!e.dead&&this.onBattlement(e)&&Math.abs(dx)<=146&&dx*g.face>=0){
              Sfx.play('sword');
              this.damage(e,9+(this.sandbox?0:2*(this.tier-1))+3*this.upgradeLevel('swordMastery')+(this.masteryBuffs?.guard.sword ?? 0)+(this.equipmentBuffs?.guard.sword??0),{melee:true,weapon:'sword',sourceX:g.x});
              this.fxBurst(this.fxSpark,5,e.x,e.y-e.def.hitY);
              this.addImpact?.(e.x,e.y-e.def.hitY,0xf9dca0,42);
            }
          }
          if(g.time>=1.05){g.mode='patrol';g.time=0;g.hit=false;}
          continue;
        }
      }
      g.target=this.royalGuardTarget(g);
      let delta=0;
      if(g.target){
        const e=g.target,dx=e.x-g.x;
        let dir=Math.sign(dx)||g.face||1;
        // Keep a visible gap from the opponent, choose the other side near an edge.
        if(e.x-dir*112<70||e.x-dir*112>W-70)dir=-dir;
        const goal=Math.max(70,Math.min(W-70,e.x-dir*112));
        delta=goal-g.x;
        if(Math.abs(delta)<=12){
          g.face=dir;
          if(canFire){g.mode='attack';g.time=0;g.hit=false;this.royalGuardPose(g,'attack',0);}
          else {g.time+=dt;this.royalGuardPose(g,'idle',Math.floor(g.time*6)%g.anim.idle.length);}
          continue;
        }
      } else {
        const aid=g.assistT>0&&this.defenderAlive(g.assist)?g.assist:null;
        const home=aid?Math.max(125,Math.min(W-125,aid.x+(aid.x<W/2?112:-112))):g.postX;
        if(home!=null){
          delta=home-g.x;
          if(Math.abs(delta)<=2){g.mode='hold';g.time+=dt;this.royalGuardPose(g,'idle',Math.floor(g.time*6)%g.anim.idle.length);continue;}
        }else{
          if(g.x>=W-125)g.patrolDir=-1;
          if(g.x<=125)g.patrolDir=1;
          delta=(g.patrolDir>0?W-125:125)-g.x;
        }
      }
      const speed=(g.target||g.assistT>0?420:230)*(this.masteryBuffs?.guard.speedMult ?? 1);
      const step=Math.sign(delta)*Math.min(Math.abs(delta),speed*dt);
      g.mode=g.target||g.assistT>0?'pursue':'patrol';g.time=0;
      g.x+=step;if(step)g.face=Math.sign(step);
      g.walkPhase=(g.walkPhase+Math.abs(step)/21)%g.anim.walk.length;
      this.royalGuardPose(g,'walk',Math.floor(g.walkPhase));
    }
  }

  removeRoyalGuard(g) {
    if(this.legacy&&(this.royalGuards||[]).includes(g))this.legacy.lost.guard++;
    this.royalGuards=(this.royalGuards||[]).filter(o=>o!==g);
    this.cardLv.royalGuard=this.royalGuards.length;
    // A pending release must never become a fresh placement on the empty
    // post when a second guard survives. Also cancel an in-progress tap.
    const lostRelease=g.postX!=null&&(this.keyAimMode==='post'&&this.keyAimTarget===g.postX||
      [this.drag,this.fieldTap].some(p=>p?.aim==='post'&&!p.moved&&Math.abs(clamp(p.sx,125,W-125)-g.postX)<=POST_RADIUS));
    const lostPreview=this.keyPostPlan?.guard===g||[this.drag,this.fieldTap].some(p=>p?.postPlan?.guard===g&&!p.moved);
    if(this.commandAim==='post'&&(lostRelease||lostPreview||!this.royalGuards.some(a=>this.defenderAlive(a)))){
      this.commandAim=this.keyAimMode=this.keyAimTarget=null;
      this.keyPostPlan=this.hoverPostX=null;
      if(this.keyAimHint?.scene){this.tweens.killTweensOf(this.keyAimHint);this.keyAimHint.destroy();}
      this.keyAimHint=null;
      this.updateCommandHud();
      if(this.keyboardControls?.live)this.keyboardControls.live.textContent='Guard lost. Post cancelled.';
      this.keyboardControls?.sync(true);
    }
    // Drop the live entity immediately so its enemies retarget on their next update.
    this.queueDefenderFall(g,'guard');
    this.toast('Royal Guard defeated!','#ff9b8c',g.x,this.wallTop-155,34);
  }

  // An archer's slot is fixed. Infiltrators within dagger reach interrupt normal bow fire.
  archerThreat(a) {
    return this.enemies.filter(e=>!e.dead && this.onBattlement(e) && Math.abs(e.x-a.x)<=155 &&
      (e.defenderTarget===a || Math.abs(e.x-a.x)<=105))
      .sort((e,f)=>(e.defenderTarget===a?0:1)-(f.defenderTarget===a?0:1)||Math.abs(e.x-a.x)-Math.abs(f.x-a.x))[0]||null;
  }

  defensePose(a,row,frame,mirror=false) {
    const A=a.anim;
    // Gameplay still works if an optional custom sheet failed to load.
    if(!A?.defenseUrl || !this.textures?.exists(runnerExtraTex(A,'defense')))return;
    const tex=runnerExtraTex(A,'defense'),f=row*8+Math.max(0,Math.min(7,frame));
    // Rear full-height poses are 202 px. Match the 226 px profile stance
    // around its boot line and let the authored crouch and lunge play.
    if(a.s.texture.key!==tex) a.s.setTexture(tex,f).setOrigin(.5,245/260).setScale(202/226);
    else if(Number(a.s.frame.name)!==f)a.s.setFrame(f);
    a.s.setFlipX(mirror);
  }

  archerHandOff(a,d,left) {
    const A=a.anim;
    if(!A?.defenseUrl||!this.textures?.exists(runnerExtraTex(A,'defense')))return;
    const equipping=d.mode==='equip';
    // On the way in, lower the actual draw to the belt pose. An archer
    // who has just released completes the follow-through only. Reverse
    // the hand-off on recovery. A cancelled turn never flashes the knife.
    const start=A.shoot.indexOf(Number(a.s.frame.name));
    if(equipping&&d.time<.10&&a.s.texture.key===animTex(A)&&start>=0){
      const from=d.fromBow??=start;
      const last=from>=A.release?A.shoot.length-1:Math.round(A.shoot.length/12);
      const i=Math.round(from+(last-from)*Math.min(1,d.time/.09));
      a.s.setFrame(A.shoot[i]).setFlipX(false);
      return;
    }
    if(!equipping&&(d.time>=.38||a.s.texture.key===animTex(A))){
      const i=d.time<.43?Math.round(A.shoot.length/12):0;
      if(a.s.texture.key!==animTex(A))a.s.setTexture(animTex(A),A.shoot[i]).setOrigin(A.ox,A.oy);
      else a.s.setFrame(A.shoot[i]);
      a.s.setScale(1).setFlipX(false);
      return;
    }
    // Both routes include the same three turn cells at the bow end.
    // If an intruder vanishes or returns halfway through, unwind the
    // current route at the same pace. Starting the opposite row from
    // its first cell would flash a fully armed or fully turned pose.
    const startAt=d.switchStart??(equipping?0:1);
    const elapsed=equipping?Math.max(0,d.time-(d.switchStart==null ? .10 : 0))/.30:-d.time/.38;
    const progress=d.pivot=Math.max(0,Math.min(1,startAt+elapsed));
    if(!equipping&&progress<=0){
      a.s.setTexture(animTex(A),A.shoot[Math.round(A.shoot.length/12)]).setOrigin(A.ox,A.oy).setScale(1).setFlipX(false);
      return;
    }
    const row=d.switchRow??(equipping?5:6);
    this.defensePose(a,row,Math.floor(8*(row===5?progress:1-progress)),left);
  }

  updateAllyDefense(a,dt) {
    const threat=this.archerThreat(a);
    let d=a.defense;
    if(!d && !threat)return false;
    if(!d) {
      d=a.defense={mode:'equip',time:0,face:Math.sign(threat.x-a.x)||1,target:threat,recoil:0,hit:false};
      this.toast?.('Defending!','#cce5be',a.x,a.baseY-265,30);
    }
    if(d.recoil>0) {
      d.recoil=Math.max(0,d.recoil-dt);
      this.defensePose(a,4,Math.min(7,Math.floor((1-d.recoil/.40)*8)),d.face<0);
      return true; // pause attack clock while reacting to the actual hit
    }
    // Reacquire only outside the swing so a dagger cannot hit across the wrong side.
    if(d.mode!=='attack') {
      d.target=threat;
      if(threat)d.face=Math.sign(threat.x-a.x)||d.face;
      if(!threat && d.mode!=='recover'){
        const turning=d.mode==='equip';
        d.switchStart=turning?d.pivot??0:null;
        d.switchRow=turning?d.switchRow??5:6;
        d.mode='recover';d.time=0;
      }else if(threat && d.mode==='recover'){
        const rear=!a.anim||a.s.texture.key===animTex(a.anim);
        d.switchStart=rear?null:d.pivot??1;
        d.switchRow=rear?5:d.switchRow??6;
        d.mode='equip';d.time=0;d.fromBow=null;
      }
    }
    const prev=d.time; d.time+=dt;
    const left=d.face<0;
    if(d.mode==='equip') {
      this.archerHandOff(a,d,left);
      if(d.time>=.40){d.mode='guard';d.time=0;d.pivot=1;d.switchStart=d.switchRow=null;}
    } else if(d.mode==='guard') {
      this.defensePose(a,left?1:0,Math.floor(d.time*12)%8);
      if(d.time>=.62 && threat){d.mode='attack';d.time=0;d.target=threat;d.hit=false;}
    } else if(d.mode==='attack') {
      // Impact starts at frame four of the 8-frame lunge. Damage is applied once.
      this.defensePose(a,left?3:2,Math.floor(d.time/.68*8));
      if(!d.hit && prev<.255 && d.time>=.255){
        d.hit=true;
        const e=d.target,dx=e?e.x-a.x:0;
        if(e&&!e.dead&&this.onBattlement(e)&&dx*d.face>=0&&Math.abs(dx)<=155){
          this.damage(e,3+2*this.upgradeLevel('daggerTraining')+(this.masteryBuffs?.archer.dagger ?? 0),{melee:true,sourceX:a.x});
          this.fxBurst(this.fxSpark,4,e.x,e.y-e.def.hitY);
        }
      }
      if(d.time>=.68){d.mode=threat?'guard':'recover';d.time=0;}
    } else if(d.mode==='recover') {
      this.archerHandOff(a,d,left);
      if(d.time>=.48){a.face=d.face;a.defense=null;a.cd=.20;a.shotT=9;a.draw=0;return false;}
    }
    return true;
  }

  updateAllies(dt) {
    const canFire=!(this.sandbox&&!this.labConfig.fire);
    // A patrolling guard calls coordinated shots. Posting trades that bonus for interception.
    const patrol=(this.royalGuards||[]).some(g=>g.hp>0&&g.postX==null&&!g.assist&&g.mode!=='attack'&&!(g.frozenT>0||g.charmT>0));
    const battalion=canFire&&this.upgradeLevel('battalion')>0;
    if(battalion)this.battalionClock=Math.max(0,(this.battalionClock??6)-dt*(1-(this.songSlow||0)));
    const syncDue=battalion&&this.battalionClock<=0;let syncFired=false;
    for (const a of [...this.allies]) {
      if (a.lured) {
        if (!a.walking && !a.lured.dead) { a.s.x = a.lured.x + 46; a.s.y = a.lured.y + 4; a.s.setDepth(10 + a.lured.y / 10000); }
        a.defense=null; if(a.anim)this.animateAlly(a,dt);
        continue;
      }
      if (!a.returning && !a.joining) a.s.y = a.baseY + Math.sin(this.t * 3 + a.phase) * 2;
      let busy = false;
      if (a.charmT > 0) {
        a.charmT -= dt; busy = true;
        if (Math.random() < dt * 4) this.fxBurst(this.fxHearts,1, a.x + Phaser.Math.Between(-24, 24), a.s.y - 170);
        if (a.charmT <= 0) this.tintAlly(a);
      }
      if (a.frozenT > 0) {
        a.frozenT -= dt; busy = true;
        if (Math.random() < dt * 3) this.fxBurst(this.fxFrost,1, a.x + Phaser.Math.Between(-24, 24), a.s.y - 120);
        if (a.frozenT <= 0) this.tintAlly(a);
      }
      if (a.asleep) {
        busy = true;
        if (Math.random() < dt * 0.7) this.toast('Zzz', '#cfd8dc', a.x + 20, a.s.y - 210, 34);
      }
      if (a.defectT > 0) {
        a.defectT -= dt;
        if (!busy && !a.returning && !a.joining && a.defectT > 0) {
          a.defCd -= dt; a.shotT+=dt;
          if (a.defCd <= 0) { a.defCd += 1.2; this.defectShot(a); }
        }
        busy = true;
        if (a.defectT <= 0) this.tintAlly(a);
      }
      if (busy || a.returning || a.joining) {a.defense=null;if(a.anim)this.animateAlly(a,dt);continue;}
      if (this.sandbox && !this.labConfig.fire) {a.defense=null;if(a.anim)this.animateAlly(a,dt);continue;}
      if (this.updateAllyDefense(a,dt*(this.powerActive('command')?1.35:1))) continue;
      if(a.anim)this.animateAlly(a,dt);
      a.cd -= dt * (1 - (this.songSlow || 0)) * (this.powerActive('command')?1.35:1);
      if (a.cd > 0&&!syncDue) continue;
      const target = this.pickTarget(a.x, false, true);
      if (!target) { if(a.cd<=0)a.cd = 0.1; continue; }
      a.cd = Math.min(0,a.cd) + 1 / (1.15 * (1 + 0.11 * (this.cardLv.rapid || 0))*(1+(this.equipmentBuffs?.archer.rate??0)));
      let sx = a.x, sy = a.s.y - a.s.displayHeight * 0.83;
      if (a.anim) {                         // arrow leaves from the painted bow
        if (Math.abs(target.x - a.x) > 25) a.face = target.x < a.x ? -1 : 1;
        a.shotT = 0; a.cycle = a.cd;
        a.s.setFrame(a.anim.shoot[a.anim.release ?? 7]).setFlipX(false); a.draw = 0;
        sx = a.x + a.anim.bow[0] * a.face; sy = a.s.y - a.anim.bow[1];
      }
      const lane = firingLane(a.x, this.tier, true);
      sx = Phaser.Math.Clamp(sx, lane.left + 4, lane.right - 4);
      this.shootArrow(sx, sy, this.aimAt(sx, sy, target, lane), { lane, bowSprite:a.anim?a.s:null, bowHeight:a.anim?.bow?.[1]??214, dmg: this.st.dmg * (patrol?1.2:.82)*(this.masteryBuffs?.archer.arrowMult ?? 1)*(1+(this.equipmentBuffs?.archer.arrow??0))*(syncDue?1.4:1), pierce:(this.equipmentBuffs?.archer.pierce??0)+(patrol?1:0), ally: true });
      Sfx.play('shoot',{gain:.75,rate:1.12});
      if(syncDue){syncFired=true;this.addImpact?.(sx,sy,0xffda85,46);}
      if (!a.anim) this.battleTween({ targets: a.s, scaleY: { from: 0.975, to: 1 }, duration: 110, ease: 'Sine.out' });
    }
    if(syncFired){this.battalionClock=6;this.toast?.('Royal Battalion!','#ffdf96',W/2,this.wallTop-180,32);}
  }

  tintAlly(a) {
    if (a.asleep) a.s.setTint(0x8c8ca8);
    else if (a.frozenT > 0) a.s.setTint(0x9fe8ff);
    else if (a.defectT > 0) a.s.setTint(0xff6b8a);
    else if (a.charmT > 0) a.s.setTint(0xff9ccf);
    else a.s.clearTint();
  }

  freeAllies() { return this.allies.filter(a => this.defenderAlive(a) && !a.asleep); }

  recordArcherRemoval(a) {
    if(!this.allies.includes(a))return;
    this.allies=this.allies.filter(ally=>ally!==a);
    if(this.legacy)this.legacy.lost.archer++;
    this.cardLv.ally=Math.max(0,(this.cardLv.ally||0)-1);
  }

  removeAlly(a, msg, defeated=false) {
    if(!this.allies.includes(a))return;
    this.recordArcherRemoval(a);
    this.stopActorTweens(a.s);
    if(defeated)this.queueDefenderFall(a,'archer');
    else this.tweens.add({ targets: a.s, alpha: 0, duration: 300, onComplete: () => a.s.destroy() });
    this.toast(msg, '#ff8a80', W / 2, this.wallTop - 140);
    buzz('medium');
  }

  // ------------------------------------------------------------------ villainess abilities
  arrive(e) {
    const d = e.def;
    if(e.type==='runner') {
      if(this.legacy&&!e.legacyClimbed){e.legacyClimbed=true;this.legacy.roguesClimbed++;}
      e.state='climb';e.climbStart=e.y;e.climbProgress=0;e.atkT=0;
      this.toast('Rogue climbing!','#ffc59a',e.x,e.y-264/this.fieldZoom,36);
      return;
    }
    if (d.kamikaze) { // bats dive into the wall
      this.hurtWall(e.dmg, e.x, false, e.def.name);
      this.vanish(e, 0x3a2350);
      return;
    }
    if (d.steal) { // Cat Burglar
      signalVillain(e);
      if (e.anim?.kind==='steal') {
        e.grabT=.56;
        // Without the back-view run, she dashes diagonally to the nearer side on her sideways frames.
        if (!e.anim.run) {
          const edge=e.x<W/2?70:W-70, run=Math.max(1,e.speed*1.3);
          e.fleeVx=(edge-e.x)/Math.max(.5,(e.y+90)/run);
        }
      }
      const amt = Math.min(this.runGold, Math.max(5, Math.round(this.runGold * d.steal)));
      if (amt > 0) {
        this.cashFlow.stolen += amt; this.runGold -= amt; e.stolen = amt;
        this.goldUi.set(this.runGold);
        this.toast(`-${amt} gold stolen!`, '#ffb74d', e.x, e.y - 170);
        Sfx.play('coin');
      }
      e.state = 'flee';
      return;
    }
    if (d.knockout) { // Femme Fatale
      const free = this.freeAllies();
      if (free.length) {
        const a = free.reduce((b, x) => Math.abs(x.x - e.x) < Math.abs(b.x - e.x) ? x : b);
        a.asleep = true; this.tintAlly(a);
        this.fxBurst(this.fxHearts,8, a.x, a.s.y - 120);
        this.toast('Kissed to sleep!', '#f48fb1', a.x, a.s.y - 230);
        Sfx.play('kiss');
        signalVillain(e);
        this.vanish(e, 0xf48fb1);
        return;
      }
    }
    e.state = e.ranged ? 'shoot' : 'attack';
    e.atkT = d.charm || d.lure ? 1.2 : d.cannon ? 1 : 0.35;
    if(d.song) {if(!e.siren)this.initSiren(e);this.setSirenPhase(e,'prepare');}
    if(e.warlord) this.beginWarlordAttack(e);
    if(e.amazon) { e.amazon.elapsed=0;e.amazon.struck=false;e.amazon.attackKind=e.amazon.hp>0?'bash':'exposedAttack';e.atkT=this.amazonAttackDuration(e); }
  }

  vanish(e, col) {
    e.dead = true;
    if (e.anim?.act && e.paintedMotion && !e.rig) {
      if (e.luring) this.releaseAlly(e.luring);
      this.fxBurst(this.fxPuff,10, e.x, e.y - e.def.hitY);
      const s=e.s, A=e.anim, R=A.release??6;
      this.battleTween({from:0,to:1,duration:480,onUpdate:tw=>{
        const p=tw.getValue();
        s.setFrame(A.act[Math.min(11,R+Math.floor(p*(12-R)))]);s.setAlpha(1-p*p);
      },onComplete:()=>s.destroy()},true,true);
      return;
    }
    if (e.luring) this.releaseAlly(e.luring);
    this.fxBurst(this.fxPuff,10, e.x, e.y - e.def.hitY);
    const s = e.s;
    if (e.rig) {
      // The kiss resolves on arrival. Its follow-through does not grant kill rewards.
      this.battleTween({from:0,to:1,duration:430,onUpdate:tw=>{
        const p=tw.getValue();e.gestureAge=p*.42;
        sampleVillain(e,1,0,0);e.rig.apply();s.setAlpha(1-p*p);
      },onComplete:()=>s.destroy()},true,true);
      return;
    }
    this.tweens.add({ targets: s, alpha: 0, scale: 0.4, duration: 220, onComplete: () => s.destroy() });
  }

  escape(e) {
    e.dead = true;
    e.s.destroy();
    if (e.luring) {
      const a = e.luring;
      e.luring = null;
      this.removeAlly(a, 'An archer ran off with the Temptress!');
    }
    if (e.stolen) this.toast('The Cat Burglar got away!', '#ffb74d', W / 2, this.wallTop - 220);
  }

  heal(e, amt) {
    const h = Math.min(e.maxHp - e.hp, Math.round(amt));
    if (h <= 0) return;
    e.hp += h;
    this.dmgNumber(e.x + 30, e.y - e.s.displayHeight * 0.7, `+${h}`, false, true);
  }

  // Enchantress: glowing shields on nearby villainesses
  castShields(e) {
    const sh = e.def.shield;
    const near = this.enemies.filter(o => !o.dead && o !== e && o.shieldHp <= 0 && o.type !== 'bat' &&
      Phaser.Math.Distance.Between(o.x, o.y, e.x, e.y) < sh.radius * this.fieldScale)
      .sort((a, b) => b.y - a.y).slice(0, sh.max);
    e.lunge = 0.5;
    for (const o of near) {
      o.shieldMax = o.shieldHp = Math.round(o.maxHp * sh.share);
      this.fxBurst(this.fxFrost,5, o.x, o.y - o.def.hitY);
    }
    if (near.length) Sfx.play('pick');
  }

  // ---------------------------------------------------------------- Stages 13-17
  // Torn costume: the same frame on the matching torn sheet (half health; the Usurper's last phase).
  // The torn state persists through every pose. Body and marks share a
  // jagged clip on the outer garment. The silhouette changes even on Canvas.
  updateRippedPanel(e) {
    const crown=e.type==='usurper',s=e.s;
    if((!crown&&e.type!=='courtesan')||!s.setMask||!this.make?.graphics)return;
    // Keep the feet and their ground line. Restrict cuts to the fabric on the
    // left, staying clear of the legs and the hand carrying the prop.
    const w=crown?380:190,h=crown?500:280;
    const frame=Number(s.frame.name)%(crown?80:48);
    const charge=crown&&frame>=44&&frame<56;
    let m=s.gwRippedPanel;
    if(!m){
      const stencil=this.make.graphics({add:false}),mask=stencil.createGeometryMask();
      m=s.gwRippedPanel={stencil,mask};
      s.setMask(mask);
      s.once('destroy',()=>this.clearRippedPanel(s));
    }
    // Heights track each stride, including the higher windblown charge. The
    // second HD page uses the same pose landmarks as the first.
    const edge=crown?(charge?[362,322,294,287,291,270,247,240,231,227,238,291][frame-44]:
      frame<12?[355,341,332,331,321,315,322,321,325,335,339,351][frame]:frame>=74?314:355):
      frame<12?[201,194,192,190,188,185,185,181,180,183,187,196][frame]:198;
    if(m.edge!==edge){
      const H=edge/h;
      const seam=crown?
        [[.272,H+.132],[.250,H+.004],[.229,H+.116],[.211,H-.058],[.187,H+.055],
         [.177,H-.016],[.159,H+.019],[.142,H-.073],[.111,H-.009],[.061,H-.076]]:
        [[.357,H+.137],[.338,H-.019],[.298,H+.105],[.282,H-.053],[.253,H+.038],
         [.224,H-.053],[.199,H+.019],[.175,H-.083],[.119,H-.031],[.069,H-.103]];
      const points=[[-.02,-.02],[1.02,-.02],[1.02,1.02],[seam[0][0]+.009,1.02],[seam[0][0]-.014,.941],[seam[0][0]+.018,.878],...seam,[-.02,H-.07]];
      m.stencil.clear().fillStyle(0xffffff,1).fillPoints(points.map(([x,y])=>({
        x:(x-s.originX)*w,y:(y-s.originY)*h
      })),true);
      m.edge=edge;
    }
    // An off-list geometry mask does not go through configureField. Apply the
    // same viewport and boss projection explicitly, including hit recoil.
    const k=crown?(this.bossDrawScale||1):1;
    m.stencil.setPosition(s.x,this.fieldY(s.y)).setScale(s.scaleX*k,s.scaleY*k).setRotation(s.rotation);
  }

  clearRippedPanel(s) {
    const m=s.gwRippedPanel;
    if(!m)return;
    const wear=this.wearActors?.get(s)?.wear;
    if(wear?.mask===m.mask)wear.clearMask();
    if(s.mask===m.mask)s.clearMask();
    m.mask.destroy();m.stencil.destroy();s.gwRippedPanel=null;
  }

  // The torn standard remains legible on the smaller bare-armed costumes
  // where cutting another opening in the fitted fabric would clip a limb.
  drawTornHem(g,e) {
    const s=e.s, boss=e.def.boss, z=this.fieldZoom||1, k=boss?(this.bossDrawScale||1):1;
    this.updateRippedPanel(e);
    const size=boss?Math.max(.93,1.12*k):.80;
    const offset=(boss?164:89)*k;
    const x=clamp(s.x+offset*(e.tornSide??=s.x>W-offset-34?-1:1),34,W-34);
    const y=s.y-(boss?152:61)*k/z;
    const age=Math.max(0,this.t-e.tornAt);
    const flutter=this.reducedEffects?0:Math.sin(9*age+e.phase)*2;
    const patch=(color,vertices,alpha=1)=>{
      const points=[];
      for(let i=0;i<vertices.length;i+=2)
        points.push({x:x+vertices[i]*size,y:y+(vertices[i+1]+(vertices[i+1]>11?flutter:0))*size/z});
      g.fillStyle(color,alpha).fillPoints(points,true);
    };
    // Two frayed halves of a crimson standard hang from a gilded bar.
    // Negative space down the centre is visible with colour disabled.
    patch(0x241622,[-27,-24,26,-24,29,26,15,19,11,30,2,17,6,5,1,6,9,-14,2,-11,-1,-1,-6,1,-3,7,-9,23,-16,19,-25,32,-23,6]);
    patch(0xc57934,[-22,-20,-1,-20,-6,-6,-11,-2,-8,8,-11,17,-16,13,-22,23]);
    patch(0xa42631,[-19,-19,-1,-19,-6,-6,-11,-2,-8,8,-11,16,-16,12,-18,17]);
    patch(0xee5842,[-16,-18,-4,-18,-12,-4,-17,5]);
    patch(0xffe196,[-2,-19,1,-19,-6,-5,-9,-1,-6,7,-10,14,-9,7,-13,-3,-8,-7]);
    patch(0xe0a051,[11,-18,21,-18,24,19,14,12,11,24,6,15,10,1,6,1]);
    patch(0x83192a,[12,-18,18,-18,20,14,13,9,11,19,6,13,10,0,6,0]);
    patch(0xda3c35,[12,-16,15,-16,17,-4,13,-8,11,6,8,1]);
    patch(0xffe7b3,[11,-14,8,-1,12,-2,7,15,8,3,4,3]);
    patch(0x271623,[-34,-29,-25,-33,-22,-30,23,-30,26,-33,34,-29,34,-19,25,-17,21,-20,-22,-20,-26,-17,-34,-19]);
    patch(0xc28742,[-31,-26,-26,-30,-22,-27,24,-27,27,-30,31,-26,31,-21,26,-20,22,-23,-22,-23,-26,-20,-31,-21]);
    patch(0xffeca3,[-30,-26,-26,-30,-22,-27,24,-27,27,-30,30,-26,26,-25,-22,-25,-28,-24]);
    if(!this.reducedEffects&&age<.55){
      const t=age/.55, fall=95*t*t-37*t, travel=-13-52*t,fade=Math.min(1,(1-t)*3);
      patch(0x962a30,[travel,fall,travel+14,fall-9,travel-13,fall+12,travel-3,fall+1],fade);
      patch(0xffdf97,[travel+18,fall+27,travel+23,fall+19,travel-1,fall+32],fade);
    }
  }

  tearCostume(e) {
    if (e.torn || e.dead) return;
    const key = runnerExtraTex(e.anim, 'torn');
    if (!key || !this.textures.exists(key)) return;
    e.torn = true;e.tornAt=this.t;
    e.s.setTexture(key, Number(e.s.frame.name));
  }

  defendersNear(x, radius, y = null, wallZone = true) {
    return [this.hero, ...(this.allies || []), ...(this.royalGuards || [])].filter(a=>{
      if(!this.defenderAlive(a)||this.onWall(a)!==wallZone)return false;
      const s=this.defenderSprite(a), dx=(s.x-x)/radius;
      // The walkway is one lane despite stance offsets. Field decals are ellipses.
      return wallZone?Math.abs(dx)<=1:dx*dx+((s.y-y)/(radius*.7))**2<=1;
    });
  }

  // The prop or water burst is painted into the release cell; separate travel starts on the next one.
  afterRelease(fn) {
    this.battleTween({ from: 0, to: 1, duration: 70, onComplete: () => fn() }, true, true);
  }

  // Courtesan: a coin purse bribes an archer into idleness, or buys off gold when none are left.
  coinToss(e) {
    const d = e.def.bribe, free = this.freeAllies().filter(a => !(a.charmT > 0));
    const a = free.length ? this.combatChoice(free) : null;
    const at = this.defenderAim(a || this.hero), tx = at.x, ty = at.y;
    this.afterRelease(() => this.lob(e, this.textures.exists('gw-coin-purse') ? 'gw-coin-purse' : 'coin', null, tx, ty, 0.9, (tx,ty) => {
      Sfx.play('coin');
      this.fxBurst(this.fxSpark, 6, tx, ty);
      if (a && this.defenderAlive(a) && !a.lured) {
        a.charmT = Math.max(a.charmT, d.secs * Math.sqrt(this.seduce) * this.charmResistance()); this.tintAlly(a);
        this.toast('Bribed!', '#ffd54f', tx, ty - 80);
      } else if (!a) {
        const amt = Math.min(this.runGold, Math.max(3, Math.round(this.runGold * d.steal)));
        if (amt > 0) { this.cashFlow.bribes += amt; this.runGold -= amt; this.goldUi.set(this.runGold); this.toast(`-${amt} gold bribed away`, '#ffd54f', tx, ty - 100); }
      }
    }, 0.9, a||this.hero));
  }

  // Bathhouse Maiden: hot water leaves a cloud of steam that scalds defenders beneath it.
  hotWater(e) {
    const d = e.def.steam, pool = [this.hero, ...this.freeAllies()];
    const target = this.combatChoice(pool);
    const at = this.defenderAim(target), tx = at.x, ty = at.y + 40, dmg = e.dmg;
    const groundY=this.defenderSprite(target).y, wallZone=this.onWall(target);
    const ring = this.landingRing(tx,groundY,d.radius,0xbfeaff,wallZone);
    this.afterRelease(() => this.lob(e, 'dot', 0xcfefff, tx, ty, this.lobSpeedFor(e, tx, ty), () => {
      ring.done();
      Sfx.play('frost', { rate: .7 });
      this.fxBurst(this.fxPuff, 6, tx, ty);
      const s = this.textures.exists('gw-fx-steam')
        ? this.add.image(tx, ty, 'gw-fx-steam', 0).setOrigin(.5, .8).setScale(.85).setDepth(53).setAlpha(0) : null;
      this.hazards.push({ x: tx, y: groundY, wallZone, t: d.secs, age: 0, tick: 0, dmg: Math.min(6, dmg), radius: d.radius, s });   // capped per tick, like the Huntress's bolt
      this.toast('Scalding steam!', '#e3f6ff', tx, ty - 150, 30);
    }, 1.6));
  }

  updateHazards(dt) {
    if (!this.hazards?.length) return;
    for (const h of this.hazards) {
      h.t -= dt; h.age += dt; h.tick -= dt;
      if (h.s?.scene) h.s.setFrame(Math.floor(h.age * 10) % 8).setAlpha(Math.max(0, Math.min(.92, h.t / .5, h.age / .3)));
      if (h.tick <= 1e-7 && h.t > 1e-7) { h.tick += 1; for (const a of this.defendersNear(h.x, h.radius, h.y,h.wallZone)) this.hurtDefender(a, h.dmg, { kind: 'steam' }); }
    }
    for (const h of this.hazards) if (h.t <= 0) h.s?.destroy();
    this.hazards = this.hazards.filter(h => h.t > 0);
  }

  // Tavern Wench: an ale mug splashes every defender near the impact.
  mugToss(e) {
    const d = e.def.mug, pool = [this.hero, ...this.freeAllies()];
    const target = this.combatChoice(pool);
    const at = this.defenderAim(target), tx = at.x, ty = at.y, dmg = e.dmg;
    const groundY = this.defenderSprite(target).y, wallZone=this.onWall(target);
    const ring = this.landingRing(tx, groundY, d.radius, 0xffb347,wallZone);
    e.mugPending=true;
    this.afterRelease(() => {
      e.mugPending=false;
      e.actAge=Math.max(.07,e.actAge||0);
      this.lob(e, this.textures.exists('gw-ale-mug') ? 'gw-ale-mug' : 'boulder', null, tx, ty, this.lobSpeedFor(e, tx, ty), () => {
        ring.done();
        if (!this.playFx('gw-fx-ale', tx, ty, { scale: 1.1, depth: 53, fps: 16 })) this.fxBurst(this.fxPuff, 6, tx, ty);
        Sfx.play('hit');
        for (const a of this.defendersNear(tx, d.radius, groundY,wallZone)) this.hurtDefender(a, Math.min(12, dmg), { kind: 'splash' });   // capped (the Huntress's bolt caps at 16; this one splashes)
      }, 1.0);
    });
  }

  // Usurper Queen: alternately blows the ruler a kiss (smitten) and commands two followers forward.
  usurperCast(e) {
    e.casts = (e.casts || 0) + 1;
    if (e.casts % 2) { signalVillain(e, 'kiss'); this.blowKiss(e, true); return; }
    signalVillain(e, 'command');
    const d = e.def.command;
    this.toast('Rally to the crown!', '#ffd27a', e.x, e.y - 520, 34);
    Sfx.play('rage', { gain: .7 });
    this.fxBurst(this.fxSpark, 10, e.x, e.y - 380);
    if (this.enemies.filter(o => !o.dead).length >= (e.challenge?.openingCall?24:16)) return;
    for (let i = 0; i < d.n; i++) this.spawn(this.combatChoice(d.types), { x: e.x + (i ? 170 : -170), y: e.y - 20, usurperSummon:true });
  }

  // Wounded, she raises her shield now and then; in her last phase she tears free and storms the wall.
  usurperPhase(e, dt) {
    const d = e.def;
    if (!e.charging && e.hp > 0 && e.hp <= e.maxHp * d.charge.at) {
      e.charging = true; e.phase2 = true; e.shieldUpT = 0;
      this.tearCostume(e);
      e.speed *= d.charge.speed; e.dmg = Math.round(e.dmg * 1.3);
      e.ranged = false; e.stopY = this.wallTop + 22;
      if (e.state === 'shoot') e.state = 'walk';
      this.banner('THE USURPER CHARGES!', 'She storms the wall herself', '#ff9a8a');
      Sfx.play('rage');
      if (e.anim?.bossClips) { e.pendingSignal = 'last'; e.bossLockT = .7; }
      return;
    }
    if (!e.charging && e.hp <= e.maxHp * .7) {
      e.guardT = (e.guardT ?? 2) - dt;
      if (e.guardT <= 0 && !(e.shieldUpT > 0)) {
        e.guardT = d.guard.cd; e.shieldUpT = d.guard.secs;
        signalVillain(e, 'guard');
        this.toast('Royal aegis!', '#f2c0ff', e.x, e.y - 520, 34);
        Sfx.play('shield');
      }
    }
    if (e.shieldUpT > 0) {
      e.shieldUpT -= dt;
      const A = e.anim; if (e.shieldUpT <= 0 && e.bossClip === 'c' && A?.bossClips?.c) e.bossAge = A.bossClips.c.frames.length * .75 * (A.step || .07);   // lower the shield (her held loop ran the clock on)
    }
  }

  // Succubus: a wing swoop carries her forward over the arrows (airborne on cells 39-46).
  succubusSwoop(e, dt) {
    if(advanceSwoop(e,dt,e.state==='walk'&&e.y>40&&e.y<e.stopY-320)){
      signalVillain(e,'swoop');
      this.toast('Swoop!', '#ff9ad5', e.x, e.y - 520, 32);
    }
    if(e.airborne&&e.state==='walk'){
      e.blockB=null;
      // Landing must acquire a tower from the new position. Otherwise the
      // old siege spot can pull her back behind a tower she flew past.
      if(e.siegeT){
        e.siegeT=e.siegeSide=null;
        e.baseX=e.driftX=clamp(e.x-e.crowdX,70,W-70);
      }
      e.y=Math.min(e.stopY-30,e.y+e.def.swoop.dist/(DRAIN.landing-DRAIN.takeoff)*dt);
    }
  }

  placeDrainStream(e){
    const s=e.drainStream;
    if(!s||!s.scene||e.dead)return;
    const cell=Number(e.s.frame?.name),f=cell%80;
    const origin=DRAIN_LIPS[f], next=cell>=80&&f%12!==11?DRAIN_LIPS[f+1]:null;
    let [x,height]=origin||DRAIN_LIPS[0];
    if(next){x=(x+next[0])*.5;height=(height+next[1])*.5;}
    // As the next tail wind-up turns her away, fade the remaining beam once.
    if(f>=13&&f<=23)s.gwFade=Math.min(s.gwFade??1,Math.max(0,(17-f)/4));
    s.setAlpha(Math.min(s.gwFade??1,s.gwLife??1));
    const at=this.paintedPoint(this.hero,0,184), end=this.paintedPoint(e.s,x,height);
    const dx=end.x-at.x,dy=(end.y-at.y)*(this.fieldZoom||1);
    s.setPosition(at.x,at.y).setRotation(Math.atan2(dy,dx)).setDisplaySize(Math.hypot(dx,dy),110);
  }

  // Succubus: a draining kiss hits the wall, hurts the ruler and heals her. The stream runs from the
  // ruler toward her lips.
  succubusDrain(e) {
    const d = e.def.drainKiss, removed = this.hurtWall(e.dmg, e.x, true, e.def.name);
    if(this.over)return;
    if (this.textures.exists('gw-fx-drain')) {
      const s=this.add.image(0,0,'gw-fx-drain',0).setOrigin(0,.5).setDepth(53);
      const clean=()=>{if(e.drainStream===s)e.drainStream=null; s.destroy();};
      e.drainStream=s;
      this.placeDrainStream(e);
      this.battleTween({ from:0,to:16,duration:1000,
        onUpdate:tw=>{
          if(e.dead||!e.s?.scene||e.drainStream!==s){tw.stop();return;}
          s.setFrame(Math.floor(tw.getValue())%8);
          s.gwLife=Math.min(1,(16-tw.getValue())/4);
        },
        onComplete:clean,onStop:clean }, true);
    }
    this.hurtDefender(this.hero, d.dmg, { kind: 'drain', sourceType:e.type });
    if(this.over)return;
    this.heal(e, removed * d.heal + d.dmg * 4);
    this.toast('Life drained!', '#ff7fb8', e.x, e.y - 520, 32);
    Sfx.play('kiss');
  }

  // generic projectile from a villainess to a point
  // Splash throws (Wench's mug, Maiden's bath water) fly for LANDING_FLIGHT_MS and mark where they land,
  // so a player has time to move the ruler out of the ring.
  lobSpeedFor(e, tx, ty) {
    return Math.max(.05, Phaser.Math.Distance.Between(e.x, e.y - 150, tx, ty) / LANDING_FLIGHT_MS);
  }

  landingRing(x, groundY, radius, color,wallZone=true) {
    const g = this.add.graphics().setDepth(45).setPosition(x, groundY);
    const ry = Math.max(16, radius * (wallZone ? .28 : .7));
    const draw = (p) => {
      g.clear();
      g.fillStyle(color, .22 + .18 * p).fillEllipse(0, 0, radius * 2, ry * 2);
      g.lineStyle(12, 0x2a1406, .45).strokeEllipse(0, 0, radius * 2, ry * 2);
      g.lineStyle(8, color, .85 + .15 * p).strokeEllipse(0, 0, radius * 2, ry * 2);
      // An inner ring closes in on the outer one: when they meet, it lands.
      g.lineStyle(6, 0xffffff, .55 + .4 * p).strokeEllipse(0, 0, radius * 2 * (.25 + .75 * p), ry * 2 * (.25 + .75 * p));
    };
    draw(0);
    const tw = this.battleTween({ from: 0, to: 1, duration: LANDING_FLIGHT_MS + 70, onUpdate: (t) => draw(t.getValue()) }, true);
    // Safety net: never leave a ring behind if the throw is cancelled (battle ends, scene restarts).
    const kill = () => { if (g.scene) g.destroy(); };
    this.battleTween({ from: 0, to: 1, duration: LANDING_FLIGHT_MS + 600, onComplete: kill, onStop: kill }, true);
    return { done: () => { tw?.stop?.(); kill(); } };
  }

  lob(e, key, tint, tx, ty, speed, onHit, scale = 0.7, lock=null) {
    // Use the bow or wand's release pose for the visual origin. Flight time still
    // follows the encounter's original distance and speed.
    const flightDistance=Phaser.Math.Distance.Between(e.x,e.y-150,tx,ty);
    let sx=e.x, sy=e.y-150;
    if (e.rig?.armR && (e.type==='icewitch' || e.type==='cupid')) {
      sampleVillain(e,1,0,0);e.rig.apply();e.s.setPosition(e.x,e.y);
      const tip=e.type==='icewitch' ? [84.2,49] : [89.9,80];
      const point=e.rig.armR.getWorldTransformMatrix().transformPoint((tip[0]-64.25)*2,(tip[1]-57)*2);
      sx=point.x;sy=point.y;
    }
    if(e.type==='wench'&&e.s){
      const grip=this.paintedPoint(e.s,-32,110);
      sx=grip.x;sy=grip.y;
    }
    const p = this.add.image(sx, sy, key).setDepth(46).setScale(scale).setTint(tint ?? 0xffffff);
    if (!tint) p.clearTint();
    p.setRotation(Math.atan2(ty - sy, tx - sx) + Math.PI / 2);
    // Match the painted foreshortened tankard, then tumble during the same flight.
    const spin=e.type==='wench'?{scaleX:1,scaleY:1,angle:{from:35,to:this.reducedEffects?35:255}}:null;
    if(spin)p.setRotation(.62).setScale(1.52);
    e.lunge = 0.6;
    if(lock){
      const time=flightDistance/speed;
      const cast=e.type==='icewitch'&&e.anim?.act&&e.actClip==='basic'&&!e.rig
        ?e.iceRelease={actor:e,cell:0,held:true,until:Math.min(140,time*.45),shard:key==='gw-frost-shard'}:null;
      return this.trackedFlight(p,lock,sx,sy,time,onHit,false,cast);
    }
    this.battleTween({ targets: p, x: tx, y: ty, ...spin, duration: flightDistance / speed,
      onComplete: () => { p.destroy(); if (!this.over) onHit(); } }, false, true);
  }

  // Shards and Nova can arrive in either order, including during a tracked flight.
  applyChill(target,seconds) {
    if (target===this.hero) this.heroChillT=Math.max(this.heroChillT,seconds);
    else {
      target.frozenT=Math.max(target.frozenT,seconds);
      this.tintAlly(target);
    }
  }

  // Ice Witch: freezes an archer (or chills the ruler)
  iceShard(e) {
    const free = this.freeAllies().filter(a => !(a.frozenT > 0));
    const a = free.length ? this.combatChoice(free) : null;
    const tx = a ? a.x : this.hero.x, ty = (a ? a.s.y : this.hero.y) - 140;
    const secs = e.def.freeze.secs * Math.sqrt(this.seduce);
    const shard = this.textures.exists('gw-frost-shard');
    this.lob(e, shard ? 'gw-frost-shard' : 'enemy_arrow', shard ? null : 0x80deea, tx, ty, 1.0, (tx,ty) => {
      Sfx.play('frost');
      this.fxBurst(this.fxFrost,6, tx, ty);
      this.playFx('gw-fx-frost', tx, ty, { scale: 1.1, depth: 52 });
      Sfx.play('hit');
      if (!this.defenderAlive(a||this.hero)) return;
      this.applyChill(a||this.hero,secs);
      this.toast(a ? 'Frozen!' : `The ${this.ruler} is chilled!`, '#b3e5fc', tx, ty - (a ? 80 : 100));
    }, .7, a||this.hero);
  }

  // Lady Cupid: love arrow makes an archer shoot your own wall
  loveArrow(e) {
    const free = this.freeAllies().filter(a => !(a.defectT > 0));
    const a = free.length ? this.combatChoice(free) : null;
    const tx = a ? a.x : this.hero.x, ty = (a ? a.s.y : this.hero.y) - 140;
    this.lob(e, 'heart', null, tx, ty, 0.9, (tx,ty) => {
      this.fxBurst(this.fxHearts,8, tx, ty);
      Sfx.play('kiss');
      if (a && this.allies.includes(a) && !a.lured) {
        a.defectT = e.def.love.secs * Math.sqrt(this.seduce)*this.charmResistance(); a.defCd = 0.6; a.defectDmg = e.dmg;
        // Preserve the bow's actual pose when hit halfway through a friendly shot.
        const index=a.anim&&a.s.texture.key===animTex(a.anim)?a.anim.shoot.indexOf(Number(a.s.frame.name)):-1;
        const released=index>=0&&index>=a.anim.release;
        a.shotT=released ? .42*(index-a.anim.release)/(a.anim.shoot.length-a.anim.release):9;
        a.draw=released?0:Math.max(0,index);
        this.tintAlly(a); this.toast('Lovestruck!', '#ff80ab', tx, ty - 80);
      } else if (!a) { this.heroCharmT = Math.max(this.heroCharmT, charmSeconds(this.seduce)*this.charmResistance()); this.toast(`The ${this.ruler} is smitten!`, '#ff80ab', tx, ty - 100); }
    }, 0.45, a||this.hero);
  }

  defectShot(a) {
    a.shotT=0;
    if(a.anim)this.turnedArcherPose(a);
    const sx=a.s.x, sy=a.s.y-(a.anim?.bow?.[1]??214), tx=a.x+this.combatOffset(90),ty=this.wallTop+24;
    const p=this.add.image(sx,sy,'arrow').setDepth(45).setScale(.8).setTint(0xff6b8a).setRotation(0);
    // Lift from the upward-facing bow, then bend the enchanted shaft back
    // to the wall. Keep its original 220 ms flight and one registered hit.
    const bend=(tx>=sx?1:-1)*70;
    this.battleTween({targets:p,duration:220,onUpdate:tw=>{
      const t=tw.getValue(),u=1-t;
      const x=sx+(tx-sx)*t*t+bend*3*u*t*t;
      const y=sy+(ty-sy)*t*t-150*u*t;
      const dx=2*t*(tx-sx)+bend*3*t*(2-3*t),dy=2*t*(ty-sy)-150*(1-2*t);
      p.setPosition(x,y).setRotation(Math.atan2(dy,dx)+Math.PI/2);
    },onComplete:()=>{p.destroy();if(!this.over)this.hurtWall(a.defectDmg||5,tx,false,'Turned archer');}},false,true);
  }

  // Temptress: lures an archer off the wall and walks her away
  lure(e) {
    const free = this.freeAllies();
    if (!free.length) { this.blowKiss(e); return; }
    const a = this.combatChoice(free);
    a.lured = e; a.walking = true; e.luring = a;
    a.shotT=9;a.draw=0;
    a.escort={x:a.s.x,y:a.s.y,phase:0,time:0,left:e.x+46<a.s.x};
    a.charmT = a.frozenT = a.defectT = 0;
    a.s.setTint(0xff9ccf).setDepth(10.5);
    this.toast('An archer is being lured away!', '#ff80ab', a.x, this.wallTop - 160);
    Sfx.play('kiss'); buzz('light');
    this.battleTween({ targets: a.s, x: e.x + 46, y: e.y + 4, duration: 1800, ease: 'Sine.inOut',
      onComplete: () => { a.walking = false; if (a.lured === e && !e.dead) e.state = 'retreat'; } });
  }

  releaseAlly(a) {
    a.lured = null; a.walking = false; a.joining = false; a.returning = true;
    a.escort={x:a.s.x,y:a.s.y,phase:a.escort?.phase||0,time:0,left:a.x<a.s.x};
    this.stopActorTweens(a.s);
    a.s.setDepth(39);
    this.battleTween({ targets: a.s, x: a.x, y: a.baseY, alpha: 1, duration: 700, ease: 'Sine.inOut', onComplete: () => { a.returning = false; a.escort=null; this.tintAlly(a); } });
    this.toast('Archer rescued!', '#a5d6a7', a.x, this.wallTop - 160);
  }

  // Whip Mistress: yanks an archer off the wall for good
  whipYank(e) {
    const free = this.freeAllies();
    if (!free.length) return;
    const a = free.reduce((b, x) => Math.abs(x.x - e.x) < Math.abs(b.x - e.x) ? x : b);
    const g = this.add.graphics().setDepth(47);
    g.lineStyle(5, 0x4e342e).beginPath().moveTo(e.x + 20, e.y - 90).lineTo((e.x + a.x) / 2, Math.min(e.y, a.s.y) - 160).lineTo(a.x, a.s.y - 110).strokePath();
    this.tweens.add({ targets: g, alpha: 0, duration: 350, onComplete: () => g.destroy() });
    signalVillain(e,'yank');
    Sfx.play('hit'); e.lunge = 1;
    this.recordArcherRemoval(a);
    this.battleTween({ targets: a.s, x: e.x + 30, y: e.y + 10, angle: 90, alpha: 0, duration: 600, ease: 'Quad.in', onComplete: () => a.s.destroy() });
    this.toast('Whipped off the wall!', '#ff8a80', a.x, this.wallTop - 160);
    buzz('heavy');
  }

  // Pirate Queen: cannonballs that smash sections of the wall
  // Three cannonballs spread along the wall, each with a third of a normal shot's damage.
  pirateBarrage(e) {
    for (const [i, off] of [-260, 0, 260].entries())
      this.cannonball(e, Phaser.Math.Clamp(e.x + off + this.combatOffset(40), 80, W - 80), Math.max(1, Math.round(e.dmg / 3)), 820 + i * 90, i > 0, true, i);
  }

  cannonball(e, aimX = null, damage = e.dmg, duration = 900, quiet = false, flaming = false, slot = 0) {
    const tx = aimX ?? Phaser.Math.Clamp(e.x + this.combatOffset(220), 80, W - 80), ty = this.wallTop + 30;
    // Release on cell 30 for the cannon. The flaming volley is already
    // painted into cells 41–45, so its sprites take over at the last anchors.
    const painted = flaming ? 'gw-cannonball-fire' : 'gw-cannonball';
    let sx=e.x+50,sy=e.y-160,held=false,delay=0;
    const b = this.textures.exists(painted) ? this.add.image(sx, sy, painted).setDepth(47) : this.add.image(sx, sy, 'boulder').setDepth(47).setTint(0x37474f);
    if(e.anim?.bossClips&&e.s){
      const volley=flaming?[
        [[-148,227],[-139,397],[108,349]],
        [[-151,200],[-154,367],[117,299]],
        [[-153,196],[-152,337],[120,321]],
        [[-151,172],[-155,312],[102,283]],
        [[-151,172],[-143,316],[99,275]]
      ]:null;
      const place=([dx,above])=>{
        const at=this.paintedPoint(e.s,e.s.flipX?-dx:dx,above);
        sx=at.x;sy=at.y;
        b.setPosition(sx,sy);
      };
      place(volley?volley[0][slot]:[44,346]);
      b.setScale(flaming ? .34 : .28);
      if(e.pendingSignal==='basic'){
        held=flaming;
        if(held)b.setVisible(false);
        (e.cannonStarts??=[]).push(()=>{
          if(!b.scene)return false;
          if(!volley){place([44,346]);return false;}
          const row=volley[Number(e.s.frame.name)-41];
          if(held&&row){place(row[slot]);return true;}
          held=false;b.setVisible(true);return false;
        });
      }
    }
    e.lunge = 1;
    if (!quiet) Sfx.play('boom');
    this.battleTween({ from: 0, to: 1, duration,
      onUpdate: tw => {
        const ms=tw.getValue()*duration;
        if(held){
          delay=Math.min(ms,350);
          if(!e.dead&&e.s?.scene&&ms<=350+1e-6)return;
          held=false;b.setVisible(true);
        }
        const p=delay<duration?(ms-delay)/(duration-delay):1,arc=Math.sin(p*Math.PI);
        const rise=Math.min(260,Math.max(0,ty-sy)*.21);
        b.setPosition(Phaser.Math.Linear(sx,tx,p),Phaser.Math.Linear(sy,ty,p)-arc*rise);
        b.setScale(.8+arc*.4-(flaming ? .46 : .52)*Math.max(0,1-p*9));
      },
      onComplete: () => {
        b.destroy();
        if (this.over) return;
        if (!this.playFx('gw-fx-explosion', tx, ty, { scale: 1.1, depth: 52, fps: 20 })) this.fxBurst(this.fxBlast,18, tx, ty);
        this.fxBurst(this.fxDebris,12, tx, ty);
        this.hurtWall(damage, tx, true, 'Pirate cannonball');
      } }, true, true);
  }

  // On approach, offer one short, readable decision for each rival. The boss
  // remains vulnerable throughout. Timers run only on active battle ticks.
  beginBossChallenge(e) {
    const q=e.challenge={duration:3.2,left:3.2,hits:0,marks:[],done:false};
    const side=this.hero.x<W/2?845:235;
    const mark=(x,hold)=>q.marks.push({x,hold,age:0});
    switch(e.type){
      case 'boss':
        mark(220,.34);mark(860,.34);q.hint='Hold both flags in turn';
        break;
      case 'vampire':
        e.batT=e.def.bats.cd;
        q.hint='Shoot the linked bat';q.clip='b';
        break;
      case 'pirate':
        mark(side,.68);q.hint='Cannon · hold gold lane';q.clip='b';
        break;
      case 'empress':{
        e.novaT=e.def.nova.cd;
        const archer=this.freeAllies().find(a=>a.frozenT<=0&&Math.abs(a.x-this.hero.x)>135);
        q.ice=archer;
        mark(archer?.x??side,.6);
        if(archer){archer.frozenT=q.duration;this.tintAlly(archer);}
        q.hint=archer?'Thaw ally · hold blue lane':'Nova · hold blue lane';
        q.clip='b';
        break;
      }
      case 'usurper':
        q.hint='Stop orders · 3 ruler hits';q.clip='a';
        break;
      case 'succubus':
        e.swoopT=DRAIN.firstSwoop;q.duration=q.left=3.6;q.hint=drainCue(q);
        q.clip='b';
        break;
    }
    q.event={boss:e.type,wave:this.wave,start:this.t,outcome:'warning'};
    this.bossEvents.push(q.event);
    if(this.bossEvents.length>24)this.bossEvents.shift();
    this.bossAlertText=q.hint;this.bossAlertUntil=this.t+q.left;
  }

  // Hits and kills are discrete facts. Unlike holding a lane, they need
  // no elapsed time and still count while Frost or a phase locks the clock.
  creditBossCounter(e) {
    const q=e.challenge;
    const stopped=e.type==='usurper'?q.hits>=3:
      e.type==='vampire'&&q.link?.dead&&q.link.hp<=0;
    if(stopped)this.finishBossChallenge(e,true);
    return stopped;
  }

  updateBossChallenge(e,dt) {
    const q=e.challenge;
    if(q.done||this.creditBossCounter(e))return;
    if(!q.started){
      q.started=true;
      if(e.type==='vampire'){
        signalVillain(e,'bats');
        this.spawn('bat',{x:this.hero.x<W/2?825:255,y:e.y-65});
        q.link=this.enemies[this.enemies.length-1];
        if(q.link?.type!=='bat'){this.finishBossChallenge(e,true);return;}
        // Slow the linked bat until the tether resolves. Other bats retain dive speed.
        q.link.speed*=.42;
      }
    }
    // The archer's freeze expires on the ally clock, even if the counter
    // pauses. Losing the rescue target does not cancel the Nova or move its lane.
    if(q.ice&&(!this.allies.includes(q.ice)||q.ice.frozenT<=0||q.ice.lured)){
      q.ice=null;
      q.hint='Stop Nova · hold blue lane';
      this.bossAlertText=q.hint+' · '+Math.ceil(q.left)+'s';
    }
    const x=this.hero.x,standing=!this.heroOut;
    const drain=e.type==='succubus';
    const broken=drain&&tickDrainHold(q,e,standing?x:null,dt);
    if(counterPaused(e)){
      if(drain)this.bossAlertText=drainCue(q);
      if(e.type==='usurper')this.bossAlertText='Orders · ruler hits '+q.hits+'/3 · '+Math.ceil(q.left)+'s';
      this.bossAlertUntil=this.t+q.left;
      return;
    }
    q.left=Math.max(0,q.left-dt);
    for(const m of q.marks){
      if(m.age>=m.hold)continue;
      const guarding=this.royalGuards.some(a=>this.guardHoldingPost(a)&&Math.abs(a.postX-m.x)<90&&Math.abs(a.x-m.x)<90);
      m.age=standing&&Math.abs(x-m.x)<=94||guarding?Math.min(m.hold,m.age+dt):0;
    }
    // A linked bat that reached the wall has positive HP and never grants credit.
    if(e.type==='vampire'&&q.link?.dead){this.finishBossChallenge(e,false);return;}
    const counter=drain?broken:q.marks.length>0&&q.marks.every(m=>m.age>=m.hold);
    const detail=e.type==='usurper'?'Orders · ruler hits '+Math.min(3,q.hits)+'/3':
      drain?drainCue(q):q.hint;
    this.bossAlertText=detail+' · '+Math.ceil(q.left)+'s';
    this.bossAlertUntil=this.t+q.left;
    if(counter||!q.left)this.finishBossChallenge(e,counter);
  }

  finishBossChallenge(e,stopped) {
    const q=e.challenge;
    if(!q||q.done)return;
    q.done=true;
    const event=q.event;
    if(event){event.end=this.t;event.outcome=e.dead?'defeated':stopped?'interrupted':'released';}
    if(q.ice&&this.allies.includes(q.ice)&&q.ice.frozenT<=q.left+.12){
      q.ice.frozenT=0;this.tintAlly(q.ice);
    }
    if(q.link&&!q.link.dead)q.link.speed/=.42;
    this.bossAlertUntil=this.t+1.45;
    if(stopped){
      this.bossAlertText=e.dead?'Boss defeated':e.type==='succubus'?DRAIN_CLEAR:'Interrupted · strike now!';
      if(!e.dead){
        this.addImpact(e.x,e.y-e.def.hitY,0xffdf92,150);
        e.evoStagger=Math.max(e.evoStagger||0,1.2);
        Sfx.play('shield');
      }
      return;
    }
    this.bossAlertText='';
    this.bossAlertUntil=0;
    switch(e.type){
      case 'boss':
        e.warlord.reinforced=true;
        for(const m of q.marks)if(m.age<m.hold)this.spawn('grunt',{x:m.x,y:e.y-95});
        this.toast('Rally!', '#ffd0a1',e.x,e.y+72,34);
        break;
      case 'vampire':{
        // The release cell owns both health changes. Set it before a lethal
        // drain can stop this tick early and freeze the arena for the report.
        signalVillain(e,'drain');
        const clip=e.anim?.bossClips?.b;
        if(clip)e.s.setFrame(clip.frames[clip.release]);
        this.hurtDefender(this.hero,6,{kind:'drain',sourceType:e.type});
        if(!this.over)this.heal(e,e.maxHp*.045);
        break;
      }
      case 'pirate':
        signalVillain(e);
        this.cannonball(e,q.marks[0].x);
        break;
      case 'empress':
        e.novaT=0; // Resolved once by bossAbilities using the existing Nova rules.
        break;
      case 'usurper':
        q.openingCall=true;e.casts=1;this.usurperCast(e);q.openingCall=false;
        break;
      case 'succubus':
        signalVillain(e,'drain');this.succubusDrain(e);
        break;
    }
  }

  drawBossChallenge(g,e) {
    const q=e.challenge,y=this.wallTop-42;
    const strip=(x,yy,w,f,c)=>{
      g.fillStyle(0x0e1d27,.96).fillRoundedRect(x-w/2-4,yy-4,w+8,20,6);
      if(f>0)g.fillStyle(c,1).fillRect(x-w/2,yy,w*Math.min(1,f),12);
    };
    const c=e.type==='empress'?0x8cecff:e.type==='succubus'?0xff83c1:0xffdc78;
    strip(e.x,e.y+20,240,q.left/q.duration,c);
    for(const m of q.marks){
      const color=m.age>=m.hold?0x9df5a1:c;
      g.fillStyle(color,.13).fillRoundedRect(m.x-94,y-175,188,203,16);
      g.lineStyle(6,color,.95).strokeRoundedRect(m.x-94,y-175,188,203,16);
      if(e.warlord){
        g.lineStyle(7,color,1).lineBetween(m.x-18,y-144,m.x-18,y-48);
        g.fillStyle(color,1).fillTriangle(m.x-18,y-149,m.x+56,y-121,m.x-18,y-96);
      }else{
        g.fillStyle(color,1).fillTriangle(m.x-34,y-147,m.x+34,y-147,m.x,y-108);
      }
      strip(m.x,y-20,150,m.age/m.hold,color);
    }
    if(q.link&&!q.link.dead){
      const x=q.link.x,ly=q.link.y-30;
      g.lineStyle(6,0xff83bc,.9).lineBetween(e.x,e.y-240,x,ly);
      g.lineStyle(7,0xffecc0,1).strokeCircle(x,ly,58);
    }
    if(e.type==='succubus'){
      g.fillStyle(c,.17).fillRect(e.x-DRAIN.radius,y-135,2*DRAIN.radius,160);
      g.lineStyle(6,c,.9).strokeRect(e.x-DRAIN.radius,y-135,2*DRAIN.radius,160);
      g.lineStyle(6,c,.82).lineBetween(e.x,e.y-370*this.bossDrawScale/this.fieldZoom,this.hero.x,this.hero.y-190/this.fieldZoom);
      for(const sign of [-1,1]){
        const xx=e.x+sign*284;
        if(xx<35||xx>W-35)continue;
        g.fillStyle(0xadffd0,.95).fillTriangle(xx-sign*20,y-90,xx-sign*20,y-40,xx+sign*20,y-65);
      }
      strip(e.x,y-14,180,(q.breakAge||0)/DRAIN.hold,q.holdPaused?0xffce80:0xadffd0);
    }
    if(e.type==='usurper'){
      for(let i=0;i<3;i++)g.fillStyle(i<q.hits?0x9df5a1:c,1).fillCircle(e.x+(i-1)*38,e.y+57,12);
    }
  }

  // Resolve the health threshold before attacks, summons and Nova timers.
  // An active swoop, stagger or entrance cast must finish its own motion first.
  beginBossPhase(e) {
    const d=e.def;
    if ((d.bats || d.cannon || d.drainKiss) && !e.lastStand && e.hp > 0 && e.hp <= e.maxHp * .3) {
      e.lastStand = true;
      e.speed *= 1.4; e.dmg = Math.round(e.dmg * 1.25);
      if (d.cannon) e.cannonRate = .75;
      this.banner('LAST STAND', d.bats ? 'The Vampire Countess rises in fury' : d.drainKiss ? 'The Succubus spreads her wings in fury' : 'The Pirate Queen fights to the last', '#ff9a8a');
      Sfx.play('rage');
      if (e.anim?.bossClips) { e.pendingSignal = 'last'; e.bossLockT = .7; }
    }
    if (d.nova && !e.phase2 && e.hp <= e.maxHp / 2) {
      e.phase2 = true; e.speed *= 1.4; e.maidT = 0.6;
      if (e.anim?.bossClips) { e.pendingSignal = 'last'; e.bossLockT = .7; }
      this.banner('SHE CALLS HER MAIDENS!', 'The Ice Empress grows desperate', '#b3e5fc');
    }
  }

  // timed boss powers (work while walking too)
  bossAbilities(e, dt) {
    const d = e.def;
    if (d.command) this.usurperPhase(e, dt);
    if (d.swoop) this.succubusSwoop(e, dt);
    if (d.bats) {
      e.batT -= dt;
      if (e.batT <= 0) {
        e.batT = d.bats.cd;
        signalVillain(e,'bats');
        for (let i = 0; i < d.bats.n; i++) this.spawn('bat', { x: e.x + (i - 1) * 90, y: e.y - 180 - i * 20 });
        Sfx.play('kill');
      }
    }
    if (d.nova) {
      e.novaT -= dt;
      if (e.novaT <= 0) {
        e.novaT = d.nova.cd;
        signalVillain(e,'nova');
        for (const a of this.freeAllies()) this.applyChill(a,d.nova.secs);
        this.applyChill(this.hero,d.nova.secs);
        this.combatFlash(260, 120, 220, 255);
        this.fxBurst(this.fxFrost,30, W / 2, this.wallTop - 100);
        this.playFx('gw-fx-frost', W / 2, this.wallTop - 100, { scale: 5, depth: 53, fps: 14 });
        this.toast('Frost Nova!', '#b3e5fc', W / 2, this.wallTop - 260);
        Sfx.play('boom');
      }
      if (e.phase2) {
        e.maidT -= dt;
        if (e.maidT <= 0) {
          e.maidT = d.maidens.cd;
        signalVillain(e,'maidens');
          for (let i = 0; i < d.maidens.n; i++) this.spawn('icewitch', { x: e.x + (i - 1) * 170, y: e.y - 40 });
        }
      }
    }
  }

  updateCatapult(dt) {
    if (!this.st.catapult || (this.sandbox && !this.labConfig.fire)) return;
    this.catCd -= dt;
    if (this.catCd > 0) return;
    // find the densest cluster
    let best = null, bestN = 0;
    for (const e of this.enemies) {
      if (e.dead || this.onBattlement(e) || e.y < 80) continue;
      let n = 0;
      for (const o of this.enemies) if (!o.dead && !this.onBattlement(o) && Math.abs(o.x - e.x) < 170 && Math.abs(o.y - e.y) < 170) n++;
      if (n > bestN || (n === bestN && best && e.y > best.y)) { bestN = n; best = e; }
    }
    if(this.cardLv.siege){
      const boss=this.enemies.find(e=>!e.dead&&!e.airborne&&e.def.boss&&e.challenge?.done&&e.y>e.def.hitY);
      if(boss)best=boss;
    }
    if (!best) { this.catCd = 0.3; return; }
    // The catapult commits its aim, rank and shell together, before the painted wind-up.
    const L = this.st.catapult, shot=this.catapultShot(L);
    this.catCd += [5.5, 4.6, 3.8][L - 1];
    const cat = this.catapultSprite, painted = cat?.texture.key === 'gw-catapult';
    if (painted) {
      // Throw frames 1-8 play at 16 fps. Frame 5 paints the rock leaving the cup at (162, 22);
      // the flying boulder takes over from that spot when frame 6 (an empty cup) shows.
      const step = 1000 / 16, release = 5 * step, lead = release / 1000;
      const tx = best.x, ty = Math.min(this.wallTop - 10, best.y + (best.state === 'walk' ? best.speed * (0.85 + lead) : 0)) - (best.def.boss?best.def.hitY:30);
      let thrown = false;
      this.battleTween({ from: 0, to: 1, duration: 8 * step, ease: 'Linear',
        onUpdate: tw => {
          const ms = tw.getValue() * 8 * step, f = 1 + Math.min(7, Math.floor(ms / step));
          if (Number(cat.frame.name) !== f) cat.setFrame(f);
          if (!thrown && ms >= release) {
            thrown = true;
            this.flingBoulder(cat.x + (162 - 120) * cat.scaleX, cat.y + (22 - 180) * cat.scaleY, tx, ty, L, true, shot);
          }
        },
        onComplete: () => cat.setFrame(0)
      }, true, true);
      return;
    }
    const sx = CATAPULT_POS.x + 40, sy = CATAPULT_POS.y - 120;
    const flight = 0.85;
    const tx = best.x, ty = Math.min(this.wallTop - 10, best.y + (best.state === 'walk' ? best.speed * flight : 0)) - (best.def.boss?best.def.hitY:30);
    this.tweens.add({ targets: this.catapultSprite, scaleY: { from: 0.85, to: 1 }, duration: 260, ease: 'Back.out' });
    this.flingBoulder(sx, sy, tx, ty, L, false, shot);
  }

  catapultShot(rank) {
    return {dmg:this.st.dmg*(3.25+1.15*(rank-1)),siege:!!this.cardLv.siege};
  }

  // The rock's arc toward the cluster. A painted throw starts it small, at the size drawn in the cup.
  flingBoulder(sx, sy, tx, ty, L, fromCup, shot=this.catapultShot(L)) {
    const flight = 0.85;
    const b = this.add.image(sx, sy, 'boulder').setDepth(47);
    if (fromCup) b.setScale(0.4);
    this.battleTween({
      from: 0, to: 1, duration: flight * 1000,
      onUpdate: tw => {
        const p = tw.getValue();
        b.setPosition(Phaser.Math.Linear(sx, tx, p), Phaser.Math.Linear(sy, ty, p) - Math.sin(p * Math.PI) * 420);
        b.setScale((fromCup ? 0.4 + 0.5 * Math.min(1, p * 4) : 0.9) + Math.sin(p * Math.PI) * 0.6);
        b.rotation = p * 8;
      },
      onComplete: () => {
        b.destroy();
        if (!this.over) this.explode(tx,ty,185,shot.dmg,{source:'catapult',shot});
      }
    }, true, true);
  }

  // Visual warning rings follow the actual climb / attack state. No new vector character art.
  drawBreachArt(dt) {
    const g=this.breachG;g.clear();
    for(const e of this.enemies) {
      if(e.dead)continue;
      if(e.state==='climb') {
        const y=this.wallTop+44;
        g.fillStyle(0x422b22,.9).fillRoundedRect(e.x-48,y-7,96,14,7);
        if(e.climbProgress>0)g.fillStyle(0xf0aa68,1).fillRoundedRect(e.x-48,y-7,Math.max(2,96*e.climbProgress),14,Math.min(7,48*e.climbProgress));
        g.lineStyle(3,0xffb975,.85).strokeEllipse(e.x,y+19,90,26);
      } else if(this.onBattlement(e)) {
        g.lineStyle(3,0xff8370,.85).strokeEllipse(e.x,e.y-3,84,25);
        if(e.state==='dagger'&&e.atkT<=.35&&this.defenderAlive(e.defenderTarget)) {
          const at=this.defenderSprite(e.defenderTarget);
          g.lineStyle(3,0xffa090,.7).strokeEllipse(at.x,at.y-3,106,28);
        }
      }
    }
    for(const a of this.allies) {
      if(!this.defenderAlive(a))continue;
      const x=a.s.x,y=a.s.y+12,w=88;
      g.fillStyle(0x101b24,.9).fillRoundedRect(x-w/2,y,w,12,5);
      const p=battleRatio(a.hp,a.maxHp),trail=battleRatio(this.defenderTrailHp(a,a.hp),a.maxHp);
      if(trail>p)g.fillStyle(0xf2bb97).fillRoundedRect(x-w/2,y,w*trail,12,Math.min(5,w*trail/2));
      if(p>0)g.fillStyle(p>.35?0x82b7a1:0xe48b77).fillRoundedRect(x-w/2,y,w*p,12,Math.min(5,w*p/2));
    }
    for(const a of this.royalGuards||[]) {
      if(!this.defenderAlive(a))continue;
      const x=a.x,y=a.baseY+21,w=98,p=Math.max(0,a.hp/a.maxHp);
      g.lineStyle(2,0xe9ce82,.85).strokeEllipse(x,a.baseY-4,86,25);
      g.fillStyle(0x101b24,.94).fillRoundedRect(x-w/2,y,w,13,5);
      const trail=battleRatio(this.defenderTrailHp(a,a.hp),a.maxHp);
      if(trail>p)g.fillStyle(0xf2bb97).fillRoundedRect(x-w/2,y,w*trail,13,Math.min(5,w*trail/2));
      if(p>0)g.fillStyle(p>.35?0xe1bd69:0xe48b77).fillRoundedRect(x-w/2,y,w*p,13,Math.min(5,w*p/2));
    }
    for(const a of [this.hero,...this.allies,...(this.royalGuards||[])]){
      if(!this.defenderAlive(a))continue;
      const r=a.hitArt,s=this.defenderSprite(a),hp=a===this.hero?this.heroHp:a.hp,max=a===this.hero?this.heroMaxHp:a.maxHp;
      const pulse=r?Math.max(0,1-r.elapsed/.35):0;
      if(pulse>0){g.lineStyle(4,r.block?0xffdd94:0xff9c82,.8*pulse).strokeEllipse(s.x,s.y-3,108+18*(1-pulse),32+8*(1-pulse));}
      if(hp/max<=.25)g.lineStyle(2,0xee8e75,.55+.2*Math.sin(this.t*5)).strokeEllipse(s.x,s.y-3,118,37);
    }
    this.drawCommandArt(g);
    const target=this.manualTarget;
    if(target && !target.dead && this.onBattlement(target)) {
      const color=this.manualInRange()?0xffd36d:0xd1a78e;
      g.lineStyle(6,color,.98).strokeEllipse(target.x,target.y-4,120,38);
      g.lineStyle(2,color,.6).strokeEllipse(target.x,target.y-4,139,47);
      const y=target.y-((target.s?.displayHeight||260)+23)/this.fieldZoom;
      g.fillStyle(color,1).fillTriangle(target.x-11,y-10,target.x+11,y-10,target.x,y+6);
    }
  }

  drawBossState(g,e){
    if(e.drainStream)this.placeDrainStream(e);
    if(!e.airborne&&!(e.shieldUpT>0))return;
    const z=this.fieldZoom||1, k=this.bossDrawScale||1, x=e.s.x, y=e.s.y;
    if(e.airborne){
      // Detached shadow and wind marks show precisely how long a swoop lasts.
      const h=(this.reducedEffects?0:Math.sin((this.t||0)*14)*4);
      g.fillStyle(0x180e29,.45).fillEllipse(x,y,168*k,26*k/z);
      for(const d of [-1,1]){
        const cx=x+d*92*k,cy=y-(20+h)*k/z;
        g.lineStyle(6,0xf5b3ea,.9).lineBetween(cx-14*k,cy,cx,cy-14*k/z).lineBetween(cx,cy-14*k/z,cx+14*k,cy);
      }
    }
    if(!(e.shieldUpT>0))return;
    // Keep the protective rim even when a command replaces the painted cast.
    const cy=y-213*k/z, w=355*k, height=445*k/z;
    const pulse=this.reducedEffects?0:.07*Math.sin((this.t||0)*5);
    g.fillStyle(0xbf7bff,.09).fillEllipse(x,cy,w,height);
    g.lineStyle(13,0x451974,.62).strokeEllipse(x,cy,w,height);
    g.lineStyle(7,0xc483fc,.85+pulse).strokeEllipse(x,cy,w,height);
    g.lineStyle(2,0xffe6ff,.96).strokeEllipse(x,cy,w-7*k,height-8*k/z);
    // A shield crest on the outer rim distinguishes Aegis from a target ring.
    const cx=x+(x>W-225?-1:1)*w*.5,r=29*k,ry=r/z;
    g.fillStyle(0x3c184e,.98).fillRoundedRect(cx-r,cy-ry,r*2,ry*1.56,r*.35);
    g.fillTriangle(cx-r,cy+ry*.28,cx+r,cy+ry*.28,cx,cy+ry*1.25);
    const edge=0xffdf94;
    g.lineStyle(4,edge,.98);
    for(const dir of [-1,1]){
      const side=cx+r*dir;
      g.lineBetween(cx,cy-ry,side,cy-ry*.76)
       .lineBetween(side,cy-ry*.76,side,cy+ry*.34)
       .lineBetween(side,cy+ry*.34,cx,cy+ry*1.25);
    }
    g.fillStyle(edge,.95).fillTriangle(cx,cy-ry*.65,cx+r*.65,cy-ry*.47,cx,cy+ry*.74);
  }

  // ------------------------------------------------------------------ health bars
  drawBars() {
    const g = this.bars;
    g.clear();
    if(this.siegeMark)this.drawSiegeMark(g);
    // The same time, target and lane coordinates drive both the tell and the resolution.
    for(const e of this.enemies)if(!e.dead){
      if(e.challenge&&!e.challenge.done)this.drawBossChallenge(g,e);
      if(e.def.boss)this.drawBossState(g,e);
    }
    // Enchantress shields: the painted shield loop, or a drawn ring if the sheet isn't loaded.
    const painted = this.textures.exists('gw-fx-shield');
    this.shieldFx ||= new Map();
    for (const [e, s] of this.shieldFx) if (e.dead || e.shieldHp <= 0 || !painted || !this.enemies.includes(e)) { s.destroy(); this.shieldFx.delete(e); }
    for (const e of this.enemies) {
      if (e.dead || e.shieldHp <= 0) continue;
      const strength = e.shieldHp / Math.max(1, e.shieldMax);
      if (painted) {
        let s = this.shieldFx.get(e);
        if (!s) { s = this.add.image(0, 0, 'gw-fx-shield', 0); this.shieldFx.set(e, s); }
        s.setPosition(e.x, e.y - e.def.hitY).setScale((e.def.r + 22) * 2 / 190).setDepth((e.s?.depth || 40) + 0.5)
          .setAlpha(0.45 + 0.5 * strength).setFrame(this.reducedEffects?0:Math.floor(this.t / .09) % 8);
        continue;
      }
      g.lineStyle(5, 0xce93d8, 0.4 + 0.5 * strength).strokeCircle(e.x, e.y - e.def.hitY, e.def.r + 22);
      g.fillStyle(0xb388ff, 0.12).fillCircle(e.x, e.y - e.def.hitY, e.def.r + 22);
    }
    for (const e of this.enemies) {
      if(!e.dead&&e.torn)this.drawTornHem(g,e);
      if (e.dead || e.def.boss || (e.hp >= e.maxHp && !e.amazon)) continue;
      const w = e.def.r * 1.7, h = 12;
      const x = e.x - w / 2, y = e.s.y - (e.s.displayHeight * 0.95 + 8)/this.fieldZoom;
      g.fillStyle(0x101b24,.94).fillRoundedRect(x-2,y-2,w+4,h+4,5);
      g.fillStyle(0x542a31).fillRoundedRect(x,y,w,h,4);
      const fraction=battleRatio(e.hp,e.maxHp);if(fraction>0)g.fillStyle(e.burnT>0?0xf2a461:0xd87b73).fillRoundedRect(x,y,w*fraction,h,Math.min(4,w*fraction/2));
      if(e.amazon?.hp>0) {
        g.fillStyle(0x392d20,.95).fillRect(x-3,y-12,w+6,10);
        g.fillStyle(0xe4bb65).fillRect(x,y-10,w*e.amazon.hp/e.amazon.maxHp,6);
      }
    }
  }

  // ------------------------------------------------------------------ cards
  hasArcherSlot() {
    const allies=this.allies||[];
    return allies.length<MAX_ARCHERS && ALLY_SLOTS.some(x => !allies.some(a => a.x === x));
  }

  canRepositionArcher(a) {
    return !!a && a.hp>0 && !a.lured && !a.returning && !a.joining && !(a.defectT>0);
  }

  moveArcher(from,to) {
    if(this.waveActive || this.over || !ALLY_SLOTS.includes(to) || from===to)return false;
    const a=this.allies.find(o=>o.x===from), b=this.allies.find(o=>o.x===to);
    if(!this.canRepositionArcher(a) || (b&&!this.canRepositionArcher(b)))return false;
    const place=(unit,x)=>{unit.x=x;unit.s.x=x;unit.s.y=unit.baseY;unit.face=x<W/2?-1:1;unit.shotT=9;unit.defense=null;};
    if(b)place(b,from);place(a,to);
    this.firingArtKey='';
    return true;
  }

  placementButton(x,y,w,h,label,fill,action,opts={}) {
    const b=royalButton(this,x,y,w,h,label,action,{...opts,selected:fill===0xd9bd80});
    b.redraw=col=>{b.select(col===0xd9bd80);return b;};return b;
  }

  showTacticalBreak() {
    this.hideTacticalBreak();
    const y=this.L.top+350;
    const root=this.add.container(0,0).setDepth(91);
    const g=this.add.graphics();g.fillStyle(0x101b24,.95).fillRoundedRect(38,y-91,W-76,190,25);
    g.lineStyle(2,0xc9ae75,.7).strokeRoundedRect(38,y-91,W-76,190,25);root.add(g);
    const clock=txt(this,W/2,y-55,'',32,'#f6db98',{strokeThickness:0,shadow:false});root.add(clock);
    // Upgrade points can be saved for later, so an unspent point must not block these buttons.
    const arrange=this.placementButton(315,y+33,460,87,'Arrange archers',0x1d303d,()=>{
      if(this.modal||this.over||this.waveActive||!this.allies.some(a=>this.canRepositionArcher(a)))return;
      this.openArcherDeployment('arrange');
    },{size:34,name:'break:arrange'});
    const next=this.placementButton(540,y+33,320,87,'Next wave',0xd9bd80,()=>{
      if(this.modal||this.over||this.waveActive)return;
      this.nextWaveIn=.01;
    },{size:34,name:'break:next'});
    root.add([arrange,next]);
    if(this.endless&&endlessBoss(this.wave+1)){
      const n=this.wave+1,enabled=()=>this.bountyWave===n;
      const label=()=>enabled()?'Bounty on · +30% boss HP / +50% boss gold':'Bounty off · +30% boss HP / +50% boss gold';
      const toggle=royalButton(this,W/2,y+177,W-88,112,label(),()=>{
        if(this.modal||this.over||this.waveActive||this.wave+1!==n)return;
        this.bountyWave=enabled()?0:n;
        toggle.select(enabled()).setLabel(label());
      },{size:36,name:'endless:bounty',selected:enabled()});
      root.add(toggle);
    }
    this.tacticalBreak={root,clock,arrange,next};
    this.refreshTacticalBreak();
  }

  refreshTacticalBreak() {
    // A recruit or a rescued archer can reach the wall after this break opened.
    // Keep the original controls so the timer, keyboard focus and bounty persist.
    const bar=this.tacticalBreak;
    const seconds=Math.ceil(this.nextWaveIn);
    if(bar.seconds!==seconds){bar.seconds=seconds;bar.clock.setText(`Next wave in ${seconds}s`);}
    const ready=this.allies.some(a=>this.canRepositionArcher(a));
    if(bar.ready===ready)return;
    bar.ready=ready;
    bar.arrange.setVisible(ready);
    bar.next.x=ready?825:540;
    this.keyboardControls?.sync?.(true);
  }

  hideTacticalBreak() {
    if(this.tacticalBreak){this.tacticalBreak.root.destroy();this.tacticalBreak=null;}
  }

  openArcherDeployment(mode, done=null) {
    const recruit=mode==='recruit';
    if(this.over || (recruit&&!this.hasArcherSlot()) || (!recruit&&(this.waveActive||this.modal))) {done?.();return false;}
    this.modal='deployment';this.setBattlePaused(true);
    this.dismissDeployment=()=>{
      if(this.modal!=='deployment')return;
      this.deploymentRoot?.destroy();this.deploymentRoot=this.dismissDeployment=null;
      this.modal=null;
      if(recruit){
        // The point is only spent after a post is confirmed.
        this.pendingPicks++;this.starterChoice=!!this.restoreStarter;this.restoreStarter=false;
        this.openCardPick(this.treeFree&&!this.hasStartedWave);
      }else this.setBattlePaused(false);
    };
    const root=this.add.container(0,0).setDepth(1001);this.deploymentRoot=root;
    const H=this.H, cy=Math.max(this.L.top+360,Math.min(H-420,this.L.wallTop*.52+95));
    root.add(this.add.rectangle(0,0,W,H,0x08121e,.48).setOrigin(0).setInteractive());
    const bg=this.add.graphics();bg.fillStyle(0x101b24,.98).fillRoundedRect(24,cy-290,W-48,580,30);
    bg.lineStyle(3,0xc9ae75,.7).strokeRoundedRect(24,cy-290,W-48,580,30);root.add(bg);
    root.add(txt(this,W/2,cy-246,recruit?'DEPLOY AN ARCHER':'ARRANGE YOUR DEFENSE',43,'#f6db98',{strokeThickness:0,shadow:false}));
    const info=txt(this,W/2,cy-193,'',28,'#c9d6da',{strokeThickness:0,shadow:false,wrap:970});root.add(info);
    const g=this.add.graphics();root.add(g);
    const mapLeft=58,mapWidth=W-116,mapTop=cy-152,mapBottom=cy+53;
    const mx=x=>mapLeft+x/W*mapWidth;
    let selected=recruit?[275,805,450,630,100,980].find(x=>ALLY_SLOTS.includes(x)&&!this.allies.some(a=>a.x===x)):null;
    const slotButtons=[];
    const slotLabels=[];
    const select=x=>{
      if(this.modal!=='deployment')return;
      const a=this.allies.find(o=>o.x===x);
      if(recruit){if(!a)selected=x;}
      else if(selected==null){if(this.canRepositionArcher(a))selected=x;}
      else if(x===selected)selected=null;
      else if(this.moveArcher(selected,x))selected=null;
      refresh();
    };
    ALLY_SLOTS.forEach((x,i)=>{
      const b=this.placementButton(mx(x),cy+112,146,86,`${i+1}`,0x1d303d,()=>select(x),{size:31});
      slotButtons.push(b);root.add(b);
      const l=txt(this,mx(x),cy+168,'',22,'#c9d6da',{strokeThickness:0,shadow:false});slotLabels.push(l);root.add(l);
    });
    const finish=()=>{
      if(this.modal!=='deployment')return;
      if(recruit){if(!this.hasArcherSlot()||this.allies.some(a=>a.x===selected)||!ALLY_SLOTS.includes(selected))return;this.applyCard('ally',selected);}
      root.destroy();this.deploymentRoot=this.dismissDeployment=null;this.modal=null;
      this.drawFiringLanes();this.drawBreachArt(0);
      // The break was paused while arranging. Reopening it never adds time.
      if(done)done();else this.setBattlePaused(false);
    };
    const confirm=this.placementButton(recruit?715:W/2,cy+235,450,81,recruit?'Deploy archer':'Done',0xd9bd80,finish,{size:36,name:recruit?'Deploy archer':'Done'});root.add(confirm);
    if(recruit)root.add(this.placementButton(305,cy+235,300,81,'Back',0x1d303d,this.dismissDeployment,{size:34}));
    const refresh=()=>{
      g.clear();g.fillStyle(0x506744).fillRoundedRect(mapLeft,mapTop,mapWidth,mapBottom-mapTop,12);
      g.fillStyle(0xa69775,.65).fillRect(mx(440),mapTop,mx(640)-mx(440),mapBottom-mapTop);
      const half=firingHalfWidth(this.tier,true)/W*mapWidth;
      this.allies.forEach(a=>{if(!this.canRepositionArcher(a)&&!a.joining)return;g.fillStyle(0x88c4a5,.22).fillRect(mx(a.x)-half,mapTop,half*2,mapBottom-mapTop);g.lineStyle(2,0xa7d5b3,.55).strokeRect(mx(a.x)-half,mapTop,half*2,mapBottom-mapTop);});
      if(recruit&&selected!=null){g.fillStyle(0xf4d585,.24).fillRect(mx(selected)-half,mapTop,half*2,mapBottom-mapTop);g.lineStyle(3,0xf4d585,.9).strokeRect(mx(selected)-half,mapTop,half*2,mapBottom-mapTop);}
      g.fillStyle(0x96968b).fillRoundedRect(mapLeft,mapBottom-9,mapWidth,31,5);
      for(let i=0;i<ALLY_SLOTS.length;i++){
        const x=ALLY_SLOTS[i],a=this.allies.find(o=>o.x===x),chosen=selected===x;
        const enabled=recruit?!a:(selected==null?this.canRepositionArcher(a):!a||this.canRepositionArcher(a));
        slotButtons[i].setEnabled(enabled);slotButtons[i].redraw(chosen?0xd9bd80:enabled?0x1d303d:0x25323a);
        slotLabels[i].setText(a?`${Math.ceil(a.hp)} HP`:'Empty');
        const button=this.keyboardControls?.entries.get(slotButtons[i])?.button;
        if(button){
          const status=a?'Archer, '+Math.ceil(a.hp)+' HP'+(this.canRepositionArcher(a)?'':', unavailable'):'Empty';
          button.setAttribute('aria-label',`Slot ${i+1} of ${ALLY_SLOTS.length} from left, ${status}`);
          button.setAttribute('aria-pressed',String(chosen));
        }
        g.fillStyle(chosen?0xe6c46f:a?0x78b892:0x5b6258).fillCircle(mx(x),mapBottom+7,20);
        g.lineStyle(3,chosen?0xffe4a3:0xcedbc1,.95).strokeCircle(mx(x),mapBottom+7,20);
      }
      info.setText(recruit?`Choose a free position · ${this.allies.length}/${MAX_ARCHERS} archers deployed`:selected==null?'Tap an archer, then tap an empty slot or another archer to swap.':'Now choose a destination. Tap the selected archer to cancel.');
      confirm.setEnabled(!recruit || (selected!=null&&!this.allies.some(a=>a.x===selected)));
      const slot=ALLY_SLOTS.indexOf(selected)+1;
      const next=recruit?'Deploy archer to slot '+slot+' from left':'Done arranging archers';
      confirm.setLabel(recruit?'Deploy archer · '+slot:'Done');
      this.keyboardControls?.entries.get(confirm)?.button.setAttribute('aria-label',next);
      if(this.keyboardControls?.live)this.keyboardControls.live.textContent=slot?'Slot '+slot+' selected. '+(recruit?next:'Choose destination.'):'Choose an archer to move.';
    };
    refresh();return true;
  }

  dealCards(previous=[]) {
    // One guaranteed recruit slot, two random upgrades. Joining/lured archers still occupy slots.
    const avail = CARDS.filter(c=>c.id!=='ally'&&!c.legendary&&this.cardAvailable(c));
    for(let i=avail.length-1;i>0;i--){const j=Math.floor(this.rewardRandom()*(i+1));[avail[i],avail[j]]=[avail[j],avail[i]];}
    const pick = [];
    if(this.hasArcherSlot()) pick.push(CARDS.find(c=>c.id==='ally'));
    if(this.wave === 0 || this.hasStartedWave === false) {
      const offense=avail.find(c=>['multishot','rapid','power'].includes(c.id));
      if(offense) pick.push(offense);
    }
    const evolution=avail.find(c=>c.requires);if(evolution&&pick.length<3)pick.push(evolution);
    if(!this.endless&&this.stageIndex>=1&&!this.hasStartedWave&&pick.length<3){const guard=avail.find(c=>c.id==='royalGuard');if(guard)pick.push(guard);}
    for(const c of avail) if(pick.length<3 && !pick.includes(c)) pick.push(c);
    if(previous.length&&pick.every(card=>previous.includes(card))){
      const alternative=avail.find(card=>!previous.includes(card));
      if(alternative)pick[pick.length-1]=alternative;
    }
    if(pick.length<3)pick.push(FEAST);
    if(!this.sandbox){
      const legends=CARDS.filter(c=>c.legendary&&this.cardAvailable(c));
      if(legends.length&&this.rewardRandom()<LEGENDARY_CARD_CHANCE)pick[pick.length-1]=legends[Math.floor(this.rewardRandom()*legends.length)];
      else if(this.rewardRandom()<GOLD_CARD_CHANCE){
        const i=pick.findIndex(c=>c&&c!==FEAST&&!c.requires&&!c.legendary&&c.max>1&&this.canDoubleRank(c.id));
        if(i>=0)pick[i]=goldCard(pick[i]);
      }
    }
    return pick;
  }

  openCardDeal(free = false) {
    if(this.over||this.modal||this.pendingPicks<=0)return;
    this.clearCoinPreview();
    this.modal='cards';this.upgradeCardView=null;this.setBattlePaused(true);this.pickWait=0;
    if(!free){Sfx.play('click');buzz('light');}
    const initialDeal=this.dealCards();
    const alternatives=CARDS.some(c=>this.cardAvailable(c)&&!initialDeal.includes(c));
    const canReroll=this.rerolls>0&&alternatives;
    const canDefer=this.hasStartedWave&&!free;
    const H=this.H,footer=canReroll||canDefer?96:0,panelH=612+footer,base=H-this.L.bottom-20,panelY=base-panelH,cy=panelY+350;
    const root=this.add.container(0,0).setDepth(1000);this.cardRoot=root;
    root.add(this.add.rectangle(0,0,W,H,0x09141e,.28).setOrigin(0).setInteractive());
    root.add(royalPanel(this,18,panelY,W-36,panelH,{fill:ROYAL_UI.bg,edge:0xc9ae75,alpha:.98}));
    root.add(royalText(this,43,panelY+35,free?'PREPARE YOUR DEFENSE':'UPGRADE READY',25,ROYAL_UI.label,{ox:0,bold:true}));
    root.add(royalText(this,43,panelY+79,free?'Choose a starting upgrade':'Choose your next upgrade',44,ROYAL_UI.cream,{ox:0,serif:true,bold:true,maxWidth:735}));
    root.add(royalText(this,W-45,panelY+38,`${this.pendingPicks} PICK${this.pendingPicks===1?'':'S'} LEFT`,23,ROYAL_UI.muted,{ox:1,bold:true}));
    root.add(royalText(this,W-45,panelY+81,'BATTLE PAUSED',22,ROYAL_UI.muted,{ox:1,bold:true}));
    const cardsC=this.add.container(0,0);root.add(cardsC);
    let shown=initialDeal;
    const deal=cards=>{shown=cards;cardsC.removeAll(true);cards.forEach((card,i)=>{const c=this.makeCard(card,W/2+(i-(cards.length-1)/2)*350,cy,()=>this.chooseCard(card,free));cardsC.add(c);c.setAlpha(0);this.tweens.add({targets:c,alpha:1,duration:150,delay:i*30,ease:'Sine.out'});});};deal(initialDeal);
    if(canDefer){root.add(royalButton(this,canReroll?W/2+200:W/2,base-55,canReroll?360:420,72,'Save for later',()=>this.deferCardPick(),{size:30,name:'battle:later'}));}
    if(canReroll){const rb=royalButton(this,canDefer?W/2-200:W/2,base-55,canDefer?360:365,72,`Reroll (${this.rerolls})`,()=>{if(this.rerolls<=0)return;this.rerolls--;rb.setLabel(`Reroll (${this.rerolls})`);if(this.rerolls<=0)rb.setEnabled(false);deal(this.dealCards(shown));},{size:32,name:'battle:reroll'});root.add(rb);}
    root.setAlpha(0).setY(70);this.tweens.add({targets:root,alpha:1,y:0,duration:210,ease:'Cubic.out'});
  }

  // ------------------------------------------------------------------ upgrade tree
  // The Upgrade button (and the starting picks) open a full-screen tree with three painted
  // branches. Each pick is a point to spend on any open node. Tier II opens after two points in
  // that branch; evolutions open once both of their parent upgrades are learned. Fortune keeps the
  // rarity system: a Legendary offer at the top, and now and then one node shines Gold (x2).
  // Upgrades that do something on the spot (call an archer, recruit a guard, heal, feast) are not
  // skills: their card says what happens instead of "Learn".
  treeNodeWords(id) {
    if(id==='shieldMastery'&&this.guardBlockPercent()>=70)return {verb:'Learn',done:'At cap',full:'MAXIMUM BLOCK · 70%',why:'Guard block capped at 70%'};
    const A={
      ally:{verb:'Call',done:'All Called',full:'ALL ARCHERS CALLED',rank:(l,n,m)=>`ARCHERS ON THE WALL ${l} → ${n} / ${m}`,why:'All archer posts are filled'},
      royalGuard:{verb:'Recruit',done:'Recruited',full:'GUARD RECRUITED',rank:(l,n,m)=>`GUARDS ${l} → ${n} / ${m}`,why:'Every guard post is filled'},
      medic:{verb:'Heal',done:'Used',full:'ALL HEALS USED',rank:(l,n,m)=>`HEAL ${n} OF ${m}`,why:'All heals used'},
      feast:{verb:'Feast'}};
    return A[id]||{verb:'Learn',done:'Learned',full:'FULLY LEARNED',rank:(l,n,m)=>`RANK ${l} → ${n} / ${m}`,why:'Fully learned'};
  }
  treeNode(id) { return id==='feast'?FEAST:CARDS.find(c=>c.id===id); }
  treeBranchPoints(branch) {
    return this.pointsSpent?.[branch.id]||0;
  }
  treeNodeState(branch,tier,id) {
    const card=this.treeNode(id);if(!card)return {state:'locked',why:''};
    const lvl=id==='feast'?0:this.upgradeLevel(id);
    const max=id==='royalGuard'?this.guardCapacity():id==='feast'?99:id==='shieldMastery'?this.shieldRankCap():card.max;
    if(lvl>=max)return {state:'max',lvl,max,why:this.treeNodeWords(id).why||'Fully learned'};
    if(tier===1&&this.treeBranchPoints(branch)<2)return {state:'locked',lvl,max,why:`Spend 2 points in ${branch.title} to open Tier II`};
    if(card.requires&&!card.requires.every(r=>this.upgradeLevel(r)>0))
      return {state:'locked',lvl,max,why:'Needs '+card.requires.map(r=>this.treeNode(r)?.name||r).join(' + ')};
    if(card.needs==='guard'&&!this.upgradeLevel('royalGuard'))return {state:'locked',lvl,max,why:'Needs a Royal Guard'};
    if(card.needs==='ally'&&!this.upgradeLevel('ally'))return {state:'locked',lvl,max,why:'Needs an archer on the wall'};
    if(id!=='feast'&&!this.cardAvailable(card))
      return {state:'locked',lvl,max,why:id==='ally'?'No free archer post':id==='medic'?'Everyone is at full health':'Not available now'};
    return {state:'open',lvl,max,why:''};
  }
  treeBranches() {
    const ruler=this.ruler==='king'?'King':'Queen';
    return [
      {id:'bow',title:`The ${ruler}'s Bow`,color:0xe2b765,art:'bow',
        tiers:[['power','rapid','multishot'],['crit','pierce','fire','frost','bomb'],['executioner','storm','phoenix','glacial']]},
      {id:'def',title:'Defenders',color:0x8fc7a6,art:'def',
        tiers:[['ally','royalGuard','guard'],['daggerTraining','swordMastery','shieldMastery','physician','reinforcements'],['battalion']]},
      {id:'crown',title:'Castle & Crown',color:0xb79ae6,art:'crown',
        tiers:[['masonry','catapult','medic'],['ironWill','feast'],['siege']]}
    ];
  }
  // One roll per point granted: maybe a Legendary offer, maybe one open node turns Gold.
  rollFortune() {
    if(this.sandbox)return;
    const legends=CARDS.filter(c=>c.legendary&&this.cardAvailable(c));
    if(!this.fortuneId&&legends.length&&this.rewardRandom()<LEGENDARY_CARD_CHANCE)this.fortuneId=legends[Math.floor(this.rewardRandom()*legends.length)].id;
    if(!this.goldNodeId&&this.rewardRandom()<GOLD_CARD_CHANCE)this.pickGoldNode();
  }
  fortuneRoll(){return this.rewardRandom?this.rewardRandom():Math.random();}
  canDoubleRank(id) {
    if (['ally','royalGuard','reinforcements','feast','medic'].includes(id)) return false;
    const b=this.treeBranches().find(b=>b.tiers.some(row=>row.includes(id)));
    if(!b)return false;
    const st=this.treeNodeState(b,b.tiers.findIndex(row=>row.includes(id)),id);
    return st.state==='open'&&st.lvl+2<=st.max;
  }
  pickGoldNode() {
    const opts=CARDS.filter(c=>c.id!==this.goldNodeId&&c.max>1&&this.canDoubleRank(c.id));
    if(!opts.length)return false;
    this.goldNodeId=opts[Math.floor(this.fortuneRoll()*opts.length)].id;
    return true;
  }
  seekFortune(){
    if(this.rerolls<=0||this.fortuneId)return false;
    const legends=CARDS.filter(c=>c.legendary&&this.cardAvailable(c));
    if(legends.length&&this.fortuneRoll()<.35)this.fortuneId=legends[Math.floor(this.fortuneRoll()*legends.length)].id;
    else if(!this.pickGoldNode()){
      if(!legends.length){this.toast('No new Fortune available','#ffe082',W/2,this.wallTop-170,30);return false;}
      this.fortuneId=legends[Math.floor(this.fortuneRoll()*legends.length)].id;
    }
    this.rerolls--;return true;
  }

  openCardPick(free = false) {
    if(this.over||this.modal||this.pendingPicks<=0)return;
    this.clearCoinPreview();
    this.modal='cards';this.upgradeCardView=null;this.setBattlePaused(true);this.pickWait=0;
    if(!free){Sfx.play('click');buzz('light');}
    this.treeFree=free;this.treeSel=null;
    if(this.goldNodeId&&!this.canDoubleRank(this.goldNodeId))this.goldNodeId=null;
    if(this.fortuneId&&!this.cardAvailable(this.treeNode(this.fortuneId)))this.fortuneId=null;
    const root=this.add.container(0,0).setDepth(1000);this.cardRoot=root;
    root.setAlpha(0).setY(50);this.tweens.add({targets:root,alpha:1,y:0,duration:220,ease:'Cubic.out'});
    this.drawUpgradeTree();
  }

  drawUpgradeTree() {
    const root=this.cardRoot;if(!root)return;
    this.upgradeCardView=null;root.removeAll(true);
    const H=this.H,top=this.L.top,bottom=H-this.L.bottom,free=this.treeFree,branches=this.treeBranches();
    root.add(this.add.rectangle(0,0,W,H,0x070d13,.94).setOrigin(0).setInteractive());
    // Header
    root.add(royalText(this,48,top+40,this.queuedRank?this.queuedRankText():free?'PREPARE YOUR DEFENSE':'ROYAL UPGRADES',26,ROYAL_UI.label,{ox:0,bold:true,maxWidth:610}));
    root.add(royalText(this,48,top+92,`${this.pendingPicks} point${this.pendingPicks===1?'':'s'} to spend`,50,ROYAL_UI.cream,{ox:0,serif:true,bold:true,maxWidth:600}));
    // Always closable: unspent points wait on the Upgrade button (starting picks included, so a
    // late-wave practice start with points nothing can take never traps the player).
    root.add(royalButton(this,867,top+75,350,122,'Save for later',()=>this.closeUpgradeTree(),{size:30,name:'battle:later'}));
    let y=top+150;
    if(this.starterChoice){
      const cy=top+(bottom-top)*.48;
      root.add(royalText(this,W/2,cy-505,'Choose your first upgrade',62,ROYAL_UI.cream,{bold:true,serif:true,maxWidth:970}));
      root.add(royalText(this,W/2,cy-425,'Tap a card for details. The battle is paused.',36,ROYAL_UI.muted));
      for(const [bi,id,desc] of [[0,'power',this.goldNodeId==='power'?'Gold · Each hit deals\n50% more damage.':'Each hit deals\n25% more damage.'],[1,'ally','Place an archer to\ncover a second lane.']]){
        const b=branches[bi],x=293+bi*494;
        root.add(this.treeNodeView(b,0,id,x,cy-128,210,462,402));
        root.add(royalText(this,x,cy+144,desc,38,'#f5e8cb',{align:'center',maxWidth:464}));
      }
      root.add(royalButton(this,W/2,cy+333,680,124,'View all upgrades',()=>{this.starterChoice=false;this.drawUpgradeTree();},{size:38,name:'tree:allChoices'}));
      root.add(royalPanel(this,54,cy+464,972,226,{fill:0x14232e}));
      root.add(royalText(this,W/2,cy+507,'Gold collects automatically at wave end.',37,'#ffdf96',{bold:true,maxWidth:916}));
      root.add(royalText(this,W/2,cy+602,'Collect early only if you need the Market.\nYou stop firing while away. Tap empty ground to return.',34,ROYAL_UI.cream,{align:'center',maxWidth:912}));
      return;
    }
    // Fortune: a Legendary offer, or a Royal Seer button to try for one.
    const fortune=this.fortuneId?this.treeNode(this.fortuneId):null;
    if(fortune||this.rerolls>0){
      const box=this.add.container(0,y);const g=this.add.graphics();
      g.fillStyle(fortune?0x2c1f2c:0x15232d,1).fillRoundedRect(36,0,W-72,118,20);
      g.lineStyle(fortune?4:2,fortune?0xffa94d:0x58707c,1).strokeRoundedRect(36,0,W-72,118,20);box.add(g);
      if(fortune){
        const badge=this.upgradeBadgeKey(fortune);
        if(this.textures.exists(badge))box.add(this.add.image(108,59,badge).setDisplaySize(86,86));
        box.add(royalText(this,170,32,'ROYAL FORTUNE · LEGENDARY',22,'#ffb870',{ox:0,bold:true}));
        box.add(royalText(this,170,74,fortune.name,39,ROYAL_UI.cream,{ox:0,bold:true,maxWidth:600}));
        box.add(royalButton(this,925,59,200,80,'View',()=>this.openUpgradeCard(null,0,this.fortuneId,true),{primary:true,size:32,name:'tree:fortune'}));
        const halo=this.add.graphics();halo.lineStyle(10,0xffa94d,.35).strokeRoundedRect(30,-6,W-60,130,24);box.addAt(halo,0);
        this.tweens.add({targets:halo,alpha:{from:.3,to:1},duration:600,yoyo:true,repeat:-1});box.once('destroy',()=>this.tweens.killTweensOf(halo));
      }else{
        box.add(royalText(this,70,40,'ROYAL SEER',22,ROYAL_UI.label,{ox:0,bold:true}));
        const eligibleGold=CARDS.some(c=>c.id!==this.goldNodeId&&c.max>1&&this.canDoubleRank(c.id));
        const eligibleLegend=CARDS.some(c=>c.legendary&&this.cardAvailable(c));
        const odds=eligibleGold?(eligibleLegend?'35% Legendary · 65% new Gold ×2':'100% new Gold ×2'):eligibleLegend?'100% Legendary':'No eligible upgrade yet';
        box.add(royalText(this,70,80,odds,27,ROYAL_UI.muted,{ox:0,maxWidth:640}));
        box.add(royalButton(this,905,59,240,80,`Seek (${this.rerolls})`,()=>{
          if(!this.seekFortune())return;Sfx.play('levelup');
          this.drawUpgradeTree();
        },{size:30,name:'tree:seer'}));
      }
      root.add(box);y+=140;
    }
    // Accessible branch tabs. The overview keeps the original three paintings.
    const tab=Number.isInteger(this.treeTab)?this.treeTab:0;
    const activate=i=>{this.treeTab=i;this.drawUpgradeTree();};
    ['Bow','Defenders','Castle','Overview'].forEach((label,i)=>{
      const glow=branches[i]?.tiers.flat().includes(this.goldNodeId);
      root.add(royalButton(this,162+i*252,y+64,242,124,label+(glow?' ×2':''),()=>activate(i),
        {name:'tree:tab'+i,selected:i===tab,size:36,accessibleLabel:(branches[i]?.title||label)+(glow?' Gold bonus available':'')}));
    });
    y+=145;
    const artKey=b=>b.art==='def'?'gw-tree:defenders':b.art==='bow'?this.treeArtKeys?.bow:this.treeArtKeys?.crown;
    const paint=(b,x,yy,w,h,retry=true)=>{
      const key=artKey(b);
      if(!key||!this.textures.exists(key)){
        if(retry&&this.load?.isLoading?.())this.load.once('complete',()=>{
          if(root.active&&root===this.cardRoot&&tab===(this.treeTab||0)&&key===artKey(b))paint(b,x,yy,w,h,false);
        });
        return;
      }
      const im=this.add.image(0,0,key).setOrigin(0,0),scale=Math.max(w/im.width,h/im.height);
      const pad=(im.width*scale-w)*.5;
      im.setCrop(pad/scale,0,w/scale,h/scale).setScale(scale).setPosition(x-pad,yy);root.add(im);
    };
    if(tab===3){
      const artH=Math.min(460,Math.max(235,bottom-y-915));
      branches.forEach((b,i)=>{
        const x=196+i*344,pts=this.treeBranchPoints(b);
        root.add(royalPanel(this,x-165,y,330,bottom-y-32,{fill:0x14232e,edge:b.color}));
        paint(b,x-159,y+6,318,artH);
        root.add(royalText(this,x,y+artH+54,b.title,36,ROYAL_UI.cream,{bold:true,serif:true,maxWidth:300}));
        root.add(royalText(this,x,y+artH+109,`${pts} spent`,31,ROYAL_UI.muted));
        let ty=y+artH+208;
        const step=Math.min(200,(bottom-ty-176)/3);
        b.tiers.forEach((ids,t)=>{
          const available=ids.filter(id=>this.treeNodeState(b,t,id).state==='open').length;
          root.add(royalText(this,x,ty-25,['Tier I','Tier II','Evolutions'][t],36,ROYAL_UI.label,{bold:true}));
          root.add(royalText(this,x,ty+27,available?available+' available':'None ready',31,ROYAL_UI.cream,{maxWidth:289}));
          ty+=step;
        });
        root.add(royalButton(this,x,bottom-126,282,130,'View',()=>activate(i),{name:'tree:overview'+i,size:39,primary:true,accessibleLabel:'Open '+b.title}));
      });
      return;
    }
    const b=branches[tab]||branches[0],pts=this.treeBranchPoints(b);
    const rows=b.tiers.reduce((n,ids)=>n+Math.ceil(ids.length/3),0);
    const band=54,room=bottom-y-32,head=Math.min(342,Math.max(108,room-rows*200-3*band));
    const pitch=Math.min(302,(room-head-3*band)/rows);
    root.add(royalPanel(this,36,y,W-72,head,{fill:0x14232e,edge:b.color}));
    const picW=Math.min(280,head*1.16);
    paint(b,42,y+5,picW,head-10);
    const center=40+picW+(W-80-picW)/2;
    root.add(royalText(this,center,y+head*.34,b.title,48,ROYAL_UI.cream,{bold:true,serif:true,maxWidth:W-140-picW}));
    root.add(royalText(this,center,y+head*.72,`${pts} spent  ·  Tap a tile for details`,32,ROYAL_UI.muted,{maxWidth:W-140-picW}));
    y+=head;
    b.tiers.forEach((ids,tier)=>{
      const label=['TIER I',pts<2?'TIER II   ·   SPEND '+(2-pts)+' MORE':'TIER II','EVOLUTIONS'][tier];
      root.add(royalText(this,48,y+band/2,label,29,ROYAL_UI.label,{bold:true,ox:0}));
      y+=band;
      ids.forEach((id,i)=>{
        const row=Math.floor(i/3),count=Math.min(3,ids.length-3*row),nx=W/2+(i%3-(count-1)/2)*341;
        root.add(this.treeNodeView(b,tier,id,nx,y+pitch*(row+.5),Math.min(190,pitch-71),328,pitch-10));
      });
      y+=pitch*Math.ceil(ids.length/3);
    });
  }

  // The upgrade up close: its painting (screens/upgrades/<id>.webp once painted; until then the
  // branch painting), what it does, and Learn / Take.
  upgradePreview(card,st,gold=false){
    const id=card.id,lv=st.lvl||0,n=Math.min(st.max||1,lv+(gold?2:1));
    const block=this.guardBlockPercent(n);
    const changes={
      rapid:`Fire rate bonus · ruler +${22*n}% and archers +${11*n}%.`,
      power:`Arrow damage bonus +${25*n}% before piercing.`,
      pierce:`+${12*n}% arrow damage. Your non-Blast volley arrows pierce ${this.cardLv.lgPhantom?'all foes':n+' extra foe'+(n>1?'s':'')}.`,
      multishot:`${1+n+3*(this.cardLv.lgVolley||0)} arrows per regular volley.`,
      crit:`Critical chance ${12*n+(this.cardLv.executioner?8:0)}% before gear. Critical damage ×${this.cardLv.executioner?2.75:2}.`,
      fire:`Burn for ${this.arrowBurnDps(n).toFixed(2)} damage per second for 3s. Uses ${30+22*(n-1)}% of base arrow damage before gear and mastery.`,
      frost:`Slow by ${40+10*(n-1)}% for 3s. Every fourth hit freezes briefly.`,
      bomb:upgradeById.get('bomb').desc(n-1),
      guard:`Maximum HP bonus · ruler +${n*10}, defenders +${n*8}. Also restores the HP gained.`,
      swordMastery:`Guard sword damage +${3*n} per strike on top of ${9+(this.sandbox?0:2*(this.tier-1))} base damage.`,
      shieldMastery:`Guards block ${block}% of dagger and axe sweep damage while not attacking. Cap 70%.`,
      daggerTraining:`Archer melee damage +${2*n} per strike.`,
      physician:`Heal ruler and living defenders by ${n} HP each second.`,
      ironWill:`Reduce charm duration and song penalty by ${15*n}%.`,
      catapult:`Strike clusters for ${[3.25,4.4,5.55][n-1]}× arrow damage every ${[5.5,4.6,3.8][n-1]}s.`,
      masonry:`Wall cap ${this.wallCapacity(n-lv)} HP. Repair 40% per rank taken now, plus ${5*n}% between waves.`
    };
    return changes[id]||card.desc(lv).replace(/\n/g,' ');
  }
  // The shipped detail paintings for ruler skills depict the Queen. Build
  // King cards from the live outfit portrait and the matching painted emblem.
  kingUpgradeArt(container,card,top,height,accent){
    const legend=card.legendary, edge=legend?0xffb553:card.color||accent;
    const portrait='pt_'+this.heroTex();
    const art=this.textures.exists(portrait)?portrait:this.treeArtKeys?.bow;
    const panel=this.add.graphics();
    const x=730,y=top+height*.44,r=Math.min(232,height*.28);
    for(let i=0;i<18;i++)panel.fillStyle(edge,.016).fillCircle(x,y,r*(1.44-i*.041));
    panel.lineStyle(3,edge,.52).strokeCircle(x,y,r+24);
    for(let n=0;n<40;n++){
      const a=Math.PI*n/20,dx=Math.cos(a),dy=Math.sin(a),b=r+13+(n%5?5:19);
      panel.lineStyle(n%5?2:4,edge,.87).lineBetween(x+dx*(r+9),y+dy*(r+9),x+dx*b,y+dy*b);
    }
    container.add(panel);
    if(art&&this.textures.exists(art)){
      const king=this.add.image(385,top+height,art).setOrigin(.5,1);
      king.setScale(Math.min(660/king.width,(height-28)/king.height));container.add(king);
    }
    const medal=this.add.graphics();
    medal.fillStyle(0x07121e,.9).fillCircle(x,y,r).lineStyle(5,edge,.9).strokeCircle(x,y,r);
    medal.lineStyle(2,edge,.5).strokeCircle(x,y,r-11);
    container.add(medal);
    const icon=card.id==='ironWill'?'heart':card.icon;
    if(this.textures.exists(icon)){
      const mark=this.add.image(x,y,icon);
      mark.setScale((legend?1.80:1.48)*r/Math.max(mark.width,mark.height));container.add(mark);
    }
    if(card.id==='ironWill'){
      const slash=this.add.graphics();
      slash.lineStyle(22,0x241631,.92).lineBetween(x-r*.53,y+r*.53,x+r*.53,y-r*.53);
      slash.lineStyle(10,0xffe19a,1).lineBetween(x-r*.53,y+r*.53,x+r*.53,y-r*.53);container.add(slash);
    }
  }

  openUpgradeCard(branch,tier,id,fortune,reflow=false) {
    const root=this.cardRoot;if(!root)return;
    this.upgradeCardView?.destroy();
    const card=this.treeNode(id);if(!card)return;
    const st=fortune?{state:this.cardAvailable(card)?'open':'locked',lvl:0,max:1,why:'Not available now'}:this.treeNodeState(branch,tier,id);
    const gold=!fortune&&this.goldNodeId===id&&st.state==='open',legend=!!card.legendary;
    const H=this.H,c=this.add.container(0,0);root.add(c);this.upgradeCardView=c;
    c.add(this.add.rectangle(0,0,W,H,0x05090d,.84).setOrigin(0).setInteractive());
    const avail=H-this.L.top-this.L.bottom-40,pw=980,ph=Math.min(avail,1760),px=(W-pw)/2,py=this.L.top+20+(avail-ph)/2;
    const words=this.treeNodeWords(id);
    const rank=legend?'LEGENDARY · ONCE PER BATTLE':st.state==='max'?words.full:id==='feast'?'RECOVERY · ANY TIME':words.rank(st.lvl,Math.min(st.max,st.lvl+(gold?2:1)),st.max);
    const need=card.needs==='guard'?'Requires a living guard':card.needs==='ally'?'Requires a living archer':'';
    const hint=st.state==='locked'?[st.why,need&&!st.why.startsWith('Needs ')?need:''].filter(Boolean).join(' · '):need||(this.evolutionHint(card)||'').split('\n')[0];
    // Allocate space from the actual wrapped text before sizing the painting.
    // CSS pixels matter here. The canvas keeps a fixed 1080-unit logical width.
    const canvasWidth=this.game?.canvas?.getBoundingClientRect?.().width || Math.min(window.innerWidth||390,1080);
    const bodySize=clamp(Math.ceil(16*W/Math.max(1,canvasWidth)),39,54);
    const metaSize=Math.max(37,Math.ceil(bodySize*.91));
    const rankLabel=royalText(this,px+144,0,rank,metaSize,legend?'#ffb870':gold?'#f7dc8f':ROYAL_UI.label,
      {ox:0,oy:0,bold:true,wrap:pw-172});
    const desc=royalText(this,W/2,0,this.upgradePreview(card,st,gold),bodySize,'#e3eaec',
      {oy:0,wrap:pw-78,align:'center'});
    const hintLabel=hint?royalText(this,W/2,0,hint,metaSize,st.state==='locked'?'#ffb7aa':'#e9d49f',
      {oy:0,bold:st.state==='locked',wrap:pw-78,align:'center'}):null;
    const used=106+rankLabel.height+22+desc.height+(hintLabel?18+hintLabel.height:0)+182;
    const edge=legend?0xffa94d:gold?0xf3d27a:(branch?.color??0xc9ae75),artH=Math.max(210,ph-Math.max(525,used));
    const g=this.add.graphics();
    g.fillStyle(0x0d1820,1).fillRoundedRect(px,py,pw,ph,28);
    g.fillGradientStyle(edge,edge,0x0d1820,0x0d1820,.5,.5,0,0).fillRect(px+6,py+6,pw-12,artH);
    g.lineStyle(legend||gold?6:3,edge,1).strokeRoundedRect(px,py,pw,ph,28);c.add(g);
    // Painting, fitted to the art area and standing on its lower edge.
    const path=`screens/upgrades/${id}.webp`,key='gw-upg:'+id;
    const fallback=legend?this.treeArtKeys?.bow:(branch?.art==='def'?'gw-tree:defenders':branch?.art==='crown'?this.treeArtKeys?.crown:this.treeArtKeys?.bow);
    const place=k=>{
      if(!k||!this.textures.exists(k))return null;
      const im=this.add.image(W/2,py+artH,k).setOrigin(.5,1);
      const sc=Math.min((pw-40)/im.width,(artH-20)/im.height);im.setScale(sc);c.addAt(im,2);return im;
    };
    const kingCard=this.ruler==='king'&&KING_CARD_ART.has(id);
    let art=null;
    if(kingCard)this.kingUpgradeArt(c,card,py,artH,edge);
    else art=place(this.textures.exists(key)?key:fallback);
    // Only the open detail painting is needed. A slow completion from an
    // earlier card must not pin it in the texture manager.
    this.gwDetailKey=kingCard?null:key;
    for(const k of this.textures.getTextureKeys?.()||[])if(k.startsWith('gw-upg:')&&k!==this.gwDetailKey)this.textures.remove(k);
    if(!kingCard&&!this.textures.exists(key)&&GW_ART[path]){
      if(!reflow)this.load.image(key,artSrc(path));
      this.load.once('complete',()=>{
        if(this.gwDetailKey!==key){if(this.textures.exists(key))this.textures.remove(key);return;}
        if(c.active&&this.upgradeCardView===c&&this.textures.exists(key)){art?.destroy();art=place(key);}
      });
      this.load.start();
    }
    const shade=this.add.graphics();for(let i=0;i<20;i++)shade.fillStyle(0x0d1820,i/19).fillRect(px+6,py+artH*.72+artH*.28*i/20,pw-12,artH*.28/20+1);c.add(shade);
    if(legend||gold){
      const rib=this.add.graphics();rib.fillStyle(edge,1).fillRoundedRect(W/2-224,py-16,448,58,21);c.add(rib);
      c.add(royalText(this,W/2,py+13,legend?'LEGENDARY':'GOLD · TWO RANKS',metaSize,'#231a10',{bold:true,maxWidth:430}));
      const halo=this.add.graphics();halo.lineStyle(14,edge,.35).strokeRoundedRect(px-8,py-8,pw+16,ph+16,34);c.addAt(halo,1);
      if(!this.reducedEffects)this.tweens.add({targets:halo,alpha:{from:.3,to:1},duration:620,yoyo:true,repeat:-1});c.once('destroy',()=>this.tweens.killTweensOf(halo));
    }
    // Keep all lines and reserve the two action buttons below them.
    let ty=py+artH;
    const badge=this.upgradeBadgeKey(card);
    if(this.textures.exists(badge))c.add(this.add.image(px+76,ty+84,badge).setDisplaySize(96,96));
    c.add(royalText(this,px+144,ty+54,card.name,60,ROYAL_UI.cream,{ox:0,serif:true,bold:true,maxWidth:pw-175}));
    rankLabel.y=ty+106;c.add(rankLabel);
    desc.y=rankLabel.y+rankLabel.height+22;c.add(desc);
    if(hintLabel){hintLabel.y=desc.y+desc.height+18;c.add(hintLabel);}
    if(this.keyboardControls?.live)this.keyboardControls.live.textContent=[card.name,rank,desc.text,hint].filter(Boolean).join('. ');
    // Buttons.
    const by=py+ph-85,can=st.state==='open'&&this.pendingPicks>0;
    c.add(royalButton(this,W/2-230,by,400,126,'Back',()=>{Sfx.play('click');c.destroy();if(this.upgradeCardView===c)this.upgradeCardView=null;},{size:Math.max(44,metaSize),name:'upgrade:back'}));
    const learn=royalButton(this,W/2+230,by,400,126,st.state==='max'?words.done:fortune?'Take':words.verb,()=>{c.destroy();this.upgradeCardView=null;this.learnTreeNode(id,fortune,gold);},{primary:can,size:Math.max(44,metaSize),name:'upgrade:learn'});
    if(!can)learn.setEnabled(false);c.add(learn);
    // Offer on the final point only. Preserve two-button onboarding and the artwork.
    if(can&&!this.queuedRank&&!gold&&!fortune&&!this.starterChoice&&(this.stageIndex>=2||this.endless)&&!this.sandbox&&
      this.pendingPicks===1&&!this.fortuneId&&!this.goldNodeId&&this.rankCanQueue(id,st.lvl+1)){
      const opt=royalButton(this,W/2,py+artH-63,900,112,'Learn + auto-buy next rank',()=>{
        if(this.upgradeCardView!==c||this.modal!=='cards')return;
        c.destroy();this.upgradeCardView=null;this.learnTreeNode(id,false,false,true);
      },{size:Math.max(42,metaSize),name:'upgrade:queue',accessibleLabel:'Learn '+card.name+' and spend the next ordinary level point on its next rank'});
      c.add(opt);
    }
    if(!reflow){c.setAlpha(0);this.tweens.add({targets:c,alpha:1,duration:180,ease:'Sine.out'});}
    // Phaser can fit the canvas again without changing the scene's logical width.
    // Rebuild once at the new type size, after the browser has applied that fit.
    if(this.scale?.on && this.events?.once){
      let queued=false;
      const resize=()=>{
        if(queued)return;
        queued=true;
        this.events.once('postupdate',relayout);
      };
      const relayout=()=>{
        queued=false;
        if(!c.active||this.upgradeCardView!==c||this.modal!=='cards')return;
        const width=this.game.canvas.getBoundingClientRect().width;
        if(width<=0||clamp(Math.ceil(16*W/width),39,54)===bodySize)return;
        const ui=this.keyboardControls;
        const focused=c.list.find(o=>o.name&&ui?.entries?.get(o)?.button===document.activeElement)?.name;
        this.openUpgradeCard(branch,tier,id,fortune,true);
        if(ui?.sync){
          ui.sync(true);
          const next=focused&&this.upgradeCardView?.list.find(o=>o.name===focused);
          const btn=next&&ui.entries?.get(next)?.button;
          if(btn&&!btn.disabled&&!btn.hidden)btn.focus();
        }
      };
      this.scale.on('resize',resize);
      c.once('destroy',()=>{
        this.scale.off('resize',resize);
        if(queued)this.events.off('postupdate',relayout);
      });
    }
  }

  treeNodeView(branch,tier,id,x,y,size,width=328,height=size+72) {
    const card=this.treeNode(id),st=this.treeNodeState(branch,tier,id),gold=this.goldNodeId===id&&st.state==='open';
    const c=this.add.container(x,y).setName('tree:'+id),locked=st.state==='locked';
    const edge=gold?0xffda76:locked?0x485760:st.state==='max'?0xafa486:branch.color;
    c.add(royalPanel(this,-width/2,-height/2,width,height,{fill:gold?0x3c3121:locked?0x121d26:0x1d303d,edge}));
    const iconH=Math.max(48,Math.min(size,height-61)),cy=-height/2+12+iconH/2;
    const badgeKey=this.upgradeBadgeKey(card);
    if(this.textures.exists(badgeKey)){
      const im=this.add.image(0,cy,badgeKey).setDisplaySize(iconH,iconH);
      if(locked)im.setTint(0x96a2af);c.add(im);
    }
    const status=gold?'×2':locked?'–':st.state==='max'?'MAX':st.lvl?String(st.lvl):'';
    if(status)c.add(royalText(this,width/2-14,-height/2+27,status,31,gold?'#ffdd84':locked?'#c7cbd0':'#f5eac9',{bold:true,ox:1}).setStroke('#16202a',5));
    const name=royalText(this,0,height/2-32,card.name,width>400?48:36,locked?'#bbc6ce':'#ffefd4',{bold:true,maxWidth:width-18});
    c.add(name);
    if(width>400)c.add(royalText(this,0,cy+iconH/2+42,'VIEW UPGRADE',28,ROYAL_UI.label,{bold:true}));
    c.setSize(width,height).setInteractive({useHandCursor:true});
    bindGameButton(this,c,card.name+' · '+(locked?st.why:this.upgradePreview(card,st,gold)),()=>{
      Sfx.play('click');this.openUpgradeCard(branch,tier,id,false);
    });
    return c;
  }

  rankCanQueue(id,next){
    // No placements, emergency healing, offers or prerequisites that can change on a death.
    const card=this.treeNode(id);
    return !!card&&['power','pierce','rapid','crit','fire','frost','bomb','multishot','masonry','catapult','physician','ironWill'].includes(id)
      &&Number.isInteger(next)&&next<card.max;
  }

  queuedRankText(){
    const q=this.queuedRank;
    return 'Queued · '+this.treeNode(q.id).name+' rank '+(q.from+1);
  }

  spendQueuedPoint(){
    const q=this.queuedRank;
    if(!q)return false;
    const b=this.treeBranches().find(b=>b.tiers.flat().includes(q.id));
    if(!b||this.upgradeLevel(q.id)!==q.from||!this.rankCanQueue(q.id,q.from)){
      this.queuedRank=null;
      return false;
    }
    if(this.pendingPicks!==1||this.fortuneId||this.goldNodeId||this.over||this.modal)return false;
    const state=this.treeNodeState(b,b.tiers.findIndex(t=>t.includes(q.id)),q.id);
    if(state.state!=='open')return false;
    this.applyCard(q.id);
    if(this.upgradeLevel(q.id)!==q.from+1)return false;
    this.pendingPicks--;
    this.toast(this.treeNode(q.id).name+' · Rank '+this.upgradeLevel(q.id),'#adf1d1',W/2,this.wallTop-280,35);
    return true;
  }

  learnTreeNode(id,fromFortune,quotedGold,queue=false) {
    if(this.modal!=='cards'||this.pendingPicks<=0)return;
    const base=this.treeNode(id);if(!base)return;
    this.restoreStarter=id==="ally"&&this.starterChoice;this.starterChoice=false;
    if(!fromFortune){
      const b=this.treeBranches().find(b=>b.tiers.flat().includes(id)),tier=b?.tiers.findIndex(t=>t.includes(id));
      if(!b||this.treeNodeState(b,tier,id).state!=='open')return;
    }else if(!this.cardAvailable(base))return;
    const gold=!fromFortune&&this.goldNodeId===id;
    if(quotedGold!==undefined&&quotedGold!==gold){this.drawUpgradeTree();return;}
    if(gold&&!this.canDoubleRank(id)){
      this.goldNodeId=null;this.drawUpgradeTree();return;
    }
    const card=gold?goldCard(base):base;
    const queueAfter=queue&&!this.queuedRank&&!gold&&!fromFortune&&!this.goldNodeId&&!this.fortuneId&&
      this.pendingPicks===1&&this.rankCanQueue(id,this.upgradeLevel(id)+1);
    if(fromFortune)this.fortuneId=null;
    if(gold)this.goldNodeId=null;
    // Archers need a post: hand over to the usual pick flow, which closes this screen.
    if(id==='ally'){this.chooseCard(card,this.treeFree);return;}
    Sfx.play(card.legendary||card.gold?'levelup':'pick');buzz(card.legendary?'heavy':'medium');
    this.applyCard(id);
    if(queueAfter)this.queuedRank={id,from:this.upgradeLevel(id)};
    if(gold)this.applyCard(id,undefined,false);
    if(card.gold||card.legendary){(this.cardRarity??={})[id]=card.legendary?'legendary':'gold';}
    if(card.legendary){this.combatFlash(260,255,210,130);this.toast?.(card.name+'!','#ffd27a',W/2,this.wallTop-165,40);}
    this.pendingPicks=Math.max(0,this.pendingPicks-1);
    if(this.pendingPicks>0){this.treeSel=this.treeSel?.id===id?this.treeSel:null;this.drawUpgradeTree();return;}
    const root=this.cardRoot,free=this.treeFree;this.modal='closing';
    this.tweens.add({targets:root,alpha:0,y:55,duration:170,ease:'Cubic.in',onComplete:()=>{
      root.destroy();this.cardRoot=null;this.modal=null;this.finishCardPick(card,free);
    }});
  }

  closeUpgradeTree() {
    if(this.modal!=='cards')return;
    this.starterChoice=false;this.picksDeferred=true;
    Sfx.play('click');
    const root=this.cardRoot;this.modal='closing';
    this.tweens.add({targets:root,alpha:0,y:55,duration:160,ease:'Cubic.in',onComplete:()=>{
      root.destroy();this.cardRoot=null;if(this.modal==='closing')this.modal=null;this.setBattlePaused(false);this.maybeShowTutorial();
    }});
  }

  // Close the pick panel and keep the remaining picks for the Upgrade button.
  deferCardPick() {
    if (this.modal !== 'cards') return;
    Sfx.play('click');
    const root=this.cardRoot;this.modal='closing';
    this.tweens.add({targets:root,alpha:0,y:55,duration:160,ease:'Cubic.in',onComplete:()=>{
      root.destroy();this.cardRoot=null;if(this.modal==='closing')this.modal=null;this.setBattlePaused(false);
    }});
  }

  // A glowing button under the top panel while level-up picks are waiting.
  // ---- Market: spend battle gold during the fight. Whatever is spent is not banked at the end.
  // Prices follow the stage, since later stages pay more gold per wave.
  marketFunds() { return this.runGold + (this.supplies || 0); }
  wallCapacity(extraRamparts=0) {
    const ranks=(this.cardLv.masonry||0)+(this.shopBought?.ramparts||0)+extraRamparts;
    return (this.wallMaxBase+Math.round(this.wallMaxBase*.25)*ranks)*(this.cardLv.lgBulwark?2:1);
  }
  marketScale() {
    const depth = this.endless ? Math.max(0, (this.wave - 1) * .5) : this.stageIndex;
    return 1 + depth * .27;
  }
  marketItems(includeLocked=false) {
    const n = id => this.shopBought?.[id] || 0, k = this.marketScale(), price = v => Math.max(5, Math.round(v * k / 5) * 5);
    const ruler = this.ruler === 'king' ? 'King' : 'Queen';
    const trainingPrice=price(30+20*n('training'));
    // Specialized purchases always have a discount against the current flexible point.
    const items = [
      { id: 'archer', name: 'Hire an Archer', icon: iconOf('ally'), desc: 'An archer takes the next free post on the wall.',
        price: price(20 + 15 * (this.allies?.length || 0)), why: this.hasArcherSlot() ? '' : 'Every archer post is filled' },
      { id: 'guard', name: 'Recruit a Royal Guard', icon: 'royal_guard_icon', desc: 'Patrol boosts archers. Post to intercept attacks near allies.',
        price: price(35), why: (this.royalGuards?.length || 0) < this.guardCapacity() ? '' : 'Every guard post is filled' },
      (() => { const lv = this.cardLv?.catapult || 0, card = this.treeNode('catapult');
        return { id: 'catapult', name: lv >= 3 ? 'Catapult (3/3)' : lv ? `Upgrade the Catapult (${lv + 1}/3)` : 'Build a Catapult', icon: iconOf('catapult'),
          desc: `${lv?'Faster, stronger shots':'Hits clusters'} · no Fortune or branch point. Training costs ${trainingPrice}.`,
          price: Math.min(price(25 + 15 * lv),trainingPrice-5), why: lv >= 3 ? 'The catapult is fully upgraded' : this.cardAvailable(card) ? '' : 'Not available now' }; })(),
      { id: 'ramparts', name: `Stone Ramparts (${n('ramparts')}/3)`, icon: iconOf('masonry'), desc: 'Add 25% of base HP, doubled by Bulwark. New HP starts full.',
        price: price(30 + 15 * n('ramparts')), why: n('ramparts') >= 3 ? 'The ramparts are as high as they go' : '' },
      { id: 'tower', name: `Archer Tower (${this.towers?.length || 0}/2)`, icon: 'ic_tower', desc: 'Fires at the nearest foe. Enemies can destroy it.',
        price: price(50 + 35 * (this.towers?.length || 0)), why: (this.towers?.length || 0) >= 2 ? 'Both tower sites are built' : '' },
      ...(includeLocked || this.towers?.length ? [
        { id: 'towerFire', name: this.towerArrows?.fire ? 'Flaming Tower Arrows ✓' : 'Flaming Tower Arrows', icon: iconOf('fire'), desc: 'Every tower arrow sets its target burning.',
          price: price(60), why: this.towerArrows?.fire ? 'Your towers already shoot flaming arrows' : '' },
        { id: 'towerFrost', name: this.towerArrows?.frost ? 'Frost Tower Arrows ✓' : 'Frost Tower Arrows', icon: iconOf('frost'), desc: 'Every tower arrow chills its target and slows it down.',
          price: price(60), why: this.towerArrows?.frost ? 'Your towers already shoot frost arrows' : '' }] : []),
      ...(includeLocked || this.towers?.length || this.barricades?.length ? [
        { id: 'towerRepair', name: 'Repair the Defences', icon: 'ic_tower', desc: 'Restores half the health of every damaged tower and barricade.',
          price: price(20 + 10 * n('towerRepair')), why: [...(this.towers || []), ...(this.barricades || [])].some(t => t.hp < t.maxHp) ? '' : 'Your towers and barricades are undamaged' }] : []),
      { id: 'trap', name: `Spike Trap (${this.traps?.length || 0}/4)`, icon: iconOf('pierce'), desc: 'Tap the field to set it. Spikes wound foes and hold them in place.',
        price: price(25 + 15 * (this.traps?.length || 0)), why: (this.traps?.length || 0) >= 4 ? 'Every trap is set' : '' },
      { id: 'barricade', name: `Wooden Barricade (${this.barricades?.length || 0}/2)`, icon: 'gw-barricade', desc: 'Tap the field to build it. Foes must break through before they go on.',
        price: price(35 + 20 * (n('barricade'))), why: (this.barricades?.length || 0) >= 2 ? 'Two barricades already stand' : '' },
      { id: 'oil', name: 'Boiling Oil', icon: iconOf('fire'), desc: 'Pour it from the wall: scalds and burns every foe at the wall or climbing it.',
        price: price(30 + 15 * n('oil')), why: this.oilTargets().length ? '' : 'No foes at the wall yet' },
      { id: 'repair', name: 'Repair the Wall', icon: iconOf('masonry'), desc: 'Masons restore 25% of the wall.',
        price: price(15 + 5 * n('repair')), why: this.wallHp < this.wallMax ? '' : 'The wall is undamaged' },
      { id: 'heal', name: 'Healing Draught', icon: iconOf('medic'), desc: `${ruler} +40 health, archers and guards +15.`,
        price: price(12), why: this.heroHp < this.heroMaxHp || [...(this.allies || []), ...(this.royalGuards || [])].some(a => a.hp < a.maxHp) ? '' : 'Everyone is at full health' },
      { id: 'training', name: 'Royal Training', icon: iconOf('power'), desc: 'Choose a tree upgrade and roll for Fortune.',
        price: trainingPrice, why: '' }
    ];
    const tabOf = { archer: 'troops', guard: 'troops', heal: 'troops', ramparts: 'supplies', repair: 'supplies', oil: 'supplies', training: 'supplies' };
    for (const it of items){
      it.tab=tabOf[it.id]||'defences';
      if(!this.towers?.length&&(it.id==='towerFire'||it.id==='towerFrost'))it.desc+=' Build an Archer Tower first.';
      if(it.id==='towerRepair'&&!this.towers?.length&&!this.barricades?.length)it.desc+=' Build a tower or barricade first.';
    }
    return items;
  }
  buyMarketItem(it) {
    if (this.over || !it || it.why || this.marketFunds() < it.price ||
        !this.marketItems().some(o=>o.id===it.id&&!o.why&&o.price===it.price)) return false;
    let ok = true;
    if (it.id === 'archer') ok = this.addAlly(), ok && (this.cardLv.ally = this.allies.length);
    else if (it.id === 'guard') ok = this.addRoyalGuard(), ok && (this.cardLv.royalGuard = this.royalGuards.length);
    else if (it.id === 'catapult') { const b = this.cardLv.catapult || 0; this.applyCard('catapult',undefined,false); ok = (this.cardLv.catapult || 0) > b; if(this.goldNodeId==='catapult'&&!this.canDoubleRank('catapult'))this.goldNodeId=null; if (ok && b) this.toast('Catapult upgraded!', '#ffdc91', W / 2, this.wallTop - 165, 34); }
    else if (it.id === 'ramparts') {
      const add = this.wallCapacity(1) - this.wallMax;
      this.wallMax += add; this.wallHp = Math.min(this.wallMax, this.wallHp + add);
      this.updateCastleSiege(); this.refreshCastleAppearance(true);
      if (this.wallArt?.wall) this.tweens.add({ targets: this.wallArt.wall, alpha: { from: .4, to: 1 }, duration: 400 });
      this.toast(`Ramparts raised +${add} castle health`, '#d2eac2', W / 2, this.wallTop + 185, 30);
    }
    else if (it.id === 'tower') ok = this.buildTower();
    else if (it.id === 'towerFire' || it.id === 'towerFrost') ok = this.upgradeTowerArrows(it.id === 'towerFire' ? 'fire' : 'frost');
    else if (it.id === 'towerRepair') ok = this.repairTowers();
    else if (it.id === 'trap') ok = this.placeTrap(it.x, it.y);
    else if (it.id === 'barricade') ok = this.placeBarricade(it.x, it.y);
    else if (it.id === 'oil') { this.closeMarket(); this.battleTween({duration:200,onComplete:()=>this.pourOil()},true,true); }
    else if (it.id === 'repair') { const b = this.wallHp; this.wallHp = Math.min(this.wallMax, this.wallHp + this.wallMax * .25); this.updateCastleSiege(); this.toast(`Wall repaired +${Math.round(this.wallHp - b)}`, '#d2eac2', W / 2, this.wallTop + 185, 30); }
    else if (it.id === 'heal') {
      this.heroHp = Math.min(this.heroMaxHp, this.heroHp + 40);
      for (const a of [...(this.allies || []), ...(this.royalGuards || [])]) if (a.hp > 0) a.hp = Math.min(a.maxHp, a.hp + 15);
      this.fxBurst(this.fxHearts, 6, this.hero.x, this.hero.y - 160);
    }
    else if (it.id === 'training') { this.pendingPicks++; this.rollFortune(); this.picksDeferred = true; this.toast('Upgrade ready!', '#ffdc91', W / 2, this.wallTop - 120, 36); }
    if (!ok) return false;
    const redeemed = Math.min(this.supplies, it.price);
    this.supplies -= redeemed;
    this.cashFlow.redeemed += redeemed;
    this.cashFlow.spent += it.price - redeemed;
    this.runGold -= it.price - redeemed;
    this.goldUi.set(this.runGold); this.goldUi.bump();
    (this.shopBought ??= {})[it.id] = (this.shopBought[it.id] || 0) + 1;
    Sfx.play('coin'); buzz('light'); this.updateHud(true);
    return true;
  }
  // ---- Archer towers: bought in the Market. A stone tower on each side of the field, in front of the wall.
  buildTower() {
    this.towers ??= [];
    const sides = [125, W - 125], x = sides.find(sx => !this.towers.some(t => t.x === sx));
    if (x === undefined) return false;
    const y = this.wallTop - 400;                     // out on the field, where foes can reach it
    const s = this.add.image(x, y, 'ic_tower').setOrigin(.5, .93).setDisplaySize(176, 176).setDepth(10 + y / 10000);
    const sy = s.scaleY; s.scaleY = 0;
    this.tweens.add({ targets: s, scaleY: sy, duration: 420, ease: 'Back.out' });
    this.fxBurst(this.fxDebris, 8, x, y - 20);
    const hp = Math.round(this.wallMaxBase * .4 * (1 + this.stageIndex * .08));
    const t = { s, x, y, cd: .8, hp, maxHp: hp, bar: this.add.graphics().setDepth(48), barY: 200 };
    this.towers.push(t); this.dressTower(t);
    this.toast('Archer Tower built!', '#ffdc91', W / 2, this.wallTop - 165, 34);
    return true;
  }
  // Foes that pass near a tower may leave their path to tear it down (two at a time per tower).
  towerSiege(e, dt) {
    if (!this.towers?.length || e.airborne || e.blockB) return;
    let t = e.siegeT;
    if (t && (t.hp <= 0 || !this.towers.includes(t))) { e.siegeT = null; t = null; e.driftX = e.baseX ?? e.x; }
    const line = tw => tw.y - 24;
    if (!t) {
      if (e.siegeDone || e.trapT>0) return;
      for (const tw of this.towers) {
        if (tw.hp <= 0 || e.ranged || e.stopY <= line(tw) + 40) continue;
        if (e.y > line(tw) || e.y < line(tw) - 280 || Math.abs(e.x - tw.x) > 340) continue;
        // One place on each side. Prefer the inner position and let excess foes walk on.
        const inner=tw.x<W/2?1:-1;
        const occupied=side=>this.enemies.some(o=>!o.dead&&o.siegeT===tw&&o.siegeSide===side);
        const side=occupied(inner)?-inner:inner;
        if(side!==inner&&occupied(side))continue;
        t = e.siegeT = tw; e.siegeSide = side;
        break;
      }
      if (!t) return;
    }
    const spot = Phaser.Math.Clamp(t.x + e.siegeSide * 62,70,W-70);
    e.driftX = spot; e.baseX = spot;
    e.y = Math.min(e.y, line(t));
    if (e.y < line(t) - 4 || Math.abs(e.x - spot) > 40) return;      // still on the way
    this.structureContact(e,t,dt);
    this.hurtTower(t, Math.max(10, e.def.dps || 0) * 1.5 * (e.def.boss ? 2 : 1) * dt,false);
  }
  flashTower(t) {
    t.s.setTint(0xff8a80);
    t.flash?.stop();
    t.flash=this.battleTween({targets:t.s,duration:110,onComplete:()=>{
      if(t.s.active)this.dressTower(t,true);
      t.flash=null;
    }},true);
  }
  hurtTower(t, amount, flash=true) {
    if (t.hp <= 0) return;
    t.hp -= amount;
    if(flash)this.flashTower(t);
    this.drawBarricadeBar(t);
    if (t.hp <= 0) this.destroyTower(t);
  }
  // Enemy archers in range sometimes shoot a tower instead of the wall.
  towerInReach(e) {
    let best = null, bd = 700;
    for (const t of this.towers || []) { const d = Math.hypot(t.x - e.x, t.y - 100 - e.y); if (t.hp > 0 && d < bd) { bd = d; best = t; } }
    return best;
  }
  shootTower(e, t) {
    const bow = e.anim && e.anim.bow, sx = bow ? e.x + bow[0] : e.x, sy = bow ? e.y - bow[1] : e.y - 70;
    const tx = t.x + this.combatOffset(30), ty = t.y - 110 + this.combatOffset(30);
    const huntress=e.type==='archer'&&this.textures.exists('gw-huntress-bolt'), z=this.fieldZoom||1;
    const originY=huntress?e.y-(bow?.[1]??98)/z:sy;
    const a=this.add.image(sx,originY,huntress?'gw-huntress-bolt':'enemy_arrow').setDepth(44)
      .setRotation(Math.atan2((ty-originY)*z,tx-sx)+(huntress?-1:1)*Math.PI/2);
    if(!huntress)a.setTint(0xffb7a4);
    e.lunge = .6;
    Sfx.play('shoot', { gain: .7, rate: .92 });
    this.battleTween({ targets: a, x: tx, y: ty, duration: Math.max(400, Math.hypot(tx - sx, ty - sy) / .9), onComplete: () => {
      a.destroy(); if (this.over || !this.towers.includes(t)) return;
      this.fxBurst(this.fxDebris, 3, tx, ty); this.hurtTower(t, Math.max(8, (e.dmg || 8) * 1.6));
    } }, false, true);
  }
  destroyTower(t) {
    this.towers = this.towers.filter(o => o !== t);
    for (const e of this.enemies) if (e.siegeT === t) { e.siegeT = null; e.siegeDone = true; }
    t.bar.destroy(); t.glow?.destroy(); t.glow=null;
    this.stopActorTweens(t.s);
    this.fxBurst(this.fxDebris, 18, t.x, t.y - 60); this.combatShake(160, .003);
    this.battleTween({ targets: t.s, alpha: 0, scaleY: t.s.scaleY * .2, y: t.y + 10, duration: 420, ease: 'Quad.in', onComplete: () => t.s.destroy() });
    Sfx.play('wall'); buzz('medium');
    this.toast('Archer Tower destroyed!', '#ff8a80', t.x < W / 2 ? 300 : W - 300, t.y - 230, 32);
  }
  repairTowers() {
    let total = 0;
    for (const t of [...(this.towers || []), ...(this.barricades || [])]) {
      if (t.hp <= 0 || t.hp >= t.maxHp) continue;
      const b = t.hp, tower = this.towers.includes(t); t.hp = Math.min(t.maxHp, t.hp + t.maxHp * .5); total += t.hp - b;
      this.drawBarricadeBar(t); if (tower) this.dressTower(t, true);
      this.fxBurst(this.fxDebris, 6, t.x, t.y - (tower ? 80 : 30));
      this.tweens.add({ targets: t.s, alpha: { from: .55, to: 1 }, duration: 380 });
      this.toast(`+${Math.round(t.hp - b)}`, '#d2eac2', Phaser.Math.Clamp(t.x, 150, W - 150), t.y - (tower ? 230 : 140), 30);
    }
    if (!total) return false;
    this.toast('Defences repaired!', '#d2eac2', W / 2, this.wallTop - 165, 34);
    return true;
  }
  // The Queen patches up a tower while she stands still beside it on the wall: slowly in a wave, fast between waves.
  updateTowerRepair(dt) {
    const h = this.hero; if (!h || !this.towers?.length || this.heroOut || this.heroHp <= 0) return;
    const still = Math.abs(this.heroVx || 0) < 35 && Math.abs(this.heroTargetX - h.x) < 20;
    for (const t of this.towers) {
      const near = still && t.hp > 0 && t.hp < t.maxHp && Math.abs(h.x - t.x) < 150;
      if (!near) { t.mendT = 0; t.mendShown = 0; continue; }
      const rate = t.maxHp * (this.waveActive ? .025 : .15) * (this.enemies.some(e => !e.dead && e.siegeT === t) ? .5 : 1);
      t.hp = Math.min(t.maxHp, t.hp + rate * dt); t.mendShown = (t.mendShown || 0) + rate * dt;
      this.drawBarricadeBar(t);
      t.mendT = (t.mendT || 0) - dt;
      if (t.mendT <= 0) {
        t.mendT = 1;
        this.fxBurst(this.fxHearts, 2, t.x + Phaser.Math.Between(-40, 40), t.y - 140);
        if (t.mendShown >= 1) { this.toast(`+${Math.round(t.mendShown)}`, '#d2eac2', Phaser.Math.Clamp(t.x, 150, W - 150), t.y - 230, 26); t.mendShown = 0; }
      }
      if (!this.towerMendHint) { this.towerMendHint = true; this.toast(`The ${this.ruler === 'king' ? 'King' : 'Queen'} is repairing the tower`, '#d2eac2', W / 2, this.wallTop - 210, 30); }
    }
  }
  upgradeTowerArrows(kind) {
    this.towerArrows ??= { fire: false, frost: false };
    if (!this.towers?.length || this.towerArrows[kind]) return false;
    this.towerArrows[kind] = true;
    for (const t of this.towers) this.dressTower(t);
    this.toast(kind === 'fire' ? 'Towers shoot flaming arrows!' : 'Towers shoot frost arrows!', kind === 'fire' ? '#ffb36b' : '#b3e5fc', W / 2, this.wallTop - 165, 34);
    return true;
  }
  // A coloured glow over the tower's top shows which arrows it shoots.
  dressTower(t, tintOnly = false) {
    const ta = this.towerArrows || {};
    if (tintOnly) { t.s.clearTint(); if (ta.fire || ta.frost) t.s.setTint(ta.fire && ta.frost ? 0xf3d6ff : ta.fire ? 0xffd2b0 : 0xd2f0ff); return; }
    t.glow?.destroy(); t.glow = null; t.s.clearTint();
    if (!ta.fire && !ta.frost) return;
    const type=ta.fire&&ta.frost?'dual':ta.fire?'fire':'frost',key='gw-tower-aura-'+type;
    if (!this.textures.exists(key)) {
      const tex = this.textures.createCanvas(key, 160, 160), c = tex.getContext();
      const rgb={dual:'213,140,255',fire:'255,122,38',frost:'111,208,255'}[type];
      const gr = c.createRadialGradient(80, 80, 4, 80, 80, 80);
      gr.addColorStop(0, 'rgba('+rgb+',1)'); gr.addColorStop(.35,'rgba('+rgb+',.86)'); gr.addColorStop(1,'rgba('+rgb+',0)');
      c.fillStyle = gr; c.fillRect(0, 0, 160, 160); tex.refresh();
    }
    t.s.setTint(ta.fire && ta.frost ? 0xf3d6ff : ta.fire ? 0xffd2b0 : 0xd2f0ff);
    // The live-tower pass owns the pulse. No orphaned repeating tween survives a rebuild.
    t.glow = this.add.image(t.x,t.y-128/(this.fieldZoom||1),key).setDepth(t.s.depth-.0001).setScale(1.28).setAlpha(.76);
  }
  towerTargetAvailable(e) {
    return !this.over&&!e.dead&&!e.airborne&&!this.onBattlement(e)&&e.y>=60;
  }
  updateTowers(dt) {
    if (!this.towers?.length || (this.sandbox && !this.labConfig.fire)) return;
    for (const t of this.towers) {
      t.cd -= dt * (1 - (this.songSlow || 0));
      if (t.cd > 0) continue;
      const sx = t.x, sy = t.y - 150;
      let best = null, bd = 780;
      for (const e of this.enemies) {
        if (!this.towerTargetAvailable(e)) continue;
        const d = Math.hypot(e.x - sx, e.y - sy);
        if (d < bd) { bd = d; best = e; }
      }
      if (!best) { t.cd = .2; continue; }
      t.cd += 1.3;
      const flight = .18 + bd / 2600, target = best;
      const hitY=target.def.hitY||60, zoom=this.fieldZoom||1;
      // Keep the original target and flight time. Recalculate the remaining
      // lead as it changes lanes or stops to attack a structure.
      const aimY=p=>target.y-hitY+(target.state==='walk'?target.speed*this.movementSlow(target)*flight*(1-p):0);
      let tx=target.x, ty=aimY(0);
      const ang = Math.atan2((ty - sy - 40*Math.PI)*zoom, tx - sx);
      const shotDamage=this.st.dmg;
      const ta = { ...this.towerArrows }, a = this.add.image(sx, sy, 'arrow').setDepth(45).setScale(.85).setRotation(ang + Math.PI / 2);
      if (ta.fire && ta.frost) a.setTint(0xffd6f0); else if (ta.fire) a.setTint(0xffa060); else if (ta.frost) a.setTint(0x9fe3ff);
      this.battleTween({ from: 0, to: 1, duration: flight * 1000, ease: 'Linear',
        onUpdate: tw => {
          const p=tw.getValue();
          if(this.towerTargetAvailable(target)){tx=target.x;ty=aimY(p);}
          const x=Phaser.Math.Linear(sx,tx,p),y=Phaser.Math.Linear(sy,ty,p)-Math.sin(p*Math.PI)*40;
          if(x!==a.x||y!==a.y)a.setRotation(Math.atan2((y-a.y)*zoom,x-a.x)+Math.PI/2);
          a.setPosition(x,y);
        },
        onStop:()=>a.destroy(),
        onComplete: () => {
          a.destroy();
          if (!this.towerTargetAvailable(target)) return;
          this.damage(target, shotDamage * .8, { source: 'tower', sourceX: sx });
          this.addImpact?.(target.x, target.y - (target.def.hitY || 60), ta.fire ? 0xff9a3c : ta.frost ? 0x9fe3ff : 0xfff1bc, ta.fire || ta.frost ? 56 : 40);
          if (target.dead) return;
          if (ta.fire) { this.applyBurn(target,shotDamage*.35,3,'tower'); }
          if (ta.frost) { target.slowMul = target.slowT > 0 ? Math.min(target.slowMul ?? 1, .6) : .6; target.slowT = Math.max(target.slowT || 0, 2.5); }
        }
      }, true, true);
      this.tweens.add({ targets: t.s, scaleX: { from: t.s.scaleX * .96, to: t.s.scaleX }, duration: 140 });
      Sfx.play('shoot', { gain: .55, rate: 1.25 });
    }
  }

  // ---- Spike traps: bought in the Market, then set by tapping the field. A trap snaps on the foes
  // that step on it, wounds them and holds them, then resets.
  trapTextures() {
    if (this.textures.exists('gw-trap-base')) return;
    const g = this.make.graphics({ add: false });
    g.fillStyle(0x000000, .35).fillEllipse(74, 24, 148, 30);
    g.fillStyle(0x5b3a22, 1).fillRoundedRect(6, 8, 136, 26, 9);
    g.lineStyle(3, 0x2e1c10, 1).strokeRoundedRect(6, 8, 136, 26, 9);
    g.fillStyle(0x7a5233, 1).fillRect(14, 13, 120, 5);
    g.fillStyle(0x8f969c, 1); for (const x of [18, 130]) g.fillCircle(x, 21, 4);
    g.generateTexture('gw-trap-base', 148, 40); g.clear();
    for (let i = 0; i < 7; i++) {
      const x = 16 + i * 19;
      g.fillStyle(0xc9cfd4, 1).fillTriangle(x - 8, 46, x + 8, 46, x, 2);
      g.fillStyle(0x7e868d, 1).fillTriangle(x, 46, x + 8, 46, x, 2);
      g.lineStyle(2, 0x3b4046, 1).strokeTriangle(x - 8, 46, x + 8, 46, x, 2);
    }
    g.generateTexture('gw-trap-spikes', 148, 48); g.destroy();
  }
  trapZone(wall=false) {
    const margin=wall?120:70;
    return {top:300,bottom:this.wallTop-70,left:margin,right:W-margin};
  }
  placementX(x,wall=false) {
    const z=this.trapZone(wall);
    return clamp(x,z.left,z.right);
  }
  placeTrap(x, y) {
    this.traps ??= [];
    const z = this.trapZone();
    if (this.traps.length >= 4 || x == null || y < z.top || y > z.bottom) return false;
    this.trapTextures();
    x = this.placementX(x);
    const spk = this.add.image(x, y - 6, 'gw-trap-spikes').setOrigin(.5, 1).setDepth(9.6).setScale(1, .5);
    const base = this.add.image(x, y, 'gw-trap-base').setDepth(9.7);
    base.setScale(.2); this.battleTween({ targets: base, scaleX: 1, scaleY: 1, duration: 260, ease: 'Back.out' });
    this.traps.push({ x, y, base, spk, cd: 0 });
    this.toast('Spike trap set', '#d2eac2', x, y - 90, 30);
    return true;
  }
  updateTraps(dt) {
    if (!this.traps?.length) return;
    const cooldown=4, hold=1.4;
    for (const t of this.traps) {
      if (t.cd > 0) {
        const prev=t.cd;
        t.cd=prev<=dt+1e-8?0:prev-dt;
        if(prev>cooldown-hold+1e-8 && t.cd<=cooldown-hold+1e-8){
          t.base.setTint(0x8a8a8a);
          this.battleTween({targets:t.spk,scaleY:.05,alpha:.6,duration:260});
        }
        if (!t.cd) {
          t.base.clearTint();
          t.rearm=this.battleTween({targets:t.spk,scaleY:.5,alpha:1,duration:200});
        }
        continue;
      }
      const hit = this.enemies.filter(e => !e.dead && !e.airborne && !this.onBattlement(e) && e.state !== 'climb' &&
        Math.abs(e.x - t.x) < 74 && Math.abs(e.y - t.y) < 48).slice(0, 3);
      if (!hit.length) continue;
      t.cd=cooldown;
      for (const e of hit) { this.damage(e, this.st.dmg * 1.8, { blast: true, source: 'trap', sourceX: t.x }); if (!e.dead) e.trapT = hold; }
      t.rearm?.stop();
      t.spk.setAlpha(1);
      this.battleTween({ targets: t.spk, scaleY: { from: .5, to: 1.15 }, duration: 90, ease: 'Back.out' });
      this.fxBurst(this.fxDebris, 6, t.x, t.y - 10);
      Sfx.play('sword', { gain: .8, rate: 1.2 }); buzz('light');
    }
  }
  beginTrapPlacement(it) {
    if (this.modal !== 'market') return;
    Sfx.play('click');
    this.marketRoot?.destroy(); this.marketRoot = null; this.modal = 'trapAim';
    const wall = it.id === 'barricade';
    this.trapTextures(); this.barricadeTexture();
    const zoneWorld=this.trapZone(wall);
    const z={ ...zoneWorld,top:this.fieldY(zoneWorld.top),bottom:this.fieldY(zoneWorld.bottom) };
    const root = this.add.container(0, 0).setDepth(1000); this.trapAimRoot = root;
    const shade = this.add.rectangle(0, 0, W, this.H, 0x070d13, .35).setOrigin(0).setInteractive(); root.add(shade);
    const zone = this.add.rectangle(z.left - 50, z.top - 30, z.right - z.left + 100, z.bottom - z.top + 60, 0x9ccc65, .1).setOrigin(0).setStrokeStyle(4, 0xd2eac2, .7);
    root.add(zone);
    root.add(royalPanel(this, 40, this.L.top + 40, W - 80, 170, { fill: 0x14252f }));
    root.add(royalText(this, 72, this.L.top + 95, wall ? 'Tap the field to build the barricade' : 'Tap the field to set the spike trap', 36, ROYAL_UI.cream, { ox: 0, serif: true, bold: true }));
    root.add(royalText(this, 72, this.L.top + 150, `${it.price} gold · ${wall ? 'foes must break through it' : 'foes that step on it are held'}`, 26, ROYAL_UI.muted, { ox: 0 }));
    root.add(royalButton(this, 905, this.L.top + 125, 220, 84, 'Cancel', () => this.endTrapPlacement(true), { size: 30, name: 'trap:cancel' }));
    const ghost = wall ? this.add.container(W / 2, (z.top + z.bottom) / 2, [this.add.image(0, 0, 'gw-barricade').setOrigin(.5, .9)]).setAlpha(.7) : this.add.container(W / 2, (z.top + z.bottom) / 2, [this.add.image(0, -6, 'gw-trap-spikes').setOrigin(.5, 1).setScale(1, .6), this.add.image(0, 0, 'gw-trap-base')]).setAlpha(.7); root.add(ghost);
    const preview=(x,y)=>{
      ghost.setPosition(this.placementX(x,wall),clamp(y,z.top,z.bottom));
      return `Column ${Math.round(ghost.x/60)}, row ${Math.round((ghost.y-z.top)/60)+1}`;
    };
    shade.on('pointermove', p => preview(p.x,p.y));
    const confirm=p=>{
      if(this.modal!=='trapAim')return;
      if (p.y < z.top - 30 || p.y > z.bottom + 30) { this.toast(wall ? 'Build it on the open field' : 'Set it on the open field', '#ffcc80', W / 2, this.worldY(this.L.top + 260), 30); return; }
      const fresh = this.marketItems().find(m => m.id === it.id);
      if (!fresh || fresh.why || this.marketFunds() < fresh.price) return this.endTrapPlacement(true);
      preview(p.x,p.y);
      if (this.buyMarketItem({ ...fresh, x: ghost.x, y: clamp(this.worldY(ghost.y), zoneWorld.top, zoneWorld.bottom) })) this.endTrapPlacement(false);
    };
    gwPress(this,shade,confirm,()=>this.modal==='trapAim',false);
    this.aimTrapByKey=key=>{
      if(this.modal!=='trapAim')return;
      const position=preview(ghost.x+(key==='ArrowLeft'?-60:key==='ArrowRight'?60:0),
                             ghost.y+(key==='ArrowUp'?-60:key==='ArrowDown'?60:0));
      this.keyboardControls?.entries?.get(ghost)?.button?.focus();
      if(this.keyboardControls?.live)this.keyboardControls.live.textContent=position;
    };
    // Keyboard-only action. It does not add a second hit target over the playfield.
    ghost.setSize(wall?240:148,wall?100:50);
    addKeyboardControl(this,ghost,()=>wall?'Place barricade · arrows to aim':'Place trap · arrows to aim',()=>confirm(ghost));
    this.keyboardControls?.sync(true);
    this.keyboardControls?.entries?.get(ghost)?.button?.focus({preventScroll:true});
  }
  endTrapPlacement(backToMarket) {
    this.aimTrapByKey=null;
    this.trapAimRoot?.destroy(); this.trapAimRoot = null;
    if (this.modal === 'trapAim') this.modal = null;
    if (backToMarket) { this.openMarket(); return; }
    this.setBattlePaused(false);
  }
  // ---- Boiling oil: bought in the Market, poured at once along the whole wall.
  oilTargets() {
    return (this.enemies || []).filter(e => !e.dead && !e.airborne &&
      (this.onBattlement(e) || e.state === 'climb' || e.state === 'attack' || e.y > this.wallTop - 260));
  }
  pourOil() {
    const hit = this.oilTargets(), y = this.wallTop - 6;
    if (!this.textures.exists('gw-oil')) {
      const tex = this.textures.createCanvas('gw-oil', 100, 300), c = tex.getContext();
      const gr = c.createLinearGradient(0, 300, 0, 0);
      gr.addColorStop(0, 'rgba(255,196,90,0.95)'); gr.addColorStop(.35, 'rgba(214,112,24,0.85)'); gr.addColorStop(1, 'rgba(110,48,8,0)');
      c.fillStyle = gr; c.beginPath(); c.moveTo(36, 300); c.bezierCurveTo(20, 200, 4, 120, 10, 30); c.quadraticCurveTo(50, -10, 90, 30);
      c.bezierCurveTo(96, 120, 80, 200, 64, 300); c.closePath(); c.fill();
      c.fillStyle = 'rgba(255,236,170,0.55)'; c.fillRect(46, 120, 8, 180); tex.refresh();
    }
    for (let i = 0; i < 8; i++) {
      const x = 75 + i * (W - 150) / 7;
      const s = this.add.image(x, y, 'gw-oil').setOrigin(.5, 1).setDepth(48).setScale(1.1, .05).setAlpha(.95);
      this.tweens.add({ targets: s, scaleY: 1, duration: 300, delay: i * 35, ease: 'Quad.out',
        onComplete: () => this.tweens.add({ targets: s, alpha: 0, scaleX: 1.5, duration: 600, onComplete: () => s.destroy() }) });
      if (i % 3 === 0) this.fxBurst(this.fxBlast, 3, x, y - 180);
    }
    this.combatShake(140, .003); Sfx.play('fire'); buzz('medium');
    for (const e of hit) {
      if (e.state === 'climb') e.climbProgress = 0;          // climbers lose their grip
      this.damage(e, this.st.dmg * 3.2, { blast: true, source: 'oil', sourceX: e.x });
      if (!e.dead) { this.applyBurn(e,this.st.dmg*.5,4,'oil'); }
      this.addImpact?.(e.x, e.y - (e.def.hitY || 60), 0xff9a3c, 90);
    }
    this.toast(hit.length ? `Boiling oil! ${hit.length} foe${hit.length > 1 ? 's' : ''} scalded` : 'Boiling oil!', '#ffb36b', W / 2, this.wallTop - 190, 34);
  }

  // ---- Wooden barricades: bought in the Market, built where the player taps. Foes that walk into one
  // stop and hack at it until it breaks.
  barricadeTexture() {
    if (this.textures.exists('gw-barricade')) return;
    const g = this.make.graphics({ add: false });
    g.fillStyle(0x000000, .3).fillEllipse(120, 92, 236, 22);
    for (let i = 0; i < 8; i++) {                       // pointed stakes
      const x = 18 + i * 29, top = 10 + (i % 2) * 8;
      g.fillStyle(0x7a5030, 1).fillRect(x - 10, top + 14, 20, 76 - top);
      g.fillTriangle(x - 10, top + 15, x + 10, top + 15, x, top);
      g.fillStyle(0x9b6a40, 1).fillRect(x - 10, top + 14, 6, 76 - top);
      g.lineStyle(2, 0x3a2414, 1).strokeRect(x - 10, top + 14, 20, 76 - top);
    }
    g.fillStyle(0x5e3c22, 1).fillRoundedRect(0, 38, 240, 16, 5).fillRoundedRect(0, 66, 240, 16, 5);
    g.lineStyle(2, 0x2e1c10, 1).strokeRoundedRect(0, 38, 240, 16, 5).strokeRoundedRect(0, 66, 240, 16, 5);
    g.fillStyle(0x8f969c, 1); for (const x of [16, 120, 224]) { g.fillCircle(x, 46, 3); g.fillCircle(x, 74, 3); }
    g.generateTexture('gw-barricade', 240, 100); g.destroy();
  }
  placeBarricade(x, y) {
    this.barricades ??= [];
    const z = this.trapZone(true);
    if (this.barricades.length >= 2 || x == null || y < z.top || y > z.bottom) return false;
    this.barricadeTexture();
    x = this.placementX(x,true);
    const s = this.add.image(x, y, 'gw-barricade').setOrigin(.5, .9).setDepth(10 + y / 10000);
    const bar = this.add.graphics().setDepth(48);
    const hp = Math.round(this.wallMaxBase * .4 * (1 + this.stageIndex * .08));
    s.setScale(1, .1); this.tweens.add({ targets: s, scaleY: 1, duration: 320, ease: 'Back.out' });
    const b = { x, y, s, bar, hp, maxHp: hp, half: 120 };
    this.barricades.push(b); this.drawBarricadeBar(b);
    this.toast('Barricade built', '#d2eac2', x, y - 120, 30);
    return true;
  }
  drawBarricadeBar(b) {
    const g = b.bar; g.clear();
    if (b.hp >= b.maxHp) return;
    const w = 150, x = b.x - w / 2, y = b.y - (b.barY || 110);
    g.fillStyle(0x221510, .85).fillRoundedRect(x - 3, y - 3, w + 6, 16, 6);
    g.fillStyle(0xd9a25e, 1).fillRoundedRect(x, y, Math.max(2, w * b.hp / b.maxHp), 10, 4);
  }
  // Called from the walk step: keeps a foe behind a standing barricade and lets it damage it.
  barricadeBlock(e, dt) {
    // Contact belongs to this walk step. A swoop or shove can carry the foe
    // past an intact barrier, so an earlier contact cannot exclude the next.
    e.blockB=null;
    if (!this.barricades?.length || e.airborne || e.def.boss && e.y < 0) return;
    for (const b of this.barricades) {
      if (b.hp <= 0 || Math.abs(e.x - b.x) > b.half + (e.def.r || 30) * .3) continue;
      const line = b.y - 26;
      if (e.y < line - 60 || e.y > line + 30) continue;
      if (e.stopY <= line) continue;                       // ranged foes stop before it anyway
      if(!e.blockB||b.y<e.blockB.y)e.blockB=b;
    }
    const b=e.blockB;
    if(!b)return;
    e.y=Math.min(e.y,b.y-26);
    e.x = Phaser.Math.Clamp(e.x, b.x - b.half + 10, b.x + b.half - 10); e.driftX = Phaser.Math.Clamp(e.driftX, b.x - b.half + 10, b.x + b.half - 10);
    b.hp -= Math.max(6, e.def.dps || 0) * (e.def.boss ? 2 : 1) * dt;
    this.structureContact(e,b,dt);
    this.drawBarricadeBar(b);
    if (b.hp <= 0){e.blockB=null;this.breakBarricade(b);}
  }
  breakBarricade(b) {
    this.barricades = this.barricades.filter(o => o !== b);
    b.shake?.stop();b.s.x=b.x;
    b.bar.destroy(); this.fxBurst(this.fxDebris, 14, b.x, b.y - 30);
    this.tweens.add({ targets: b.s, alpha: 0, scaleY: .2, duration: 280, onComplete: () => b.s.destroy() });
    Sfx.play('wall'); this.toast('Barricade broken!', '#ff8a80', b.x, b.y - 120, 30);
  }
  makeMarketButton() {
    const b = royalButton(this, 200, this.L.top + 205, 290, 80, 'Market', () => {
      if (this.over || this.modal || this.paused) return;
      this.openMarket();
    }, { size: 32, name: 'battle:market' });
    b.setDepth(74).setVisible(false); this.marketBtn = b; this.marketShown = '';
  }
  refreshMarketButton() {
    const b = this.marketBtn; if (!b) return;
    const show = !this.tutorial && !this.firstLesson && !this.sandbox && !this.over && (this.hasStartedWave || this.picksDeferred) && !['cards', 'closing', 'market', 'trapAim'].includes(this.modal);
    if (b.visible !== show) b.setVisible(show);
    if (!show) return;
    const can = this.marketItems().some(it => !it.why && this.marketFunds() >= it.price);
    const label = this.supplies>0 ? `Market +${this.supplies}` : can ? 'Market ●' : 'Market';
    if (label !== this.marketShown) { this.marketShown = label; b.setLabel(label); }
    b.setY(this.L.top + (this.bossText?.visible ? 307 : 205));
  }
  openMarket() {
    if (this.over || this.modal) return;
    this.modal = 'market'; this.setBattlePaused(true); Sfx.play('click');
    const root = this.add.container(0, 0).setDepth(1000); this.marketRoot = root;
    root.setAlpha(0); this.tweens.add({ targets: root, alpha: 1, duration: 180 });
    this.drawMarket();
  }
  drawMarket() {
    const root = this.marketRoot; if (!root) return;
    root.removeAll(true);
    this.barricadeTexture();
    const H = this.H, top = this.L.top; let items = this.marketItems();
    root.add(this.add.rectangle(0, 0, W, H, 0x070d13, .92).setOrigin(0).setInteractive());
    root.add(royalText(this,48,top+43,'BATTLE MARKET  ·  PAUSED',38,ROYAL_UI.label,{ox:0,bold:true,maxWidth:660}));
    root.add(royalText(this,48,top+101,`${this.runGold} gold · ${this.supplies} supplies`,48,'#ffe082',{ox:0,serif:true,bold:true,maxWidth:665}));
    root.add(royalText(this,48,top+161,'Supplies go first and expire. Unspent gold is yours.',38,ROYAL_UI.muted,{ox:0,maxWidth:985}));
    root.add(royalButton(this,890,top+84,300,103,'Close',()=>this.closeMarket(),{size:42,name:'market:close'}));
    // Tabs keep the list short: Troops, Defences, Supplies. Each tab shows how many of its items you can buy now.
    const tabs = [['troops', 'Troops'], ['defences', 'Defences'], ['supplies', 'Supplies']];
    if (!tabs.some(([k]) => k === this.marketTab)) this.marketTab = 'troops';
    const tw = (W - 80 - 32) / 3;
    tabs.forEach(([k, label], i) => {
      const n = items.filter(it => it.tab === k && !it.why && this.marketFunds() >= it.price).length;
      const b = royalButton(this, 40 + tw / 2 + i * (tw + 16), top + 252, tw, 98, n ? `${label} · ${n}` : label, () => {
        if (this.marketTab === k) return; Sfx.play('click'); this.marketTab = k; this.drawMarket();
      }, { primary: this.marketTab === k, size: 40, name: `market:tab:${k}` });
      root.add(b);
    });
    items = items.filter(it => it.tab === this.marketTab);
    // A full defences list has seven rows. Give instructions the width below the price.
    const y0=top+322, rowH=Math.min(283,Math.floor((H-y0-(this.L.bottom||0)-20)/Math.max(1,items.length))-12);
    items.forEach((it, i) => {
      const y = y0 + i * (rowH + 12), ok = !it.why, afford = this.marketFunds() >= it.price;
      root.add(royalPanel(this, 40, y, W - 80, rowH, { fill: 0x14252f }));
      const ic = Math.min(106,rowH-24);
      const art=this.upgradeBadgeKey({id:marketBadgeId(it.id),icon:it.icon});
      if (this.textures.exists(art)) root.add(this.add.image(112, y + rowH / 2, art).setDisplaySize(ic, ic).setAlpha(ok ? 1 : .45));
      const band=Math.min(114,Math.round(rowH*.47));
      root.add(royalText(this,185,y+band/2,it.name,45,ok?ROYAL_UI.cream:ROYAL_UI.muted,
        {ox:0,serif:true,bold:true,maxWidth:562}));
      const d=royalText(this,185,y+(rowH+band-5)/2,ok?it.desc:it.why,40,ok?'#d1dfe6':'#ffc7a0',
        {ox:0,wrap:827});
      const space=rowH-band-7;
      if(d.height>space||d.width>827)d.setScale(Math.min(space/d.height,827/d.width));
      root.add(d);
      const b=royalButton(this,892,y+band/2,254,Math.min(100,band-11),`${it.price} gold`,()=>{
        if (it.id === 'trap' || it.id === 'barricade') { if (ok && afford) this.beginTrapPlacement(it); else Sfx.play('click'); }
        else if (this.buyMarketItem(it)) { if (this.modal === 'market') this.drawMarket(); }
        else Sfx.play('click');
      }, { primary: ok && afford, size: 40, name: `market:${it.id}`, accessibleLabel: `${it.name} · ${it.price} gold` });
      if (!ok || !afford) b.setEnabled(false);
      root.add(b);
    });
  }
  closeMarket() {
    if (this.modal !== 'market') return;
    Sfx.play('click');
    const root = this.marketRoot; this.modal = 'closing';
    this.tweens.add({ targets: root, alpha: 0, duration: 150, onComplete: () => {
      root.destroy(); this.marketRoot = null; if (this.modal === 'closing') this.modal = null; this.setBattlePaused(false);
    } });
  }

  makeUpgradeButton() {
    const b=royalButton(this,880,this.L.top+205,290,80,'Upgrade',()=>{
      if(this.over||this.modal||this.paused||this.tutorial||this.pendingPicks<=0)return;
      this.firstLesson=false;this.openCardPick(false);
    },{primary:true,size:32,name:'battle:upgrade'});
    b.setDepth(74).setVisible(false);this.upgradeBtn=b;this.upgradeShown=-1;
    this.upgradePulse=this.tweens.add({targets:b,scale:{from:1,to:1.07},duration:520,yoyo:true,repeat:-1,ease:'Sine.easeInOut',paused:true});
  }
  refreshUpgradeButton() {
    const b=this.upgradeBtn;if(!b)return;
    const n=(this.hasStartedWave||this.picksDeferred)&&!this.over&&!this.sandbox?this.pendingPicks:0;
    const show=!this.tutorial&&!this.firstLesson&&n>0&&this.modal!=='cards'&&this.modal!=='closing';
    if(b.visible!==show){b.setVisible(show);if(show){this.upgradePulse.resume();b.setAlpha(0);this.tweens.add({targets:b,alpha:1,duration:200});}else{this.upgradePulse.pause();b.setScale(1);}}
    if(show&&n!==this.upgradeShown){this.upgradeShown=n;b.setLabel(n>1?`Upgrade ×${n}`:'Upgrade ready');}
    if(show)b.setY(this.L.top+(this.bossText?.visible?307:205));
  }

  addPortrait(root, bottomY, maxH = 520, key = 'pt_' + this.heroTex(), x = W / 2) {
    if (!this.textures.exists(key)) return null;
    const h = Math.max(260, Math.min(maxH, bottomY - this.L.top - 6));
    const img = this.add.image(x, bottomY, key).setOrigin(0.5, 1).setScale(portraitScale(this, key, h));
    root.add(img);
    this.tweens.add({ targets: img, y: { from: img.y + 60, to: img.y }, alpha: { from: 0, to: 1 }, duration: 380, ease: 'Back.out' });
    return img;
  }

  evolutionHint(card) {
    const name=id=>CARDS.find(c=>c.id===id)?.name||id;
    if(card.requires)return card.requires.map(name).join(' + ');
    const paths=CARDS.filter(c=>c.requires?.includes(card.id)&&!this.upgradeLevel(c.id));
    if(!paths.length)return '';
    return paths.map(c=>{const other=c.requires.find(id=>id!==card.id);return this.upgradeLevel(other)>0?`★ Ready → ${c.name}`:`+ ${name(other)} → ${c.name}`;}).join('\n');
  }

  makeCard(card,x,y,onPick) {
    const lvl=this.upgradeLevel(card.id),w=322,h=460,c=this.add.container(x,y).setName('upgrade:'+card.id),g=this.add.graphics();
    const rank=battleCardRank(card,lvl,this.guardCapacity());
    const tier=card.legendary?'legendary':card.gold?'gold':null;
    if(tier==='gold')rank.label='GOLD · TWO RANKS';
    if(tier==='legendary')rank.label='LEGENDARY';
    const edge=tier==='legendary'?0xffa94d:tier==='gold'?0xf3d27a:card.requires?0xf0cc81:0x73828a;
    if(tier){
      // A soft pulsing halo behind Gold and Legendary cards.
      const halo=this.add.graphics();halo.fillStyle(tier==='legendary'?0xff9a3c:0xf5d170,1).fillRoundedRect(-w/2-12,-h/2-12,w+24,h+24,26);
      halo.setAlpha(.18);c.add(halo);
      this.tweens.add({targets:halo,alpha:tier==='legendary'?.5:.34,duration:tier==='legendary'?520:780,yoyo:true,repeat:-1,ease:'Sine.easeInOut'});
      c.once('destroy',()=>this.tweens.killTweensOf(halo));
    }
    const paint=(hover=false)=>{g.clear();g.fillStyle(0x000000,.32).fillRoundedRect(-w/2,-h/2+5,w,h,18);
      g.fillStyle(hover?0x2d4654:tier==='legendary'?0x2c2030:tier==='gold'?0x2e2c22:ROYAL_UI.panel).fillRoundedRect(-w/2,-h/2,w,h,18);
      g.lineStyle(tier?5:card.requires?4:2,edge,tier?1:.9).strokeRoundedRect(-w/2,-h/2,w,h,18);
      g.fillStyle(tier?edge:card.requires?0xe7c16e:card.color,.9).fillRoundedRect(-w/2+12,-h/2+10,w-24,5,2);
      g.fillStyle(0x101f2b,1).fillRoundedRect(-54,-h/2+28,108,96,14);g.lineStyle(1,0xb9a47a,.55).strokeRoundedRect(-54,-h/2+28,108,96,14);
      g.lineStyle(1,0x84929b,.5).lineBetween(-w/2+18,h/2-66,w/2-18,h/2-66);};paint();c.add(g);
    const art=86;c.add(this.add.image(0,-h/2+76,this.upgradeBadgeKey(card)).setDisplaySize(art,art));
    c.add(royalText(this,0,-h/2+153,card.name,33,ROYAL_UI.cream,{bold:true,serif:true,align:'center',maxWidth:288}));
    const desc=royalText(this,0,-h/2+219,card.desc(lvl),27,'#c9d6da',{wrap:285,align:'center',maxWidth:285});if(desc.height>82)desc.setScale(Math.min(desc.scaleX,82/desc.height));c.add(desc);
    const hint=this.evolutionHint(card);
    if(hint){const t=royalText(this,0,h/2-128,hint,26,'#e2c68f',{wrap:285,align:'center',maxWidth:285});if(t.height*t.scaleY>116)t.setScale(Math.min(t.scaleX,116/t.height));c.add(t);}
    c.add(royalText(this,0,h/2-40,rank.label,22,tier==='legendary'?'#ffb870':tier==='gold'?'#f7dc8f':card.requires?'#f6d58e':ROYAL_UI.label,{bold:true,maxWidth:280}));
    if(tier){const rib=this.add.container(0,-h/2-2);const rg=this.add.graphics();rg.fillStyle(edge,1).fillRoundedRect(-92,-19,184,38,19);rib.add(rg);
      rib.add(royalText(this,0,0,tier==='legendary'?'LEGENDARY':'GOLD',22,'#231a10',{bold:true}));c.add(rib);}
    if(rank.max>0){const pips=this.add.graphics(),pw=22,gap=9,tot=rank.max*pw+(rank.max-1)*gap;for(let i=0;i<rank.max;i++)pips.fillStyle(i<rank.level?0xd4b574:i===rank.level?0x9dc6aa:0x435762).fillRoundedRect(-tot/2+i*(pw+gap),h/2-20,pw,8,4);c.add(pips);}
    c.setSize(w,h).setInteractive({useHandCursor:true});
    c.on('pointerover',()=>paint(true));c.on('pointerout',()=>paint());
    bindGameButton(this,c,card.name+' · '+card.desc(lvl).replace(/\n/g,' '),()=>{paint();onPick();});
    return c;
  }

  chooseCard(card, free) {
    if (this.modal !== 'cards') return;
    if(card.id==='ally'&&!this.hasArcherSlot())return;
    if(card.gold&&!this.canDoubleRank(card.id)){this.goldNodeId=null;this.drawUpgradeTree();return;}
    const actual=CARDS.find(c=>c.id===card.id);if(actual&&!this.cardAvailable(actual))return;
    Sfx.play(card.legendary||card.gold?'levelup':'pick'); buzz(card.legendary?'heavy':'medium');
    if(card.id!=='ally')this.applyCard(card.id);
    if(card.gold&&card.id!=='ally')this.applyCard(card.id,undefined,false);
    if(card.gold||card.legendary){(this.cardRarity??={})[card.id]=card.legendary?'legendary':'gold';}
    if(card.legendary){this.combatFlash(260,255,210,130);this.toast?.(card.name+'!','#ffd27a',W/2,this.wallTop-165,40);}
    this.pendingPicks = Math.max(0, this.pendingPicks - 1);
    const root = this.cardRoot;
    this.modal = 'closing';
    this.tweens.add({
      targets: root, alpha: 0, y: 55, duration: 170, ease: 'Cubic.in', onComplete: () => {
        root.destroy();this.cardRoot=null;this.modal=null;
        if(card.id==='ally')this.openArcherDeployment('recruit',()=>this.finishCardPick(card,free));
        else this.finishCardPick(card,free);
      }
    });
  }

  finishCardPick(card,free) {
    if(this.pendingPicks>0)this.openCardPick(free&&!this.hasStartedWave);
    else {
      this.setBattlePaused(false);
      this.maybeShowTutorial();
      this.fxBurst(this.fxSpark,12,this.hero.x,this.hero.y-125);
      if(this.queuedRank)this.toast(this.queuedRankText()+' · Cancel in Pause','#adf1d1',W/2,this.wallTop-280,35);
      else if(!free)this.toast(`${card.name || CARDS.find(c=>c.id===card.id)?.name || 'Upgrade'} equipped`,'#d2eac2',W/2,this.wallTop-90,38);
    }
  }

  applyCard(id,slot,spendPoint=true) {
    const actual=CARDS.find(c=>c.id===id);
    if(id!=='feast'&&(!actual||!this.cardAvailable(actual)))return;
    if(id==='royalGuard'&&!this.addRoyalGuard())return;
    if(id==='ally'&&!this.addAlly(slot))return;
    if(spendPoint&&!this.sandbox&&!actual?.legendary){
      const b=this.treeBranches().find(b=>b.tiers.some(row=>row.includes(id)));
      if(b)this.pointsSpent[b.id]=(this.pointsSpent[b.id]||0)+1;
    }
    if(id==='royalGuard'){this.cardLv.royalGuard=this.royalGuards.length;return;}
    if(id==='ally'){this.cardLv.ally=this.allies.length;return;}
    if (id === 'feast') {
      this.wallHp = Math.min(this.wallMax, this.wallHp + this.wallMax * 0.35);
      this.updateCastleSiege();
      this.supplies += 25;
      this.cashFlow.supplies += 25;
      this.toast('+25 Market supplies · this battle only','#ffe082',W/2,this.wallTop-170,30);
      return;
    }
    this.cardLv[id] = (this.cardLv[id] || 0) + 1;
    // A manual purchase of the queued rank (including a Market catapult) fulfills the order.
    if(this.queuedRank?.id===id)this.queuedRank=null;
    this.recompute();
    if(id==='battalion')this.battalionClock=6;
    if(actual?.requires&&this.legacy)this.legacy.evolutions++;
    if(actual?.requires)this.toast?.(`${actual.name} evolved!`,'#ffdc91',W/2,this.wallTop-165,36);
    if(id==='reinforcements')this.toast?.('Second guard slot unlocked!','#ffdc91',W/2,this.wallTop-165,34);
    if (id === 'lgBulwark') {
      this.wallMax = this.wallCapacity(); this.wallHp = this.wallMax;
      this.updateCastleSiege(); this.refreshCastleAppearance(true);
    }
    if (id === 'masonry') {
      this.wallMax = this.wallCapacity();
      this.wallHp = Math.min(this.wallMax, this.wallHp + this.wallMax * 0.4);
      this.refreshCastleAppearance(true);
      this.tweens.add({ targets: this.wallArt.wall, alpha: { from: 0.4, to: 1 }, duration: 400 });
    }
    if(id==='medic') {
      this.heroHp=Math.min(this.heroMaxHp,this.heroHp+30);this.healGlow(this.hero);
      for(const a of [...this.allies,...(this.royalGuards||[])])if(a.hp>0){a.hp=Math.min(a.maxHp,a.hp+15);this.healGlow(a);}
    }
    if(id==='guard') {
      this.heroMaxHp+=10;this.heroHp=Math.min(this.heroMaxHp,this.heroHp+10);
      for(const a of [...this.allies,...(this.royalGuards||[])])if(a.hp>0){a.maxHp+=8;a.hp=Math.min(a.maxHp,a.hp+8);}
    }
    if (id === 'catapult' && !this.catapultSprite) {
      const painted = this.textures.exists('gw-catapult');
      this.catapultSprite = (painted ? this.add.image(CATAPULT_POS.x, CATAPULT_POS.y, 'gw-catapult', 0) : this.add.image(CATAPULT_POS.x, CATAPULT_POS.y, 'catapult'))
        .setOrigin(0.5, 0.9).setDepth(33).setScale(0);
      this.tweens.add({ targets: this.catapultSprite, scale: 1, duration: 400, ease: 'Back.out' });
      this.catCd = 1.2;
    }
  }

  // All time-sensitive messages share the small heading inside the permanent HUD.
  // Boss warnings take priority. First-encounter tips wait until the heading is free.
  bossCard(type) {
    if(!this.foeQueue.includes(type)&&!this.foeNotice&&FOE_INFO[type]&&!this.sandbox)this.foeQueue.unshift(type);
  }

  refreshHudNotice() {
    if(!this.subText)return;
    const boss=this.t<this.bossAlertUntil&&this.bossAlertText;
    const cue=this.hudBanner?.until>this.t?this.hudBanner:null;
    const notice=this.foeNotice;
    const mark=this.siegeMark;
    const siege=mark?'Hold amber lane · '+Math.ceil(mark.left)+'s':this.wardNotice?.until>this.t?this.wardNotice.text:null;
    const text=boss||siege||cue?.text||(notice&&(this.foeNoticeT>2.5?notice.title:notice.text))||this.stageHeading;
    const color=boss?'#ffb69b':siege?'#ffdb87':cue?.color||(this.foeNotice?'#ffdf9c':ROYAL_UI.label);
    const key=text+'|'+color;
    if(this.lastHeading===key)return;
    this.lastHeading=key;
    this.subText.setText(text).setColor(color).setScale(1);
    if(this.subText.width>625)this.subText.setScale(625/this.subText.width);
    if(this.keyboardControls?.live)this.keyboardControls.live.textContent=text;
  }

  updateFoeNotice(dt) {
    if(this.siegeMark||this.wardNotice?.until>this.t||this.t<this.bossAlertUntil||this.hudBanner?.until>this.t)return;
    if(this.foeNotice){
      this.foeNoticeT-=dt;
      if(this.foeNoticeT>0)return;
      this.foeNotice=null;
    }
    const type=this.foeQueue.shift(),info=FOE_INFO[type];
    if(!info)return;
    const tips={
      grunt:'Keep Belle in your lane',runner:'Tap Rogues on the wall',archer:'Leave the marked lane',
      brute:'Break her shield first',seductress:'Charm stops archer fire',siren:'Crits stop her song',
      dancer:'Watch for dodges',enchantress:'Focus the shield caster',icewitch:'Frost disables archers',
      burglar:'Catch her to reclaim gold',temptress:'Stop her escape',cupid:'Watch turned archers',
      fatale:'She puts archers to sleep',whip:'Stop her before the yank',
      courtesan:'Bribes disable archers',maiden:'Move out of the steam',wench:'Avoid the ale splash',
      boss:'Dodge the sweep',vampire:'Watch the bats',pirate:'Protect the gate',
      empress:'Watch the frost nova',usurper:'Watch her charge',succubus:'Refocus after the swoop'
    };
    this.foeNotice={title:info.title,text:tips[type]||info.title};
    this.foeNoticeT=3.6;
  }

  banner(big, small, color = '#ffd54f') {
    const text=/^WAVE /.test(big)&&small?small:
      big==='BATTLE RAGE'?'Dodge the axe sweep':
      big==='LAST STAND'&&small?.startsWith('Dodge')?'Strike after the sweep':big;
    this.hudBanner={text,color,until:this.t+1.9};
    this.refreshHudNotice();
  }

  toast(msg, color = '#ffffff', x = W / 2, y = this.wallTop - 140, size = 48) {
    y=this.fieldY(y);
    if(this.enemies?.some(e=>e.challenge&&!e.challenge.done&&!e.dead)){
      if(msg==='Swoop!')return; // The counter already gives the actionable instruction.
      y=clamp(y,this.L.top+470,this.L.wallTop-246*this.fieldZoom);
    }
    const t = txt(this, x, y, msg, size, color).setDepth(88);
    if(t.width>W-32)t.setScale((W-32)/t.width);
    const inset=16+t.width*t.scaleX/2;
    t.x=clamp(x,inset,W-inset);
    this.tweens.add({ targets: t, y: y - 90, alpha: { from: 1, to: 0 }, duration: 1300, ease: 'Quad.out', onComplete: () => t.destroy() });
    return t;
  }

  // ------------------------------------------------------------------ pause
  openPause() {
    if(this.modal||this.over)return;
    this.pauseWhenFree=false;
    if(this.sandbox){this.lab?.open();return;}
    this.modal='pause';this.setBattlePaused(true);
    const H=this.H,cy=H/2,root=this.add.container(0,0).setDepth(1000);this.pauseRoot=root;
    root.add(this.add.rectangle(0,0,W,H,0x07111a,.68).setOrigin(0).setInteractive());
    const keys=gwShowKeyHints(), shift=keys?0:104;
    root.add(royalPanel(this,50,cy-703+shift,980,1406-2*shift,{fill:ROYAL_UI.bg,edge:0xc9ae75}));
    root.add(royalText(this,W/2,cy-629+shift,'BATTLE PAUSED',39,ROYAL_UI.label,{bold:true}));
    root.add(royalText(this,W/2,cy-544+shift,this.endless?'Endless Siege':this.stage.name,66,ROYAL_UI.cream,{bold:true,serif:true,maxWidth:862}));
    root.add(royalText(this,W/2,cy-471+shift,`${this.crownTrial?'Crown Trial · ':this.practiceRun?'Practice · ':''}Wave ${this.hasStartedWave?this.wave:this.startAtWave}${this.endless?'':' / '+this.stage.waves}`,40,ROYAL_UI.muted));
    const btn=(y,label,fn,name,primary=false)=>root.add(royalButton(this,W/2,cy+y+shift,854,108,label,fn,{size:45,name:'pause:'+name,primary}));
    if(this.queuedRank){
      const cancel=royalButton(this,W/2,cy-775+shift,932,106,'Cancel queued rank · '+this.treeNode(this.queuedRank.id).name,()=>{
        this.queuedRank=null;cancel.setVisible(false);cancel.setEnabled(false);
      },{size:40,name:'pause:unpin'});root.add(cancel);
    }
    btn(-355,'Resume battle',()=>this.closePause(),'resume',true);
    btn(-225,'Restart battle',()=>this.restart(),'restart');
    if(!this.endless){
      root.add(royalButton(this,321,cy-95+shift,416,108,'Objectives',()=>showLegacyObjectives(this,this.stageIndex,true),{size:41,name:'pause:objectives',accessibleLabel:'Battle objectives'}));
      root.add(royalButton(this,759,cy-95+shift,416,108,'Upgrade guide',()=>this.showUpgradeGuide(),{size:41,name:'pause:guide'}));
    }else btn(35,'Upgrade guide',()=>this.showUpgradeGuide(),'guide');
    btn(this.endless?-95:35,this.endless?'Return to menu':'Return to campaign',()=>this.quit(true),'quit');
    if(keys){
      const shortcuts=['A/D move    ·    1/2 powers    ·    ↑/↓ aim','G gold    ·    F select    ·    R recall','Q focus    ·    W post    ·    E assist','U upgrades    ·    M market    ·    Esc pause'];
      shortcuts.forEach((line,i)=>root.add(royalText(this,W/2,cy+149+i*54,line,40,ROYAL_UI.muted,{maxWidth:882})));
    }
    root.add(royalText(this,W/2,cy+389-shift,'AUDIO & FEEDBACK',38,ROYAL_UI.label,{bold:true}));
    const sound=royalButton(this,244,cy+483-shift,275,101,Save.data.sound?'SFX: On':'SFX: Off',()=>{Save.data.sound=!Save.data.sound;Save.persist();Sfx.settingsChanged?.();sound.setLabel(Save.data.sound?'SFX: On':'SFX: Off');},{size:39,name:'pause:sound'});
    const music=royalButton(this,540,cy+483-shift,275,101,Sfx.musicEnabled?.()?'Music: On':'Music: Off',()=>{Save.data.music=!(Sfx.musicEnabled?.()??true);Save.persist();Sfx.settingsChanged?.();music.setLabel(Sfx.musicEnabled?.()?'Music: On':'Music: Off');},{size:39,name:'pause:music'});
    const vib=royalButton(this,836,cy+483-shift,275,101,Save.data.vibrate?'Buzz: On':'Buzz: Off',()=>{Save.data.vibrate=!Save.data.vibrate;Save.persist();vib.setLabel(Save.data.vibrate?'Buzz: On':'Buzz: Off');},{size:39,name:'pause:vibration'});
    const visual=royalButton(this,W/2,cy+607-shift,866,101,this.reducedEffects?'Visual effects: Reduced':'Visual effects: Full',()=>{
      this.setReducedEffects(!this.reducedEffects);Save.data.reducedEffects=this.reducedEffects;Save.persist();
      visual.setLabel(this.reducedEffects?'Visual effects: Reduced':'Visual effects: Full');
    },{size:39,name:'pause:effects'});
    root.add([sound,music,vib,visual]);root.setAlpha(0).setY(24);this.tweens.add({targets:root,alpha:1,y:0,duration:180,ease:'Cubic.out'});
  }

  closePause() {
    if (this.modal !== 'pause'||gwCovered(this)) return;
    this.pauseRoot.destroy();
    this.modal = null;
    this.setBattlePaused(false);
  }

  // Reward functions mark their input as settled. Give each attempt a fresh
  // battle view so a write failure cannot consume a claim or a mastery award.
  battleReceipt(account,outcome){
    const fight=Object.create(this);
    fight.legacySettled=fight.masterySettled=fight.equipmentSettled=false;
    const win=outcome==='victory',completed=outcome!=='leave';
    const stars=win?campaignStars(this.wallHp,this.wallMax,this.heroHp,this.heroMaxHp,this):0;
    const firstClear=win&&!this.crownTrial&&!this.practiceRun&&!account.stars[this.stageIndex];
    const bonus=win&&!this.practiceRun?campaignVictoryBonus(this.stageIndex,stars,this.goldMult,firstClear):0;
    const legacy=this.legacy?settleLegacy(account,fight,win):undefined;
    if(legacy&&completed){
      legacy.mastery=settleMastery(account,fight,win);
      if(win)legacy.loot=settleEquipmentLoot(account,fight,true);
    }
    const newBest=!this.practiceRun&&this.endless&&this.wave>account.bestWave&&completed;
    if(!this.practiceRun&&!this.sandbox){
      if(win){
        if(this.crownTrial){
          account.trials??={};
          account.trials[this.stageIndex]=Math.max(stars,account.trials[this.stageIndex]||0);
        }else{
          account.stars[this.stageIndex]=Math.max(stars,account.stars[this.stageIndex]||0);
          account.unlocked=Math.min(STAGES.length,Math.max(account.unlocked,this.stageIndex+2));
        }
      }
      if(newBest)account.bestWave=this.wave;
      account.gold+=this.runGold+bonus;account.stats.kills+=this.kills;
      if(completed)account.stats.battles++;
    }
    let record=null;
    if(win&&this.mode==='campaign'&&!this.crownTrial&&!this.practiceRun&&this.t>0){
      const i=this.stageIndex,old=crestRecord(account,i);
      const elapsed=Math.max(1,Math.round(this.t*10));
      const score=campaignIntercepts(this),goal=this.crestPlan?.goal||0;
      const earned=!!goal&&score>=goal;
      const best=old.time?Math.min(old.time,elapsed):elapsed;
      if(!account.stageRecords||typeof account.stageRecords!=='object'||Array.isArray(account.stageRecords))account.stageRecords={};
      account.stageRecords[i]={time:best,crest:old.crest||earned};
      const prize=earned&&!old.crest?this.crestPlan.prize:0;
      account.gold+=prize;
      record={best,elapsed,earned,score,goal,prize,newCrest:!old.crest&&earned,improved:!!old.time&&elapsed<old.time};
    }
    return {win,stars,bonus,firstClear,legacy,newBest,record};
  }

  settleBattle(outcome,done){
    if(this.pendingSettlement)return this.pendingSettlement;
    if(this.practiceRun||this.sandbox){
      done(this.battleReceipt(Save.data,outcome));return;
    }
    const id=this.battleId,campaignId=this.battleCampaignId;
    const save=()=>Save.transact(account=>{
      if(campaignId&&account._gwCampaignId!==campaignId)return false;
      const recent=Array.isArray(account.recentBattles)?account.recentBattles.filter(r=>typeof r?.id==='string'&&r.result):[];
      const previous=recent.find(r=>r.id===id);
      if(previous)return previous.result;
      const result=this.battleReceipt(account,outcome);
      // Only an open results screen can retry. Keep older saved accounts compact.
      account.recentBattles=[...recent.slice(-15),{id,result}];
      return result;
    });
    const attempt=()=>{
      this.pendingSettlement=save().then(result=>{
        if(this.battleId!==id)return;
        if(result){done(result);return result;}
        this.pendingSettlement=null;
        const panel=legacyPanel(this,'Battle progress is unsaved','SAVE STATUS');
        legacyText(panel.main,'Keep this page open. Your battle is ready to save again when storage becomes available.');
        legacyButton(panel.footer,'Retry save',()=>{panel.close();attempt();},true);
        legacyButton(panel.footer,this.endless?'Return to menu without rewards':'Return to map without rewards',()=>{
          panel.close();this.quit(false);
        });
      });
      return this.pendingSettlement;
    };
    return attempt();
  }

  restart() {
    if(this.pendingSettlement&&this.modal!=='result')return this.pendingSettlement;
    const bank=!this.over&&!this.practiceRun&&!this.sandbox;
    this.over=true;this.setBattlePaused(true);
    const leave=()=>{
      this.input.enabled=false;this.cameras.main.fadeOut(160,0,0,0);
      this.cameras.main.once('camerafadeoutcomplete',()=>this.scene.restart({mode:this.mode,stage:this.stageIndex,startWave:this.startAtWave,lab:this.labConfig,trial:!!this.crownTrial}));
    };
    if(bank)return this.settleBattle('leave',leave);
    leave();
  }

  quit(keepGold) {
    if(this.pendingSettlement&&this.modal!=='result')return this.pendingSettlement;
    const bank=keepGold&&!this.over&&!this.practiceRun&&!this.sandbox;
    this.over=true;this.setBattlePaused(true);
    const leave=()=>{
      this.input.enabled=false;this.cameras.main.fadeOut(160,0,0,0);
      this.cameras.main.once('camerafadeoutcomplete',()=>this.scene.start(this.sandbox||this.endless?'Menu':'Map'));
    };
    if(bank)return this.settleBattle('leave',leave);
    leave();
  }

  victory() {
    if(this.over||this.sandbox)return;
    this.hideTacticalBreak();this.over=true;this.setBattlePaused(true);
    // Short falls keep their pace. Fit the longer resting holds and fades
    // inside the existing report delay, leaving the final 100 ms clear.
    for(const tw of this.battleTweens)if(tw.landed){
      tw.victoryFadeRate=Math.max(1,tw.remaining/800);
      tw.resume();
    }
    Sfx.setScene?.('result');Sfx.play('victory');buzz('heavy');
    return this.settleBattle('victory',result=>this.time.delayedCall(900,()=>this.showResult(result)));
  }

  defeat() {
    if(this.over)return;
    if(this.sandbox){this.over=true;this.updateCastleSiege();this.setBattlePaused(true);this.lab?.open(true);return;}
    this.hideTacticalBreak();this.over=true;this.setBattlePaused(true);
    this.combatShake(500,.012);this.combatFlash(300,160,0,0);
    if(this.defeatReason==='ruler')this.hero.setTint(0xab7777);
    else {this.updateCastleSiege();this.fxBurst(this.fxDebris,20,W/2,this.wallTop+125);}
    Sfx.setScene?.('result');Sfx.play('defeat');buzz('heavy');
    return this.settleBattle('defeat',result=>this.time.delayedCall(1100,()=>this.showResult(result)));
  }

  // Endless: at each wave, load the villain and archer sheets this wave and the next two need (new
  // villains, bosses and the next outfit tier arrive ahead of time) and drop the ones no longer
  // needed, unless something on the field still shows them. Until a sheet arrives, a villain uses
  // another loaded tier of her own.
  prepareTierArt(from=this.wave) {
    if (!this.endless||!this.load||!this.children?.list) return;
    // Do not decode a complete second wardrobe while the first is live.
    let to=from+2;
    while(to>from&&F({wave:to,endless:true})!==F({wave:from,endless:true}))to--;
    const keep = endlessPick(from,to);
    let queued = 0;
    this.tierQueued ||= new Set();
    for (const key of this.tierQueued) if (this.textures.exists(key)) this.tierQueued.delete(key);
    const heroes=new Set([heroKey(this.ruler||Save.data.ruler||'queen',this.outfit||Save.data.outfit||'base',F({wave:from,endless:true}))]);
    // Queue the next pair in the same inter-wave decode window. Keep the
    // previous pair while a deferred upgrade could still open the old tier.
    const tree=upgradeTreeArt(this.ruler||Save.data.ruler,this.outfit||Save.data.outfit,F({wave:from,endless:true}));
    if(from===this.wave)this.treeArtKeys=tree;
    for(const k of Object.values(tree)){
      if(!this.textures.exists(k)&&!this.tierQueued.has(k)){
        this.tierQueued.add(k);this.load.image(k,artSrc(k.slice(8)));queued++;
      }
    }
    const arrivals=new Set();
    if(!this.reducedEffects)for(let wave=from;wave<=to;wave++){
      const id=endlessBoss(wave);if(!id)continue;
      const key='gw-entrance:'+id;arrivals.add(key);
      if(!this.textures.exists(key)&&!this.tierQueued.has(key)){
        this.tierQueued.add(key);
        this.load.spritesheet(key,artSrc(`screens/entrance/${id}.webp`),{frameWidth:380,frameHeight:500});queued++;
      }
    }
    for (const f of combatFiles(null, true, true, heroes, keep)) {
      if (this.textures.exists(f.key) || this.tierQueued.has(f.key)) continue;
      this.tierQueued.add(f.key);
      battleTextures.get(this.textures)?.add(f.key);
      queueCombatImage(this,f);
      queued++;
    }
    const used = new Set(), walk = list => { for (const o of list) { if (o.texture) used.add(o.texture.key); if (o.list) walk(o.list); } };
    walk(this.children.list);
    dropTierArt(this, keep, used);
    if(this.heroLookKey)heroes.add(this.heroLookKey);
    releaseOldRulerFiles(this,heroes,used);
    const treeKeep=new Set([...Object.values(tree),...Object.values(this.treeArtKeys||{})]);
    for(const k of this.textures.getTextureKeys?.()||[])if(k.startsWith('gw-tree:screens/')&&!treeKeep.has(k)&&!used.has(k))this.textures.remove(k);
    for(const k of this.textures.getTextureKeys?.()||[])if(k.startsWith('gw-entrance:')&&!arrivals.has(k)&&!used.has(k))this.textures.remove(k);
    if (queued && !this.load.isLoading()) this.load.start();
  }

  showResult(result) {
    this.modal='result';
    return showLegacyResult(this,result);
  }

  goStage(i) {
    this.input.enabled = false;
    this.cameras.main.fadeOut(160, 0, 0, 0);
    this.cameras.main.once('camerafadeoutcomplete', () => this.scene.restart({ mode: 'campaign', stage: i }));
  }
}

return GameScene;
})();function Ir(){let e=window.innerHeight/Math.max(1,window.innerWidth);return e<1.2?1920:Math.round(Math.min(2400,Math.max(1760,O*e)))}async function Lr(e){}async function Rr(){try{await document.fonts.load(`48px "Lilita One"`)}catch{}let e=new l.default.Game({type:GW_MEDIA.gl<4096||location.protocol==="file:"?l.default.CANVAS:l.default.AUTO,parent:`game`,width:O,height:Ir(),backgroundColor:`#1d3d1a`,scale:{mode:l.default.Scale.FIT,autoCenter:l.default.Scale.CENTER_BOTH},input:{activePointers:3},loader:{imageLoadType:"HTMLImageElement"},render:{antialias:!0,powerPreference:`high-performance`},scene:[Dr,Ar,jr,Mr,Fr]});window.__gatewarden=e,window.__gatewardenSave=Z,window.__gatewardenAudio=Q,['pointerdown','keydown'].forEach(name=>document.addEventListener(name,event=>{if(!event.repeat)Q.unlock();},{passive:true,capture:true})),Lr(e)}Rr().catch(GW_ERROR);

// Keep the game upright on phones: lock portrait where the browser or app allows it;
// otherwise cover the screen, mute, and pause any battle while the phone is held sideways.
(()=>{try{
  const mq=window.matchMedia?.('(orientation: landscape) and (max-height: 540px) and (pointer: coarse)');
  const box=document.getElementById('gw-rotate');if(!mq||!box)return;
  const lock=()=>{try{const r=screen.orientation?.lock?.('portrait');r?.catch?.(()=>{});}catch{}};
  lock();document.addEventListener('fullscreenchange',lock);
  const apply=()=>{
    const side=mq.matches;box.hidden=!side;window.__gwSideways=side;
    try{window.__gatewardenAudio?.setHidden?.(side||!!document.hidden);}catch{}
    const g=window.__gatewarden?.scene?.getScene('Game');
    if(g?.sys?.isActive()&&g.hero&&!g.over){
      if(side)g.requestSafetyPause();else g.keyboardControls?.sync(true);
    }
  };
  if(mq.addEventListener)mq.addEventListener('change',apply);else mq.addListener?.(apply);
  apply();
}catch{}})();
