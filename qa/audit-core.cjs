const fs=require('node:fs'),vm=require('node:vm');
const noop=()=>{};
function makeStore(){const map=new Map();return {getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k),map}}
function context(){
 const localStorage=makeStore();
 const math=Object.create(Math);let seed=926143;
 math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
 const phaser={BlendModes:{ADD:1},Scene:class{},Math:{Clamp:(n,l,h)=>Math.min(h,Math.max(l,n)),Linear:(a,b,k)=>a+(b-a)*k,Distance:{Between:(x,y,u,v)=>Math.hypot(x-u,y-v)},Between:(a,b)=>Math.floor(math.random()*(b-a+1))+a,DegToRad:x=>x*Math.PI/180,FloatBetween:(a,b)=>a+math.random()*(b-a),Angle:{Between:(x,y,u,v)=>Math.atan2(v-y,u-x)}},Utils:{Array:{GetRandom:a=>a[Math.floor(math.random()*a.length)],Shuffle(a){for(let n=a.length-1;n>0;n--){let k=Math.floor(math.random()*(n+1));[a[n],a[k]]=[a[k],a[n]]}return a}}}, Display:{Color:{GetColor:(r,g,b)=>(r<<16)+(g<<8)+b,IntegerToColor:n=>({red:(n>>16)&255,green:(n>>8)&255,blue:n&255})}}};
 const ctx=vm.createContext({console,queueMicrotask,window:{localStorage,innerWidth:390,innerHeight:844},document:{getElementById:()=>null,hidden:false},navigator:{},performance,URL,Event,Math:math,l:{default:phaser},m:{isNativePlatform:()=>false},GW_ERROR:e=>{throw e}});
 const s=fs.readFileSync('game.txt','utf8');let js=s.slice(s.indexOf('const PLAYTEST_UNLOCK='),s.indexOf('Rr().catch'));
 js=js.slice(0,js.indexOf("var e=Object.create"))+"var "+js.slice(js.indexOf("O=1080")); 
 const keys='drawPreviewFrame practiceEntry bindGameButton addKeyboardControl manageDialogFocus combatFiles queueBattleFiles showVillainCodex buildWave planWaveFormations ENEMIES STAGES CARDS FEAST EQUIPMENT EQUIPMENT_ROLES EQUIPMENT_SLOTS EQUIPMENT_BY_ID POWERS BARRAGE WEIGHTS CAPS MAX_ARCHERS ALLY_SLOTS LAB_MAX_ENEMIES FIRING_LANES MASTERY_THRESHOLDS masteryRank masteryRecords masteryEarned settleMastery equipmentBonuses buyEquipment equipItem equipmentLoadout settleEquipmentLoot newBattleLedger settleLegacy campaignStars campaignProfile startingUpgradeCount enemyWaveStats campaignVictoryBonus newPowerState startPower powerReady powerActive powerHeal tickPowers choosePower legacyObjectives objectiveProgress legacySnapshot legacyFoe legacyDamage codexEntries firingLane laneStepFraction segmentHit barrageTargets labSettings labSequences battleBossSummary battleRoster royalButton DeveloperLab GameScene'.split(' ');
 js=js.replace('return GameScene;', 'globalThis.core={'+keys.join(',')+'};return GameScene;')+"\nglobalThis.topGame={Boot:Dr,Menu:Ar,Map:jr,Armory:Mr,Game:Fr,Save:Z,Sfx:Q,defaultSave:Ln,armory:te,outfits:Et,armoryCost:ne,sheets:Cr,registry:yr,portraits:vr,wear:BATTLE_WEAR_ASSETS,stages:ee,platform:pe,audio:createGatewardenAudio,names:GW_AUDIO_NAMES,fields:BATTLEFIELDS, castleTier,castleCondition,initialHeight:Ir};";
 try{vm.runInContext(js,ctx,{timeout:4000})}catch(e){throw new Error(e.stack.split('\n').map(x=>x.slice(0,160)).join('\n'))};return {ctx,C:ctx.core,T:ctx.topGame,localStorage,phaser};
}
module.exports={context,noop};
if(require.main===module){const {C,T}=context();console.log('loaded',C.CARDS.length,C.EQUIPMENT.length,T.armory.length,T.outfits.length);}
