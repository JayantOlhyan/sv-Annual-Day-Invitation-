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
 assert.ok(shots.filter(s=>s.direction==='left').length>=4);
 assert.ok(shots.filter(s=>s.direction==='right').length>=4);
 for(const shot of shots.filter(shot=>shot.direction)) assert.ok(shot.start>=0&&shot.start+.16<=1);
});
test('music is bundled and not requested before a user activates it',()=>{
 assert.ok(fs.statSync(path.join(root,'dist/assets/bharat-score-120.mp3')).size>100000);
 assert.match(html,/<audio id="score" preload="none" data-src="assets\/bharat-score-120.mp3"/);
 assert.ok(!html.includes('<audio id="score" src='));
});
