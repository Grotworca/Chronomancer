/* Local, multiscale oriented binary features + robust planar registration.
   No network, no camera upload. Reference coordinates use the printed map. */
(function(root){'use strict';
const T=root.ARTracker||require('./ar-tracker');
let seed=18529;function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}const pairs=[];function point(){let x,y;do{x=Math.round((rng()*2-1)*13);y=Math.round((rng()*2-1)*13)}while(x*x+y*y>169);return[x,y]}for(let i=0;i<256;i++)pairs.push([...point(),...point()]);
const circle=[[0,-3],[1,-3],[2,-2],[3,-1],[3,0],[3,1],[2,2],[1,3],[0,3],[-1,3],[-2,2],[-3,1],[-3,0],[-3,-1],[-2,-2],[-1,-3]];
function gray(im){let g=new Uint8Array(im.width*im.height);for(let i=0;i<g.length;i++)g[i]=(im.data[i*4]*77+im.data[i*4+1]*150+im.data[i*4+2]*29)>>8;return{g,w:im.width,h:im.height}}
function resize(im,scale){const w=Math.round(im.w*scale),h=Math.round(im.h*scale),g=new Uint8Array(w*h);for(let y=0;y<h;y++){const yy=Math.min(im.h-1,y/scale),a=yy|0,b=Math.min(a+1,im.h-1),fy=yy-a;for(let x=0;x<w;x++){const xx=Math.min(im.w-1,x/scale),c=xx|0,d=Math.min(c+1,im.w-1),fx=xx-c;g[y*w+x]=((im.g[a*im.w+c]*(1-fx)+im.g[a*im.w+d]*fx)*(1-fy)+(im.g[b*im.w+c]*(1-fx)+im.g[b*im.w+d]*fx)*fy)|0;}}return{g,w,h}}
function blur({g,w,h}){const a=new Uint8Array(g.length),b=new Uint8Array(g.length);for(let y=0;y<h;y++)for(let x=0;x<w;x++){let i=y*w+x;a[i]=(g[i]*2+g[y*w+Math.max(0,x-1)]+g[y*w+Math.min(w-1,x+1)])>>2;}for(let y=0;y<h;y++)for(let x=0;x<w;x++){let i=y*w+x;b[i]=(a[i]*2+a[Math.max(0,y-1)*w+x]+a[Math.min(h-1,y+1)*w+x])>>2;}return b;}
function level(im,scale,limit){const {g,w,h}=im,b=blur(im),score=new Uint16Array(w*h),off=circle.map(([x,y])=>y*w+x);for(let y=17;y<h-17;y++)for(let x=17;x<w-17;x++){let i=y*w+x,v=g[i],hi=v+17,lo=v-17,nb=0,nd=0;for(let k=0;k<16;k+=4){let z=g[i+off[k]];nb+=z>hi;nd+=z<lo}if(nb<2&&nd<2)continue;let br=0,dr=0,best=0,sum=0;for(let k=0;k<24;k++){let d=g[i+off[k%16]]-v;br=d>17?br+1:0;dr=d<-17?dr+1:0;best=Math.max(best,br,dr);if(k<16)sum+=Math.abs(d);}if(best>=9)score[i]=sum;}
const bins=new Map();for(let y=17;y<h-17;y++)for(let x=17;x<w-17;x++){let i=y*w+x,v=score[i];if(!v)continue;let max=true;for(let dy=-2;dy<=2&&max;dy++)for(let dx=-2;dx<=2;dx++){let j=i+dy*w+dx;if(score[j]>v||(score[j]===v&&j<i)){max=false;break}}if(!max)continue;let k=(x/48|0)+','+(y/48|0),a=bins.get(k)||[];a.push([x,y,v]);bins.set(k,a);}
let pts=[];for(const a of bins.values())pts.push(...a.sort((a,b)=>b[2]-a[2]).slice(0,10));pts.sort((a,b)=>b[2]-a[2]);pts=pts.slice(0,limit);return pts.map(([x,y])=>{let mx=0,my=0;for(let dy=-12;dy<=12;dy++){let r=Math.floor(Math.sqrt(144-dy*dy));for(let dx=-r;dx<=r;dx++){let v=255-b[(y+dy)*w+x+dx];mx+=dx*v;my+=dy*v;}}let angle=Math.atan2(my,mx),c=Math.cos(angle),s=Math.sin(angle),d=new Uint32Array(8);for(let k=0;k<256;k++){const pp=pairs[k],a=pp[0],e=pp[1],f=pp[2],j=pp[3];let x1=Math.round(a*c-e*s),y1=Math.round(a*s+e*c),x2=Math.round(f*c-j*s),y2=Math.round(f*s+j*c);if(b[(y+y1)*w+x+x1]<b[(y+y2)*w+x+x2])d[k>>>5]|=1<<(k&31);}return{x:x/scale,y:y/scale,d:Array.from(d)};});}
function features(im,ref=false,fast=false,zoom=false){let base=gray(im),all=[];for(const s of (ref?[1,.8,.64,.512,.41,.328,.262]:(zoom?[.8,.64,.512,.41,.328,.262]:fast?[1,.8,.64,.512]:[1,.8,.64,.512,.41]))){if(Math.min(base.w,base.h)*s<95)break;all.push(...level(s===1?base:resize(base,s),s,ref?1350:fast?220:450));}return all;}
function pop(x){x-= (x>>>1)&0x55555555;x=(x&0x33333333)+((x>>>2)&0x33333333);return Math.imul((x+(x>>>4))&0x0f0f0f0f,0x01010101)>>>24;}
// Compact contiguous buckets avoid a separate JS array for each hash.
function indexReference(ref){
 const n=ref.length,ds=new Uint32Array(n*8),xs=new Float32Array(n),ys=new Float32Array(n),tables=[];
 let z=918271;
 if(ref.packed){
  // Decode directly into the search index. No large JS object arrays.
  const abc='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/',lut=new Int16Array(128);
  for(let i=0;i<64;i++)lut[abc.charCodeAt(i)]=i;
  const bytes=new Uint8Array(n*38),view=new DataView(bytes.buffer);
  let block=0,bits=0,pos=0;
  for(let i=0;pos<bytes.length&&i<ref.packed.length;i++){
   block=(block<<6)|lut[ref.packed.charCodeAt(i)];bits+=6;
   if(bits>=8){bits-=8;bytes[pos++]=block>>>bits}
  }
  if(pos!==bytes.length)throw Error('Niepełny wzorzec ilustracji.');
  for(let i=0,off=0;i<n;i++,off+=38){
   xs[i]=(view.getUint32(off,true)&0xffffff)/100;
   ys[i]=(view.getUint32(off+3,true)&0xffffff)/100;
   for(let j=0;j<8;j++)ds[i*8+j]=view.getUint32(off+6+j*4,true)
  }
 }else for(let i=0;i<n;i++){ds.set(ref[i].d,i*8);xs[i]=ref[i].x;ys[i]=ref[i].y}
 for(let t=0;t<9;t++){
  const bits=new Uint8Array(15),offset=new Uint32Array(32769),ids=new Uint32Array(n),keys=new Uint16Array(n);
  for(let j=0;j<15;j++){z=(Math.imul(z,1664525)+1013904223)>>>0;bits[j]=z&255}
  for(let i=0;i<n;i++){keys[i]=key(ds,i*8,bits);offset[keys[i]+1]++}
  for(let i=1;i<offset.length;i++)offset[i]+=offset[i-1];
  const pos=offset.slice();
  for(let i=0;i<n;i++)ids[pos[keys[i]]++]=i;
  tables.push({bits,offset,ids});
 }
 return {n,ds,xs,ys,tables,seen:new Int32Array(n),stamp:0};
}
function key(d,offset,bits){let k=0;for(let i=0;i<15;i++){const b=bits[i];k|=((d[offset+(b>>>5)]>>>(b&31))&1)<<i}return k}
function matches(q,ref,exhaustive=false){
 const {n,ds,xs,ys,tables,seen}=ref,out=[];
 for(const f of q){
  let best=86,second=92,b=-1;
  if(ref.stamp>=2147483646){seen.fill(0);ref.stamp=0}
  const stamp=++ref.stamp;
  function visit(i){
   if(seen[i]===stamp)return;
   seen[i]=stamp;
   let d=0,j=i*8;
   for(let k=0;k<8;k++){d+=pop(f.d[k]^ds[j+k]);if(d>second)return}
   const different=b<0||(xs[b]-xs[i])**2+(ys[b]-ys[i])**2>25;
   if(d<best){if(different)second=best;best=d;b=i}
   else if(d<second&&different)second=d;
  }
  if(exhaustive){for(let i=0;i<n;i++)visit(i)}
  else for(const {bits,offset,ids} of tables){
   const k=key(f.d,0,bits);
   for(let j=0;j<4;j++){
    const u=j?k^(1<<(j-1)):k;
    const end=offset[u+1];
    if(end-offset[u]>112)continue;
    for(let i=offset[u];i<end;i++)visit(ids[i])
   }
  }
  if(b>=0&&best<.88*second&&best<74)out.push({a:[xs[b],ys[b]],b:[f.x,f.y],d:best});
 }
 out.sort((a,b)=>a.d-b.d);
 const usedA=new Set(),usedB=new Set(),result=[];
 for(const p of out){
  const a=Math.round(p.a[0]*2)+8192*Math.round(p.a[1]*2),b=Math.round(p.b[0]/4)+1024*Math.round(p.b[1]/4);
  if(usedA.has(a)||usedB.has(b))continue;
  usedA.add(a);usedB.add(b);result.push(p);if(result.length===300)break;
 }
 return result
}
function extract(base,scales,limit=205){
 const all=[];
 for(const s of scales){
  if(Math.min(base.w,base.h)*s<66)continue;
  all.push(...level(s===1?base:resize(base,s),s,limit))
 }
 return all
}
// Find coherent motion before fitting a perspective transform. Unlike a
// four-point-only search, pairs work well even when most of the view is
// white paper. They never qualify a reading by themselves.
function estimate(m,w,h,tracking=false){
 const n=m.length,min=tracking?7:8;
 if(n<min)return null;
 let best=[],rs=2847;
 const rand=n=>{rs=(Math.imul(rs,1664525)+1013904223)>>>0;return (rs>>>8)%n};
 const src=p=>[p.a[0]/2828,p.a[1]/2000],dst=p=>[p.b[0]/w,p.b[1]/h];
 const fit=points=>T.homography(points.map(src),points.map(dst));
 function agree(H,limit){
  const inl=[];
  for(const p of m){
   const x=p.a[0]/2828,y=p.a[1]/2000,f=1/(1+H[6]*x+H[7]*y);
   const dx=(H[0]*x+H[1]*y+H[2])*w*f-p.b[0],dy=(H[3]*x+H[4]*y+H[5])*h*f-p.b[1];
   if(dx*dx+dy*dy<limit)inl.push(p)
  }
  return inl
 }
 if(tracking){
  const H=fit(m);
  if(H)best=agree(H,16)
 }else{
  let winner=[];
  const maxTrials=Math.min(1750,n*n);
  for(let trial=0;trial<maxTrials&&winner.length<32;trial++){
   const k=Math.min(n,18),i=trial<k*k?Math.floor(trial/k):rand(n),j=trial<k*k?trial%k:rand(n);
   if(i===j||trial<k*k&&i>j)continue;
   if(trial===k*k&&winner.length>=Math.min(24,n*.6))break;
   const p=m[i],q=m[j],x=q.a[0]-p.a[0],y=q.a[1]-p.a[1],u=q.b[0]-p.b[0],v=q.b[1]-p.b[1],a=x*x+y*y,b=u*u+v*v;
   if(a<6||b<784||b>484*a||b*64<a)continue;
   const c=(x*u+y*v)/a,s=(x*v-y*u)/a,tx=p.b[0]-c*p.a[0]+s*p.a[1],ty=p.b[1]-s*p.a[0]-c*p.a[1],group=[];
   for(const z of m){
    const dx=c*z.a[0]-s*z.a[1]+tx-z.b[0],dy=s*z.a[0]+c*z.a[1]+ty-z.b[1];
    if(dx*dx+dy*dy<121)group.push(z)
   }
   if(group.length>winner.length)winner=group;

  }
  if(winner.length>=6){
   const H=fit(winner);
   if(H)best=agree(H,49)
  }
 }
 if(best.length<(tracking?n*.77:Math.max(10,Math.min(22,n*.42)))){
  const iters=tracking?40:140;
  for(let i=0;i<iters;i++){
   const idx=new Set(),pool=Math.min(n,12+Math.floor(n*i/iters));
   while(idx.size<4)idx.add(rand(pool));
   const H=fit(Array.from(idx,k=>m[k]));
   if(!H)continue;
   const hits=agree(H,tracking?16:30);
   if(hits.length>best.length)best=hits;
   if(best.length>(tracking?n*.84:Math.min(24,n*.69)))break;
  }
 }
 if(best.length<min||tracking&&best.length<n*.52)return null;
 let H;
 for(let j=0;j<2;j++){
  H=fit(best);if(!H)return null;
  best=agree(H,tracking?16:32);
  if(best.length<min)return null;
 }
 const span=(key,i)=>Math.max(...best.map(z=>z[key][i]))-Math.min(...best.map(z=>z[key][i]));
 if(span('b',0)<w*.12||span('b',1)<h*.12||span('a',0)<8||span('a',1)<8)return null;
 // Reject near-collinear points and unstable extrapolation, especially
 // repeated letters and window frames in otherwise featureless views.
 let x=0,y=0,xx=0,xy=0,yy=0;
 for(const p of best){const u=p.b[0]/w,v=p.b[1]/h;x+=u;y+=v;xx+=u*u;xy+=u*v;yy+=v*v}
 const l=best.length;
 xx-=x*x/l;xy-=x*y/l;yy-=y*y/l;
 if(xx*yy-xy*xy<.000004*l*l)return null;
 const inv=T.homography(best.map(dst),best.map(src));
 if(!inv)return null;
 const toScreen=p=>{let q=T.project(H,[p[0]/2828,p[1]/2000]);return q&&[q[0]*w,q[1]*h]};
 const toMap=p=>{let q=T.project(inv,[p[0]/w,p[1]/h]);return q&&[q[0]*2828,q[1]*2000]};
 const a=toMap([w*.5,h*.5]),b=toMap([w*.6,h*.5]),c=toMap([w*.5,h*.6]);
 if(!a||!b||!c||!a.every(Number.isFinite)||a[0]<-300||a[0]>3128||a[1]<-300||a[1]>2300)return null;
 const dx=(b[0]-a[0])/(.1*w),dy=(b[1]-a[1])/(.1*w),ex=(c[0]-a[0])/(.1*h),ey=(c[1]-a[1])/(.1*h);
 const sx=Math.hypot(dx,dy),sy=Math.hypot(ex,ey),area=dx*ey-dy*ex;
 if(sx<.045||sy<.045||sx>8||sy>8||sx/sy>2||sy/sx>2||area<.69*sx*sy)return null;
 const center=toScreen(a);
 if(!center||Math.hypot(center[0]-w/2,center[1]-h/2)>9)return null;
 return {toScreen,toMap,H,inv,inliers:l,points:best,source:'illustration'};
}
function solve(q,ref,w,h,exhaustive=false){
 return estimate(matches(q,ref,exhaustive),w,h)
}
function register(im,ref,exhaustive=false,zoom=false){
 if(Array.isArray(ref)||ref.packed)ref=indexReference(ref);
 const q=extract(gray(im),zoom?[.8,.64,.512,.41,.328,.262,.21,.168]:[1,.8,.64,.512,.41,.328,.262,.21],exhaustive?450:210);
 return solve(q,ref,im.width,im.height,exhaustive)
}
root.NaturalTracker={features,register,indexReference,gray,extract,solve,estimate};if(typeof module!=='undefined')module.exports=root.NaturalTracker;
})(typeof window!=='undefined'?window:globalThis);
