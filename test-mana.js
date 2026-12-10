const assert=require('node:assert/strict'),M=require('./mana-game.js'),G=require('./engine.js');
let layouts=new Set(),gestures=[],steps=[];for(let k=0;k<1000;k++){
 let b=M.make(),s=M.solve(b);layouts.add(JSON.stringify(b));assert.equal(M.trace(b).matches.length,0);assert.equal(M.trace(b).remaining,8);
 const multiset=b.rings[0].slice().sort().join(',');assert.ok(b.rings.every(r=>r.slice().sort().join(',')===multiset));
 let cleared=0;for(const {i,d} of s.plan){b=M.turn(b,i,d);let matches=M.trace(b).matches;cleared+=matches.length;b=M.clearMatches(b,matches);assert.equal(M.trace(b).remaining,8-cleared);assert.equal(M.trace(b).matches.length,0);}
 assert.equal(cleared,8);assert.ok(M.trace(b).won);assert.ok(b.rings.every(r=>r.every(x=>x===null)));gestures.push(s.plan.length);steps.push(s.cost);
}
let b=M.make(()=>0);for(const {i,d} of M.solve(b).plan)b=M.clearMatches(M.turn(b,i,d));assert.ok(M.trace(b).won);
// Arbitrary user choices cannot break the equal multiset invariant.
for(let k=0;k<100;k++){let b=M.make();for(let n=0;n<20&&!M.trace(b).won;n++)b=M.clearMatches(M.turn(b,Math.floor(Math.random()*3),1+Math.floor(Math.random()*7)));let multiset=b.rings[0].filter(x=>x!=null).sort().join(',');assert.ok(b.rings.every(r=>r.filter(x=>x!=null).sort().join(',')===multiset));for(const {i,d} of M.solve(b).plan)b=M.clearMatches(M.turn(b,i,d));assert.ok(M.trace(b).won);}
let s=G.initial();s.tutorial.stage=2;s.mana=1;assert.equal(G.execute(s,'rest').result.ok,false);s=G.execute(s,'rest','',{ritualWon:true}).state;assert.equal(s.mana,6);assert.equal(s.rests,1);s=G.execute(s,'rest','',{ritualWon:true}).state;assert.equal(s.mana,8);s.mana=0;s.testMana=true;let r=G.execute(s,'identify','04');assert.equal(r.result.ok,true);assert.equal(r.state.mana,0);s.testMana=false;assert.equal(G.execute(s,'identify','04').result.ok,false);
console.log(`1000 complete puzzles (${layouts.size} unique), ${Math.min(...gestures)}-${Math.max(...gestures)} rotation gestures, ${Math.min(...steps)}-${Math.max(...steps)} steps; 100 arbitrary move sequences remain solvable; mana tests passed`);
