// Standalone A35 geometry checks. No installed packages, DOM or real save required.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const source=fs.readFileSync(path.join(__dirname,'../game.js'),'utf8')
const block=source.slice(source.indexOf('function rng(seed)'),source.indexOf('function proceduralField(scene,'))
assert(block.includes('function battlefieldFloorCrop('))
const harness={
  gwFullCanvasArt:s=>Math.abs(s.height/s.width-2340/1080)<.01,
  gwDrawCover(){},gwCoverImage(){return image()},
  battlefieldTexture:()=> 'room',battlefieldFor:()=>({grade:null,mirror:false}),
  proceduralField:()=>assert.fail('Decorated fallback would cover a lane')
}
vm.runInNewContext(block,harness)
const noop=()=>{}
function image(x=0,y=0){
  return {x,y,setOrigin(){return this},setScale(k){this.k=k;return this},
    setCrop(...args){this.crop=args;return this},setFlipX(){return this},setDepth(){return this},setDisplaySize(){return this}}
}
function fakeScene(ground,head){
 const calls=[],clips=[],pictures=[]
 const ctx=new Proxy({
   drawImage:(src,...args)=>{if(src===ground)calls.push(args)},
   createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop}),
   rect:(...args)=>clips.push(args),isContextLost:()=>false
 },{get:(o,k)=>o[k]??noop})
 return {calls,clips,pictures,L:{top:head},
  textures:{exists:k=>k!=='gw2:field',get:()=>({getSourceImage:()=>ground}),
   createCanvas:key=>({key,getContext:()=>ctx,refresh:noop})},
  add:{rectangle:image,container:()=>({setDepth(){return this},add:noop}),
    image:(x,y,key)=>{const im=image(x,y);if(key==='room')pictures.push(im);return im}}}
}
const near=(a,b)=>assert(Math.abs(a-b)<1e-5,a+' vs '+b)
// Bounds of prop-free floor in the source paintings, before projection.
const bounds={13:[276,445,804,1545],14:[285,435,795,1535],15:[283,438,775,1538]}
let count=0
for(const stage of [13,14,15])for(const width of [1080,360])for(const [H,top,bottom] of [
 [1760,149,115],[1920,0,0],[2337,163,94],[2337,0,0],[2400,0,0],[1843,69,0],[3200,0,0]
]){
 const ground={width,height:width*2340/1080},W=1080,k=width/1080
 const wall=top+1360*Math.max(.5,(H-bottom-top-420)/1500)
 const scene=fakeScene(ground,top)
 harness.livingField(scene,W,H,wall,stage)
 const [x,y,w,h,dx,dy,dw,dh]=scene.calls[0]
 const [l,t,r,b]=bounds[stage]
 // Both full-width edge columns, including every point between them, map
 // into clear floor. Every playable actor centre is further inside.
 near(dx,0);near(dy,0);near(dw,W);near(dh,wall+26);near(w/h,dw/dh)
 assert(x>=l*k-1e-5&&x+w<=r*k+1e-5&&y>=t*k-1e-5&&y+h<=b*k+1e-5)
 for(const sx of [70,90,202,540,878,990,1010]){
  const sample=x+sx*w/W
  assert(sample>l*k&&sample<r*k)
 }
 assert(scene.calls.slice(1).every(call=>call[5]+call[7]<=top))
 assert.equal(scene.clips.length,2)
 assert(scene.clips.every(([a,by,wide])=>a===0&&wide<=20&&by===top))
 // Loss of the render surface or a shared UI texture still yields the
 // same field, through a cropped image anchored at the projected origin.
 for(const missing of [false,true]){
  const low=fakeScene(ground,top)
  if(missing)low.textures.exists=key=>key!=='gw_painted_court'&&key!=='gw2:field'
  else low.textures.createCanvas=()=>null
  harness.livingField(low,W,H,wall,stage)
  const pic=low.pictures[0]
  assert.deepEqual(pic.crop,[x,y,w,h])
  near(pic.x+x*pic.k,0);near(pic.y+y*pic.k,0);near(w*pic.k,W);near(h*pic.k,wall+26)
 }
 count++
}
for(const stage of [0,1,2,3,4,5,6,7,8,9,10,11,12,16]){
 const {x,y,w,h}=harness.battlefieldFloorCrop(stage,{width:1080,height:2340},1080,1386)
 assert.deepEqual([x,y,w,h],[0,0,1080,1386])
}
console.log('A35 floor clearance and both fallback paths passed for',count,'combinations. All other stage crops preserved.')
