// Real app browser test with clean isolated profiles; never uses live learner data.
const assert=require('node:assert/strict'),{withBrowser}=require('./staged-browser-fixture-v6673.cjs');
async function scenario(firstCorrect,reviewAll){
 await withBrowser(async page=>{
  const ev=(f,...args)=>page.evaluate(f,...args);
  const c='Sosyal Bilgiler',t=0;
  await ev(({c,t})=>{openCourse(c);__DURU_STAGED_V6673__.start(c,t,1)},{c,t});
  async function answer(correct,review=false){
   for(let i=0;i<10;i++)await ev(({i,correct})=>{const q=session.qs[session.idx],j=q.options.indexOf(q.answer);choose(i<correct?j:(j+1)%4);nextQuestion()},{i,correct});
   if(review)for(let i=correct;i<10;i++)await ev(i=>{perfReviewQuestionV6657(i);const q=session.qs[i];choose(q.options.indexOf(q.answer));perfReviewListV6657()},i);
   await ev(()=>perfSubmitV6657());
   if(await ev(()=>session.pending.length)>0){await ev(()=>repairQuestion());while(await ev(()=>session.pending.length)>0)await ev(()=>repairChoose(session.pending[0].options.indexOf(session.pending[0].answer)))}
   else await ev(()=>finishSession());
  }
  await answer(firstCorrect,reviewAll);
  const first=await ev(({c,t})=>__DURU_STAGED_V6673__.result(c,t,1).score,{c,t});
  assert.equal(first,firstCorrect*10);
  await ev(({c,t})=>{openCourse(c);__DURU_STAGED_V6673__.start(c,t,2)},{c,t});
  const second=await ev(()=>({plan:__DURU_STAGED_LAST_PLAN__,actual:session.qs.map(q=>q.difficulty||'etiketsiz')}));
  assert.deepEqual(second.plan.quota,firstCorrect===4?[4,5,1]:[1,4,5]);
  await answer(9,false);
  assert.equal(await ev(({c,t})=>__DURU_STAGED_V6673__.result(c,t,2).score,{c,t}),90);
  await ev(({c,t})=>{openCourse(c);__DURU_STAGED_V6673__.start(c,t,3)},{c,t});
  const third=await ev(()=>({plan:__DURU_STAGED_LAST_PLAN__,actual:session.qs.map(q=>q.difficulty||'etiketsiz')}));
  assert.deepEqual(third.plan.quota,[0,3,7]);
  console.log(JSON.stringify({first,reviewAll,second,third}));
 });
}
(async()=>{await scenario(4,true);await scenario(9,false);console.log('PASS: initial-score-based adaptation, review/repair does not inflate first attempt, high score target raised');})().catch(e=>{console.error(e);process.exitCode=1});
