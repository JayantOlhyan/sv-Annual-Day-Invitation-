const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {create, positionAt, timeAt} = require('../dist/timeline.js');
const html = fs.readFileSync(require('node:path').join(__dirname,'../dist/index.html'),'utf8');
const scenes = [...html.matchAll(/<section id="([^"]+)" data-duration="(\d+)"/g)].map(([,id,duration])=>({id,duration:Number(duration)}));
test('the actual film has ten scenes and 120 seconds of guided playback',()=>{
 assert.equal(scenes.length,10);
 assert.equal(scenes.reduce((sum,s)=>sum+s.duration,0),120);
});
for(const viewport of [568,740,844,1024]) {
 test(`time and resume position remain consistent at a ${viewport}px phone/tablet height`,()=>{
   const items=scenes.map((s,i)=>({...s,top:i*viewport*2.3}));
   const docHeight=items.at(-1).top+viewport*1.7;
   const segments=create(items,docHeight,viewport);
   assert.equal(segments.at(-1).to,120);
   assert.equal(positionAt(segments,0),0);
   assert.equal(positionAt(segments,120),docHeight-viewport);
   assert.equal(positionAt(segments,999),docHeight-viewport);
   for(let t=0;t<=120;t+=.5) assert.ok(Math.abs(timeAt(segments,positionAt(segments,t))-t)<1e-8,`resume at ${t}s`);
   for(const segment of segments) assert.ok(Math.abs(positionAt(segments,segment.from)-segment.start)<1e-8);
 });
}
test('invalid scene durations cannot silently break playback',()=>{
 assert.throws(()=>create([{id:'bad',top:0,duration:0}],1000,700),/positive duration/);
});

test('guided scrolling matches velocity at scene boundaries and eases to rest', () => {
 const segments = create([
   {id:'opening',top:0,duration:8},
   {id:'chapter',top:1100,duration:14},
   {id:'invitation',top:3100,duration:13}
 ], 4500, 844);
 const position = time => positionAt(segments,time);
 const step = 1e-4;
 for (const boundary of [8,22]) {
   const before = (position(boundary)-position(boundary-step))/step;
   const after = (position(boundary+step)-position(boundary))/step;
   assert.ok(Math.abs(before-after)<.02);
 }
 assert.ok(position(step)/step<.02);
 assert.ok((position(35)-position(35-step))/step<.02);
 for (let t=0;t<35-step;t+=.05) assert.ok(position(t+step)>position(t));
});
