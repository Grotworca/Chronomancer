'use strict';
// Run with Node.js. These tests drive the same host decisions used by solo and
// online games. The camera check uses the real admission filter, not a mock.
const assert=require('node:assert/strict');
require('./cards');require('./stories');require('./dialogues');require('./ar-data');
global.Game=require('./engine');
const C=require('./case');
const key=(person,topic)=>person.id+'/'+topic.id;
const count=m=>Dialogues[m].reduce((n,p)=>n+p.questions.length,0);

function payload(m,x){
 const t=x.t;
 if(x.card!=null)return {spot:x.card};
 switch(x.a){
  case 'deduce':return {choice:x.correct};
  case 'draw':return {pattern:t,edges:Game.patternEdges(Game.drawingPatterns[t])};
  case 'timeline':return {order:t.split(',')};
  case 'connect':return {numbers:t.split('+').reverse()};
  case 'workshop':return {items:t.split(',')};
  case 'learnRune':return {sequence:Game.runeSpells.seal.sequence};
  case 'brew':{
   const r=Game.recipes[t];
   return {recipe:t,items:r.physical,virtual:r.virtual,temp:r.temp,stir:r.stir,power:r.power};
  }
  case 'use':return {item:m==='02'?'elixir':'antidote'};
  default:return {};
 }
}

function denied(s,p,a,t,e={}){
 const before=JSON.stringify(s);
 const out=C.apply(s,p,a,t,e);
 assert(!out.result.ok,[s.mission,s.evidence.length,p,a,t,JSON.stringify(e),'unexpected action'].join(' '));
 assert.equal(out.state,s);
 assert.equal(JSON.stringify(s),before);
}

function ask(s,p,npc,q,route){
 const e={question:q.id},id=key(npc,q);
 assert(C.can(s,p,'talk'),id);
 assert(!s.asked.includes(id),id);
 assert(s.evidence.includes(npc.meet),id);
 for(const step of q.need||[])assert(s.evidence.includes(step),id+' missing '+step);
 for(const prior of q.after||[])assert(s.asked.includes(npc.id+'/'+prior),id+' missing '+prior);
 const out=C.apply(s,p,'talk',npc.id,e);
 assert(out.result.ok,id+' '+out.result.text);
 assert.equal(out.result.text,q.a);
 assert.equal(out.result.speaker,npc.id);
 assert.equal(out.result.question,q.id);
 const next=out.state;
 assert.equal(next.asked.length,s.asked.length+1);
 assert(next.asked.includes(id),id);
 assert(next.rev>s.rev);
 assert.deepEqual(next.pools,s.pools);
 assert.deepEqual(next.evidence,s.evidence);
 assert.deepEqual(next.items,s.items);
 assert(!C.topics(next,npc.id).some(t=>t.id===q.id));
 // A duplicate from another client must not alter shared state.
 const repeated=C.apply(next,(p+1)%s.count,'talk',npc.id,e);
 assert(!repeated.result.ok);
 assert.equal(repeated.state,next);
 assert.equal(repeated.state.rev,next.rev);
 route?.push([p,'talk',npc.id,e]);
 return next;
}

function askAll(s,route,reverse=false){
 for(let left=count(s.mission);left>=0;left--){
  const options=C.contacts(s).flatMap(npc=>C.topics(s,npc.id).map(q=>[npc,q]));
  if(!options.length)return s;
  const [npc,q]=options.at(reverse?-1:0);
  s=ask(s,s.asked.length%s.count,npc,q,route);
 }
 assert.fail('Cyclic dialogue '+s.mission);
}

function verifyStory(m,story){
 const persons=Dialogues[m],steps=new Map(story.steps.map(x=>[x.id,x]));
 assert(persons.length>1);
 assert.equal(new Set(persons.map(n=>n.id)).size,persons.length);
 let indoor=false,returns=false;
 const required=new Set();
 const gates=[];
 for(const npc of persons){
  const meet=steps.get(npc.meet);
  assert(meet&&npc.name.trim()&&npc.greeting.trim(),npc.id);
  if(meet.card!=null){
   const room=Cards[meet.t];
   assert(meet.card>=3&&meet.card<3+room.people.length,npc.id+' must be a person');
   indoor=true;
  }else assert(ARData.places[meet.t]?.[1],npc.id+' must be a person on the map');
  const qById=new Map(npc.questions.map(q=>[q.id,q]));
  assert.equal(qById.size,npc.questions.length);
  assert(npc.questions.filter(q=>!q.need?.length&&!q.after?.length).length>=2,npc.id+' lacks initial choice');
  const collect=(q,stack=[])=>{
   assert(q,'missing dialogue prerequisite '+npc.id);
   assert(!stack.includes(q.id),'cyclic question '+key(npc,q));
   required.add(key(npc,q));
   for(const a of q.after||[])collect(qById.get(a),[...stack,q.id]);
  };
  const blank=C.initial(1,m);
  for(const q of npc.questions){
   assert(q.id&&q.q.trim()&&q.a.trim(),npc.id);
   assert(!q.id.includes('/')&&!npc.id.includes('/'));
   for(const dep of q.need||[])assert(steps.has(dep),key(npc,q)+' missing '+dep);
   for(const prior of q.after||[])assert(qById.has(prior),key(npc,q)+' missing '+prior);
   denied(blank,0,'talk',npc.id,{question:q.id});
   for(const id of q.opens||[]){
    assert(steps.has(id)&&id!==npc.meet,key(npc,q)+' invalid gate '+id);
    collect(q);
    gates.push({npc,q,id});
    if(q.need?.some(d=>d!==npc.meet))returns=true;
   }
  }
 }
 assert(indoor&&returns&&gates.length>0,m+' needs card witnesses, follow-ups and gates');
 assert(required.size<count(m),m+' needs optional topics');
 return {gates,required};
}

function minimal(m,story,n,reverse,gateInfo){
 const {gates,required}=gateInfo;
 let s=C.initial(n,m);
 assert.deepEqual(s.asked,[]);
 assert(!C.contacts(s).length);
 const visited=new Set();
 let guard=story.steps.length+required.size;
 const foreign=Object.values(Dialogues).flat().find(p=>!Dialogues[m].some(own=>own.id===p.id));
 while(s.evidence.length<story.steps.length){
  assert(guard-->0,'loop '+m);
  const known=id=>s.evidence.includes(id);
  const raw=story.steps.filter(x=>!known(x.id)&&x.need.every(known));
  const pending=C.pendingTalks(s);
  // Scan selection must not skip the final evidence or a required interview.
  for(const id of story.answers)assert(!C.selectable(s,'report',id));
  for(const person of Dialogues[m]){
   const seen=known(person.meet);
   const live=C.topics(s,person.id);
   const expected=person.questions.filter(q=>seen&&!s.asked.includes(key(person,q))
    &&(q.need||[]).every(known)&&(q.after||[]).every(prior=>s.asked.includes(person.id+'/'+prior)));
   assert.deepEqual(new Set(live.map(q=>q.id)),new Set(expected.map(q=>q.id)),person.id+' visible questions');
  }
  if(pending.length){
   // An agent may have only a dialogue left. The surfaced topic must be selectable.
   for(const person of pending){
    const highlighted=C.topics(s,person.id).filter(q=>C.requirements(s).has(key(person,q)));
    assert(highlighted.length&&highlighted.every(q=>required.has(key(person,q))),person.id+' prompt');
   }
  }
  const todo=[];
  for(const step of raw){
   const blockers=gates.filter(({npc,q,id})=>step.id===id&&!s.asked.includes(key(npc,q)));
   assert.equal(C.ready(s,step),!blockers.length,m+' readiness '+step.id);
   if(!blockers.length){todo.push(step);continue}
   const action=C.power(s,step.a),extra=payload(m,step);
   if(C.powers[action])assert(!C.accepts(s,action,step.t,extra),step.id+' AR bypass');
   for(let p=0;p<n;p++)denied(s,p,action,step.t,extra);
   for(const {npc,q} of blockers){
    assert(pending.some(person=>person.id===npc.id),'missing prompt '+key(npc,q));
    visited.add(key(npc,q));
   }
  }
  if(foreign)denied(s,0,'talk',foreign.id,{question:foreign.questions[0].id});
  const links=todo.filter(x=>x.a==='connect').flatMap(x=>x.t.split('+'));
  for(const id of ['07','311','01'])assert.equal(C.selectable(s,'connect',id),links.includes(id));
  const actions=new Set(todo.map(x=>C.power(s,x.a)));
  for(let i=0;i<n;i++){
   for(const action of C.deck(s,i)){
    assert(actions.has(action),'unrelated spell '+action+' in '+m);
    assert(C.can(s,i,action));
   }
  }
  if(!todo.length){
   // No optional question may be necessary to progress.
   const choices=pending.flatMap(w=>C.topics(s,w.id).filter(q=>required.has(key(w,q))).map(q=>[w,q]));
   assert(choices.length,'dead end in '+m+' after '+s.evidence.join(','));
   const [npc,q]=choices.at(reverse?-1:0);
   s=ask(s,s.asked.length%n,npc,q);
   continue;
  }
  const x=todo.at(reverse?-1:0),a=C.power(s,x.a),p=C.owner(s,a),e=payload(m,x);
  assert(p>=0&&C.can(s,p,a),m+' '+x.id+' lacks an owner');
  if(C.powers[a])assert(C.deck(s,p).includes(a),x.id+' spell missing');
  if(s.pools[p]<(x.id==='sealed'?2:1)&&C.powers[a]&&!['eye','spark'].includes(a)){
   const rest=C.apply(s,p,'rest','',{ritualWon:true});assert(rest.result.ok);s=rest.state;
  }
  if(C.powers[a]||['workshop','brew','use'].includes(a))assert(C.accepts(s,a,x.t,e),m+' AR blocked '+x.id);
  if(a==='connect'){
   const allowed=x.t.split('+');
   for(const id of Object.keys(ARData.targets))assert.equal(C.selectable(s,'connect',id),allowed.includes(id));
   denied(s,p,a,x.t,{numbers:[allowed[0],'01']});
   denied(s,p,a,x.t,{numbers:[allowed[0],allowed[0]]});
  }
  if(a==='brew'||a==='workshop'){
   const bad={...e,items:e.items.slice().reverse()};
   assert(!C.accepts(s,a,x.t,bad));denied(s,p,a,x.t,bad);
  }
  if(a==='use'){
   const bad={item:e.item==='elixir'?'antidote':'elixir'};
   assert(!C.accepts(s,a,x.t,bad));denied(s,p,a,x.t,bad);
  }
  if(a==='timeline')denied(s,p,a,x.t,{order:e.order.slice().reverse()});
  if(a==='draw')denied(s,p,a,x.t,{pattern:e.pattern,edges:[]});
  if(a==='learnRune')denied(s,p,a,x.t,{sequence:e.sequence.slice().reverse()});
  if(x.card!=null){
   assert(C.access(s,x.t));
   assert(!C.accepts(s,a,x.t,{}),'card bypass '+x.id);
   const other=Cards[x.t].spots.findIndex((spot,i)=>!todo.some(y=>y.t===x.t&&y.card===i));
   if(other>=0){
    assert(!C.accepts(s,a,x.t,{spot:other}));denied(s,p,a,x.t,{spot:other});
   }
  }
  if(C.powers[a]){
   const wrong=Object.keys(ARData.places).find(k=>!story.steps.some(y=>y.t===k));
   assert(!C.accepts(s,a,wrong,{}));
   denied(s,p,a,wrong);
  }
  const out=C.apply(s,p,a,x.t,e);
  assert(out.result.ok,m+' '+x.id+' '+out.result.text);
  assert.equal(out.result.step,x.id);
  s=out.state;
  const again=C.apply(s,p,a,x.t,e);
  assert(!again.result.ok,'repeated '+x.id);
  assert.equal(again.state,s,'repeated '+x.id);
  for(const npc of Dialogues[m].filter(w=>w.meet===x.id)){
   assert(C.contacts(s).some(c=>c.id===npc.id));
   const initial=C.topics(s,npc.id);
   assert(initial.length>=2,npc.id);
   for(const q of npc.questions)if(!initial.some(t=>t.id===q.id)){
    denied(s,p,'talk',npc.id,{question:q.id});
   }
  }
 }
 assert.deepEqual(new Set(s.asked),required,m+' mandatory path');
 assert(!C.pendingTalks(s).length);
 assert.equal(visited.size,new Set(gates.map(g=>key(g.npc,g.q))).size);
 // All earned map targets remain valid report candidates, including the
 // building for an interior clue. This leaves deduction to the players.
 const valid=new Set(story.steps.filter(x=>ARData.places[x.t]).map(x=>x.t));
 for(const id of Object.keys(ARData.targets)){
  assert.equal(C.selectable(s,'report',id),valid.has(id),m+' report target '+id);
  assert(!C.selectable(s,'connect',id));
 }
 for(const id of story.answers)assert(C.selectable(s,'report',id),id);
 const answers=Object.fromEntries(C.fields.map((k,i)=>[k,story.answers[i]]));
 const unrelated=Object.keys(ARData.targets).find(id=>!valid.has(id));
 denied(s,0,'report','',{answers:{...answers,[C.fields[0]]:unrelated}});
 const legacy=JSON.parse(JSON.stringify(s));delete legacy.asked;
 C.migrateDialogues(legacy);
 assert.deepEqual(new Set(legacy.asked),required,m+' migrated mandatory answers');
 assert(!C.pendingTalks(legacy).length);
 assert(C.can(legacy,0,'report'));
 for(let p=0;p<n;p++){
  const out=C.apply(s,p,'report','',{answers});assert(out.result.ok);s=out.state;
 }
 assert.equal(s.ending,story.ending);
 assert(!C.can(s,0,'talk')&&!C.can(s,0,'report'));
 assert(!C.deck(s,0).length);
 assert(!C.apply(s,0,'talk',Dialogues[m][0].id,{question:Dialogues[m][0].questions[0].id}).result.ok);
}

// Explore the clue graph without adding optional topics. Keep one representative
// solo save for each set of evidence + compulsory answers, irrespective of order.
function explore(m){
 const seen=new Set(),stack=[C.initial(1,m)];
 let edges=0;
 while(stack.length){
  const s=stack.pop();
  const id=s.evidence.slice().sort().join(',')+'|'+s.asked.slice().sort().join(',');
  if(seen.has(id))continue;
  seen.add(id);
  if(C.finished(s))continue;
  const active=C.active(s),topics=C.requirements(s);
  assert(active.length+topics.size>0,'unreachable next clue '+id);
  for(const entry of topics){
   const [npc,question]=entry.split('/');
   const out=C.apply(s,0,'talk',npc,{question});
   assert(out.result.ok,entry);stack.push(out.state);edges++;
  }
  for(const x of active){
   const a=C.power(s,x.a);
   const costsMana=C.powers[a]&&!['eye','spark'].includes(a);
   const rest=costsMana&&s.pools[0]<(x.id==='sealed'?2:1);
   const state=rest?C.apply(s,0,'rest','',{ritualWon:true}).state:s;
   const out=C.apply(state,0,a,x.t,payload(m,x));
   assert(out.result.ok,x.id+' '+id);stack.push(out.state);edges++;
  }
 }
 console.log(m,seen.size,'evidence/required dialogue combinations,',edges,'transitions');
}

if(require.main===module){
 for(const [m,story] of Object.entries(Stories)){
  const gateInfo=verifyStory(m,story);
  explore(m);
  for(let n=1;n<=4;n++)for(const reverse of [false,true])minimal(m,story,n,reverse,gateInfo);
  console.log(m,Dialogues[m].length,'witnesses,',count(m),'topics,',gateInfo.required.size,'mandatory topics, 8 complete routes');
 }
}
module.exports={askAll,count,payload};
