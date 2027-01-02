// Real mobile-viewport browser smoke test; no live data or network sync.
const assert=require('node:assert/strict');
const {withBrowser}=require('./staged-browser-fixture-v6673.cjs');
withBrowser(async page=>{
 const ev=(f,...args)=>page.evaluate(f,...args);
 const subjects=await ev(()=>Object.keys(topics));
 for(const c of subjects){
  const result=await ev(c=>{openCourse(c);return {shown:document.querySelectorAll('.stage-v6673').length,topics:topics[c].length}},c);
  assert.equal(result.shown,result.topics,c);
 }
 console.log('PASS: mobile topic buttons, all eight subjects');
 const c='Sosyal Bilgiler';
 await ev(c=>openCourse(c),c);
 let seen=new Set();
 for(let n=1;n<=3;n++){
  await ev(n=>document.querySelector('.stage-v6673').querySelectorAll('button')[n-1].click(),n);
  const info=await ev(()=>({n:session.qs[0]._topicStageV6673,rows:session.qs.map(q=>({id:__DURU_STAGED_V6673__.fingerprint(q),answer:q.options.indexOf(q.answer)}))}));
  assert.equal(info.n,n);assert.equal(info.rows.length,10);
  for(const r of info.rows){assert(!seen.has(r.id));seen.add(r.id)}
  const counts=[0,0,0,0];for(const r of info.rows)counts[r.answer]++;
  assert(Math.max(...counts)-Math.min(...counts)<=1,'answer position balance');
  for(let i=0;i<10;i++)await ev(i=>{const q=session.qs[session.idx],j=q.options.indexOf(q.answer);choose(i===0&&session.qs[0]._topicStageV6673===1?(j+1)%4:j);nextQuestion()},i);
  await ev(()=>perfSubmitV6657());
  if(n===1){
   assert.equal(await ev(()=>__DURU_STAGED_V6673__.stageOpen('Sosyal Bilgiler',0,2)),false);
   await ev(()=>repairQuestion());
   while(await ev(()=>session.pending.length)){await ev(()=>repairChoose(session.pending[0].options.indexOf(session.pending[0].answer)))}
  }else await ev(()=>finishSession());
  const progress=await ev(n=>({score:__DURU_STAGED_V6673__.result('Sosyal Bilgiler',0,n)?.score,done:done('Sosyal Bilgiler',0),next:topicAccessibleV651('Sosyal Bilgiler',1),points:state.points}),n);
  assert.equal(progress.score,n===1?90:100);assert.equal(progress.done,n===3);assert.equal(progress.next,n===3);
  if(n===3)assert.equal(progress.points,29,'separate rewards for all stages');
  await ev(c=>openCourse(c),c);
 }
 console.log('PASS: 30 distinct prompts, repair gate, first score, optional extra and stage rewards');
 // Test a late-approved source without any private student files.
 await ev(()=>{const c='Sosyal Bilgiler',t=0;state.materials[c+'|'+t]=[{id:'qa-fixture-only',name:'QA sample',approvedQuestionsV6640:[{id:'qa-fixture-question',c,t,prompt:'Bir okul kulübünde görev paylaşımı yapılırken aşağıdakilerden hangisi üyelerin sorumluluğuna örnektir?',options:['Verilen görevi zamanında yapmak','Tüm üyeler adına izinsiz karar almak','Ortak kararları yok saymak','Görev üstlenmemek'],answer:'Verilen görevi zamanında yapmak',difficulty:'orta'}]}];persist()});
 for(const mode of ['extra','gtt','gds']){
  const start=await ev(mode=>{
   if(mode==='extra'){openCourse('Sosyal Bilgiler');document.querySelector('.stage-extra-v6673').click()}
   else if(mode==='gtt'){openCourse('Sosyal Bilgiler');socialStartGTT()}
   else{globalGTTScreen();for(const k of Object.keys(window.__teacherGTTSelection||{}))window.__teacherGTTSelection[k]=k==='Sosyal Bilgiler|0';startGlobalGTTSelected()}
   return {source:session?.qs?.some(q=>q._source6673),n:session?.qs?.length};
  },mode);
  assert(start.source,'approved source in '+mode);
  for(let i=0;i<start.n;i++)await ev(()=>{const q=session.qs[session.idx];choose(q.options.indexOf(q.answer));nextQuestion()});
  await ev(()=>perfSubmitV6657());await ev(()=>finishSession());
  assert(await ev(mode=>Object.values(state.sourceCoverageV6673).some(x=>x.mode===mode&&x.source.endsWith('qa-fixture-only')),mode));
 }
 console.log('PASS: newly approved source enters extra, GTT, GDS and records distinct coverage');
 await ev(()=>{state.done['Sosyal Bilgiler|1']='2026-12-20';state.history['Sosyal Bilgiler|1']=[{score:93,date:'2026-12-20'}];persist()});
 assert(await ev(()=>done('Sosyal Bilgiler',1)&&__DURU_STAGED_V6673__.stageOpen('Sosyal Bilgiler',1,2)));
 console.log('PASS: historic completion preserved');
}).catch(e=>{console.error(e);process.exitCode=1});
