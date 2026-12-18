'use strict';
const Atlas=(()=>{
 const map=document.createElement('dialog');
 map.id='atlas';
 map.innerHTML='<header><strong>Wroni Bród</strong><button type="button" aria-label="Pomniejsz">−</button><button type="button" aria-label="Powiększ">+</button><button type="button" aria-label="Zamknij mapę">×</button></header><form><input type="search" autocomplete="off" placeholder="Nazwa" aria-label="Nazwa"><button>Szukaj</button></form><section><div><img alt="Wroni Bród, cztery dzielnice" draggable="false"><i hidden></i></div></section><footer aria-live="polite">Wskaż obiekt.</footer>';
 document.body.append(map);
 const [minus,plus,quit]=map.querySelectorAll('button'),img=map.querySelector('img'),board=img.parentNode,view=board.parentNode,form=map.querySelector('form'),input=map.querySelector('input'),ring=map.querySelector('i'),label=map.querySelector('footer');
 const entries=Object.entries(ARData.targets).sort(([a],[b])=>a-b);
 const slug=t=>t.toLocaleLowerCase('pl').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ł','l');
 let current='',zoom=1,match='',idx=0;
 function center(x,y){view.scrollLeft=x*board.offsetWidth-view.clientWidth/2;view.scrollTop=y*board.offsetHeight-view.clientHeight/2}
 function scale(n,x=(view.scrollLeft+view.clientWidth/2)/board.offsetWidth,y=(view.scrollTop+view.clientHeight/2)/board.offsetHeight){
  zoom=Math.max(1,Math.min(n,6));board.style.width=Math.max(view.clientWidth,Math.min(ARData.width,view.clientWidth*zoom))+'px';center(x,y)
 }
 function show(id,focus=false,tail=''){
  const [x,y]=ARData.targets[id],[name,,district]=ARData.places[id];
  ok.disabled=false;current=id;ring.hidden=false;ring.style.left=x/ARData.width*100+'%';ring.style.top=y/ARData.height*100+'%';
  label.textContent=name+' | '+district+tail;
  if(focus)scale(Math.max(zoom,5),x/ARData.width,(y-45)/ARData.height)
 }
 form.onsubmit=e=>{
  e.preventDefault();const q=slug(input.value.trim());if(!q)return;
  const ids=entries.filter(([n])=>slug(ARData.places[n][0]).includes(q));
  if(!ids.length){ring.hidden=true;label.textContent='Nie ma takiej nazwy na mapie. Wpisz jej fragment.';return}
  idx=q===match?(idx+1)%ids.length:0;match=q;input.blur();show(ids[idx][0],true,ids.length>1?' · '+(idx+1)+'/'+ids.length+' · Szukaj dalej':'')
 };
 img.onclick=e=>{
  const b=img.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*ARData.width,y=(e.clientY-b.top)/b.height*ARData.height;
  const choice=ARData.pick(x,y);
  if(choice)show(choice,zoom<2);
  else {current='';ok.disabled=true;ring.hidden=true;label.textContent='Wskaż obiekt dokładniej.';if(zoom<3)scale(4,x/ARData.width,y/ARData.height)}
 };
 plus.onclick=()=>scale(zoom+1);minus.onclick=()=>scale(zoom-1);
 quit.onclick=()=>map.close();map.addEventListener('close',()=>{document.body.style.overflow=''});
 window.addEventListener('resize',()=>{if(map.open)scale(zoom)});
 let accept;
 const ok=document.createElement('button');ok.textContent='Wybierz';map.append(ok);
 ok.onclick=()=>{if(!current||!accept)return;const fn=accept;accept=null;map.close();fn(current)};
 function open(fn){
  accept=fn;ok.hidden=!fn;ok.disabled=true;current='';ring.hidden=true;input.value='';
  label.textContent='Dotknij postaci, budynku lub przedmiotu.';
  form.hidden=!!fn;form.style.display=fn?'none':'flex';

  if(!img.hasAttribute('src'))img.src='assets/0200/mapa.png';
  map.showModal();document.body.style.overflow='hidden';quit.focus();
  if(zoom===1)scale(view.clientWidth<700?4:2,.25,.25)
 }
 return {open,close:()=>map.close(),active:()=>map.open}
})();
