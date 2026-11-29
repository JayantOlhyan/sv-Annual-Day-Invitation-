const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.join(__dirname,'..');
const shots=JSON.parse(fs.readFileSync(path.join(root,'cinema-scenes.json'),'utf8'));
const html=fs.readFileSync(path.join(root,'dist/index.html'),'utf8');
test('twelve additional unique artworks are included and deferred',()=>{
 assert.equal(shots.length,12);
 assert.equal(new Set(shots.map(s=>s.asset)).size,12);
 for(const shot of shots){
  assert.ok(fs.statSync(path.join(root,'dist/assets',shot.asset+'-mobile.webp')).size>1000);
  assert.ok(html.includes('data-src="assets/'+(shot.poster || shot.asset)+'.webp"'));
 }
});
test('both directions are used and all shot entrances fit the scroll interval',()=>{
 assert.ok(shots.some(s=>s.direction==='left'));
 assert.ok(shots.some(s=>s.direction==='right'));
 for(const shot of shots.filter(shot=>!shot.static)) assert.ok(shot.start>=0&&shot.start+(shot.dissolve ?? .16)<=1);
});
test('Salt March holds the procession and has a single, late dissolve',()=>{
 const moving = shots.filter(shot=>shot.scene==='voices' && !shot.static);
 assert.equal(moving.length,1);
 assert.equal(moving[0].asset,'salt-hand');
 assert.ok(moving[0].start>=.5 && moving[0].dissolve>=.25);
 assert.match(html,/<figure class="memory-frame" data-asset="long-march" data-static>/);
});
test('music is bundled and its initial request is owned by playback',()=>{
 assert.ok(fs.statSync(path.join(root,'dist/assets/bharat-score-120.mp3')).size>100000);
 assert.match(html,/<audio id="score" preload="none" data-src="assets\/bharat-score-120.mp3"/);
 assert.ok(!html.includes('<audio id="score" src='));
});
