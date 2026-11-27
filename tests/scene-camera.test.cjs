const {test}=require('node:test');
const assert=require('node:assert/strict');
const {tracks,poseAt,apertureAt,tierFor}=require('../dist/scene-camera.js');
test('authored camera tracks have ordered finite keyframes and sample safely',()=>{
 for(const group of Object.values(tracks))for(const track of group){
  assert.equal(track.keys[0].at,0);assert.equal(track.keys.at(-1).at,1);
  for(let i=0;i<track.keys.length;i++){
   const k=track.keys[i];if(i)assert.ok(k.at>track.keys[i-1].at);
   assert.ok([k.at,k.x,k.y,k.scale].every(Number.isFinite));assert.ok(k.scale>0);
   const sample=poseAt(track.keys,k.at);assert.equal(sample.scale,k.scale);
  }
  for(let p=0;p<=1;p+=.01)assert.ok(Object.values(poseAt(track.keys,p)).every(Number.isFinite));
 }
});
test('camera sampling is deterministic in either scroll direction and clamps extremes',()=>{
 const keys=tracks.prologue[2].keys;
 const forward=Array.from({length:101},(_,i)=>poseAt(keys,i/100));
 for(let i=100;i>=0;i--)assert.deepEqual(poseAt(keys,i/100),forward[i]);
 assert.deepEqual(poseAt(keys,-1),poseAt(keys,0));assert.deepEqual(poseAt(keys,2),poseAt(keys,1));
 assert.deepEqual(poseAt(keys,NaN),poseAt(keys,0));
});
test('midnight aperture progresses monotonically, reverses exactly and clears the corners',()=>{
 let last=-1;
 for(let i=0;i<=100;i++){
  const a=apertureAt(i/100);assert.ok(a.opening>=last);last=a.opening;
  assert.ok(!/NaN|Infinity/.test(a.path));assert.deepEqual(a,apertureAt(i/100));
 }
 assert.equal(apertureAt(0).opening,0);assert.equal(apertureAt(1).opening,1);
 const numbers=apertureAt(1).path.match(/-?\d+\.\d+/g).map(Number);
 const radii=[];for(let i=0;i<numbers.length;i+=2)radii.push(Math.hypot(numbers[i]-500,numbers[i+1]-560));
 assert.ok(Math.min(...radii)>Math.hypot(500,560));
});
test('touch, low-memory and data-saving paths stay lightweight; reduced motion stays still',()=>{
 assert.equal(tierFor({finePointer:true}),'depth');assert.equal(tierFor({finePointer:false}),'light');
 assert.equal(tierFor({finePointer:true,saveData:true}),'light');assert.equal(tierFor({finePointer:true,lowMemory:true}),'light');
 assert.equal(tierFor({finePointer:true,reduced:true}),'still');
});
