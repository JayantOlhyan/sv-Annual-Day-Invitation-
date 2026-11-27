const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {create, positionAt, timeAt} = require('../dist/timeline.js');
const html = fs.readFileSync(require('node:path').join(__dirname,'../dist/index.html'),'utf8');
const scenes = [...html.matchAll(/<section id="([^"]+)" data-duration="(\d+)"/g)].map(([,id,duration])=>({id,duration:Number(duration)}));
test('the actual film has ten scenes and 240 seconds of guided playback',()=>{
 assert.equal(scenes.length,10);
 assert.equal(scenes.reduce((sum,s)=>sum+s.duration,0),240);
});
for(const viewport of [568,740,844,1024]) {
 test(`time and resume position remain consistent at a ${viewport}px phone/tablet height`,()=>{
   const items=scenes.map((s,i)=>({...s,top:i*viewport*2.3}));
   const docHeight=items.at(-1).top+viewport*1.7;
   const segments=create(items,docHeight,viewport);
   assert.equal(segments.at(-1).to,240);
   assert.equal(positionAt(segments,0),0);
   assert.equal(positionAt(segments,240),docHeight-viewport);
   assert.equal(positionAt(segments,999),docHeight-viewport);
   for(let t=0;t<=240;t+=.5) assert.ok(Math.abs(timeAt(segments,positionAt(segments,t))-t)<1e-8,`resume at ${t}s`);
   for(const segment of segments) assert.ok(Math.abs(positionAt(segments,segment.from)-segment.start)<1e-8);
 });
}
test('invalid scene durations cannot silently break playback',()=>{
 assert.throws(()=>create([{id:'bad',top:0,duration:0}],1000,700),/positive duration/);
});
