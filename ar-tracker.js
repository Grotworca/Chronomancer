/* Self-contained planar fiducial tracker. No external service or camera uploads. */
(function(root){'use strict';
function solve(A,b){const n=b.length;A=A.map((r,i)=>[...r,b[i]]);for(let i=0;i<n;i++){let p=i;for(let j=i+1;j<n;j++)if(Math.abs(A[j][i])>Math.abs(A[p][i]))p=j;if(Math.abs(A[p][i])<1e-10)return null;[A[i],A[p]]=[A[p],A[i]];let d=A[i][i];for(let k=i;k<=n;k++)A[i][k]/=d;for(let j=0;j<n;j++)if(j!==i){d=A[j][i];for(let k=i;k<=n;k++)A[j][k]-=d*A[i][k];}}return A.map(r=>r[n]);}
function fit(src,dst){const a=[],b=[];for(let i=0;i<src.length;i++){const[x,y]=src[i],[u,v]=dst[i];a.push([x,y,1,0,0,0,-u*x,-u*y],[0,0,0,x,y,1,-v*x,-v*y]);b.push(u,v);}const m=Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>a.reduce((s,r)=>s+r[i]*r[j],0))),v=Array.from({length:8},(_,i)=>a.reduce((s,r,j)=>s+r[i]*b[j],0));return solve(m,v);}
// Center and normalize each local crop before fitting the plane.
function normal(a){
 let sx=0,sy=0;for(let i=0;i<a.length;i++){sx+=a[i][0];sy+=a[i][1]}
 const x=sx/a.length,y=sy/a.length;
 let v=0;for(let i=0;i<a.length;i++)v+=(a[i][0]-x)**2+(a[i][1]-y)**2;
 const s=Math.sqrt(v/(2*a.length))||1;
 return {x,y,s,a:a.map(([u,v])=>[(u-x)/s,(v-y)/s])};
}
function homography(src,dst){
 const a=normal(src),b=normal(dst),H=fit(a.a,b.a);
 if(!H)return null;
 const z=a.s-H[6]*a.x-H[7]*a.y;
 if(Math.abs(z)<1e-14)return null;
 const q=H[6]/z,r=H[7]/z;
 const s=b.s/z;
 return [
 H[0]*s+b.x*q,H[1]*s+b.x*r,s*(H[2]*a.s-H[0]*a.x-H[1]*a.y)+b.x,
 H[3]*s+b.y*q,H[4]*s+b.y*r,s*(H[5]*a.s-H[3]*a.x-H[4]*a.y)+b.y,
 q,r];
};

function project(H,p){if(!H)return null;const[x,y]=p,z=H[6]*x+H[7]*y+1;if(Math.abs(z)<1e-8)return null;return[(H[0]*x+H[1]*y+H[2])/z,(H[3]*x+H[4]*y+H[5])/z];}
const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
function hull(points){points.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let lo=[],hi=[];for(const p of points){while(lo.length>1&&cross(lo.at(-2),lo.at(-1),p)<=0)lo.pop();lo.push(p);}for(let i=points.length-1;i>=0;i--){const p=points[i];while(hi.length>1&&cross(hi.at(-2),hi.at(-1),p)<=0)hi.pop();hi.push(p);}return lo.slice(0,-1).concat(hi.slice(0,-1));}
function quad(points){const h=hull(points);if(h.length<4)return null;while(h.length>4){let idx=0,min=Infinity;for(let i=0;i<h.length;i++){const v=Math.abs(cross(h[(i+h.length-1)%h.length],h[i],h[(i+1)%h.length]));if(v<min){min=v;idx=i;}}h.splice(idx,1);}const lengths=h.map((p,i)=>Math.hypot(p[0]-h[(i+1)%4][0],p[1]-h[(i+1)%4][1]));if(Math.min(...lengths)<13||Math.max(...lengths)/Math.min(...lengths)>3.2)return null;return h;}
function rotate(s){let t='';for(let y=0;y<6;y++)for(let x=0;x<6;x++)t+=s[(5-x)*6+y];return t;}
function match(bits,patterns){let best=null,dist=100,second=100;for(let r=0;r<4;r++){for(const[id,code]of Object.entries(patterns)){let d=0;for(let i=0;i<36;i++)d+=bits[i]!==code[i];if(d<dist){second=dist;dist=d;best={id:+id,rotation:r};}else if(d<second)second=d;}bits=rotate(bits);}return dist<=1&&second>dist?{...best,distance:dist}:null;}
function threshold(gray){const hist=new Int32Array(256);let sum=0;for(const x of gray){hist[x]++;sum+=x;}let n=0,s=0,score=-1,cut=128;for(let t=0;t<255;t++){n+=hist[t];s+=t*hist[t];if(!n||n===gray.length)continue;const v=n*(gray.length-n)*(s/n-(sum-s)/(gray.length-n))**2;if(v>score){score=v;cut=t;}}return Math.min(205,Math.max(45,cut+8));}
function detect(image,patterns,adaptive=false){const {width:w,height:h,data}=image,N=w*h,gray=new Uint8Array(N),bw=new Uint8Array(N),queue=new Int32Array(N);for(let i=0;i<N;i++)gray[i]=(data[i*4]*77+data[i*4+1]*150+data[i*4+2]*29)>>8;const cut=threshold(gray);if(adaptive){const stride=w+1,integral=new Uint32Array(stride*(h+1));for(let y=0;y<h;y++){let sum=0;for(let x=0;x<w;x++){sum+=gray[y*w+x];integral[(y+1)*stride+x+1]=integral[y*stride+x+1]+sum;}}const r=Math.max(10,Math.round(w/70));for(let y=0;y<h;y++)for(let x=0;x<w;x++){const x0=Math.max(0,x-r),x1=Math.min(w,x+r+1),y0=Math.max(0,y-r),y1=Math.min(h,y+r+1);const mean=(integral[y1*stride+x1]-integral[y1*stride+x0]-integral[y0*stride+x1]+integral[y0*stride+x0])/((x1-x0)*(y1-y0));bw[y*w+x]=gray[y*w+x]<mean-12?1:0;}}else for(let i=0;i<N;i++)bw[i]=gray[i]<cut?1:0;
const found=[];for(let k=0;k<N;k++){if(bw[k]!==1)continue;let head=0,tail=1;queue[0]=k;bw[k]=2;let minx=w,maxx=0,miny=h,maxy=0;const points=[];while(head<tail){const q=queue[head++],x=q%w,y=(q/w)|0;minx=Math.min(minx,x);maxx=Math.max(maxx,x);miny=Math.min(miny,y);maxy=Math.max(maxy,y);let edge=false;for(const n of [x>0?q-1:-1,x<w-1?q+1:-1,y>0?q-w:-1,y<h-1?q+w:-1]){if(n<0||bw[n]===0)edge=true;else if(bw[n]===1){bw[n]=2;queue[tail++]=n;}}if(edge)points.push([x,y]);}
const W=maxx-minx,H=maxy-miny;if(W<16||H<16||W>w*.45||H>h*.55||W/H>3||H/W>3||tail<W*H*.15)continue;const corners=quad(points);if(!corners)continue;const T=homography([[0,0],[1,0],[1,1],[0,1]],corners);if(!T)continue;const vals=[];for(let y=0;y<6;y++)for(let x=0;x<6;x++){let v=0;for(const dy of [-.16,0,.16])for(const dx of [-.16,0,.16]){const pt=project(T,[(x+.5+dx)/6,(y+.5+dy)/6]);const xx=Math.min(w-1,Math.max(0,Math.round(pt[0]))),yy=Math.min(h-1,Math.max(0,Math.round(pt[1])));v+=gray[yy*w+xx];}vals.push(v/9);}const lo=Math.min(...vals),hi=Math.max(...vals);if(hi-lo<48)continue;let border=0;const bits=vals.map((v,i)=>{const b=v>(lo+hi)/2?'1':'0';if((i<6||i>=30||i%6===0||i%6===5)&&b==='1')border++;return b;}).join('');if(border>1)continue;const m=match(bits,patterns);if(m&&!found.some(f=>f.id===m.id)){const center=project(T,[.5,.5]);found.push({...m,corners,center});}}
return found;}
function calibrate(markers,data,w,h){const anchors=markers.filter(m=>Object.hasOwn(data.anchors,m.id));if(anchors.length!==4)return null;const src=anchors.map(m=>data.anchors[m.id].map((x,i)=>x/[data.width,data.height][i])),dst=anchors.map(m=>[m.center[0]/w,m.center[1]/h]);const forward=homography(src,dst),inverse=homography(dst,src);if(!forward||!inverse)return null;const points=[[0,0],[1,0],[1,1],[0,1]].map(p=>project(forward,p));if(points.some(p=>!p||!p.every(Number.isFinite)))return null;const area=Math.abs(points.reduce((sum,p,i)=>sum+p[0]*points[(i+1)%4][1]-p[1]*points[(i+1)%4][0],0))/2;if(area<.09||area>1.8)return null;return{toScreen:p=>{const q=project(forward,[p[0]/data.width,p[1]/data.height]);return q&&[q[0]*w,q[1]*h]},toMap:p=>{const q=project(inverse,[p[0]/w,p[1]/h]);return q&&[q[0]*data.width,q[1]*data.height]}};}
function nearest(p,points,r){if(!p)return null;let id=null,best=r;for(const[k,v]of Object.entries(points)){const d=Math.hypot(p[0]-v[0],p[1]-v[1]);if(d<best){best=d;id=k;}}return id;}
root.ARTracker={detect,calibrate,nearest,homography,project,match};if(typeof module!=='undefined')module.exports=root.ARTracker;
})(typeof window!=='undefined'?window:globalThis);
