const assert=require('node:assert/strict'),{withBrowser}=require('./staged-browser-fixture-v6673.cjs');
withBrowser(async page=>{
 const ev=(f,...args)=>page.evaluate(f,...args),key='Sosyal Bilgiler|0';
 await ev(()=>{state.done['Sosyal Bilgiler|0']='2026-12-23';state.points=7176;state.stagedResultsV6673={'Sosyal Bilgiler|0|2':{score:90},'Sosyal Bilgiler|0|3':{score:90}};persist();openCourse('Sosyal Bilgiler')});
 async function extra(){
  await ev(()=>{openCourse('Sosyal Bilgiler');document.querySelector('.stage-extra-v6673').click()});
  assert.equal(await ev(()=>session.kind),'extra');
  assert.equal(await ev(()=>session.qs.length),10);
  assert.equal(await ev(()=>session.qs.some((q,i)=>session.qs.slice(0,i).some(x=>__DURU_STAGED_V6673__.similar(x,q)))),false);
  for(let i=0;i<10;i++)await ev(()=>{const q=session.qs[session.idx];choose(q.options.indexOf(q.answer));nextQuestion()});
  await ev(()=>perfSubmitV6657());await ev(()=>finishSession());
 }
 for(let i=0;i<3;i++){await extra();assert.equal(await ev(()=>__DURU_STAGED_V6673__.extraAllowance('Sosyal Bilgiler',0).remaining),2-i)}
 await page.reload({waitUntil:'domcontentloaded'});await page.waitForFunction(()=>!!window.__DURU_STAGED_V6673__);
 assert.equal(await ev(()=>__DURU_STAGED_V6673__.extraAllowance('Sosyal Bilgiler',0).remaining),0);
 assert.equal(await ev(()=>{openCourse('Sosyal Bilgiler');return document.querySelector('.stage-extra-v6673').disabled}),true);
 await ev(()=>{const c='Sosyal Bilgiler',t=0;state.materials[c+'|'+t]=[{id:'fixture-new',name:'QA new source',approvedQuestionsV6640:[{id:'fixture-1',c,t,prompt:'Bir sınıf temsilcisi kararı herkese açıkça duyuracaksa önce ne yapmalıdır?',options:['Oylama sonucunu kontrol etmek','Sonucu gizlemek','Rastgele karar vermek','Sadece arkadaşına söylemek'],answer:'Oylama sonucunu kontrol etmek',difficulty:'orta'}]}];persist()});
 assert.equal(await ev(()=>__DURU_STAGED_V6673__.extraAllowance('Sosyal Bilgiler',0).remaining),1);
 await extra();
 assert(await ev(()=>Object.values(state.sourceCoverageV6673).some(x=>x.source.endsWith('fixture-new')&&x.mode==='extra')));
 assert.equal(await ev(()=>__DURU_STAGED_V6673__.extraAllowance('Sosyal Bilgiler',0).remaining),0);
 assert(await ev(()=>state.points>=7176&&done('Sosyal Bilgiler',0)));
 console.log('PASS: real-browser 3 extra runs, reload persists, new source reopens, covered, old progress/points retained');
}).catch(e=>{console.error(e);process.exitCode=1});
