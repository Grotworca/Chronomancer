const assert=require('node:assert/strict'),G=require('./engine');let s=G.initial();s.tutorial.stage=10;
function run(a,t,e={}){const o=G.execute(s,a,t,e);assert(o.result.ok,o.result.title);s=o.state;return o.result;}
run('truth','02');assert.equal(s.mana,7);let prev=JSON.stringify(s);assert(run('truth','02').cached);assert.equal(JSON.stringify(s),prev);
run('time','15');assert.equal(s.mana,5);run('vision','02');assert.equal(s.mana,4);assert(run('vision','02').cached);assert.equal(s.mana,4);
// Legacy save uses only the original seen cache.
delete s.responseHistory;assert(run('truth','02').cached);assert.equal(s.mana,4);
s.items=['antidote'];run('use','02',{item:'antidote'});assert(run('time','15').cached);assert.equal(s.mana,4);assert(run('vision','02').cached);assert.equal(s.mana,4);
s.mana=0;let o=G.execute(s,'truth','02');assert(!o.result.ok);assert.equal(o.result.title,'Za mało many');assert(run('vision','02').cached);s.mana=4;let r=run('truth','02');assert.equal(r.animation,'restore');assert(!r.cached);assert.equal(s.mana,3);assert(run('truth','02').cached);assert.equal(s.mana,3);
run('bond','13');assert.equal(s.mana,2);s.runes=['Pieczęć zmierzchu'];run('rune','13',{sequence:['ᚾ','ᛟ','ᛞ']});assert.equal(s.mana,0);assert(run('rune','13',{sequence:['ᚾ','ᛟ','ᛞ']}).cached);assert.equal(s.mana,0);s.mana=1;assert.equal(run('bond','13').title,'Więź przerwana');assert.equal(s.mana,0);assert(run('bond','13').cached);assert.equal(s.mana,0);
console.log('Identical/negative responses free, old saves, zero mana, new story effects charged once, historical echoes free, repeat rune free: passed.');
