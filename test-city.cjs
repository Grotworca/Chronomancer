require('./cards');
global.Game=require('./engine');require('./stories');require('./ar-data');const C=require('./case'),assert=require('node:assert/strict');
require('./vision');
for(const k of Object.keys(C.interiors)){const s=C.initial(1);assert(!C.apply(s,0,"eye",k,{spot:1}).result.ok);assert(!Vision.scene(C.apply(s,0,"eye",k).result,k).includes("detail21"))}
assert.equal(Object.values(Cards).reduce((n,c)=>n+c.spots.length,0),335);
for(const d of Object.values(Cards)){
 assert.equal(d.spots.length,d.people.length+5);
 assert.equal(new Set(d.detail).size,3);assert.equal(new Set(d.near).size,3);
 for(let [x,y] of d.spots)assert(x>0&&x<70&&y>0&&y<120);
}
console.log('Wnętrza',Object.keys(C.interiors).length)
assert.equal(Object.keys(ARData.targets).length,380);
assert.equal(Object.values(ARData.places).filter(x=>x[1]).length,160);
for(const [id,m] of Object.entries(Stories))for(let n=1;n<=4;n++)for(const reverse of [false,true]){
 let s=C.initial(n,id),route=[];
 for(const x of [...m.answers,...m.order,...m.steps.flatMap(x=>x.t.split('+')).filter(k=>/^\d+$/.test(k))]) assert(ARData.places[x],x);
 for(let i=1;i<=192;i++){let k=String(i).padStart(2,'0');if(!ARData.targets[k])assert(!C.apply(s,0,'eye',k).result.ok)}
 const run=(p,a,t,e)=>{let r=C.apply(s,p,a,t,e);assert(r.result.ok,JSON.stringify([id,n,p,a,t,e,r.result]));const art=Vision.scene(r.result,t);assert(art.includes('stage20')&&/<(?:img|svg)\b|detail21/.test(art),a+' '+t);s=r.state;route.push([p,a,t,e])};
 assert(!C.apply(s,0,'report','',{}).result.ok);
 assert(C.apply(s,0,'eye',m.steps[0].t).result.ok);
 assert(!C.can(s,0,'freeze'));
 while(s.evidence.length<m.steps.length){
 const todo=m.steps.filter(x=>!s.evidence.includes(x.id)&&x.need.every(k=>s.evidence.includes(k)));
 const x=todo.at(reverse?-1:0);assert(x);
 let a=C.power(s,x.a),t=x.t,p=C.owner(s,a),e={};assert(p>=0);
 if(a==='deduce'){
    assert.equal(x.options.length,3);assert.ok(x.correct>=0&&x.correct<x.options.length);
    for(let i=0;i<3;i++)if(i!==x.correct){
      const wrong=C.apply(s,p,a,t,{choice:i});assert(!wrong.result.ok);assert.equal(wrong.state,s);assert.equal(wrong.result.text,x.options[i][1]);
    }e.choice=x.correct
  }
 if(x.card!=null){assert(!C.apply(s,p,a,t).state.evidence.includes(x.id));e.spot=x.card;}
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
 assert.equal(C.unlocked(s).length,36);for(const k of C.unlocked(s))for(let spot=0;spot<C.interiors[k].spots.length;spot++){
  const r=C.apply(s,0,'eye',k,{spot});assert(r.result.ok);assert.equal(r.state.evidence.length,m.steps.length);assert.equal(r.result.spot,spot);assert(r.result.text&&!r.result.text.includes("undefined"));
  assert(C.apply(r.state,0,'eye',k,{spot}).result.cached)
 }
 for(let p=0;p<n;p++)run(p,'report','',{answers:Object.fromEntries(C.fields.map((k,i)=>[k,id==="01"&&reverse&&p%2===0?["07","22","03","193"][i]:m.answers[i]]))});
 assert(s.ending);if(id==='01')assert.equal(s.reward.silver,10);if(!reverse)console.log(id,n,s.turn,m.steps.length);
 if(!reverse&&process.env.ROUTES)require('fs').writeFileSync('../route'+id+n+'.json',JSON.stringify(route))
}

const fs=require('node:fs'),path=require('node:path');
const asset=f=>path.join(__dirname,'assets','0200',f);
const svg=fs.readFileSync(asset('mapa.svg'),'utf8');
for(const [id,pt] of Object.entries(ARData.targets)){
 assert.equal(ARData.pick(...pt),id);
 assert(fs.statSync(asset('obj-'+id+'.webp')).size>0)
}
for(const [id,x,y] of [["142",-18,52],["175",24,38],["188",4,53],["311",-11,-6],["301",1,-12],["407",-3,-16],["60",1,17],["357",1,-25],["373",1,-28],["348",11,16],["115",0,27],["99",-28,22],["188",5,3],["354",-12,4],["149",-2,40]]){
 const [u,v]=ARData.targets[id];assert(svg.includes('id="clue-'+id+'"'));assert.equal(ARData.pick(u+x,v+y),id);
}
for(const [name,kind,key] of Object.values(ARData.tokens))assert.equal(Game.itemNames[key],name)
for(const m of Object.values(Stories)){
 assert.equal(m.steps.find(x=>x.a==='timeline').t,m.order.join(','));
 const times=m.order.map(t=>{
  const events=m.steps.filter(x=>x.t===t&&/^\d\d:\d\d/.test(x.text));
  assert.equal(events.length,1,t);
  return events[0].text.slice(0,5)
 });
 assert.deepEqual(times,times.slice().sort());
 assert.equal(new Set(times).size,times.length);
 for(const x of m.steps)assert(x.text.trim()&&x.q.endsWith('?'));
}
for(const m of Object.values(Stories)){
 assert.deepEqual(Object.keys(m.events).sort(),[...m.order].sort());
 for(const e of Object.values(m.events))assert(!/\d\d:\d\d/.test(e));
 for(const x of m.steps){
  assert(x.note?.length>20&&x.note===C.hint(x));
  // Spoken or written evidence can contain instructions addressed to an NPC.
  // Check the narrator, questions and hints for direct UI commands.
  const narration=x.text.replace(/„[^”]*”/gu,' ');
  assert(!/\b(wybierz|kliknij|wskaż|naciśnij|zeskanuj|użyj|narysuj|przesuń|zaznacz)\s/i.test([x.q,x.note,narration].join(' ')),x.id);
 }
}
