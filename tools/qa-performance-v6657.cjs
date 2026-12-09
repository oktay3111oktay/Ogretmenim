const {chromium}=require('playwright');const assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({headless:true});try{
const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});const errs=[];page.on('pageerror',e=>errs.push(e.message));page.on('dialog',d=>d.accept());
await page.addInitScript(()=>{window.__DURU_SYNC_TEST_MODE__=true;localStorage.setItem('duru_teacher_reset_v6_5',JSON.stringify({points:321,badges:[],collection:{},materials:{},migrations:{mathOfficialV67:true}}));});
await page.goto(process.env.QA_URL||'http://localhost:8765',{waitUntil:'domcontentloaded',timeout:120000});
await page.waitForFunction(()=>!!window.__DURU_PERF_V6657__);
const out=await page.evaluate(()=>{const api=window.__DURU_PERF_V6657__;const c='Türkçe',t=0;course=c;topic=t;const qs=Array.from({length:10},(_,i)=>({id:'perf-qa-'+i,c,t,prompt:'Deneme sorusu '+i,options:['A','B','C','D'],answer:'A'}));startSession(qs,'school',[c+'|'+t]);const before=state.points;for(let i=0;i<10;i++){const q=session.qs[session.idx];choose(q.options.indexOf(i<7?q.answer:q.options.find(x=>x!==q.answer)));nextQuestion()}const p=session._performanceV6657;return {before,after:state.points,phase:p.phase,first:p.questions.filter(x=>x.first===x.answer).length,review:!!document.querySelector('.pf-review'),net:[api.net(18,20),api.net(17,20),api.net(0,20)],cached:JSON.parse(localStorage.getItem('duru_teacher_active_test_v617')).session._performanceV6657.phase}});
assert.equal(out.before,321);assert.equal(out.after,321);assert.equal(out.phase,'review');assert.equal(out.first,7);assert.equal(out.review,true);assert.equal(out.cached,'review');assert.deepEqual(out.net,[18,14,0]);
await page.evaluate(()=>{perfReviewQuestionV6657(7);choose(session.qs[7].options.indexOf(session.qs[7].answer));perfReviewListV6657();});
await page.evaluate(()=>perfSubmitV6657());
const end=await page.evaluate(()=>{const p=session._performanceV6657;return {phase:p.phase,net:p.net,score:session.initial,points:state.points,rows:Object.keys(state.performanceV6657||{}).length,first:p.questions.filter(q=>q.first===q.answer).length,final:p.questions.filter(q=>q.final===q.answer).length}});
assert.deepEqual(end,{phase:'final',net:6,score:8,points:333,rows:1,first:7,final:8});
await page.evaluate(()=>{repairQuestion();for(let i=0;i<2;i++){const q=session.pending[0];repairChoose(q.options.indexOf(q.answer))}home();openPerformanceV6657('all')});
assert.equal(await page.evaluate(()=>state.points),333);assert.equal(await page.evaluate(()=>Object.values(state.performanceV6657)[0].completedAt!=null),true);
assert.equal(await page.evaluate(()=>document.body.innerText.includes('Paragraf performansı')&&document.body.innerText.includes('Zaman yönetimi')),true);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),true);assert.deepEqual(errs,[]);console.log('PASS performance: review, net, final answer, repair, persistence, mobile panel');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
