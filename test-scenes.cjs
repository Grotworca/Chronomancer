const assert=require('node:assert/strict')
require('./cards');require('./ar-data');require('./stories');require('./pictures');require('./pictures-rooms');global.Game=require('./engine');const c=require('./case')
let n=0
for(const [k,[x,y]] of Object.entries(ARData.targets)){
 assert(Pictures[k].startsWith('data:image/'))
 if(!ARData.places[k][1])continue
 for(const u of [-8,0,8])for(const v of [-10,0,10]){assert.equal(ARData.pick(x+u,y+v),k);n++}
 for(const m of ['01','02','03']){
 const s=c.initial(1,m)
 let r=c.apply(s,0,'eye',k,{}).result
 assert(r.ok&&r.text&&!r.text.includes('undefined'))
 }
}
for(const k of Object.keys(Cards))assert(Pictures['room'+k].startsWith('data:image/'))
for(const s of Object.values(Stories))for(const x of s.steps)if(x.card!=null)assert(Cards[x.t].spots[x.card])
for(let i=411;i<=424;i++)assert(!ARData.targets[i]&&!Pictures[i])
for(let [m,a,b] of [['01','27','211'],['02','98','116'],['03','50','222']]){
 let s=c.initial(1,m);const r=c.apply(s,0,'eye',a,{})
 assert(r.state.evidence.length===1)
 const step=Stories[m].steps[1];assert.equal(step.t,b)
 assert(!c.apply(r.state,0,step.a,a,{}).state.evidence.includes(step.id))
 assert(c.apply(r.state,0,step.a,b,{}).state.evidence.includes(step.id))
}
console.log(n,'points OK')
// Neighbouring details must be selectable without losing the surroundings.
require('./vision')
const ids=Object.keys(ARData.detail39)
assert.equal(ids.length,185)
for(const k of ids){
 const [x,y]=ARData.targets[k]
 for(const dx of [-8,0,8])for(const dy of [-8,0,8])assert.equal(ARData.pick(x+dx,y+dy),k,k+' '+dx+' '+dy)
 let results=new Set()
 for(const m of ['01','02','03']){
  const s=c.initial(1,m),r=c.apply(s,0,'eye',k).result
  assert(r.ok&&r.text&&!r.text.includes('undefined'))
  results.add(r.text)
  assert.equal(r.text,c.observation(s,k,'eye'),k)
  const scene=Vision.scene(r,k)
  assert(scene.includes(Pictures[k])&&scene.includes('detail-light39'),k)
 }
 assert.equal(results.size,3,k)
}
console.log(ids.length*9,'positions,',ids.length*3,'responses and illustrations OK')
