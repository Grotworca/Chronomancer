'use strict';
const fs=require('node:fs'),vm=require('node:vm'),A=require('node:assert/strict');
const run=n=>vm.runInThisContext(fs.readFileSync(__dirname+'/'+n+'.js','utf8'),{filename:n+'.js'});
for (const n of ['ar-data','ar-tracker','cards','engine','vision','stories','dialogues','case'])run(n);
let overlay,worker,frequencies=0,stamp=1000,rafid=0,permission='yes',media,resume,tries=0,qrCode='CD1.aaaa',logs=[];
const frames=new Map(),plain=()=>{},wait=()=>new Promise(r=>setImmediate(r));
function signal(){
 let handlers={};
 return {addEventListener(key,fn){(handlers[key]??=new Set()).add(fn)},removeEventListener(key,fn){handlers[key]?.delete(fn)},emit(key){for (const f of [...(handlers[key]||[])])f?.({type:key,currentTarget:this})}};
}
function element(){
 const children={},context=new Proxy({getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(4*w*h)})},{get:(target,k)=>target[k]||(()=>({addColorStop:plain}))});
 return Object.assign(signal(),{
 querySelector(id){return children[id]??=element()},querySelectorAll(){return[]},classList:{add:plain,remove:plain,toggle:plain},
 setAttribute:plain,scrollTop:0,getContext:()=>context,play:async function(){A(this.srcObject.active,'live source before play');A(this.muted&&this.playsInline);},remove:plain,
 hidden:false,textContent:'',videoWidth:640,videoHeight:480,width:640,height:480,readyState:2,clientWidth:320,clientHeight:480,style:{}});
}
function mkStream(){
 const track=Object.assign(signal(),{
  enabled:true,stopCalls:0,readyState:'live',stop(){++this.stopCalls;this.readyState='ended'},expire(){this.readyState='ended';this.emit('ended')},
  getCapabilities(){return {focusMode:['continuous']}},applyConstraints:async c=>A.equal(c.advanced[0].focusMode,'continuous')
 });
 return Object.assign(signal(),{get active(){return track.readyState==='live'},track,getTracks:()=>[track],getVideoTracks:()=>[track]});
}
const getUserMedia=async constraints=>{
 ++tries;A.equal(constraints.audio,false);A.equal(constraints.video.facingMode.ideal,'environment');
 if(permission==='no')throw Object.assign(Error('no'),{name:'NotAllowedError'});
 if(permission==='pending')await new Promise(r=>resume=r);
 return media=mkStream();
};
class FakeWorker {
 constructor(){worker=this;queueMicrotask(()=>this.onmessage?.({data:{type:'ready'}}))}
 postMessage(m){if(m.type==='frame'){this.frame=m;++frequencies}}terminate(){}
}
Object.assign(global,signal(),{
 Room:{notify:msg=>logs.push(msg)},window:global,Image:class {},devicePixelRatio:1,
 document:Object.assign(signal(),{hidden:false,body:Object.assign(element(),{appendChild(el){overlay=el}}),createElement:()=>element()}),
 jsQR:()=>qrCode?{data:qrCode}:null,ResizeObserver:class{observe(){}disconnect(){}},Worker:FakeWorker,
 requestAnimationFrame:cb=>{frames.set(++rafid,cb);return rafid},cancelAnimationFrame:id=>frames.delete(id),
 performance:{now:()=>stamp},
});
Object.defineProperty(global,'navigator',{value:{mediaDevices:{getUserMedia}}});
run('camera');run('link');run('ar');
let state=Case.initial(1,'01');
const cb={getState:()=>state,perform:(a,t,e)=>{const out=Case.apply(state,0,a,t,e);A(out.result.ok);state=out.state;return out.result}};
const opt={mode:'spell',action:'eye',label:'Rozpoznanie'};
const E=k=>overlay.querySelector('#ar-'+k),open=async()=>{ARMode.open(cb,opt);await wait()};
function visible(shown){document.hidden=!shown;document.emit('visibilitychange')}
function frame(){
 A.equal(frames.size,1,'one RAF');
 const [id,render]=[...frames][0];frames.delete(id);
 const prev=frequencies;stamp+=80;render(stamp);
 A(!E('status').textContent.startsWith('Błąd'),E('status').textContent);
 A.equal(frequencies,prev+1,'worker received image');
 A(E('startbox').hidden&&E('video').srcObject===media);
 A.equal(media.track.enabled,true);
}
async function tests(){
 const v=element(),read=[];
 await Link.scan(v,t=>read.push(t));
 A.deepEqual(read,['CD1.aaaa']);A.equal(v.srcObject,null);A.equal(tries,1);A.equal(media.track.enabled,false);
 const original=media;
 for(let i=0;i<16;i++){
  await open();frame();A.equal(media,original);ARMode.close();A.equal(frames.size,0);
  A.equal(media.track.enabled,false);A.equal(media.track.stopCalls,0);A.equal(E('video').srcObject,null);
 }
 console.log('QR + 16 AR opens = '+tries+' camera request, capture muted between scans');
 await open();frame();visible(false);A(!ARMode.isOpen());A(!media.track.enabled);visible(true);A(!media.track.enabled);
 await open();frame();A.equal(tries,1);ARMode.close();
 qrCode=null;
 await Link.scan(v,t=>read.push(t));A.equal(v.srcObject,media);visible(false);A(!media.track.enabled);visible(true);A(media.track.enabled);Link.stop();A(!media.track.enabled);
 const lease=await CameraSession.acquire(),lease2=await CameraSession.acquire();A.equal(lease.media,lease2.media);
 lease.release();A(media.track.enabled);lease2.release();A(!media.track.enabled);
 A.equal(tries,1);console.log('AR tab switch, QR pause/resume, two concurrent clients OK');
 await open();frame();
 media.track.expire();A(!CameraSession.connected());A(!E('startbox').hidden);A(!E('start').disabled);A(E('error').textContent.includes('ponownie'));A.equal(frames.size,0);
 await E('start').onclick();await wait();frame();A.equal(tries,2);
 global.emit('pagehide');A(!CameraSession.connected());A(!ARMode.isOpen());A.equal(media.track.stopCalls,1);
 console.log('Expired AR track, retry, pagehide release OK');
 permission='no';await open();A.equal(tries,3);A(!CameraSession.connected());A(!E('start').disabled);A(E('error').textContent.includes('ustawieniach'));
 permission='yes';await E('start').onclick();await wait();frame();A.equal(tries,4);ARMode.close();
 media.track.expire();A(!CameraSession.connected());await open();frame();A.equal(tries,5);ARMode.close();
 console.log('Denied access and retry, lost idle track OK');
 await Link.scan(v,t=>read.push(t));A(media.track.enabled);media.track.expire();A.equal(v.srcObject,null);A(logs.at(-1).includes('Aparat'));
 await Link.scan(v,t=>read.push(t));A.equal(tries,6);Link.stop();CameraSession.end();A.equal(media.track.stopCalls,1);
 console.log('QR lost stream and reacquisition OK');
 permission='pending';const waiting=Link.scan(v,t=>read.push(t));Link.stop();await open();A.equal(tries,7);resume();await waiting;await wait();frame();A.equal(tries,7);
 ARMode.close();CameraSession.end();A.equal(media.track.stopCalls,1);
 await open();A.equal(tries,8);ARMode.close();await open();A.equal(tries,8);resume();await wait();frame();
 ARMode.close();CameraSession.end();
 await open();A.equal(tries,9);global.emit('pagehide');resume();await wait();A.equal(media.track.stopCalls,1);A(!CameraSession.connected());
 console.log('Late grant after cancelled scan, second reader and abandoned page OK');
 permission='yes';await open();frame();const H=[1,0,0,0,1,0,0,0,1],id='27';
 worker.onmessage({data:{...worker.frame,markers:[],pose:{source:'illustration',target:id,H,inv:H,aimed:true,at:ARData.targets[id]}}});
 E('canvas').emit('pointerdown');E('canvas').emit('click');await wait();
 A.equal(state.evidence.at(-1),'merchant');A(!E('result').hidden);A.equal(typeof E('next').onclick,'function');
 visible(false);A(!media.track.enabled);A(ARMode.isOpen());visible(true);A(media.track.enabled);
 media.track.expire();A(ARMode.isOpen());A(!E('result').hidden);A(!CameraSession.connected());E('next').onclick();A(!ARMode.isOpen());
 console.log('Previous AR result survives tab switch, loss of access and close');
 state=Case.initial(1,'01');await open();frame();ARMode.close();A(CameraSession.connected());
 await Link.scan(v,t=>read.push(t));A.equal(v.srcObject,media);global.emit('pagehide');A(!CameraSession.connected());A.equal(media.track.stopCalls,1);
 A.equal(v.srcObject,null,'QR reader is detached on pagehide');
 Link.stop();
}
tests().then(()=>process.exit(0)).catch(e=>{console.error(e);process.exit(1)});
