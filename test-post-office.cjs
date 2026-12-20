const fs=require('node:fs'),vm=require('node:vm'),A=require('node:assert/strict');
const run=(file,s)=>vm.runInThisContext(s||fs.readFileSync(file,'utf8'),{filename:file});
process.chdir(__dirname);
function slot(){
 const store=new Map();
 return {getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)}
}
const dom=new Map();
function node(){
 const children={};
 return {hidden:false,innerHTML:'',onclick:null,textContent:'',listener:{},
  addEventListener(type,fn){this.listener[type]=fn},querySelector(id){return children[id]??=node()},
  querySelectorAll(){return []},append(n){dom.set('#'+n.id,n)},remove(){},classList:{remove(){},contains:()=>false,toggle(){}}};
}
const app=node();dom.set('#app',app);
Object.assign(global,{window:global,removeEventListener(){},cancelAnimationFrame(){},Image:class {},addEventListener(){},scrollTo(){},confirm(){return true},
 document:{removeEventListener(){},body:node(),createElement:node,querySelector:id=>dom.get(id),querySelectorAll:()=>[]},
 history:{pushState(){},replaceState(){}},location:{hash:'',protocol:'https:',href:'https://test.invalid/chrono/'},sessionStorage:slot(),localStorage:slot(),Link:{stop(){},broadcast(){}},devicePixelRatio:2});
for(const f of ['engine.js','ar-data.js','cards.js','vision.js','stories.js','dialogues.js','case.js','room.js'])run(f);
const lobby=dom.get('#lobby');
let capture;
const ar=fs.readFileSync('ar.js','utf8').replace('root.ARMode={open,','root.ARMode={async testEvent(cb,opt,c,el){session++;callbacks=cb;activeRevision=cb.getState().rev;activeMission=cb.getState().mission;options=opt;candidate=c;effect=null;lastSeen=performance.now();mode=opt.mode;overlay=el;await cast();},open,');
run('ar.js',ar);ARMode.open=(cb,opt)=>{capture={cb,opt}};
const script=fs.readFileSync('app.js','utf8').replace('function guard(){','globalThis.uiTest={grimoire,journal,dossier,report,timeline,modalHTML,execute};function guard(){');
run('app.js',script);
const clean=s=>s.replace(/<[^>]*>/g,' ').replace(/\s+/gu,' ').replaceAll('&#39;',"'").replaceAll('&amp;','&').replaceAll('&quot;','"').trim();
const check=(src,msg)=>A(clean(src).includes(clean(msg)),msg+'\n'+clean(src).slice(-200));
async function go(cmd,box=app){
 const room=box!==app,key=room?'room':'do';
 A(box.innerHTML.includes('data-'+key+'="'+cmd+'"'),'button '+cmd+' '+clean(box.innerHTML).slice(0,100));
 const e={target:{closest(){return {dataset:{[key]:cmd},remove(){},classList:{remove(){},contains:()=>false}}}}};
 await (room?box.onclick:box.listener.click)(e);
}
// Simulated browser. Drive the real page, the AR confirmation and the host.
const steps=Object.fromEntries(Stories['01'].steps.map(x=>[x.id,x]));
async function readObject(x,target=x.t,last=false){
 await go('power:eye');
 const el=node(),{cb,opt}=capture;
 await ARMode.testEvent(cb,opt,{action:opt.action,target,extra:x.card==null?{}:{spot:x.card}},el);
 const html=el.querySelector('#ar-result').innerHTML;
 check(html,x.text);
 A.equal(Room.state.evidence.at(-1),x.id);
 if(x.id==='mail')check(html,'Dalsze ślady zbadasz Rozpoznaniem na karcie „Poczta”.');
 if(last)check(html,'Przejdź do wniosku');
 el.querySelector('#ar-next').onclick();
 if(Case.witnessFor(Room.state,x.id)){
  if(x.id==='merchant')await go('ask:witness');
  await go('leaveTalk');
 }
 A(!ARMode.isOpen());
}
(async()=>{
 let count=0;
 for(let n=1;n<=4;n++)for(const target of ['301','28'])for(const order of [
  ['dispatch','sack','post'],['dispatch','post','sack'],['sack','dispatch','post']
 ]){
  Room.state=Case.initial(n,'01');Room.state.started=true;Room.mission='01';Room.begin();
  A(!Case.accepts(Room.state,'eye',target));
  await readObject(steps.merchant);await readObject(steps.rook);
  A(!Case.accepts(Room.state,'eye','28',{spot:6}));
  await readObject(steps.mail,target);
  A.equal(Room.state.history[0].target,'301');
  A(!Case.accepts(Room.state,'eye','28'));
  A(!Case.accepts(Room.state,'eye','301'));
  A(!Case.accepts(Room.state,'eye','28',{spot:9}));
  for(const [i,id] of order.entries()){
   check(app.innerHTML,i+'/3');
   A(Case.can(Room.state,0,'eye'));
   await readObject(steps[id],'28',i===2);
   A(!Case.accepts(Room.state,'eye','28',{spot:steps[id].card}));
  }
  for(const page of [app.innerHTML,uiTest.dossier()]){
   check(page,'Poczta · 3/3 · Wniosek');
   check(page,'Wybierz wniosek, by wrócić do Rozpoznania na mapie.');
   A(page.indexOf('reason:paper')<page.indexOf('talk:'));
   A.equal((page.match(/data-do="reason:paper-/g)||[]).length,3);
  }
  if(target==='28')await go('nav:case');
  const same=JSON.stringify(Room.state);
  await go('reason:paper-0');await go('dismiss');
  A.equal(JSON.stringify(Room.state),same);
  await go('reason:paper-'+steps.paper.correct);await go('dismiss');
  check(app.innerHTML,steps.heel.q);A(Case.accepts(Room.state,'eye','07'));
  A.deepEqual(Room.state.pools,Array(n).fill(8));
  await readObject(steps.heel);count++;
 }
 console.log(count,'office routes, map and card distinction, decision from both tabs, next spell OK');
})().catch(err=>{console.error(err);process.exitCode=1});
