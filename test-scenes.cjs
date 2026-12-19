const assert=require('node:assert/strict')
require('./cards');require('./ar-data');require('./stories');require('./pictures');global.Game=require('./engine');const c=require('./case')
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
