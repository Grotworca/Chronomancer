const assert=require('node:assert/strict'),G=require('./engine'),C=require('./case');
for(let count=1;count<=4;count++){
 let s=C.initial(count),log=[];
 for(const a in C.skills)assert.equal(C.roles[count].filter((_,i)=>C.can(s,i,a)).length,1,a);
 function go(a,t='',e={}){
  const p=C.owner(s,a);
  if(count>1&&C.skills[a])assert.equal(C.apply(s,(p+1)%count,a,t,e).result.ok,false);
  if((G.spells[a]?.[2]||0)>s.pools[p]||a==='rune'&&s.pools[p]<2){
   s=C.apply(s,p,'rest','',{ritualWon:true}).state;log.push([p,'rest','',{ritualWon:true}])
  }
  const o=C.apply(s,p,a,t,e);assert(o.result.ok,a+t+o.result.text);s=o.state;log.push([p,a,t,e]);
 }
 const link=(x,y)=>go('connect','',{numbers:[x,y]}),draw=pattern=>go('draw','',{pattern,edges:G.patternEdges(G.drawingPatterns[pattern])}),seq={sequence:['ᚾ','ᛟ','ᛞ']};
 assert(!C.apply(s,C.owner(s,'rune'),'rune','13',seq).result.ok);
 go('time','15');go('identify','11');go('vision','01');go('decode','20');draw('seal');go('learnRune','',seq);
 go('inspect','02');go('inspect','03');go('truth','02');go('truth','19');draw('sun');
 go('arEcho','',{echo:'a'});go('bond','13');go('bond','04');link('04','13');go('identify','13');
 go('identify','04');go('identify','16');go('take','16');go('take','11');go('workshop','',{items:['empty','crystal']});link('16','04');
 go('time','06');go('time','21');go('time','14');go('time','18');go('timeline','',{order:['06','21','15','02']});link('14','18');link('06','21');go('time','04');
 go('echo','07');go('vision','17');go('inspect','24');link('07','24');go('take','08');go('take','10');go('workshop','',{items:['water','crystal']});go('workshop','',{items:['herbs','crystal']});
 go('brew','',{recipe:'antidote',items:['water','herbs'],virtual:['essence'],temp:'low',stir:'right',power:2});
 go('use','02',{item:'antidote'});go('inspect','02');go('truth','02');go('echo','02');link('01','15');
 go('rune','13',seq);go('bond','13');link('02','13');
 assert(C.tracks(s).every(x=>!x.left));for(let i=0;i<count;i++){
 const e={answers:{origin:'02',bell:'04',culprit:'15',maker:'24'}};s=C.apply(s,i,'report','',e).state;log.push([i,'report','',e]);assert.equal(!!s.ending,i===count-1)}
 console.log(count,s.turn,s.pools);
 if(process.env.LOG)require('fs').writeFileSync('../route'+count+'.json',JSON.stringify(log))
}
