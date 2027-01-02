// Real browser: fixture-only source ingestion, paused stage, school sequence.
const {withBrowser}=require('./staged-browser-fixture-v6673.cjs');
withBrowser(async page=>{
const assert=require('node:assert/strict');const ev=(fn,...args)=>page.evaluate(fn,...args);
await ev(()=>{const c='Türkçe',t=0;const examples=[
['Kalemler, defterler ve kitaplar masadaydı.','Virgül eş görevli sözcükleri ayırmış.'],
['Saat 14.30’da ders başlayacak.','Nokta saat ve dakika arasında kullanılmış.'],
['Annem, “Ödevini bitirdin mi?” diye sordu.','Virgül aktarma cümlesinden önce kullanılmış.'],
['Geldim, gördüm, anladım.','Virgül sıralı cümleleri ayırmış.'],
['5. sınıfa gidiyorum.','Nokta sıra sayısını belirtmiş.'],
['Dr. Elif Hanım bugün gelmeyecek.','Nokta kısaltmanın sonunda kullanılmış.']
];state.materials[c+'|'+t]=[{id:'qa-punctuation-only',name:'QA punctuation fixture',approvedQuestionsV6640:examples.map(([p,a],i)=>({id:'qa-punct-'+i,c,t,prompt:p+' Bu cümledeki noktalama işlevi hangisidir?',answer:a,options:[a,...examples.filter(x=>x[1]!==a).slice(0,3).map(x=>x[1])],difficulty:'orta'}))}];persist();openCourse(c)});
const schoolGate=await ev(()=>({disabled:[...document.querySelectorAll('button')].find(b=>/Okul Testi/.test(b.innerText)).disabled,next:topicAccessibleV651('Türkçe',1)}));assert(schoolGate.disabled&&!schoolGate.next);console.log('school initial gate',schoolGate);
for(let n=1;n<=3;n++){
await ev(n=>document.querySelector('.stage-v6673').querySelectorAll('button')[n-1].click(),n);
let info=await ev(()=>({stage:session?.qs?.[0]?._topicStageV6673,len:session?.qs?.length,ids:session?.qs?.map(q=>q.id||q.prompt),source:session?.qs.filter(q=>q._source6673).length}));assert.equal(info.stage,n);assert.equal(info.len,10);console.log('Türkçe stage',n,'sources',info.source);
if(n===2){await ev(()=>{const q=session.qs[session.idx];choose(q.options.indexOf(q.answer));nextQuestion();exitTestV617()});await page.reload({waitUntil:'domcontentloaded'});await page.waitForTimeout(300);await ev(()=>{if(view!=='test'){openCourse('Türkçe');document.querySelector('.stage-v6673').querySelectorAll('button')[1].click()}});const resumed=await ev(()=>({idx:session?.idx,ids:session?.qs?.map(q=>q.id||q.prompt),stage:session?.qs?.[0]?._topicStageV6673}));assert.equal(resumed.idx,1);assert.deepEqual(resumed.ids,info.ids);assert.equal(resumed.stage,2);console.log('pause/reload/resume PASS')}
const start=await ev(()=>session.idx);for(let i=start;i<10;i++)await ev(()=>{const q=session.qs[session.idx];choose(q.options.indexOf(q.answer));nextQuestion()});
await ev(()=>perfSubmitV6657());await ev(()=>finishSession());await ev(()=>openCourse('Türkçe'));const progress=await ev(()=>({count:__DURU_STAGED_V6673__.count('Türkçe',0),done:done('Türkçe',0),schoolButton:[...document.querySelectorAll('button')].find(b=>/Okul Testi/.test(b.innerText)).disabled,next:topicAccessibleV651('Türkçe',1)}));console.log('progress',n,progress);assert.equal(progress.count,n);assert(!progress.next);assert.equal(progress.schoolButton,n!==3);
}
await ev(()=>[...document.querySelectorAll('button')].find(b=>/Okul Testi/.test(b.innerText)).click());const school=await ev(()=>({kind:session.kind,len:session.qs.length,metadata:session._turkishV6520,originals:session.qs.filter(q=>q.visualUrl||q.optionOrderLocked||q.privateSource).length}));assert.equal(school.kind,'school');console.log('school actual START',school);

for(let n=0;n<2;n++){
const info=await ev(()=>({kind:session.kind,count:session.qs.length,schoolIndex:session._turkishV6520?.schoolIndex,allSource:session.qs.every(q=>q.visualUrl||q.optionOrderLocked||q.privateSource)}));assert.equal(info.kind,'school');assert.equal(info.schoolIndex,n);assert(info.allSource);console.log('school',n,info);
for(let i=0;i<info.count;i++)await ev(()=>{const q=session.qs[session.idx];choose(q.options.indexOf(q.answer));nextQuestion()});
await ev(()=>perfSubmitV6657());await ev(()=>finishSession());await ev(()=>openCourse('Türkçe'));
const check=await ev(()=>({schoolComplete:__DURU_TURKISH_V6520_TEST__.schoolComplete(0),next:topicAccessibleV651('Türkçe',1)}));console.log('school completed',n,check);assert.equal(check.schoolComplete,n===1);assert.equal(check.next,n===1);
if(n===0)await ev(()=>[...document.querySelectorAll('button')].find(b=>/Okul Testi/.test(b.innerText)).click());
}

}).catch(e=>{console.error(e);process.exitCode=1});
