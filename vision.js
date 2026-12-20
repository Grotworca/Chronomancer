globalThis.Vision=(()=>{
const file=k=>globalThis.Pictures?.[k]||'assets/0200/obj-'+k+'.webp';
const pic=k=>'<img alt="" src="'+file(k)+'">';
// Map shots are 384 × 324 pixels at twice the map resolution. At the edges
// the crop stops moving before the subject reaches the middle of the image.
function cropPoint(k){
 const [x,y]=ARData.targets[k];
 const start=(value,size,bound)=>Math.round(2*Math.max(0,Math.min(bound-size,value-size/2)))/2;
 return [x-start(x,192,ARData.width),y-start(y,162,ARData.height)];
}
let lightId=0;
function detailLight(k){
 const radii=ARData.detail39?.[k];
 if(!radii||ARData.places[k]?.[1])return '';
 const [cx,cy]=cropPoint(k),[rx,ry]=radii,paint='amber39-'+(++lightId);
 return `<svg class="detail-light39" aria-hidden="true" focusable="false" viewBox="0 0 192 162" preserveAspectRatio="xMidYMid meet">
  <defs><radialGradient id="${paint}">
   <stop stop-color="#ffd353" stop-opacity=".66"/>
   <stop offset=".48" stop-color="#ffb02c" stop-opacity=".56"/>
   <stop offset=".74" stop-color="#ff9e14" stop-opacity=".32"/>
   <stop offset="1" stop-color="#ffac27" stop-opacity="0"/>
  </radialGradient></defs>
  <ellipse cx="${cx}" cy="${cy}" rx="${rx*1.25}" ry="${ry*1.25}" fill="url(#${paint})"/>
 </svg>`;
}
const seed='<path fill="#f3bd51" stroke="#57320f" stroke-width="2" d="M0 -16Q-24 8 0 15Q24 8 0 -16Z"/><path d="M-5 7Q-7 1 0 -8" fill="none" stroke="#fff4b1" stroke-width="3"/>';
const leaf='<path d="M0 13Q-4 -5 5 -19 M2 0Q-16 0 -17 -16Q-2 -15 2 0 M2 -5Q4 -24 22 -22Q18 -6 2 -5" fill="#87c484" stroke="#224331" stroke-width="2"/>';
const vial='<path d="M-8 -31H8V-8Q38 21 7 28H-7Q-38 21 -8 -8Z" fill="#d2f3ff" stroke="#fef3cf" stroke-width="3"/><path d="M-14 3Q-24 21 0 25Q24 21 14 3Z" fill="#ee9c3c"/><path d="M-11 -29H11" stroke="#b87741" stroke-width="8"/>';
const gem='<path d="M0 -27L21 6L0 25L-19 6Z M-19 6H21L0 25V-27" fill="#81c5da" stroke="#fff8d8" stroke-width="2"/>';
const at=(x,y,b,cls='')=>'<g transform="translate('+x+' '+y+')"><g class="'+cls+'">'+b+'</g></g>';
const svg=b=>'<svg viewBox="0 0 280 150" aria-hidden="true">'+b+'</svg>';
const clock='<circle r="39" fill="#302142" stroke="#ffd589" stroke-width="3"/>'+Array.from({length:12},(_,i)=>'<path d="M0 -36V-30" stroke="#fff1d2" stroke-width="3" transform="rotate('+30*i+')"/>').join('')+'<g class="hand"><path d="M0 -26V0L17 7" fill="none" stroke="#f3b657" stroke-width="4" stroke-linecap="round"/></g>';
const parcel='<path d="M-19 -12L2 -21L20 -11V11L-2 22L-19 10Z" fill="#d69d50" stroke="#583315" stroke-width="2"/><path d="M-19 -12L-2 0L20 -11M-2 0V22M10 15V-5L-9 -16M-12 15V-6L12 -16" fill="none" stroke="#fff4bc" stroke-width="3"/>';
function motion(r,k){
 const mode=r.fx||r.action,id=r.step,ink=({eye:'#196c66',spirit:'#773891',thread:'#7248b6',matter:'#1979a9',past:'#b95523',spark:'#b07511',use:'#26714b'})[mode]||'#986418';
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const path=(d,c=ink,w=2)=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round"/>';
 const orbit=(a,s,body)=>'<g transform="translate(140 75)"><g style="animation:revolve31 '+s+'s linear infinite '+a+'">'+body+'</g></g>';
 const flow=d=>'<path d="'+d+'" fill="none" stroke="'+ink+'" stroke-dasharray="6 7" stroke-width="2.6" class="flow31"/>';
 let b='';
 if(id==='hoop'){
  b=flow('M20 110Q74 22 107 102T184 95T265 67').replace(ink,'#af701d')+at(53,76,'<circle r="23" fill="none" stroke="#a86419" stroke-width="4" stroke-dasharray="64 3" class="hand"/>')+at(80,45,parcel,'tumble');
 }else if(id==='stamp'){
  b=at(48,76,'<circle r="32" fill="#e2c491" stroke="#745330" stroke-width="2"/>'+path('M0 -22V18M-17 18H17M-21 -12H21M-16 -12L-25 5H-7ZM16 -12L7 5H25Z M-25 5Q-16 20 -7 5M7 5Q16 20 25 5','#4d271b',2)+path('M-16 10L-12 15','#e2c491',5),'rise')+flow('M17 112Q42 124 90 106');
 }else if(id==='volumes'){
  b=repeat(3,i=>at(48,52+19*i,'<rect x="-24" y="-8" width="48" height="16" rx="3" fill="#f3deb3" stroke="#764926" stroke-width="2"/>'+path('M-15 -6V6M-11 -6V6M14 -6V6','#8c461b',2),['rise','rise wait','rise later'][i]));
 }else if(id==='linen'){
  b=at(49,83,path('M-16 -55V49M14 -55V49M-16 -43H14M-16 -21H14M-16 1H14M-16 23H14','#845121',5)+'<rect x="7" y="13" width="17" height="36" rx="3" stroke="#432e2c" fill="#ffffec"/>'+repeat(6,i=>'<path d="M'+(i%2?7:15)+' '+(13+i*6)+'h9v6h-9Z" fill="#875153"/>'),'rise');
 }else if(id==='rook'){
  b=at(67,82,'<g class="rise"><path d="M-19 18L-12 0V-12H-17V-24H-10V-18H-4V-24H4V-18H10V-24H17V-12H12V0L19 18Z" fill="#453625" stroke="#f8d781" stroke-width="2"/></g>')+flow('M96 84Q140 50 177 81')+at(209,80,'<path d="M-22 -15H22V15H-22Z M-22 -15L0 2L22 -15" fill="#fff5d5" stroke="#4e3620" stroke-width="2"/>','glint')+at(210,85,leaf);
 }else if(id==='accounts'){
  b=repeat(3,j=>path('M18 '+(42+31*j)+'h76','#785430',3)+repeat(4,i=>'<circle class="glint" cx="'+(29+16*i)+'" cy="'+(42+j*31)+'" r="6" fill="#d0a557" stroke="#433629"/>'))+at(216,76,clock);
 }else if(id==='dust'){
  b=repeat(5,i=>flow('M'+(15+i*19)+' 130Q60 120 90 76T246 '+(18+7*i)))+at(238,41,gem,'glint');
 }else if(k==='13'){
  if(r.mission==='01')b=flow('M22 104Q66 115 93 93T145 89T205 107T276 83');
  else if(r.mission==='02')b=at(67,69,clock)+path('M42 114H95M185 114H238')+at(213,69,clock);
  else b=repeat(3,i=>'<g transform="translate(0 '+(99+i*9)+')">'+flow('M8 0H44l10 -6 8 13 10 -24 9 23 10 -6H154l10 -6 8 13 10 -24 9 23 10 -6H272')+'</g>');
 }else if(['lungs','pond','secret','scale','debt'].includes(id)&&r.mission==='02'){
  const petal='<path d="M0 0Q-10 -12 0 -21Q10 -12 0 0" fill="#fff6da" stroke="#426566" stroke-width="1.5"/>';
  b=at(56,76,clock)+at(214,80,repeat(8,i=>'<g transform="rotate('+45*i+')">'+petal+'</g>')+'<circle r="5" fill="#ffb437"/>','glint')+flow('M94 76Q135 57 192 80');
 }else if(['diary','footprint','post'].includes(id)&&r.mission==='01'){
  b=at(54,73,'<rect x="-32" y="-35" width="64" height="68" rx="3" fill="#fff4d8" stroke="#96653b" stroke-width="2"/>'+path('M-22 -23H21M-22 -17H12M-22 23H23','#a67b45',2)+path('M0 13L-16 -5M0 13V-9M0 13L16 -5','#472942',3),'rise');
 }else if(['bell','tune','voice','relay','gate','tear','master'].includes(id)&&r.mission==='03'){
  b=repeat(26,i=>'<rect class="sound31" style="animation-delay:-'+i*.127+'s" x="'+(12+i*10)+'" y="104" width="4" height="31" rx="2" fill="#644097"/>');
 }else if(mode==='deduce'){
  b=at(140,72,'<circle r="39" fill="#235946" stroke="#fddc95"/>'+path('M-20 1L-5 15L22 -15','#ffefc8',5),'rise');
 }else if(mode==='spirit'||mode==='pulse'){
  b=repeat(3,i=>'<ellipse class="thought31" style="animation-delay:-'+i*.94+'s" cx="140" cy="68" rx="67" ry="43" stroke="'+ink+'" fill="none" stroke-width="3"/>');
 }else if(mode==='matter'){
  b='<g class="ray31">'+path('M39 0H241','#70dcfa',5)+path('M39 0H241',ink,1)+'</g>'+at(229,105,gem,'glint');
 }else if(mode==='thread'||mode==='weave'){
  b=repeat(2,i=>flow('M10 '+(60+30*i)+' Q70 '+(i?158:-8)+' 140 75 T270 '+(90-i*30)));
 }else if(mode==='past'||mode==='memory'){
  b=orbit('reverse',7,repeat(24,i=>'<g transform="rotate('+15*i+')">'+path('M0 -60V-'+(i%3?56:49))+'</g>'));
 }else if(mode==='spark'||mode==='eye'){
  b=orbit('normal',8,repeat(4,i=>'<g transform="rotate('+90*i+')">'+path('M-15 -54Q0 -59 15 -54')+'<circle cx="0" cy="-56" r="3" fill="'+ink+'"/></g>'));
 }else b=orbit('reverse',11,repeat(10,i=>'<g transform="rotate('+36*i+')">'+path('M0 -63L3 -59L0 -55L-3 -59Z','#dfb572')+'</g>'));
 return '<svg class="fx31" viewBox="0 0 280 150" aria-hidden="true">'+b+'</svg>'
}
const labels={paper:'Kwit z Poczty',clock:'Przebieg zdarzeń',pair:'Ślad okucia',delivery:'Dostawa dla szkoły',sealSketch:'Pieczęć zmierzchu',sunSketch:'Znak słońca',learned:'Pieczęć zmierzchu',essence:'Esencja echa',herbTest:'Księżycowe ziele',pureWater:'Czysta rosa',ink:'Atrament prawdy',potion:'Nalewka świtu',collision:'Występ na rynku',report:'Rada Gildii',rest:'Odnowa',signature:'Rejestr wypłat'};
function scene(r={},key){
 const k=r.target||key,t=ARData.places[k],id=r.step||r.action||'';
 let body='',label=labels[id]||t?.[0]||'Echo magii',kind='ink';
 const d=Cards[k];
 if(r.ok&&r.spot!=null&&d){
  kind='inside';label=d.name+' · '+d.spots[r.spot][2];
  body=art(k,r.spot);
  if(r.spot!=null){
    const [x,y]=d.spots[r.spot];
    body=body.replace('class="detail21"', 'class="detail21 zoom-person room32" style="--fx:'+Math.max(0,Math.min(100,(x/.7-23.25)*1.87))+'%;--fy:'+Math.max(0,Math.min(100,(y/1.2-23.25)*1.87))+'%"');
  }
 }else if(!r.ok){body=svg(at(140,72,'<path d="M-21 -21L21 21M21 -21L-21 21" stroke="#efbc92" stroke-width="5"/><circle r="37" fill="none" stroke="#d3a680" stroke-width="2"/>','glint'));label='Brak potwierdzenia'}
 else if(id==='delivery'||id==='reward'){
  body=svg(at(70,80,seed,'rise')+at(140,58,seed,'rise wait')+at(210,80,seed,'rise later')+(id==='reward'?Array.from({length:10},(_,i)=>at(32+i*24,126,'<circle r="10" stroke="#faf9ef" fill="#99adbd"/><circle r="6" stroke="#546577" fill="none"/>','rise later')).join(''):''))
 }else if(id==='collision'){
  body='<div class="duo-art">'+pic('07')+pic('22')+'</div>'+svg(at(134,82,parcel,'tumble')+[-1,1,2].map((n,i)=>at(110+n*23,108,'<circle r="8" fill="'+['#f5c955','#d07642','#95aeac'][i]+'" stroke="#543829"/>','bounce b'+i)).join(''));
 }else if(r.pair||r.sequence){
  const list=r.pair||r.sequence;body='<div class="duo-art">'+list.map(pic).join('')+'</div>'+svg(r.sequence?at(140,75,clock):'<path d="M33 95Q100 19 140 74T247 56" stroke="#bd7739" stroke-width="5" stroke-dasharray="8 4" fill="none" class="trace"/>');label=r.sequence?'Oś czasu':'Powiązane tropy';
 }else if(r.samples||['essence','herbTest','pureWater'].includes(id)){
  const sample=id==='herbTest'?leaf:id==='pureWater'?'<path d="M0 -25Q-31 16 0 19Q31 16 0 -25Z" fill="#84cbff"/>':'<path d="M-16 13L-3 -26L19 7Z" fill="#ecf7fa" stroke="#88ceff"/>';
  body=svg(at(55,75,sample,'glint')+'<path d="M72 74H225" stroke="#f3cd81" stroke-width="3" stroke-dasharray="5 6" class="trace"/>'+at(140,75,gem,'glint')+at(227,75,vial,'rise'))
 }else if(r.brew||id==='potion'||id==='ink'||id==='seed'||id==='saved'||id==='signature'){
  const light=t?detailLight(k):'',cx=light?(cropPoint(k)[0]>=96?53:227):140;
  body=(t?pic(k)+light:'')+svg(at(cx,75,vial,'swirl')+[0,1,2].map((n)=>at(cx-13+n*13,57,id==='seed'?seed:'<circle r="5" fill="#f3ca67"/>','bubble b'+n)).join('')+(id==='seed'?at(cx,79,seed,'rise later'):''));
 }else if(id==='sunSketch'||id==='sealSketch'||id==='learned'||id==='sealed'||id==='report'||id==='rest'){
  body=svg(at(140,75,'<circle r="56" stroke="#bf9558" fill="none" stroke-dasharray="2 6" stroke-width="4" class="hand"/><path stroke="#ffe0a4" stroke-width="4" fill="none" class="trace" d="'+(id==='sunSketch'?'M0 -43L33 -10L0 24L-33 -10Z M0 24V44':'M-26 -34V34L26 -34V34Z')+'"/>'))
 }else if(t){
  const light=detailLight(k);
  body=pic(k)+light;
  if(['thought','lamp','inn','roof'].includes(id))body+='<img class="fly" src="'+(globalThis.Pictures?.bird||'assets/magpie.svg')+'" alt="Sroka z nasionem">';
  else if(id==='warm')body+=svg(at(140,80,leaf,'rise')+[-1,0,1].map(n=>at(140+n*22,111,'<ellipse rx="9" ry="12" fill="#fff3cd" stroke="#7d5027" stroke-width="2"/>','glint')).join(''));
  else if(r.animation==='memory'||r.action==='past')body+=svg(at(212,76,clock));
  else if(!t[1]&&!light)body+='<i class="focus-fx"></i>';
 }else body=svg(at(140,75,clock));
 if(r.ok&&r.spot==null){
  body+=motion(r,k);
  if(t?.[1]&&!r.pair&&!r.sequence&&!['collision','delivery','reward','report','rest'].includes(id)){
   const [u,v]=cropPoint(k);
   body+='<svg aria-hidden="true" class="person36" viewBox="0 0 192 162" preserveAspectRatio="xMidYMid meet"><ellipse cx="'+u+'" cy="'+v+'" rx="16.2" ry="30.24" fill="none" stroke="#784106" stroke-width="1.836"/><ellipse cx="'+u+'" cy="'+v+'" rx="17.82" ry="31.86" fill="none" stroke="#fdd864" stroke-width="1.62"/></svg>';
  }
 }
 return '<figure class="evidence20 '+kind+'"><div class="stage20">'+body+'</div><figcaption>'+label+'</figcaption></figure>'
}
function art(k,spot){
 const d=Cards[k];
 return '<div class="detail21"><img alt="'+d.name+'" src="'+(globalThis.Pictures?.['room'+k]||'assets/rooms/'+k+'.jpg')+'">'+d.spots.map(([x,y,n],i)=>spot!=null&&i!==spot?'':'<span class="'+(spot!=null?'found27 '+(i>=3&&i<d.spots.length-2?'actor32':'item32'):'')+'" data-spot="'+i+'" style="left:'+(x/.7)+'%;top:'+(y/1.2)+'%">'+String.fromCharCode(65+i)+'</span>').join('')+'</div>'
}
// Use identical paragraph boundaries in the lens, Notebook and Chronicle.
function prose(value){
 const escape=text=>text.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 return String(value??'').trim().split(/\n\s*\n/).filter(Boolean).map(line=>{
  const style=line.startsWith('„')?' voice40':line.startsWith('Karta wnętrza · ')?' slip40':line.endsWith(':')?' source41':'';
  return '<p class="page40'+style+'">'+escape(line.replace(/(^|\s)([aiouwz]) /gi,'$1$2\u00a0'))+'</p>';
 }).join('');
}
// Portrait offsets are local to the illustrated scene (not tracker coordinates).
// Centre the face and working hands, even when the AR target is on the torso.
const portraits={
 merchant:[2,-16,38],rook:[1,-12,35],dispatch:[0,0,9],late:[5,-16,37],
 collision:[0,-13,36],hoop:[1,-9,34],walk:[2,-8,40],herbalist:[0,-1,9],
 accounts:[2,-16,33],diary:[0,-17,35],cash:[0,-1,9],pilot:[0,-15,39],
 wash:[3,-10,38],mooring:[1,-17,36],archive:[1,-1,9],widow:[0,-19,34],stamp:[3,-14,39],
 master:[2,-20,38],staff:[-2,-13,38],scholar:[6,-14,39],reader:[0,-1,9],
 nurse:[0,-2,9],sister:[0,-1,9],linen:[1,-10,37],witness:[0,-12,40],
 ladder:[0,-15,41],doctor:[0,-20,35]
};
function portrait(step){
 const id=step.t,inRoom=step.card!=null;
 const path=inRoom?globalThis.Pictures?.['room'+id]:file(id);
 if(!path)return '';
 const [u,v]=inRoom?Cards[id].spots[step.card]:cropPoint(id);
 const [dx,dy,size]=portraits[step.id]||[0,0,inRoom?12:50];
 const width=inRoom?70:192,height=inRoom?120:162;
 const x=Math.max(0,Math.min(u+dx-size/2,width-size));
 const y=Math.max(0,Math.min(v+dy-size/2,height-size));
 return '<span class="portrait44" aria-hidden="true"><img src="'+path+'" alt="" style="width:'+(100*width/size)+'%;height:'+(100*height/size)+'%;left:'+(-100*x/size)+'%;top:'+(-100*y/size)+'%"></span>';
}
return {scene,art,prose,portrait}
})();
