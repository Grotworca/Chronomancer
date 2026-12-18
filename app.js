(()=>{'use strict';const G=Game,$=document.querySelector.bind(document),app=$('#app');let s=G.initial(),started=false;let tab='spells',result=null,modal=null,order=[],runes=[],hint=false,recipeChoice='antidote',temp='medium',stir='left',power=1,virt=false,drawId='sun',drawEdges=[],connectionValue='';const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const can=a=>Case.can(s,Room.me,a),navCan=a=>(['case','spells','journal','items','report'].includes(a)||a==='workshop'&&can('workshop')||a==='book'&&(can('learnRune')||can('brew'))||a==='time'&&can('timeline'));const btn=(label,act,cls='',attrs='')=>`<button data-do="${act}" class="${cls}" ${attrs}>${label}</button>`;const icons={inspect:'⌕',vision:'◉',truth:'✧',identify:'◇',time:'◷',echo:'◌',bond:'∞',decode:'ᚱ',take:'⊕',use:'▣',hunt:'✧',water:'◒',herbs:'❧',antidote:'⚗',elixir:'✒',empty:'◈',crystal:'◆',essence:'☾'};const icon=(i)=>`<span class="sigil" aria-hidden="true">${i==='decode'?runeIcon('ᚱ'):icons[i]||'✦'}</span>`;
const runeIcon=r=>{const d={'ᚾ':'M7 25 V5 M19 25 V5 M7 9 L19 21','ᛟ':'M13 4 L21 12 L13 20 L5 12 Z M13 20 L5 28 M13 20 L21 28','ᛞ':'M5 26 V4 L21 26 V4 Z','ᚱ':'M8 28 V4 H16 L22 10 L8 17 L22 28','ᛉ':'M13 28 V4 M13 16 L4 5 M13 16 L22 5'}[r];return d?`<svg viewBox="0 0 26 32" width="27" height="32" aria-hidden="true"><path d="${d}" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round" stroke-linecap="round"/></svg>`:'·';};
const crew=()=>!!Room.state;
function sync(){s={...Room.state,mana:Room.state.pools[Room.me]}}
Room.begin=()=>{slots={};order=[];sync();started=true;modal=null;tab='spells';render()};
Room.refresh=()=>{
 sync();
 if(s.ending)modal=null;
 if(!s.ending&&(modal||['draw','connect','report','workshop','book','time'].includes(tab))){
  if(!modal&&tab==='report'&&![...document.querySelectorAll('#reportform input')].some(x=>x.value||x===document.activeElement))render();
  if(!modal&&tab==='time'&&order.length<4)render();
  if(!modal&&tab==='book'&&!runes.length)render();if(!modal&&tab==='workshop')render();
  return;
 }
 const opened=[...app.querySelectorAll('details')].filter(x=>x.open).map(x=>x.querySelector('summary')?.textContent.split(' · ')[0]);
 render();
 app.querySelectorAll('details').forEach(x=>{if(opened.includes(x.querySelector('summary')?.textContent.split(' · ')[0]))x.open=true});
};
function dossier(){
 const tracks=Case.tracks(s),names=Case.roles[s.count],p=Room.me;
 const row=([,,q,note])=>`<details class="lead"><summary>${esc(q)}</summary><p>${esc(note)}</p></details>`;
 return `<section class="panel dossier"><h2>${Case.story(s).title}</h2>${s.mission==="01"?guild():`<p>${Case.story(s).desc}</p>`}
 ${s.count>1?`<details class="thread" ${Room.local?'open':''}><summary>Drużyna · ${s.count}</summary>${names.map(([n],i)=>`<article><b>${n} · ${s.pools[i]} ◆ ${i===p?' · Ty':''}</b>${Room.local&&i!==p?btn('Przekaż telefon','seat:'+i,'wide'):''}</article>`).join('')}</details>`:''}
 ${!Room.local?btn(Room.host?'Połączenia · '+Room.online()+'/'+s.count:Link.connected(0)?'Połączono':'Połącz ponownie','network','wide'):''}
 ${tracks.filter(x=>x.total!==x.left||x.todo.length).map(x=>`<details class="thread" ${x.todo.length?"open":""}><summary>${x.name} · ${x.left?x.total-x.left+'/'+x.total:'✓'}</summary>${x.todo.map(row).join('')||(x.left?'W tym wątku na razie brakuje dowodów.':'Wątek rozwiązany.')}</details>`).join('')}

 ${tracks.every(x=>!x.left)?btn('Raport dla Rady','nav:report','primary wide'):''}
 <small>Pod każdym pytaniem znajdziesz dopisek z akt.</small></section>`;
}
function guild(){
 const c=Case.chapter(s),ch=Case.story(s).chapters?.[c];
 if(!ch)return '';
 const [name,skill,brief,ids]=ch,steps=ids.split(' ');
 return `<div class="guild"><small>GILDIA GODZIN · ${c+1}/${Case.story(s).chapters.length}</small><b>${name}</b><p>${brief}</p></div>`;
}
function cardMenu(){
 const dlg=document.createElement('dialog');dlg.id='cards21';document.body.appendChild(dlg);
 const end=()=>{dlg.close();dlg.remove()};
 dlg.oncancel=end;
 const list=()=>{dlg.innerHTML='<button data-x>Wróć</button><p>Rozpoznanie · Skieruj krąg na szczegół karty. Możesz też zbadać kartę tutaj.</p>'+Case.unlocked(s).map(k=>'<button data-k="'+k+'">'+Cards[k].name+'</button>').join('');dlg.scrollTop=0};
 list();dlg.showModal();let k;
 dlg.onclick=async ev=>{
 const b=ev.target.closest('button,[data-spot]');if(!b)return;
 if(b.hasAttribute('data-x'))return end();
 if(b.hasAttribute('data-list'))return list();
 if(b.dataset.k){k=b.dataset.k;const d=Cards[k];dlg.innerHTML='<button data-list>‹ '+d.name+'</button>'+Vision.art(k)+'<div class="choices21">'+d.spots.map((p,i)=>'<button data-spot="'+i+'">'+'ABCDEFGHI'[i]+' · '+p[2]+'</button>').join('')+'</div><button data-x>Zamknij</button>';dlg.scrollTop=0;return}
 if(b.dataset.spot!=null){end();await execute('eye',k,{spot:+b.dataset.spot});modal='result';render()}
 }
}
function grimoire(){
 const deck=Case.deck(s,Room.me),has=k=>s.evidence.includes(k),ready=Case.sealReady(s),tools=[];
 const tiles=deck.map(k=>{
  const [name,what,symbol]=Case.powers[k],seal=ready&&['weave','thread'].includes(k);
  return btn(icon(symbol)+'<b>'+name.replace(' + ','<span class="duo">+</span>')+'</b><small>'+(seal?'Pieczęć · 2 ◆':what+(k==='eye'||k==='spark'?'':' · 1 ◆'))+'</small>','power:'+k,'charm '+(k==='eye'?'eye':''));
 }).join('');
 const add=(text,action)=>tools.push(btn(text,action,'tool'));
 if(can('workshop')&&(has('recipe')||has('bonusRecipe'))&&!has('potion')&&!has('ink'))add('Pracownia','nav:workshop');
 if(can('draw')&&((has('diary')&&!has('sunSketch'))||(has('runes')&&!has('sealSketch'))))add('Rysuj znak','nav:draw');
 if(can('learnRune')&&has('sealSketch')&&!s.runes.length)add('Księga run','nav:book');
 if(can('timeline')&&Case.available(s,'timeline'))add('Oś czasu','nav:time');
 if(can('use')&&s.items.some(k=>['antidote','elixir'].includes(k)))add('Użyj mikstury','token');
 if(Case.available(s,'connect'))add('Połącz tropy','nav:connect');
 if(Case.tracks(s).every(t=>!t.left))add('Raport dla Rady','nav:report');
 const leads=Case.tracks(s).flatMap(t=>t.todo);
 const prompt=leads.length===1 ? leads[0][2] : leads.length ? 'Otwarte pytania w Aktach ('+leads.length+')' : '';
 return `<section class="magic">${guild()}<div class="chronoline" ${s.mission==="01"?"hidden":""}>${sealFace(false)}<div><div class="overline">GILDIA GODZIN</div><b>${Case.story(s).title}</b></div></div>${btn(manual?'Włącz aparat':'Wskaż na mapie','manual','wide')}${Case.unlocked(s).length?btn('Karty wnętrz · '+Case.unlocked(s).length,'cards','wide'):''}<div class="charms">${tiles}</div>
 ${tools.length?'<div class="tools">'+tools.join('')+'</div>':''}
 ${prompt?btn('<small>'+(leads.length===1?'Z notatnika':'Gildia Godzin')+'</small>'+esc(prompt),'nav:case','prompt'):''}
 </section>`;
}
function crewReport(){
 if(Case.tracks(s).some(x=>x.left))return '<section class="panel"><h2>Raport dla Rady</h2><p>W Aktach wciąż są pytania bez odpowiedzi.</p>'+btn('Akta','nav:case','wide')+'</section>';
 const reveal=Object.keys(s.votes).length===s.count;
 if(s.count===1)return report();return '<section class="panel"><h3>Raporty drużyny</h3><p>Porównajcie ustalenia. Po złożeniu wszystkich raportów zobaczycie, czy odpowiedzi się zgadzają.</p>'+Case.roles[s.count].map(([n],i)=>'<div>'+n+' · '+(s.votes[i]?(reveal?s.votes[i].split(' · ').map(placeName).join(' / '):'✓'):'czeka')+'</div>').join('')+'</section>'+report()
}
async function execute(a,t='',extra={}){
 let response;
 if(crew()){
  const before=Case.chapter(s);
  response=Room.host?Room.commit(Room.me,a,t,extra):await Link.ask(a,t,extra);
  sync();if(before!==Case.chapter(s))tab='spells';
 }else return {ok:false,title:'Brak sesji',text:'Wybierz sprawę.'};
 if(crew()&&response.ok&&['draw','timeline','learnRune','connect','brew','use'].includes(a))tab='spells';
 result=response;
 if(s.ending)modal=null;
 render();return response;
}

let manual=false;
async function inputAction(a,e={}){
 let t='';
 if(a==='workshop'||a==='brew'){
  const items=s.items.filter(i=>['empty','water','herbs','crystal'].includes(i));
  const options=items.map((k,i)=>(i+1)+' · '+G.itemNames[k]).join('\n');
  const pair=prompt((a==='brew'?'Baza + dodatek':'Próbka + narzędzie')+' · wpisz numery z listy, np. 1+2\n'+options);
  if(!pair)return;
  e.items=pair.split('+').map(i=>items[Number(i)-1]);
 }else{

  if(a==='use')e.item=s.items.find(i=>['antidote','elixir'].includes(i));
  return Atlas.open(async id=>{await execute(a,id,e);result.target??=id;modal='result';render()});
 }
 await execute(a,t,e);modal='result';render();
}
function camera(opt){if(!can(opt.action||opt.spell||({hunt:'arEcho',token:'use'})[opt.mode]))return;if(manual)return inputAction(opt.action||"use",opt.extra||{});if(opt.mode==='token')opt.fallback=()=>inputAction('use',opt.extra||{});ARMode.open({getState:()=>s,perform:(a,t,e)=>execute(a,t,e)},opt);}
function ritual(){if(can('rest'))ManaGame.open(async()=>{let r=await execute('rest','',{ritualWon:true});if(!r.ok)Room.notify(r.text)});}
function missionPage(){return `<section class="mission-home">${sealFace()}<div class="overline">GILDIA GODZIN</div><h1>Chrono Detective</h1><p class="muted">1-4 graczy · 0.29.0</p><p>Nad rzeką zawisła kropla wody. Na rynku piłki błazna zastygły w powietrzu. We Wronim Brodzie czas stanął. Gildia Godzin czeka na twój raport.</p>${btn('Dołącz do drużyny','join','wide')}${btn('Mapa miasta','atlas','wide')}${Object.entries(Stories).map(([id,m])=>`<article class="mission-card"><div class="mission-card-inner"><div class="overline">SPRAWA ${id}</div><h2>${m.title}</h2><p>${m.desc}</p>${btn('Graj','story:'+id,'primary wide')}</div></article>`).join('')}<div class="small-links"><a href="assets/0200/mapa-a4.pdf" target="_blank">Mapa 4 × A4</a><a href="assets/pracownia-a4.pdf" target="_blank">Pracownia</a><a href="assets/0200/zetony-przedmioty-a4.pdf" target="_blank">Żetony i karty</a><a href="assets/wnetrza.pdf" target="_blank">Wnętrza · Tarot</a></div></section>`;}
function spellPage(){return grimoire()}
let slots={};
function placeName(k){const p=ARData.places[k];return p?p[0]+' · '+p[2]:'Wskaż cel'}
const pickButton=k=>btn(esc(placeName(slots[k])),'select:'+k,'wide','type="button"');
const sourceButton=()=>btn(manual?'Włącz aparat':'Wskaż na mapie','manual','wide','type="button"');
function connectionPage(){return `<section class="panel deduction-page"><h2>Łączenie tropów</h2>${sourceButton()}<form id="connectionform"><p>Pierwszy trop</p>${pickButton('left')}<p>Drugi trop</p>${pickButton('right')}<button class="primary wide" ${slots.left&&slots.right&&slots.left!==slots.right?'':'disabled'}>Sprawdź połączenie</button></form><div class="divider"></div><h3>Powiązane tropy</h3>${Case.story(s).steps.filter(x=>x.a==='connect'&&s.evidence.includes(x.id)).map(x=>`<p>${x.t.split('+').map(placeName).join(' + ')} · ${x.text}</p>`).join('')||'Tu pojawią się powiązania między odkrytymi tropami.'}</section>`;}
const nodeXY=n=>[35+(n%5)*60,30+Math.floor(n/5)*50];
function drawPage(){const ids=[...(!crew()||s.evidence.includes('diary')?['sun']:[]),...(s.evidence.includes('runes')?['seal']:[])];if(!ids.includes(drawId))drawId=ids[0];const p=G.drawingPatterns[drawId],known=s.evidence.includes(drawId==='sun'?'sunSketch':'sealSketch');const preview=p.paths.map(path=>`<polyline points="${path.map(n=>nodeXY(n).join(',')).join(' ')}"/>`).join('');return `<section class="panel draw-page"><h2>Rysuj znak</h2><div class="draw-options">${ids.map(id=>btn(esc(G.drawingPatterns[id].name),'drawselect:'+id,drawId===id?'active':'')).join('')}</div><p>${esc(p.description)}</p><div class="draw-reference"><span>Wzorzec</span><svg viewBox="0 0 310 310" aria-label="Wzorzec do przerysowania"><g fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">${preview}</g></svg></div><canvas id="glyph-canvas" width="620" height="620" aria-label="Plansza do rysowania znaku palcem"></canvas><p class="muted" id="draw-status">Połącz punkty według wzoru. Możesz odrywać palec od ekranu.</p><div class="draw-buttons">${btn('Wyczyść','drawclear','wide')}${btn(known?'Sprawdź ponownie':'Zapisz znak','drawsubmit','primary wide')}</div></section>`;}
function bindDrawing(){const cv=$('#glyph-canvas');if(!cv||tab!=='draw')return;const p=G.drawingPatterns[drawId],nodes=[...new Set(p.paths.flat())],ctx=cv.getContext('2d');let from=null,point=null,active=null;const edge=(a,b)=>[a,b].sort((x,y)=>x-y).join('-');const xy=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*310/r.width,(e.clientY-r.top)*310/r.height]};const nearest=q=>nodes.find(n=>Math.hypot(...nodeXY(n).map((v,i)=>v-q[i]))<23);function paint(){ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,310,310);ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='#51443d';ctx.lineWidth=1;for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(35+i*60,30);ctx.lineTo(35+i*60,280);ctx.stroke();}for(let i=0;i<6;i++){ctx.beginPath();ctx.moveTo(35,30+i*50);ctx.lineTo(275,30+i*50);ctx.stroke();}function line(a,b,color){ctx.strokeStyle=color;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke();}drawEdges.forEach(k=>{const [a,b]=k.split('-').map(Number);line(nodeXY(a),nodeXY(b),'#dcbf84');});if(from!==null&&point)line(nodeXY(from),point,'#d7a8ef');for(const n of nodes){ctx.beginPath();ctx.arc(...nodeXY(n),8,0,Math.PI*2);ctx.fillStyle=n===from?'#ffde9e':'#ac92cf';ctx.fill();ctx.strokeStyle='#eadcc0';ctx.lineWidth=1;ctx.stroke();}}function move(q){point=q;const to=nearest(q);if(from!==null&&to!==undefined&&to!==from){const k=edge(from,to);if(!drawEdges.includes(k))drawEdges.push(k);from=to;}paint();}cv.onpointerdown=e=>{if(active!==null)return;const q=xy(e),n=nearest(q);if(n===undefined)return;active=e.pointerId;from=n;point=q;cv.setPointerCapture(e.pointerId);paint();};cv.onpointermove=e=>{if(active===e.pointerId)move(xy(e));};cv.onpointerup=e=>{if(active!==e.pointerId)return;move(xy(e));active=null;from=null;point=null;paint();};cv.onpointercancel=()=>{active=null;from=null;point=null;paint();};paint();}
function journal(){return (crew()?`${can('connect')?btn('Połącz tropy','nav:connect','wide'):''}<section class="panel"><h3>Ostatnie działania</h3><details><summary>Pokaż historię (${s.history.length})</summary>${s.history.map(x=>`<article class="entry"><b>${Room.name(x.player)} · ${esc(x.title)} ${x.target==='00'?'':esc(ARData.places[x.target]?.[0]||'')}</b><p>${esc(x.text)}</p></article>`).join('')}</details></section>`:'')+`<section class="panel"><h2>Kronika <span class="count">${s.evidence.length}</span></h2>${s.evidence.length?s.evidence.slice().reverse().map(k=>`<article class="entry"><b>${esc(Case.story(s).steps.find(x=>x.id===k).q)}</b><p>${esc(Case.story(s).steps.find(x=>x.id===k).text)}</p></article>`).join(''):'<p class="muted">Tutaj znajdziesz odkryte tropy.</p>'}</section>`;}
function items(){return `<section class="panel"><h2>Torba</h2>${s.evidence.some(id=>['recipe','bonusRecipe','runes'].includes(id))?`<aside class="guild"><small>KARTY GILDII</small>${s.evidence.includes('recipe')?'<p>A01 · Nalewka świtu</p>':''}${s.evidence.includes('bonusRecipe')?'<p>A02 · Atrament prawdy</p>':''}${s.evidence.includes('runes')?'<p>R01 · Pieczęć zmierzchu</p>':''}</aside>`:''}<div class="inventory-grid">${s.items.map(i=>`<div class="inventory-card">${icon(i)}<b>${esc(G.itemNames[i])}</b><small>${G.physicalItems.includes(i)?'Żeton':'W aplikacji'}</small></div>`).join('')||'<p class="muted">Pusta</p>'}</div><p class="muted">Zebrane żetony mają swoje miejsce na półce w Pracowni.</p>${can('use')&&(!crew()||s.items.some(k=>['antidote','elixir'].includes(k)))?btn('▣ Użyj mikstury','token','primary wide'):''}</section>`;}
function book(){const ru=s.evidence.includes('runes');return `<section class="panel"><h2>Księga wiedzy</h2>${Object.entries(G.recipes).filter(()=>!crew()).map(([k,r])=>{const known=s.evidence.includes(r.known);return `<div class="book-card ${known?'':'locked'}"><span class="sigil">⚗</span><h3>${known?esc(r.card+' · '+r.name):'Nieodkryta receptura'}</h3>${known?`<p>Odkryj kartę ${r.card}. Znajdziesz na niej składniki i sposób przygotowania.</p>`:''}${known&&can('brew')?btn('Otwórz pracownię','recipe:'+k,'wide'):''}</div>`}).join('')}${can('learnRune')?`<div class="book-card ${ru?'':'locked'}"><span class="sigil">${runeIcon('ᚱ')}</span><h3>${ru?'R01 · Pieczęć zmierzchu':'Nieodkryta formuła'}</h3>${ru?(s.runes.length?'<p>Formuła gotowa.</p>':`<p>R01 · Formuła Pieczęci zmierzchu</p>${!s.evidence.includes('sealSketch')?btn('Rysuj znak','nav:draw','wide'):''}<div class="rune-slots">${[0,1,2].map(i=>btn(runeIcon(runes[i]),'slot:'+i,'rune-choice')).join('')}</div><div class="rune-slots">${['ᚾ','ᛟ','ᛞ','ᚱ','ᛉ'].map(x=>btn(runeIcon(x),'pick:'+x,'rune-choice',`aria-label="Runa ${x}"`)).join('')}</div>${btn('Zapamiętaj formułę','learn','primary wide')}`):''}</div>`:''}</section>`;}
function work(){const known=Object.entries(G.recipes).filter(([k,r])=>s.evidence.includes(r.known));if(!known.some(([k])=>k===recipeChoice)&&known.length)recipeChoice=known[0][0];let r=can('brew')&&known.find(([k])=>k===recipeChoice)?.[1];return `<section class="panel"><h2>Pracownia</h2>${s.mission==='01'?'<p>Na górnym polu stołu jest miejsce na próbkę, na dolnym na narzędzie. Każda próbka wymaga osobnego badania.</p>':''}<div class="workcard"><span class="sigil">◇</span><div><b>Stół badawczy</b><p>PRÓBKA + NARZĘDZIE</p></div></div>${s.evidence.includes('recipe')?`<p class="work-ready">${s.evidence.includes('essence')?'✓':'○'} Odłamek · ${s.evidence.includes('pureWater')?'✓':'○'} Rosa · ${s.evidence.includes('herbTest')?'✓':'○'} Ziele</p>`:''}${btn('Zbadaj próbkę','workscan','primary wide')}<div class="divider"></div><div class="workcard"><span class="sigil">⚗</span><div><b>Butla</b><p>BAZA + DODATEK</p></div></div>${r?`<label class="formfield">Receptura<select id="recipe">${known.map(([k,a])=>`<option value="${k}" ${k===recipeChoice?'selected':''}>${esc(a.card+' · '+a.name)}</option>`).join('')}</select></label>${r.virtual.length?`<label class="virtual-option"><input id="virt" type="checkbox" ${virt?'checked':''} ${s.items.includes('essence')?'':'disabled'}> ☾ Dodaj esencję echa z Torby</label>`:''}<div class="alchemy-fields"><label class="formfield">Temperatura<select id="temp"><option value="low" ${temp==='low'?'selected':''}>Niska</option><option value="medium" ${temp==='medium'?'selected':''}>Średnia</option><option value="high" ${temp==='high'?'selected':''}>Wysoka</option></select></label><label class="formfield">Mieszanie<select id="stir"><option value="left" ${stir==='left'?'selected':''}>↺ Lewo</option><option value="right" ${stir==='right'?'selected':''}>↻ Prawo</option></select></label><label class="formfield">Moc<select id="power">${[1,2,3].map(x=>`<option value="${x}" ${power===x?'selected':''}>${x}</option>`).join('')}</select></label></div>${btn('Uwarz miksturę','brewscan','primary wide')}`:'<p class="muted">Przepis pojawi się tu po odkryciu karty receptury.</p>'}</section>`;}
function timeline(){const st=Case.story(s);if(!order.length){order=st.order.slice();do{for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}}while(order.join()===st.order.join())}return `<section class="panel"><h2>Oś czasu</h2><p>Które zdarzenie zapoczątkowało ten ciąg wypadków?</p>${order.map((id,i)=>`<div class="time-row"><div><p>${esc(st.events[id])}</p></div><div>${btn('↑','up:'+i,'tiny',i===0?'disabled':'')}${btn('↓','down:'+i,'tiny',i===order.length-1?'disabled':'')}</div></div>`).join('')}${btn('Zatwierdź kolejność','timeline','primary wide')}</section>`;}
function report(){return `<section class="panel"><h2>Raport dla Rady</h2><p>Przy każdym pytaniu wskaż odpowiedź na mapie.${s.count>1?" Każdy mag składa własny raport.":""}</p>${sourceButton()}<form id="reportform">${Case.fields.map((k,i)=>`<p>${Case.story(s).questions[i]}</p>${pickButton(k)}`).join('')}<button class="primary wide" ${Case.fields.every(k=>slots[k])?'':'disabled'}>Złóż raport</button></form></section>`;}
function modalHTML(){
 if(!modal)return '';
 const settings=modal==='settings';
 return `<div class="sheet-back" data-do="dismiss"><section class="sheet" role="dialog" aria-modal="true"><div class="sheet-top"><span class="overline">${settings?'DRUŻYNA':'WYNIK'}</span>${btn('×','dismiss','tiny','aria-label="Zamknij"')}</div>
 ${settings?`<h2>${esc(Case.story(s).title)}</h2>${btn('Akta i role','mission','wide')}${btn('Opuść sesję','missions','wide')}`:result?`<h2>${esc(result.title)}</h2>${Vision.scene(result,result.target)}<p class="story-result">${esc(result.text)}</p>${btn('DALEJ','dismiss','primary wide')}`:''}</section></div>`;
}
const sealFace=(running=true)=>'<div aria-hidden="true" class="orb '+(running?'flow':'held')+'"><img src="assets/chronos.svg" alt=""><i></i></div>';
function render(){if(!started){app.innerHTML=missionPage();return;}const nav=crew()?[['spells','✦','Magia'],['case','☷','Akta'],['journal','▤','Kronika'],['items','◇','Torba']]:[['spells','✦','Magia'],['journal','▤','Kronika'],['items','◇','Torba'],['workshop','⚗','Pracownia'],['book','ᚱ','Księgi'],['time','◷','Czas'],['report','✓','Raport']];const pages={case:dossier,spells:spellPage,journal,items,workshop:work,book,time:timeline,report:crew()?crewReport:report,draw:drawPage,connect:connectionPage};app.innerHTML=`<div class="game-shell"><header class="game-top">${btn('‹','back','icon-button','aria-label="Wróć"')}<div class="top-title"><b>${crew()?Room.name(Room.me):'Chrono Detective'}</b><small>${crew()?(Room.local?'Wroni Bród · '+s.count+' os.':Room.host?'Drużyna · '+Room.online()+'/'+s.count:Link.connected(0)?'Połączono':'Rozłączono'):'Wroni Bród'}</small></div>${crew()?'':btn('☷','mission','icon-button mission-button','aria-label="Treść misji"')}${btn('Mapa','atlas','atlas-btn')}${btn('⚙','settings','icon-button','aria-label="Ustawienia"')}</header><div class="compact-status"><div class="mana-count"><span>◆</span><b>${s.testMana?'∞':s.mana+'/8'}</b><div class="mana-dots">${Array.from({length:8},(_,i)=>`<i class="${s.testMana||i<s.mana?'lit':''}"></i>`).join('')}</div></div>${can('rest')&&s.mana<8?btn('✧ +5','rest','ritual-button','aria-label="Rytuał odnowy"'):''}<div class="chapter-count">${crew()?Case.tracks(s).filter(x=>!x.left).length+'/'+Case.tracks(s).length+' wątków':(0+1)+'/'+[].length}</div></div><div class="chapter-line">${(crew()?Case.tracks(s):[]).map((_,i)=>`<i class="${(crew()?!_.left:i<=0)?'lit':''}"></i>`).join('')}</div>${s.ending?`<section class="panel ending">${sealFace(false)}<div class="overline">RAPORT PRZYJĘTY</div><h2>Sprawa rozwiązana</h2>${Vision.scene({ok:true,step:s.reward?"reward":"report"})}${s.reward?'<b>10 srebrników · Pochwała Gildii</b>':""}<p>${esc(s.ending)}</p><p>${s.turn} działań · ${s.rests} odnowień many</p>${btn('Wybór misji','missions','primary wide')}</section>`:`<div class="page-enter">${pages[tab]()}</div>`}</div><nav class="nav new-nav">${nav.filter(([k])=>navCan(k)).map(([k,i,l])=>btn(`<span>${i}</span><small>${l}</small>`,'nav:'+k,(tab===k||k==='spells'&&!['journal','items','case','spells'].includes(tab))?'active':'' )).join('')}</nav>${modalHTML()}`;if(tab==='draw'&&!s.ending)bindDrawing();}
function back(){if(Atlas.active()){Atlas.close();return}if(ManaGame.isOpen()){ManaGame.close();return;}if(ARMode.isOpen()){ARMode.close();return;}if(modal){modal=null;render();return;}if(tab!=='spells'){tab='spells';render();return;}if(crew()){modal='settings';render();return}started=false;render();}
app.addEventListener('change',e=>{const x=e.target;if(x.id==='recipe'){recipeChoice=x.value;virt=false;render();return;}if(x.id==='temp')temp=x.value;if(x.id==='stir')stir=x.value;if(x.id==='power')power=Number(x.value);if(x.id==='virt')virt=x.checked;});app.addEventListener('click',async e=>{const b=e.target.closest('[data-do]');if(!b)return;if(b.classList.contains('sheet-back')&&e.target!==b)return;const [cmd,v]=b.dataset.do.split(':');if(cmd==='crew')return Room.choose();if(cmd==='join')return Room.join();if(cmd==='select'){
   const pick=id=>{slots[v]=id;render()};
   if(manual)return Atlas.open(pick);
   return ARMode.open({getState:()=>s},{mode:'spell',action:'select',label:'Wybierz',pick});
  }if(cmd==='cards')return cardMenu();if(cmd==='atlas')return Atlas.open();if(cmd==='story'){Room.mission=v;return Room.choose()}if(cmd==='manual'){manual=!manual;render();return}
if(crew()){
 if(cmd==='power'&&Case.deck(s,Room.me).includes(v)){
 if(manual)return inputAction(v);
 ARMode.open({getState:()=>s,perform:(a,t,e)=>execute(v,t,e)},{mode:'spell',action:v,label:Case.powers[v][0],fallback:()=>inputAction(v)});
 return;
 }
 if(cmd==='seat'&&Room.local){Room.me=Number(v);slots={};order=[];drawEdges=[];runes=[];tab='spells';sync();render();window.scrollTo(0,0);return}
 if(cmd==='network'){if(Room.host||!Link.connected(0))Room.roster();else Room.notify('Połączono · zapis '+s.rev);return}
 if(cmd==='mission'){tab='case';modal=null;render();window.scrollTo(0,0);return}
 if(cmd==='settings'){modal='settings';render();return}
 if(cmd==='missions'){if(confirm('Opuścić sesję? Zapis pozostanie na urządzeniu.'))location.reload();return}
 if(['toggle-mana','reset'].includes(cmd))return;
}
if(cmd==='back')back();else if(cmd==='dismiss'){modal=null;render();}else if(cmd==='rest')ritual();else if(cmd==='nav'){if(navCan(v)||(['draw','connect'].includes(v)&&can(v))){if(v==='draw'){drawId=s.evidence.includes('runes')&&(!s.evidence.includes('sealSketch')||!s.evidence.includes('diary'))?'seal':'sun';drawEdges=[];}tab=v;modal=null;render();window.scrollTo(0,0)}}else if(cmd==='recipe'){recipeChoice=v;virt=false;tab='workshop';render();}else if(cmd==='drawselect'){drawId=v;drawEdges=[];render();}else if(cmd==='drawclear'){drawEdges=[];render();}else if(cmd==='drawsubmit'){await execute('draw','',{pattern:drawId,edges:[...drawEdges]});modal='result';render();}else if(cmd==='cast')camera({mode:'spell',spell:v});else if(cmd==='token')camera({mode:'token'});else if(cmd==='hunt')camera({mode:'hunt'});else if(cmd==='runecast'){let r=G.runeSpells[v];camera({mode:'spell',action:'rune',label:r.name,extra:{sequence:r.sequence}})}else if(cmd==='workscan')camera({mode:'workshop',action:'workshop',extra:{}});else if(cmd==='brewscan')camera({mode:'workshop',action:'brew',extra:{recipe:recipeChoice,virtual:G.recipes[recipeChoice].virtual.length&&virt?['essence']:[],temp,stir,power}});else if(cmd==='pick'){if(runes.length===3)runes=[];runes.push(v);render()}else if(cmd==='slot'){runes.splice(Number(v),1);render()}else if(cmd==='learn'){await execute('learnRune','',{sequence:runes});modal='result';render()}else if(cmd==='up'||cmd==='down'){const i=Number(v),j=i+(cmd==='up'?-1:1);if(j>=0&&j<order.length){[order[i],order[j]]=[order[j],order[i]];render();}}else if(cmd==='timeline'){await execute('timeline','',{order:[...order]});modal='result';render();}});app.addEventListener('submit',async e=>{e.preventDefault();if(e.target.id==='connectionform'){const parts=[slots.left,slots.right];if(parts.every(Boolean)&&parts[0]!==parts[1]){delete slots.left;delete slots.right;await execute('connect','',{numbers:parts});modal='result';render();}return;}if(e.target.id==='reportform'){if(!Case.fields.every(k=>slots[k]))return;const a=Object.fromEntries(Case.fields.map(k=>[k,slots[k]]));await execute('report','',{answers:a});modal=s.ending?null:'result';render();}});
function guard(){if(history.state?.chronoGuard!==true){history.replaceState({chronoBase:true},'',location.href);history.pushState({chronoGuard:true},'',location.href)}}guard();window.addEventListener('popstate',()=>{back();history.pushState({chronoGuard:true},'',location.href)});render();Room.restore();if('serviceWorker'in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>{});
})();