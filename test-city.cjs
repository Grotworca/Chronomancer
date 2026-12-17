global.Game=require('./engine');require('./stories');require('./ar-data');const C=require('./case'),assert=require('node:assert/strict');
assert.equal(Object.keys(ARData.targets).length,163);
assert.equal(Object.values(ARData.places).filter(x=>x[1]).length,59);
for(const [id,m] of Object.entries(Stories))for(let n=1;n<=4;n++)for(const reverse of [false,true]){
 let s=C.initial(n,id),route=[];
 for(const x of [...m.answers,...m.order,...m.steps.flatMap(x=>x.t.split('+')).filter(k=>/^\d+$/.test(k))]) assert(ARData.places[x],x);
 for(let i=1;i<=192;i++){let k=String(i).padStart(2,'0');if(!ARData.targets[k])assert(!C.apply(s,0,'eye',k).result.ok)}
 const run=(p,a,t,e)=>{let r=C.apply(s,p,a,t,e);assert(r.result.ok,JSON.stringify([id,n,p,a,t,e,r.result]));s=r.state;route.push([p,a,t,e])};
 assert(!C.apply(s,0,'report','',{}).result.ok);
 assert(C.apply(s,0,'eye',m.steps[0].t).result.ok);
 assert(!C.can(s,0,'freeze'));
 for(const id of ['01','22','42','62','89','94','103','131','143','172','176','190']){
  if(m.steps.some(x=>x.t===id&&x.a==="eye")){assert(!C.apply(s,0,"eye",id).result.ok);continue}
  let echo=C.apply(s,0,'eye',id);
  assert(echo.result.ok && echo.state.seen[id] && echo.state.evidence.length===0);
  assert(C.apply(echo.state,0,'eye',id).state===echo.state);
 }
 while(s.evidence.length<m.steps.length){
 const todo=m.steps.filter(x=>!s.evidence.includes(x.id)&&x.need.every(k=>s.evidence.includes(k)));
 const x=todo.at(reverse?-1:0);assert(x);
 let a=C.power(s,x.a),t=x.t,p=C.owner(s,a),e={};assert(p>=0);
 if(a==='draw')e={pattern:t,edges:Game.patternEdges(Game.drawingPatterns[t])};
 if(a==='timeline')e={order:t.split(',')};
 if(a==='connect')e={numbers:t.split('+').reverse()};
 if(a==='workshop')e={items:t.split(',')};
 if(a==='brew'){let r=Game.recipes[t];e={recipe:t,items:r.physical,virtual:r.virtual,temp:r.temp,stir:r.stir,power:r.power}}
 if(a==='learnRune')e={sequence:Game.runeSpells.seal.sequence};
 if(a==='use')e={item:id==='02'?'elixir':'antidote'};
 if(s.pools[p]<(x.id==='sealed'?2:1)&&C.powers[a]&&!['eye','spark'].includes(a))run(p,'rest','',{ritualWon:true});
 if(n>1&&p>0)assert(!C.apply(s,0,a,t,e).result.ok);
 run(p,a,t,e);assert(s.evidence.includes(x.id));assert(C.apply(s,p,a,t,e).state===s);
 }
 assert(C.tracks(s).every(g=>!g.left));
 for(let p=0;p<n;p++)run(p,'report','',{answers:Object.fromEntries(C.fields.map((k,i)=>[k,m.answers[i]]))});
 assert(s.ending);if(!reverse)console.log(id,n,s.turn,m.steps.length);
 if(!reverse&&process.env.ROUTES)require('fs').writeFileSync('../route'+id+n+'.json',JSON.stringify(route))
}
