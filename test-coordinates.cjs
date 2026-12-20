// Run from the application directory with Node.js. No network or camera.
const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
global.self=global;global.postMessage=()=>{};
global.importScripts=(...args)=>args.forEach(name=>vm.runInThisContext(fs.readFileSync(name.split('?')[0],'utf8')));
importScripts('ar-worker.js','stories.js','dialogues.js','vision.js');
global.Game=require('./engine.js');
const session=require('./case.js');
let people=0,all=0;
for(const [id,p] of Object.entries(ARData.targets))assert.equal(mapTarget(...p),id);
for(const [id,c] of Object.entries(Cards)){
 const scene=(i)=>Vision.scene({ok:true,target:id,spot:i},id);
 for(const [i,p] of c.spots.entries()){
  assert.equal(cardSpot(c.spots,p),i,id+' '+p[2]);
  const html=scene(i);
  assert(!html.includes('undefined'));assert.equal((html.match(/data-spot=/g)||[]).length,1);
  assert.equal(html.includes('actor32'),i>=3&&i<3+c.people.length);
  all++;
 }
 people+=c.people.length;
}
assert.equal(people,155);assert.equal(all,335);
const check={sack:'Wózek',cord:'Skrzynie pod sznurem',dressing:'Sanitariuszka'};
for(const st of Object.values(Stories)){
 const keys=new Set(st.steps.map(x=>x.id));assert.equal(keys.size,st.steps.length);
 for(const x of st.steps){
  for(const n of x.need)assert(keys.has(n));
  if(check[x.id])assert.equal(Cards[x.t].spots[x.card][2],check[x.id]);
  if(x.id==='scale')assert.equal(Cards[x.t].spots[x.card][2],'Waga');
 }
 if(st.chapters)assert.deepEqual(st.chapters.flatMap(x=>x[3].split(' ')),st.steps.map(x=>x.id));
}
// A valid coordinate is not enough. Neither the camera nor any role may
// inspect evidence from the other cases or a later part of this one.
for(const [m,st] of Object.entries(Stories)){
 const s=session.initial(1,m),start=st.steps[0];
 for(const id of Object.keys(ARData.targets)){
  const permitted=Boolean(start.a==='eye'&&start.t===id);
  assert.equal(session.accepts(s,'eye',id,{}),permitted,m+' '+id);
  const out=session.apply(s,0,'eye',id);
  assert.equal(out.result.ok,permitted,m+' '+id);
  if(!permitted)assert.equal(out.state,s);
 }
 for(const [id,d] of Object.entries(Cards))for(let spot=0;spot<d.spots.length;spot++){
  assert(!session.accepts(s,'eye',id,{spot}));
  const out=session.apply(s,0,'eye',id,{spot});
  assert.equal(out.state,s);assert(!out.result.ok);
 }
}
for(const [n,skill] of [[2,'pulse'],[3,'memory'],[4,'spirit']]){
 const s=session.initial(n,'02');
 assert(!session.accepts(s,skill,'213',{}));
 for(let p=0;p<n;p++){
  const out=session.apply(s,p,skill,'213');
  assert.equal(out.state,s);assert(!out.result.ok);
 }
}
console.log('AR centers and results OK',Object.keys(ARData.targets).length,all)
