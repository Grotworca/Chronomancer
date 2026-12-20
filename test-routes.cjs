'use strict';
// Chrono Detective. Testy śledztw przez interfejs. Node.js 18 lub nowszy.
// node test-routes.cjs        - 24 pełne przejścia, błędy i powtórki, raporty
// node test-routes.cjs graph  - wszystkie rozgałęzienia dowodów i rozmów wymaganych
//
// Skrypt uruchamia oryginalne moduły gry. Symuluje dokument, kamerę i odczyty
// obrazu. Uruchamia procedury obsługi zdarzeń aplikacji. Zmienia gracza na tym
// samym urządzeniu. Test fizycznych wydruków i sieci wymaga osobnego sprawdzenia.
const fs=require('node:fs'),vm=require('node:vm'),A=require('node:assert/strict');
process.chdir(__dirname);
const graphMode=process.argv[2]==='graph';
if(process.argv.length>(graphMode?3:2))throw Error('Użycie: node test-routes.cjs [graph]');
let seed=10092;
Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
const run=n=>vm.runInThisContext(fs.readFileSync(n+'.js','utf8'),{filename:n+'.js'});
for(const f of ['engine','ar-data','ar-tracker','cards','vision','stories','dialogues','case'])run(f);
const noop=()=>{},wait=()=>new Promise(r=>setImmediate(r)),frames=new Map,timers=new Map;
let overlay,mana,worker,stamp=1000,frameCounter=0,timerCounter=0;
function eventSink(){
 let handlers={};
 return {addEventListener(key,fn){(handlers[key]??=new Set()).add(fn)},removeEventListener(key,fn){handlers[key]?.delete(fn)},emit(key,e={}){return Promise.all([...(handlers[key]||[])].map(f=>f({...e,type:key,currentTarget:this})))}};
}
const reg=new Map;
function node(){
 const children={},context=new Proxy({getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(4*w*h)})},{get:(target,k)=>target[k]||(()=>({addColorStop:noop}))});
 const klass=new Set;
 return Object.assign(eventSink(),{
 querySelector(id){return children[id]??=node()},querySelectorAll(id){return children['all'+id]??=[]},classList:{add(...ks){ks.forEach(k=>klass.add(k))},remove(...ks){ks.forEach(k=>klass.delete(k))},contains:k=>klass.has(k),toggle:noop},
 setAttribute:noop,scrollTop:0,getContext:()=>context,play:async function(){A(this.srcObject.active,'live source before play')},remove:noop,
 setPointerCapture:noop,getBoundingClientRect(){return {width:310,height:310,top:0,left:0}},
 append(n){reg.set('#'+n.id,n)},appendChild(n){
  if(n.className==='mana-modal'){
   mana=n;const rotors=mana.querySelectorAll('.rune-rotor');
   for(let i=0;i<3;i++){
    const rotor=mana.querySelector('.rune-rotor[data-ring="'+i+'"]');rotors.push(rotor);
    for(let j=0;j<8;j++){
     let mark=mana.querySelector('.rune-rotor[data-ring="'+i+'"] .rune-mark[data-slot="'+j+'"]');
     rotor.querySelectorAll('.rune-mark').push(mark);
    }
    for(let dir of [-1,1])mana.querySelectorAll('.rune-turn').push({...node(),dataset:{ring:String(i),dir:String(dir)}});
   }
   mana.querySelector('.rune-wheel').getBoundingClientRect=()=>({top:0,left:0,width:320,height:320});
  }else if(n.className?.includes('ar-screen'))overlay=n;
  else if(n.id)reg.set('#'+n.id,n);
 },
 hidden:false,textContent:'',videoWidth:640,videoHeight:480,width:640,height:480,readyState:2,clientWidth:320,clientHeight:480,style:{},innerHTML:''});
}
const store=()=>{const content=new Map;return {getItem:k=>content.get(k)??null,setItem:(k,v)=>content.set(k,String(v)),removeItem:k=>content.delete(k)}};
const app=node(),glyph=node();reg.set('#app',app);reg.set('#glyph-canvas',glyph);
class FakeWorker {
 constructor(){worker=this;queueMicrotask(()=>this.onmessage?.({data:{type:'ready'}}))}
 postMessage(m){if(m.type==='frame')this.frame=m}
 terminate(){}
}
const track={readyState:'live',stop:noop};
Object.assign(global,eventSink(),{
 Link:{stop:noop,broadcast:noop,connected:()=>true},scrollTo:noop,confirm:()=>true,history:{pushState:noop,replaceState:noop},location:{hash:'',protocol:'https:',href:'https://test.invalid/chrono/'},sessionStorage:store(),localStorage:store(),
 window:global,Image:class {},devicePixelRatio:1,
 document:Object.assign(eventSink(),{hidden:false,body:node(),createElement:()=>node(),querySelector:id=>reg.get(id),querySelectorAll:()=>[],getElementById:id=>reg.get('#'+id)}),
 ResizeObserver:class{observe(){}disconnect(){}},Worker:FakeWorker,
 requestAnimationFrame:cb=>{frames.set(++frameCounter,cb);return frameCounter},cancelAnimationFrame:id=>frames.delete(id),
 setTimeout:(f,ms)=>{timers.set(++timerCounter,{f,ms});return timerCounter},clearTimeout:id=>timers.delete(id),
 performance:{now:()=>stamp}
});
Object.defineProperty(global,'navigator',{value:{mediaDevices:{getUserMedia:async()=>({active:true,getTracks:()=>[track]})}}});
for(const f of ['camera','ar','mana-game','room','app'])run(f);
let stats={},current,extended;
const inc=k=>stats[k]=(stats[k]||0)+1;
const E=k=>overlay.querySelector('#ar-'+k),all=()=>app.innerHTML;
const exists=cmd=>app.innerHTML.includes('data-do="'+cmd+'"');
const clean=s=>s.replace(/<[^>]*>/g,' ').replace(/\s+/gu,' ').replaceAll('&#39;',"'").replaceAll('&amp;','&').replaceAll('&quot;','"').trim();
async function go(cmd){
 let b=[...all().matchAll(/<button[^>]+>/g)].map(t=>t[0]).find(t=>t.includes('data-do="'+cmd+'"')&&!/(?: |\b)disabled(?:[\s>]|$)/.test(t));
 A(b,'missing or disabled '+cmd+' '+clean(all()).slice(0,320));
 await app.emit('click',{target:{closest(){return {dataset:{do:cmd},classList:{contains:()=>false}}}}});
 await wait();
 A(!/undefined|\bNaN\b|\[object Object\]/.test(all()),'invalid view '+cmd);
}
function canSubmit(id){
 const form=all().split('id="'+id+'"')[1]?.split('</form>')[0];A(form,'missing '+id);
 return [...form.matchAll(/<button[^>]+>/g)].some(t=>!/type="button"|\bdisabled\b/.test(t[0]));
}
const submit=async id=>{A(canSubmit(id),'submit not enabled '+id);await app.emit('submit',{preventDefault:noop,target:{id}});await wait()};
const onchange=async(id,value)=>{A(all().includes('id="'+id+'"'),id);await app.emit('change',{target:{id,value,checked:value}});await wait()};
const H=[1,0,0,0,1,0,0,0,1];
function feed(target,spot,markers=[]){
 A(ARMode.isOpen(),'camera not open');
 A.equal(frames.size,1,'one RAF');
 const [id,render]=[...frames][0];frames.delete(id);
 const prev=worker.frame;stamp+=80;render(stamp);
 A(!E('status').textContent.startsWith('Błąd'),E('status').textContent);
 const frame=worker.frame;A(frame&&frame!==prev,'worker received image');
 const pose=target?{source:spot==null?'illustration':'card',target,H,inv:H,aimed:true,spot,at:ARData.targets[target]}:null;
 worker.onmessage({data:{type:'frame',pose,id:frame.id,epoch:frame.epoch,markers,ms:20}});
}
async function tap(){await E('canvas').emit('pointerdown');await E('canvas').emit('click');await wait()}
async function cast(){
 A(!E('cast').hidden&&!E('cast').disabled,'cast button '+E('status').textContent);
 await E('cast').emit('pointerdown',{pointerId:1});
 E('cast').onclick();await wait();
}
async function closeAR(){
 A(ARMode.isOpen()&&!E('result').hidden,'AR result '+E('status').textContent);
 const conversation=E('result').innerHTML.includes('id="ar-later"');
 const b=conversation&&!extended?E('later'):E('next');
 A(typeof b.onclick==='function','missing AR result button');
 b.onclick();await wait();A(!ARMode.isOpen());
 if(conversation&&extended){
   A(exists('leaveTalk'),'open dialogue from AR');
   await go('leaveTalk');inc('openedFromCamera');
 }
}
async function backFromCamera(){
 const before=Room.state;
 A(ARMode.isOpen());
 await global.emit('popstate');await wait();
 A(!ARMode.isOpen());A.equal(Room.state,before);
 inc('cancelAndRetry');
}
function clearTimers(){
 let cycles=0;
 while([...timers.values()].some(t=>t.ms<=2000)){
   const [id,{f,ms}]=[...timers].find(([,t])=>t.ms<=2000);
   timers.delete(id);stamp+=ms;f();if(++cycles>25)throw Error('timers');
 }
}
async function replenish(){
 let state=Room.state,who=Room.me;await go('rest');A(ManaGame.isOpen());
 let rings=mana.querySelectorAll('.rune-rotor').map(el=>el.querySelectorAll('.rune-mark').map(mark=>['✦','☾','◆','△','○'].indexOf(mark.querySelector('.rune-glyph').textContent)));
 A(rings.every(row=>row.every(x=>x>=0)));
 const plan=ManaGame.solve({rings,offsets:[0,0,0]}).plan;
 const wheel=mana.querySelector('.rune-wheel');
 for(let {i,d} of plan){
  const pt=step=>({pointerId:2,button:0,preventDefault:noop,clientX:160+[116,78,40][i]*Math.cos(step*Math.PI/4),clientY:160+[116,78,40][i]*Math.sin(step*Math.PI/4)});
  await wheel.emit('pointerdown',pt(0));
  for(let n=1;n<=Math.abs(d);n++)await wheel.emit('pointermove',pt(n*Math.sign(d)));
  await wheel.emit('pointerup',pt(d));clearTimers();await wait();
 }
 A(!ManaGame.isOpen());A.equal(Room.state.pools[who],Math.min(8,state.pools[who]+5));inc('manaReplenishments');
}
async function readObject(x,action){
 if(Room.state.pools[Room.me]<(x.id==='sealed'?2:1)&&!['eye','spark'].includes(action))await replenish();
 let prev=Room.state;
 await go('power:'+action);
 let bad=Object.keys(ARData.targets).find(id=>!Case.accepts(prev,action,id,{}));
 feed(bad);await tap();A.equal(Room.state,prev);inc('wrongObject');
 if(extended){
  if(x.card!=null&&!Case.accepts(prev,action,x.t,{})){
   feed(x.t);await tap();A.equal(Room.state,prev);inc('facadeRejected');
  }
  feed(x.t,x.card);await backFromCamera();await go('power:'+action);
 }
 feed(extended&&x.mapAlternatives?.[0]||x.t,x.card);await tap();
 A.equal(Room.state.evidence.at(-1),x.id,E('status').textContent);inc('spell');
 await closeAR();
}
async function scanField(id,target,bad){
 await go('select:'+id);
 const prev=Room.state;
 if(bad){feed(bad);await tap();A(ARMode.isOpen());A.equal(prev,Room.state);inc('disallowedPick')}
 feed(target);await tap();A(!ARMode.isOpen(),'close after pick '+id+' '+target);
}
function glyphPath(path){
 const pt=n=>({pointerId:1,clientX:35+n%5*60,clientY:30+Math.floor(n/5)*50});
 glyph.onpointerdown(pt(path[0]));
 for(const n of path.slice(1,-1))glyph.onpointermove(pt(n));
 glyph.onpointerup(pt(path.at(-1)));
}
async function draw(x){
 await go('nav:draw');let old=Room.state;
 const p=Game.drawingPatterns[x.t].paths;
 glyphPath(p[0]);await go('drawsubmit');A.equal(Room.state,old);await go('dismiss');
 await go('drawclear');
 if(exists('drawundo')){glyphPath(p[0].slice(0,2));await go('drawundo');inc('undoEdge')}
 for(const path of p)glyphPath(path);
 await go('drawsubmit');await go('dismiss');inc('drawRetry');
}
async function learn(){
 await go('nav:book');let old=Room.state;
 for(const r of Game.runeSpells.seal.sequence.slice().reverse())await go('pick:'+r);
 await go('learn');A.equal(Room.state,old);await go('dismiss');
 if(exists('slot:0'))for(let i=0;i<3;i++)await go('slot:0');
 for(const r of Game.runeSpells.seal.sequence)await go('pick:'+r);
 await go('learn');await go('dismiss');inc('runesRetry');
}
async function timeline(){
 const old=Room.state,st=Case.story(old);await go('nav:time');
 if(Case.activeCards)for(const id of st.order){
  const step=st.steps.find(t=>t.t===id&&old.evidence.includes(t.id)&&/^\d\d:\d\d/.test(t.text));
  A(step&&clean(all()).includes(step.text.slice(0,5)),'timeline evidence '+id);
 }
 await go('timeline');A.equal(Room.state,old);
 await go('dismiss');
 for(let i=0;i<4;i++){
  const order=st.order.slice().sort((a,b)=>clean(all()).indexOf(clean(st.events[a]))-clean(all()).indexOf(clean(st.events[b])));
  for(let j=order.indexOf(st.order[i]);j>i;j--)await go('up:'+j);
 }
 await go('timeline');await go('dismiss');inc('timelineRetry');
}
async function connect(x){
 await go('nav:connect');const [l,r]=x.t.split('+');
 await scanField('left',r,'27');await scanField('right',l,r);
 await submit('connectionform');await go('dismiss');inc('connect');
}
const token=id=>Number(Object.keys(ARData.tokens).find(k=>ARData.tokens[k][2]===id));
function work(slot,first,second){
 return [{id:slot,corners:[[.05,.45],[.15,.45],[.15,.55],[.05,.55]],center:[.1,.5]},{id:first,center:[.34,.4]},{id:second,center:[.34,.6]}];
}
async function table(x){
 const old=Room.state,brew=x.a==='brew',recipe=Game.recipes[x.t];
 if(!exists(brew?'brewscan':'workscan'))await go('nav:workshop');
 const [u,v]=(brew?recipe.physical:x.t.split(',')).map(token);
 const useTable=async()=>{await go(brew?'brewscan':'workscan');const slot=brew?5:4;
  for(let k=0;k<2;k++)feed(null,null,work(slot,v,u));
  A(E('cast').hidden&&E('cast').disabled);A.equal(old,Room.state);inc('wrongStationOrder');
  for(let k=0;k<2;k++)feed(null,null,work(slot,u,v));
  await cast();await closeAR();
 };
 if(brew){
  await onchange('temp','medium');await useTable();A.deepEqual(Room.state,old);
  if(recipe.virtual.length){
   A(old.items.includes(recipe.virtual[0]));
   await onchange('virt',true);
  }
  await onchange('temp',recipe.temp);await onchange('stir',recipe.stir);await onchange('power',recipe.power);inc('brewRetry');
 }else inc('table');
 await useTable();
}
async function potion(x){
 let prev=Room.state;
 if(extended&&Case.activeCards)await go('nav:items');
 await go('token');
 const [u,v]=ARData.targets[x.t],k=token(prev.mission==='02'?'elixir':'antidote');
 function aim(id){feed(x.t,null,[{id,center:[u/ARData.width,v/ARData.height]}])}
 aim(k===33?44:33);A(E('cast').hidden);A.equal(prev,Room.state);
 aim(k);await cast();await closeAR();inc('potion');
}
async function deduce(x){
 const old=Room.state;await go('reason:'+x.id+'-'+((x.correct+1)%3));
 A.equal(Room.state,old);await go('dismiss');
 await go('reason:'+x.id+'-'+x.correct);await go('dismiss');inc('deductionRetry');
}
function seat(n){
 if(Room.me===n)return;
 Room.me=n;Room.begin();inc('switches');
}
async function follow(x,reverse=false){
 const st=Room.state;
 const a=Case.power(st,x.a),p=Case.owner(st,a);
 current=[st.mission,st.count,reverse,x.id,a,p];
 A(p>=0);seat(p);
 if(Case.powers[a])await readObject(x,a);
 else if(a==='draw')await draw(x);
 else if(a==='timeline')await timeline();
 else if(a==='connect')await connect(x);
 else if(a==='learnRune')await learn();
 else if(a==='deduce')await deduce(x);
 else if(a==='workshop'||a==='brew')await table(x);
 else if(a==='use')await potion(x);
 else throw Error('Unhandled '+a);
 A.equal(Room.state.evidence.at(-1),x.id);
}
// Stan to zbiór zdobytych dowodów i odpowiedzi na wymagane pytania.
// Kolejność odkryć, mana i niewymagane rozmowy nie rozróżniają stanów.
// Każda krawędź zaczyna się od wznowienia stanu źródłowego.
async function explore(mid,count){
 extended=false;Room.host=true;Room.local=true;Room.me=0;Room.mission=mid;
 const seen=new Set(),done=new Set();
 async function visit(state){
  const key=[state.evidence.slice().sort(),state.asked.slice().sort()].join('/');
  if(seen.has(key)){A(done.has(key),'investigation cycle');return}
  seen.add(key);
  const tasks=Case.active(state),required=[...Case.requirements(state)];
  const resume=()=>{Room.state=state;Room.me=0;Room.begin()};
  if(Case.finished(state)){resume();A(exists('nav:report'));done.add(key);return}
  A(tasks.length+required.length>0,'no action '+key);
  if(Case.activeCards){
   resume();
   const cards=Case.activeCards(state);
   const a=cards.flatMap(c=>c.remaining.map(x=>x.id)).sort();
   const b=tasks.filter(x=>x.card!=null).map(x=>x.id).sort();
   A.deepEqual(a,b,'active cards must include all active card actions');
   if(state.evidence.length)A(Case.nextMove(state,state.evidence.at(-1)),'empty next hint');
   const checkLeads=()=>{
    const text=clean(all());
    for (const x of tasks)A(text.includes(clean(x.q)),'active question missing '+x.id+' '+key);
    for (const n of Case.pendingTalks(state))A(exists('talk:'+n.id),'missing talk button '+n.id);
    for (const a of Object.keys(Case.powers))if(exists('power:'+a))A(Case.can(state,Room.me,a),'unavailable power '+a);
   };
   checkLeads();
   await go('nav:case');checkLeads();
  }
  for(const x of tasks){
   resume();await follow(x);
   inc('edges');
   await visit(Room.state);
  }
  for(const key of required){
   resume();
   const [n,q]=key.split('/');current=[mid,n,q];
   await go('talk:'+n);await go('ask:'+q);await go('leaveTalk');A(Case.asked(Room.state,n,q));inc('requiredTalk');
   inc('edges');
   await visit(Room.state);
  }
  done.add(key);
 }
 await visit({...Case.initial(count,mid),started:true});
 A.equal(seen.size,done.size);stats['states'+mid+'.'+count]=seen.size;
}
async function report(wrong=false){
 await go('nav:report');
 const s=Room.state,st=Case.story(s);
 const excluded=Object.keys(ARData.targets).find(k=>!Case.selectable(s,'report',k));
 const correcting=extended&&Case.differingQuestions&&s.review;
 if(correcting){A(canSubmit('reportform'),'must recover answers from previous report');inc('recoveredReport')}
 for(const [i,key] of Case.fields.entries()){
  if(i>0&&correcting)continue;
  const expected=st.answers[wrong&&i===0?1:i];
  const target=extended&&s.mission==='01'&&Room.me===0?({'06':'07','44':'03'}[expected]||expected):expected;
  await scanField(key,target,excluded);
 }
 await submit('reportform');
 if(!Room.state.ending)await go('dismiss');
 inc(wrong?'wrongReport':'report');
}
async function play(mid,count,reverse){
 extended=reverse;
 Room.host=true;Room.local=true;Room.state=Case.initial(count,mid);Room.state.started=true;Room.me=0;Room.mission=mid;Room.begin();
 for(let i=0;i<155&&!Case.finished(Room.state);i++){
  if(!exists('nav:spells'))throw Error('no return');
  if(extended&&Case.activeCards){
   await go('nav:journal');
   const state=Room.state,latest=Case.story(state).steps.find(x=>x.id===state.evidence.at(-1));
   if(latest)A(clean(all()).includes(clean(latest.q)),'journal missing '+latest.id);
   await go('nav:items');
   for(const k of state.items)A(clean(all()).includes(Game.itemNames[k]),'missing inventory item '+k);
   inc('journalAndBag');
  }
  await go('nav:spells');
  const st=Room.state,wait=[...Case.requirements(st)];
  if(extended){
   const optional=Case.contacts(st).flatMap(n=>Case.topics(st,n.id).map(q=>n.id+'/'+q.id)).find(key=>!wait.includes(key));
   if(optional){
    const [n,q]=optional.split('/');current=[mid,n,q];
    await go('talk:'+n);await go('ask:'+q);await go('leaveTalk');A(Case.asked(Room.state,n,q));inc('optionalTalk');continue;
   }
  }
  if(wait.length){
   const [n,q]=wait.at(reverse?-1:0).split('/');current=[mid,n,q];
   await go('talk:'+n);await go('ask:'+q);await go('leaveTalk');A(Case.asked(Room.state,n,q));inc('requiredTalk');continue;
  }
  const x=Case.active(st).at(reverse?-1:0);A(x);
  await follow(x,reverse);
 }
 A(Case.finished(Room.state));current=[mid,count,'report'];seat(0);await go('nav:spells');
 for(let p=0;p<count;p++){seat(p);await report(true)}
 A(!Room.state.ending);A.equal(Object.keys(Room.state.votes).length,0);
 if(Case.differingQuestions)A.deepEqual(Room.state.review.questions,[0]);
 if(count>1){
  for(let p=0;p<count;p++){seat(p);await report(p===0)}
  A(!Room.state.ending);inc('disagreement');
  if(Case.differingQuestions)A.deepEqual(Case.differingQuestions(Room.state),[0]);
  seat(0);await report();
 }else{
  await go('nav:spells');await report();
 }
 A(Room.state.ending);
 inc('complete');
}
(async()=>{
 if(graphMode){
  for(const n of [1,2,3,4]){
   for(const mid of ['01','02','03'])await explore(mid,n);
   console.log('Sprawdzono wszystkie trzy sprawy dla liczby graczy',n);
  }
 }else for(const n of [1,2,3,4])for(const mid of ['01','02','03'])for(const reverse of [false,true])await play(mid,n,reverse);
 console.log('Testy interfejsu zakończone pomyślnie',stats);
})().catch(err=>{console.error(current,err,clean(all()).slice(-400));process.exitCode=1});
