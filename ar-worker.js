/* All vision CPU work runs here, never on the UI thread. One frame in flight. */
'use strict';
importScripts('card-features.js?v=39.0','cards.js?v=39.0','ar-data.js?v=39.0','ar-tracker.js?v=39.0','natural-tracker.js?v=39.0','features.js?v=39.0');
const D=self.ARData,T=self.ARTracker;
function estimate(points,w,h){if(points.length<9)return null;const a=p=>[p[0]/2828,p[1]/2000],b=p=>[p[0]/w,p[1]/h];let best=[],H=null,seed=5719;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;}function inliers(hh){return points.filter(p=>{const q=T.project(hh,a(p.a));return q&&Math.hypot(q[0]*w-p.b[0],q[1]*h-p.b[1])<3.5;});}for(let i=0;i<100;i++){const ids=new Set();while(ids.size<4)ids.add(rand(points.length));const p=[...ids].map(i=>points[i]);const hh=T.homography(p.map(p=>a(p.a)),p.map(p=>b(p.b)));if(!hh)continue;const inl=inliers(hh);if(inl.length>best.length){best=inl;H=hh;if(best.length>=points.length*.85)break;}}if(best.length<9||best.length<points.length*.55)return null;H=T.homography(best.map(p=>a(p.a)),best.map(p=>b(p.b)));if(!H)return null;best=inliers(H);if(best.length<9)return null;const span=(i)=>Math.max(...best.map(p=>p.b[i]))-Math.min(...best.map(p=>p.b[i]));if(span(0)<w*.19||span(1)<h*.19)return null;const inv=T.homography(best.map(p=>b(p.b)),best.map(p=>a(p.a)));if(!inv)return null;const mid=T.project(inv,[.5,.5]),px=T.project(inv,[.6,.5]),py=T.project(inv,[.5,.6]);if(!mid||!px||!py||!mid.every(Number.isFinite)||mid[0]<-.25||mid[0]>1.25||mid[1]<-.35||mid[1]>1.35)return null;const dx=[(px[0]-mid[0])*2828,(px[1]-mid[1])*2000],dy=[(py[0]-mid[0])*2828,(py[1]-mid[1])*2000],sx=Math.hypot(...dx)/(w*.1),sy=Math.hypot(...dy)/(h*.1);if(sx<.07||sy<.07||sx>8||sy>8||sx/sy>3||sy/sx>3||dx[0]*dy[1]-dx[1]*dy[0]<=0)return null;return{H,inv,points:best,inliers:best.length};}
function pick(points,w,h){const cells=new Set(),out=[];for(const p of points){const x=p.b[0],y=p.b[1];if(x<12||y<12||x>w-12||y>h-12)continue;const k=(x/Math.max(14,w/9)|0)+','+(y/Math.max(14,h/7)|0);if(cells.has(k))continue;cells.add(k);out.push(p);if(out.length>=48)break;}return out;}
// Lightweight short-range patch tracking between absolute map registrations.
function track(gray,old){const {g,w,h}=gray,prev=old.gray;if(w!==prev.w||h!==prev.h)return null;const out=[];for(const p of old.points){const x=Math.round(p.b[0]),y=Math.round(p.b[1]);if(x<8||y<8||x>=w-8||y>=h-8)continue;const patch=[];let min=255,max=0,sum=0;for(let j=-6;j<=6;j+=2)for(let i=-6;i<=6;i+=2){let v=prev.g[(y+j)*w+x+i];patch.push(v);min=Math.min(min,v);max=Math.max(max,v);sum+=v;}if(max-min<40)continue;const mean=sum/49;let bx=x,by=y,bs=Infinity,second=Infinity;function score(xx,yy){if(xx<7||yy<7||xx>=w-7||yy>=h-7)return Infinity;let ss=0,k=0;for(let j=-6;j<=6;j+=2)for(let i=-6;i<=6;i+=2)ss+=g[(yy+j)*w+xx+i];const shift=ss/49-mean;let d=0;for(let j=-6;j<=6;j+=2)for(let i=-6;i<=6;i+=2)d+=Math.abs(g[(yy+j)*w+xx+i]-patch[k++]-shift);return d/49;}for(let j=-21;j<=21;j+=3)for(let i=-21;i<=21;i+=3){const v=score(x+i,y+j);if(v<bs){if(Math.hypot(x+i-bx,y+j-by)>5)second=bs;bs=v;bx=x+i;by=y+j;}else if(Math.hypot(x+i-bx,y+j-by)>5&&v<second)second=v;}const cx=bx,cy=by;for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){let v=score(cx+i,cy+j);if(v<bs){bs=v;bx=cx+i;by=cy+j;}}if(bs<24&&(second===Infinity||bs<second*.86||bs<5))out.push({a:p.a,b:[bx,by]});}return estimate(out,w,h);}
// v0.12 map reference and printed coordinates already share the same 2828×2000 space.

// The current city uses one high-detail catalogue. Reuse its descriptor
// index rather than allocating another copy on every camera invocation.
const N=self.NaturalTracker,dense=N.indexReference(self.MapFeatures);
const ref=self.SmallCount===self.MapFeatures.length?dense:N.indexReference(self.MapFeatures.slice(0,self.SmallCount));
self.MapFeatures=null;
// Six distinctive motifs on each sheet. Prefer stable corners near these
// landmarks for motion tracking, but allow close-ups anywhere on the drawing.
const landmarks='01 04 08 17 41 47 49 53 58 71 80 94 97 103 113 124 129 144 145 149 160 174 177 188'.split(' ').map(k=>D.targets[k]);
const anchored=p=>landmarks.some(([x,y])=>(x-p.a[0])**2+(y-p.a[1])**2<95**2);
const actors=Object.keys(D.targets).filter(k=>D.places[k]?.[1]);
const neighbours=Object.fromEntries(actors.map(k=>{
 const [x,y]=D.targets[k], [a,b]=D.radii[k];
 return [k,actors.filter(t=>t!==k&&
  Math.abs(D.targets[t][0]-x)<1.2*(D.radii[t][0]+a)&&
  Math.abs(D.targets[t][1]-y)<1.2*(D.radii[t][1]+b))];
}));
function mapTarget(x,y){
 const k=D.pick(x,y);
 if(!neighbours[k]?.length)return k;
 const dist=t=>Math.hypot((x-D.targets[t][0])/D.radii[t][0],(y-D.targets[t][1])/D.radii[t][1]);
 const d=dist(k);
 // On the boundary between two overlapping character ellipses, wait
 // until one is appreciably nearer. Keep named alternate points intact.
 if(d<1.15&&neighbours[k].some(t=>Math.abs(dist(t)-d)<.09))return null;
 return k;
}
let currentEpoch=-1,previous=null,age=0,last=null,miss=0;
// Retry at intermediate scales to recover detail between pyramid levels.
function reduced(im,scale){
 const width=Math.round(im.width*scale),height=Math.round(im.height*scale),data=new Uint8ClampedArray(width*height*4);
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  const u=(x+.5)*im.width/width-.5,v=(y+.5)*im.height/height-.5,i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j;
  for(let c=0;c<3;c++){
   const k=(j*im.width+i)*4+c,l=k+im.width*4,d=im.data;
   data[(y*width+x)*4+c]=(1-b)*((1-a)*d[k]+a*d[k+4])+b*((1-a)*d[l]+a*d[l+4]);
  }
 }
 return {width,height,data}
}
function locate(im,aim,epoch){
 if(currentEpoch!==epoch||miss%2===0)im=balance(im);const gray=N.gray(im);
 if(currentEpoch!==epoch){currentEpoch=epoch;miss=0;previous=last=null;}let r=previous&&previous.epoch===epoch&&age<6?track(gray,previous):null;
 if(!r){
   const pass=miss%8, frame=pass<4?im:reduced(im,pass < 6 ? .75 : .875);
   r=N.register(frame,pass%2?dense:ref,false,pass%4>=2);age=0;
   if(r&&frame!==im)for(const p of r.points){p.b[0]*=im.width/frame.width;p.b[1]*=im.height/frame.height}
   if(!r){previous=last=null;miss++;return null}
   r.points.sort((a,b)=>Number(anchored(b))-Number(anchored(a)));
 }else age++;
 miss=miss%8;
 previous={gray,epoch,points:pick(r.points,im.width,im.height)};
 const p=T.project(r.inv,aim);
 if(!p){last=null;return null}
 const id=mapTarget(p[0]*D.width,p[1]*D.height);
 const target=last&&last.id===id&&last.epoch===epoch?id:null;
 last={id,epoch};
 return {H:r.H,inv:r.inv,source:'illustration',target,aimed:!!target,inliers:r.inliers};
}
const artIndex=N.indexReference(RoomFeatures);
self.RoomFeatures=null;
let prev='',passCard=0;
const cardByCell=new Map(Object.keys(Cards).map(k=>[Cards[k].i,k]));
// Printed coordinates in mm. A neighbour should only narrow the region
// facing that neighbour. Leave a small neutral strip on disputed edges.
function cardSpot(targets,[x,y]){
 if(x<0||x>70||y<0||y>120)return -1;
 let spot=-1,min=Infinity,second=Infinity;
 targets.forEach(([u,v],j)=>{
   const d=Math.hypot(u-x,v-y);
   if(d<min){second=min;min=d;spot=j}
   else if(d<second)second=d;
 });
 if(spot<0||second-min<.65)return -1;
 const [u,v]=targets[spot];
 const spacing=Math.min(...targets.map(([a,b],k)=>k===spot?Infinity:Math.hypot(a-u,b-v)));
 return min<=Math.min(10.5,Math.max(4.5,spacing*.58))?spot:-1;
}
function readCard(im,aim,epoch){
 const lastSpot=prev;
 prev='';
 const pass=passCard++%6;if(pass%2)im=balance(im);
 const r=N.register(pass<2?im:reduced(im,pass<4?.9:.8),artIndex,false,pass%2===1);
 if(!r)return null;
 const cell=({a:[x,y]})=>(x/400|0)+6*(y/330|0);
 const votes=new Map();
 let i,count=0;
 for(const p of r.points){
  const c=cell(p),n=(votes.get(c)||0)+1;
  votes.set(c,n);
  if(n>count){count=n;i=c}
 }
 const id=cardByCell.get(i);
 if(!id||count<r.points.length*.9)return null;
 const points=r.points.filter(p=>cell(p)===i);
 const col=(i%6)*400+200,row=(i/6|0)*330+165;
 const src=points.map(({a:[x,y]})=>[(x-col)/2.61+35,(y-row)/2.61+60]),dst=points.map(({a:[x,y]})=>T.project(r.H,[x/2828,y/2000]));
 if(dst.some(p=>!p))return null;
 const H=T.homography(src,dst),inv=T.homography(dst,src),q=inv&&T.project(inv,aim);
 if(!q||!H||!q.every(Number.isFinite)||q[0]<0||q[0]>70||q[1]<0||q[1]>120)return null;
 previous=last=null;
 const spot=cardSpot(Cards[id].spots,q);
 passCard=pass;
 const key=id+':'+spot+':'+epoch,aimed=spot>=0&&lastSpot===key;prev=key;
 return {source:'card',target:id,H,inv,aimed,spot};
}
postMessage({type:'ready'});
function handle(m){const begin=performance.now(),{width:w,height:h}=m;const im={width:w,height:h,data:new Uint8ClampedArray(m.buffer)};if(m.mode==='workshop'){let marks=T.detect(im,D.patterns);if(!marks.some(x=>x.id===4||x.id===5)||marks.filter(x=>x.id>=30).length<2){const more=T.detect(im,D.patterns,true);for(const mk of more)if(!marks.some(x=>x.id===mk.id))marks.push(mk);}postMessage({type:'frame',id:m.id,epoch:m.epoch,mode:m.mode,pose:null,markers:marks.map(m=>({...m,center:[m.center[0]/w,m.center[1]/h],corners:m.corners.map(p=>[p[0]/w,p[1]/h])})),ms:Math.round(performance.now()-begin),ready:true});return;}
const aim=m.aim||[.5,.5];let pose,markers=[];
// While tracking the city, avoid matching each frame to all interiors.
// As soon as tracking breaks, try the other surface in this same frame.
if(previous?.epoch===m.epoch){
 pose=locate(im,aim,m.epoch);
 if(pose)prev='';
 else if(m.cards)pose=readCard(im,aim,m.epoch);
}else{
 pose=m.cards&&readCard(im,aim,m.epoch)||locate(im,aim,m.epoch);
}
if(m.mode==='token'){const relevant=Object.fromEntries(Object.entries(D.patterns).filter(([id])=>Number(id)>=30&&Number(id)<100));markers=T.detect(im,relevant);if(!markers.length)markers=T.detect(im,relevant,true);}
postMessage({type:'frame',id:m.id,epoch:m.epoch,mode:m.mode,pose,markers:markers.map(m=>({...m,center:[m.center[0]/w,m.center[1]/h],corners:m.corners.map(p=>[p[0]/w,p[1]/h])})),ms:Math.round(performance.now()-begin),ready:true});}
self.onmessage=e=>{if(e.data.type==='frame'){try{handle(e.data)}catch(err){postMessage({type:'frame',id:e.data.id,epoch:e.data.epoch,mode:e.data.mode,pose:null,markers:[],ms:0,ready:true,error:err.message});}}};
function balance(im){
 const hist=new Int32Array(256),d=im.data;let n=0;
 for(let i=0;i<d.length;i+=28){hist[d[i+1]]++;n++}
 let lo=0,hi=255,j=0;while(lo<254&&(j+=hist[lo])<n*.012)lo++;j=0;while(hi>1&&(j+=hist[hi])<n*.02)hi--;
 const range=hi-lo;if(range<20||range>175)return im;
 const data=new Uint8ClampedArray(d.length),gain=Math.min(3.5,238/range);
 for(let i=0;i<d.length;i+=4){for(let c=0;c<3;c++)data[i+c]=12+(d[i+c]-lo)*gain;data[i+3]=255}
 return {...im,data}
}
