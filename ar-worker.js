/* All vision CPU work runs here, never on the UI thread. One frame in flight. */
'use strict';
importScripts('card-features.js?v=43.0','cards.js?v=43.0','ar-data.js?v=43.0','ar-tracker.js?v=43.0','natural-tracker.js?v=43.0','features.js?v=43.0');
const D=self.ARData,T=self.ARTracker;
const N=self.NaturalTracker;
const dense=N.indexReference(self.MapFeatures);
self.MapFeatures=null;
const artIndex=N.indexReference(self.RoomFeatures);
self.RoomFeatures=null;
const cardByCell=new Map(Object.keys(Cards).map(k=>[Cards[k].i,k]));
function pick(points,w,h){
 const cells=new Set(),out=[];
 for(const p of points){
  const [x,y]=p.b;
  if(x<12||y<12||x>w-12||y>h-12)continue;
  const k=Math.floor(x*14/w)+16*Math.floor(y*12/h);
  if(cells.has(k))continue;
  cells.add(k);out.push(p);
  if(out.length>=44)break;
 }
 return out;
}
// Pick a spread of high-contrast paper details under the verified transform.
// These short-lived anchors can support motion tracking, never acquisition.
function replenish(points,gray,inv,card){
 const {w,h,g}=gray;
 if(points.length>=36)return points;
 const spots=[];
 for(let iy=0;iy<7;iy++)for(let ix=0;ix<6;ix++){
  let peak=0,x=0,y=0;
  for(let i=0;i<5;i++)for(let j=0;j<5;j++){
   const u=Math.round(14+(w-28)*(ix+(i+.5)/5)/6),v=Math.round(14+(h-28)*(iy+(j+.5)/5)/7),k=v*w+u;
   const a=Math.abs(g[k-2]-g[k+2]),b=Math.abs(g[k-2*w]-g[k+2*w]),score=a+b+Math.min(a,b);
   if(score>peak){x=u;y=v;peak=score}
  }
  if(peak<125||points.some(p=>(p.b[0]-x)**2+(p.b[1]-y)**2<400))continue;
  const u=T.project(inv,[x/w,y/h]);
  if(!u)continue;
  const a=[u[0]*2828,u[1]*2000];
  if(card){
   const mx=a[0]%400,my=a[1]%330,ref=points[0]?.a;
   if(!ref||Math.abs(mx-200)>90||Math.abs(my-165)>155||Math.floor(a[0]/400)!==Math.floor(ref[0]/400)||Math.floor(a[1]/330)!==Math.floor(ref[1]/330))continue;
  }else if(a[0]<0||a[1]<0||a[0]>2828||a[1]>2000)continue;
  spots.push({a,b:[x,y],peak})
 }
 return points.concat(spots.sort((p,q)=>q.peak-p.peak).slice(0,40-points.length))
}

// Lightweight short-range patch tracking between absolute map registrations.
function track(gray,old){const {g,w,h}=gray,prev=old.gray;if(w!==prev.w||h!==prev.h)return null;const out=[];for(const p of old.points){const x=Math.round(p.b[0]),y=Math.round(p.b[1]);if(x<8||y<8||x>=w-8||y>=h-8)continue;const patch=[];let min=255,max=0,sum=0;for(let j=-6;j<=6;j+=2)for(let i=-6;i<=6;i+=2){let v=prev.g[(y+j)*w+x+i];patch.push(v);min=Math.min(min,v);max=Math.max(max,v);sum+=v;}if(max-min<40)continue;const mean=sum/49;let bx=x,by=y,bs=Infinity,second=Infinity;function score(xx,yy){if(xx<7||yy<7||xx>=w-7||yy>=h-7)return Infinity;let ss=0,k=0;for(let j=-6;j<=6;j+=2)for(let i=-6;i<=6;i+=2)ss+=g[(yy+j)*w+xx+i];const shift=ss/49-mean;let d=0;for(let j=-6;j<=6;j+=2)for(let i=-6;i<=6;i+=2)d+=Math.abs(g[(yy+j)*w+xx+i]-patch[k++]-shift);return d/49;}if(score(x,y)<.06){out.push(p);continue}for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++){
 const v=score(x+i,y+j);if(v<bs){bs=v;bx=x+i;by=y+j}
}
if(bs>11)for(let j=-21;j<=21;j+=3)for(let i=-21;i<=21;i+=3){const v=score(x+i,y+j);if(v<bs){if(Math.hypot(x+i-bx,y+j-by)>5)second=bs;bs=v;bx=x+i;by=y+j;}else if(Math.hypot(x+i-bx,y+j-by)>5&&v<second)second=v;}const cx=bx,cy=by;for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){let v=score(cx+i,cy+j);if(v<bs){bs=v;bx=cx+i;by=cy+j;}}if(bs<24&&(second===Infinity||bs<second*.86||bs<5))out.push({a:p.a,b:[p.b[0]+bx-x,p.b[1]+by-y]});}return N.estimate(out,w,h,true);}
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
// Printed coordinates in mm. A neighbour should only narrow the region
// facing that neighbour. Leave a small neutral strip on disputed edges.
function cardSpot(targets,[x,y],card){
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
 // Allow 0.8 mm of hand tremor at the outer edge only. The neutral
 // strip between adjacent objects still takes precedence.
 const slack=(confirmed==='c'+card+'/'+spot) ? .8 : 0;
 return min<=Math.min(10.5,Math.max(4.5,spacing*.58))+slack?spot:-1;
}
function cardPose(r,aim){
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

 return {source:'card',target:id,H,inv,spot:cardSpot(Cards[id].spots,q,id),at:q};
}
function mapPose(r,aim){
 const a=T.project(r.inv,aim);
 if(!a)return null;
 const x=a[0]*D.width,y=a[1]*D.height;
 if(!Number.isFinite(x+y))return null;
 return {source:'illustration',target:mapTarget(x,y),H:r.H,inv:r.inv,at:[x,y]}
}
// Summaries are only used to invalidate a stale lock, never to identify an object.
function contrast(gray){
 const {w,h,g}=gray,v=new Float32Array(24*18);
 let n=0,s=0,ss=0;
 for(let y=0;y<18;y++)for(let x=0;x<24;x++){
  let sum=0;
  for(let i=0;i<5;i++)for(let j=0;j<5;j++)sum+=g[Math.floor((y+(j+.5)/5)*h/18)*w+Math.floor((x+(i+.5)/5)*w/24)];
  v[n++]=sum/25;s+=sum/25;ss+=sum*sum/625
 }
 const mean=s/n,sd=Math.sqrt(Math.max(0,ss/n-mean*mean));
 for(let k=0;k<n;k++)v[k]=(v[k]-mean)/(sd||1);
 return {sd,v}
}
function correlation(a,b){
 let s=0;for(let i=0;i<a.v.length;i++)s+=a.v[i]*b.v[i];return s/a.v.length
}
let currentEpoch=-1,previous=null,age=0,last='',miss=0,confirmed='',lost=false;
function resetTracking(){
 previous=null;age=miss=0;last=confirmed='';lost=false;
}
// Some printed props share the same drawing. A match confined to the
// repeated motif cannot establish which copy we are looking at. Require
// independent support near it before starting a track on that motif.
const twins={
 '04':[42,102],'71':[42,91],'142':[42,86],'160':[42,93],'62':[42,97],
 '83':[19,22],'163':[29,31], '316':[23,35],'319':[28,41],'352':[24,36],
 '181':[32,46],'351':[32,46],'385':[18,19],'395':[21,22],
 '358':[17,17],'361':[18,17]
};
function distinctive(id,points){
 if(!Object.hasOwn(twins,id))return true;
 const [x,y]=D.targets[id],[u,v]=twins[id];
 const support=[];
 for(const p of points){
  const dx=Math.abs(p.a[0]-x),dy=Math.abs(p.a[1]-y);
  if(dx<=u&&dy<=v)continue;
  if(support.some(q=>Math.hypot(q.a[0]-p.a[0],q.a[1]-p.a[1])<5))continue;
  support.push(p);
  if(support.length>=2)return true;
 }
 return false
}

let ambiguous=false;
function locate(im,m,aim){
 ambiguous=false;
 if(m.epoch!==currentEpoch){resetTracking();currentEpoch=m.epoch}
 const gray=N.gray(balance(im)),{w,h}=gray,thumb=contrast(gray);
 lost=false;
 if(thumb.sd<1.6){resetTracking();lost=true;return null}
 const flow=previous&&miss<3&&track(gray,previous);
 let r=flow,card=previous?.card,pose=flow&&(card?cardPose(r,aim):mapPose(r,aim));
 if(!pose||age>=18){
  // Use one descriptor pyramid for the city and the cards. Offset levels
  // on retries to cover the gaps between consecutive magnifications.
  const scales=[1,.8,.64,.512,.41,.328,.262,.21,.168];
  const shift=[1,.9,.95,.85][miss%4];
  const q=N.extract(gray,scales.map(s=>s*shift),miss?270:195);
  const order=m.cards?(card?[true,false]:[false,true]):[false];
  for(const isCard of order){
   const full=N.solve(q,isCard?artIndex:dense,w,h);
   if(!full)continue;
   const hit=isCard?cardPose(full,aim):mapPose(full,aim);
   if(hit&&!isCard&&!distinctive(hit.target,full.points)){
    ambiguous=true;
    continue
   }
   if(hit){pose=hit;r=full;card=isCard;break}
  }
 }
 if(!pose){
  if(ambiguous){lost=true;previous=null;last=confirmed=''}
  miss++;
  if(previous&&(correlation(thumb,previous.thumb)<.13||miss>6)){
   previous=null;lost=true;last=confirmed='';
  }
  return null
 }
 if(r!==flow)age=0;
 else age=age>=18?12:age+1;
 miss=0;previous={gray,card,thumb,points:replenish(pick(r.points,w,h),gray,r.inv,card)};
 const key=pose.target&&(card?pose.spot>=0?'c'+pose.target+'/'+pose.spot:'':'m'+pose.target);
 // A single strong geometric match is sufficient. A small or ambiguous
 // set of corners requires independent confirmation from the next frame.
 pose.aimed=!!key&&(r.inliers>=12||last===key||confirmed===key);
 last=key||'';confirmed=pose.aimed?key:'';
 pose.inliers=r.inliers;pose.tracked=r===flow;
 if(!card&&!pose.aimed){pose.detected=pose.target;pose.target=null}
 return pose
}
postMessage({type:'ready'});
function handle(m){const begin=performance.now(),{width:w,height:h}=m;const im={width:w,height:h,data:new Uint8ClampedArray(m.buffer)};if(m.mode==='workshop'){let marks=T.detect(im,D.patterns);if(!marks.some(x=>x.id===4||x.id===5)||marks.filter(x=>x.id>=30).length<2){const more=T.detect(im,D.patterns,true);for(const mk of more)if(!marks.some(x=>x.id===mk.id))marks.push(mk);}postMessage({type:'frame',id:m.id,epoch:m.epoch,mode:m.mode,pose:null,markers:marks.map(m=>({...m,center:[m.center[0]/w,m.center[1]/h],corners:m.corners.map(p=>[p[0]/w,p[1]/h])})),ms:Math.round(performance.now()-begin),ready:true});return;}
const aim=m.aim||[.5,.5];let pose,markers=[];
pose=locate(im,m,aim);
if(m.mode==='token'){const relevant=Object.fromEntries(Object.entries(D.patterns).filter(([id])=>Number(id)>=30&&Number(id)<100));markers=T.detect(im,relevant);if(!markers.length)markers=T.detect(im,relevant,true);}
postMessage({type:'frame',id:m.id,epoch:m.epoch,mode:m.mode,pose,lost,ambiguous,markers:markers.map(m=>({...m,center:[m.center[0]/w,m.center[1]/h],corners:m.corners.map(p=>[p[0]/w,p[1]/h])})),ms:Math.round(performance.now()-begin),ready:true});}
self.onmessage=e=>{if(e.data.type==='reset'){resetTracking();return}if(e.data.type==='frame'){try{handle(e.data)}catch(err){postMessage({type:'frame',id:e.data.id,epoch:e.data.epoch,mode:e.data.mode,pose:null,markers:[],ms:0,ready:true,error:err.message});}}};
function balance(im){
 const hist=new Int32Array(256),d=im.data;let n=0;
 for(let i=0;i<d.length;i+=28){hist[d[i+1]]++;n++}
 let lo=0,hi=255,j=0;while(lo<254&&(j+=hist[lo])<n*.012)lo++;j=0;while(hi>1&&(j+=hist[hi])<n*.02)hi--;
 const range=hi-lo;if(range<20||range>175)return im;
 const data=new Uint8ClampedArray(d.length),gain=Math.min(3.5,238/range);
 for(let i=0;i<d.length;i+=4){for(let c=0;c<3;c++)data[i+c]=12+(d[i+c]-lo)*gain;data[i+3]=255}
 return {...im,data}
}
