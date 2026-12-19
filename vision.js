globalThis.Vision=(()=>{
const file=k=>globalThis.Pictures?.[k]||'assets/0200/obj-'+k+'.webp';
const pic=k=>'<img alt="" src="'+file(k)+'">';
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
 if(id==='rook'){
  b=at(67,82,'<g class="rise"><path d="M-19 18L-12 0V-12H-17V-24H-10V-18H-4V-24H4V-18H10V-24H17V-12H12V0L19 18Z" fill="#453625" stroke="#f8d781" stroke-width="2"/></g>')+flow('M96 84Q140 50 177 81')+at(209,80,'<path d="M-22 -15H22V15H-22Z M-22 -15L0 2L22 -15" fill="#fff5d5" stroke="#4e3620" stroke-width="2"/>','glint')+at(210,85,leaf);
 }else if(id==='accounts'){
  b=repeat(3,j=>path('M18 '+(42+31*j)+'h76','#785430',3)+repeat(4,i=>'<circle class="glint" cx="'+(29+16*i)+'" cy="'+(42+j*31)+'" r="6" fill="#d0a557" stroke="#433629"/>'))+at(216,76,clock);
 }else if(id==='dust'){
  b=repeat(5,i=>flow('M'+(15+i*19)+' 130Q60 120 90 76T246 '+(18+7*i)))+at(238,41,gem,'glint');
 }else if(k==='13'){
  if(r.mission==='01')b=flow('M22 104Q66 115 93 93T145 89T205 107T276 83');
  else if(r.mission==='02')b=at(67,69,clock)+path('M42 114H95M185 114H238')+at(213,69,clock);
  else b=repeat(3,i=>'<g transform="translate(0 '+(99+i*9)+')">'+flow('M8 0H44l10 -6 8 13 10 -24 9 23 10 -6H154l10 -6 8 13 10 -24 9 23 10 -6H272')+'</g>');
 }else if(['lungs','pond','secret'].includes(id)&&r.mission==='02'){
  b=repeat(7,i=>'<g transform="translate('+(i*32+45)+' 17)"><path class="rain31" style="animation-delay:-'+i*.39+'s" d="M0 0Q-10 14 0 15Q10 14 0 0" fill="#318bbd"/></g>');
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
const labels={paper:'Pokwitowania',clock:'Rekonstrukcja',pair:'Narożnik L7',delivery:'Trzy nasiona',sealSketch:'Pieczęć zmierzchu',sunSketch:'Znak słońca',learned:'Pieczęć zmierzchu',essence:'Esencja echa',herbTest:'Księżycowe ziele',pureWater:'Czysta rosa',ink:'Atrament prawdy',potion:'Nalewka świtu',collision:'Na placu',report:'Rada Gildii',rest:'Odnowa',signature:'Pierwotny zapis'};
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
  body=(t?pic(k):'')+svg(at(140,75,vial,'swirl')+[0,1,2].map((n)=>at(127+n*13,57,id==='seed'?seed:'<circle r="5" fill="#f3ca67"/>','bubble b'+n)).join('')+(id==='seed'?at(140,79,seed,'rise later'):''));
 }else if(id==='sunSketch'||id==='sealSketch'||id==='learned'||id==='sealed'||id==='report'||id==='rest'){
  body=svg(at(140,75,'<circle r="56" stroke="#bf9558" fill="none" stroke-dasharray="2 6" stroke-width="4" class="hand"/><path stroke="#ffe0a4" stroke-width="4" fill="none" class="trace" d="'+(id==='sunSketch'?'M0 -43L33 -10L0 24L-33 -10Z M0 24V44':'M-26 -34V34L26 -34V34Z')+'"/>'))
 }else if(t){
  body=pic(k);
  if(['thought','lamp','inn','roof'].includes(id))body+='<img class="fly" src="'+(globalThis.Pictures?.bird||'assets/magpie.svg')+'" alt="Sroka z nasionem">';
  else if(id==='warm')body+=svg(at(140,80,leaf,'rise')+[-1,0,1].map(n=>at(140+n*22,111,'<ellipse rx="9" ry="12" fill="#fff3cd" stroke="#7d5027" stroke-width="2"/>','glint')).join(''));
  else if(r.animation==='memory'||r.action==='past')body+=svg(at(212,76,clock));
  else body+='<i class="focus-fx"></i>';
 }else body=svg(at(140,75,clock));
 if(r.ok&&r.spot==null)body+=motion(r,k);
 return '<figure class="evidence20 '+kind+'"><div class="stage20">'+body+'</div><figcaption>'+label+'</figcaption></figure>'
}
function art(k,spot){
 const d=Cards[k];
 return '<div class="detail21"><img alt="'+d.name+'" src="'+(globalThis.Pictures?.['room'+k]||'assets/rooms/'+k+'.jpg')+'">'+d.spots.map(([x,y,n],i)=>spot!=null&&i!==spot?'':'<span class="'+(spot!=null?'found27 '+(i>=3&&i<d.spots.length-1?'actor32':'item32'):'')+'" data-spot="'+i+'" style="left:'+(x/.7)+'%;top:'+(y/1.2)+'%">'+'ABCDEFGHI'[i]+'</span>').join('')+'</div>'
}
return {scene,art}
})();
