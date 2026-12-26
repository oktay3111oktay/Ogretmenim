const {chromium}=require('playwright');
const fs=require('node:fs');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
 const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 const errors=[],dialogs=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('dialog',d=>{dialogs.push(d.message());if(d.type()==='confirm'&&/Cevaplarını kesinleştirip/.test(d.message()))d.accept().catch(()=>{});else d.dismiss().catch(()=>{});});
 await page.addInitScript(()=>{window.__DURU_SYNC_TEST_MODE__=true;localStorage.setItem('duru_teacher_reset_v6_5',JSON.stringify({points:321,badges:[],collection:{},materials:{},done:{},history:{},scores:{},mistakes:{},unlockAllV651:true,migrations:{mathOfficialV67:true}}));});
 await page.goto('http://localhost:8765',{waitUntil:'domcontentloaded',timeout:120000});
 await page.waitForFunction(()=>window.__DURU_CORE_V6570__&&window.__DURU_LANGUAGE_V6550_TEST__&&window.__DURU_RELIGION_V6560__&&window.__DURU_PERF_V6657__,undefined,{timeout:60000});
 const pedagogy=await page.evaluate(()=>{
 const p=window.__DURU_PEDAGOGY_V6668__,quality=window.__DURU_QUESTION_QUALITY_DRAFT__;
 if(!p||!quality)throw Error('pedagogy module unavailable');
 const ids=new Set(),invalid=[],unmapped=[],topicsByCourse={},protectedRows=[];
 for(const q of p.authored){
  if(ids.has(q.id)||!quality.valid(q)||!q.explain||!['kolay','orta','zor'].includes(q.difficulty))invalid.push(q.id);
  ids.add(q.id);
  if(!Number.isInteger(q.t)||q.t<0||q.t>=(topics[q.c]?.length||0))unmapped.push(q.id);
  (topicsByCourse[q.c]??=new Set()).add(q.t);
 }
 const locked={id:'qa-locked',c:'Fen Bilimleri',t:0,prompt:'Korumalı soru',options:['A','B','C','D'],answer:'C',fixedAnswerKey:true,difficulty:'zor'};
 const unchanged=JSON.stringify(p.classify(locked))===JSON.stringify(locked);
 const recall={id:'qa-recall',c:'Fen Bilimleri',t:0,prompt:'“Su” açıklaması hangi kavram veya örnekle eşleşir?',options:['Su','Toprak','Hava','Taş'],answer:'Su',difficulty:'zor',_qaGeneratedV6667:true};
 const lowered=p.classify(recall).difficulty==='kolay';
 return {authored:p.authored.length,coverage:Object.fromEntries(Object.entries(topicsByCourse).map(([c,v])=>[c,v.size])),invalid,unmapped,unchanged,lowered};
 });
 console.log('QA_PEDAGOGY_AUTHORED '+JSON.stringify(pedagogy));
 assert.ok(pedagogy.authored>=195&&Object.keys(pedagogy.coverage).length===8&&pedagogy.invalid.length===0&&pedagogy.unmapped.length===0&&pedagogy.unchanged&&pedagogy.lowered,'authored coverage or protected classification regression');
 const audit=await page.evaluate(()=>{
  const courses=['Matematik','Türkçe','Fen Bilimleri','Sosyal Bilgiler','Almanca','İngilizce','Din Kültürü','Peygamberimizin Hayatı'];
  const core=window.__DURU_CORE_V6570__,lang=window.__DURU_LANGUAGE_V6550_TEST__,rel=window.__DURU_RELIGION_V6560__,tr=window.__DURU_TURKISH_V6520_TEST__,v651=window.__DURU_V651_TEST__;
  function measure(qs){
   const counts=[0,0,0,0],difficulty={},seen=new Set();let invalid=0,duplicate=0,keyed=0;
   for(const q of qs){if(!q?.prompt||!Array.isArray(q.options)||q.options.length!==4||new Set(q.options).size!==4||q.options.filter(o=>o===q.answer).length!==1){invalid++;continue;}
    counts[q.options.indexOf(q.answer)]++;const p=String(q.prompt).normalize('NFKC').trim().toLocaleLowerCase('tr-TR');if(seen.has(p))duplicate++;seen.add(p);
    const d=q.difficulty||'etiketsiz';difficulty[d]=(difficulty[d]||0)+1;
    if(q.options.every(o=>/^[A-D]$/.test(String(o))))keyed++;
   }
   return {n:qs.length,counts,invalid,duplicate,keyed,difficulty,balanced:invalid===0&&Math.max(...counts)-Math.min(...counts)<=1};
  }
  const bankRows=[];
  for(const c of courses){
   const n=c==='Türkçe'?tr.curriculum.length:topics[c].length;
   for(let t=0;t<n;t++){
    try{
    const normal=c==='Türkçe'?tr.curriculum[t].topicQuestions:lang.content[c]?lang.bank(c,t):rel.content[c]?rel.bank(c,t):core.normalBank(c,t);
    const schools=c==='Türkçe'?tr.schoolParts(t):v651.schoolPartsFromRowsV6520(v651.schoolQuestions(c,t));
    // The bank probe must not consume a future student's extra-question history.
    const extraHistoryBefore=JSON.stringify(state.extraQuestionHistoryV651||{});
    let extra;
    try{extra=v651.extraQuestions(c,t);}
    finally{state.extraQuestionHistoryV651=JSON.parse(extraHistoryBefore);persist();}
    bankRows.push({c,t,title:c==='Türkçe'?tr.curriculum[t].title:topics[c][t][0],normal:measure(normal),extraCandidate:measure(extra),school:schools.map(measure)});
    }catch(e){bankRows.push({c,t,error:String(e)});}
   }
  }
  return {title:document.title,bankRows,points:state.points};
 });
 // Verify the actual production algorithm over every fixed-key distribution and generated count.
 const proto=require('../dist/question-quality-preview-v6667.js');
 const safeWords={prompt:'İki bilgiyi birlikte değerlendir.',options:['Aile desteği ve sorumluluk','Bile olsa doğru davranmak','Esenlik dileği','Sakin biçimde düşünmek'],answer:'Aile desteği ve sorumluluk',_qaGeneratedV6667:true};
 assert.equal(proto.protectedQuestion(safeWords),false,'Turkish lexical false positive');
 for(const ref of ['A ve B','A) ile C)','B şıkkı','Yukarıdaki seçenekler'])assert.equal(proto.protectedQuestion({...safeWords,options:[ref,...safeWords.options.slice(1)]}),true,'explicit option reference must remain locked: '+ref);
 assert.equal(proto.protectedQuestion({...safeWords,answerKeyUploaded:true}),true,'uploaded answer key must remain locked');
 console.log('QA_UNICODE_OPTION_LOCK_OK');

 for(let a=0;a<=4;a++)for(let b=0;b<=4;b++)for(let c=0;c<=4;c++)for(let d=0;d<=4;d++)for(let n=0;n<=10;n++){
  const fixed=[a,b,c,d],opts=['A','B','C','D'];
  const locked=fixed.flatMap((count,pos)=>Array.from({length:count},(_,j)=>({prompt:'Fixed '+pos+' '+j,answer:opts[pos],options:opts.slice(),fixedAnswerKey:true})));
  const generated=Array.from({length:n},(_,j)=>({prompt:'Generated '+j,answer:'Correct',options:['Correct','Wrong 1','Wrong 2','Wrong 3']}));
  const result=proto.prepare([...locked,...generated],{isGenerated:()=>true});
  assert.deepEqual(result.questions.slice(0,locked.length),locked);
  assert.equal(result.eligibleCount,n);
  assert.ok(result.generated.balanced,'generated subset not balanced');
  assert.equal(result.generated.counts.reduce((sum,x)=>sum+x,0),n);
  assert.equal(result.questions.length,locked.length+n);
  assert.ok(result.protectedUnchanged);
  for(let i=0;i<n;i++){
   assert.equal(result.questions[locked.length+i].answer,generated[i].answer);
   assert.deepEqual(result.questions[locked.length+i].options.slice().sort(),generated[i].options.slice().sort());
  }
 }
 console.log('QA_GENERATED_SUBSET_BALANCE 6875');
 const adapted={...safeWords,id:'TR-SCHOOL-V6570-fixture-0',origin:'school-source-original',schoolSource:true,sourceType:'school',visualUrl:'source.pdf',sourceLabel:'Kaynak sayfası'};
 const actualPDF={...adapted,id:'real-source',origin:'unknown',fixedAnswerKey:true};
 const ambiguous={...adapted,id:'unknown',origin:'unknown'};
 assert.equal(proto.canBalance(adapted),true);
 const dinGenerated={...safeWords,id:'DIN-511-0-0',din511Source:true,sourceType:'school'};
 const dinAdded={...dinGenerated,id:'DIN-511X-3-13',origin:'school-source-original'};
 const reading={...safeWords,id:'SCHOOL-TR-NEW-0-0',privateSource:{sourceId:'turkish_eck_1'}};
 assert.equal(proto.canBalance(dinGenerated),true);
 assert.equal(proto.canBalance(dinAdded),true);
 assert.equal(proto.canBalance({...dinGenerated,fixedAnswerKey:true}),false);
 assert.equal(proto.canBalance({...dinGenerated,id:'DIN-ORIGINAL-1'}),false);
 assert.equal(proto.canBalance(reading),true);
 const uploaded={...safeWords,id:'upload-q0',source:'uploaded',rule:'checked-arithmetic',sourceRef:{sourceApproved:true,verification:'rule-checked',file:'school.pdf',page:1}};
 assert.equal(proto.canBalance(uploaded),true);
 assert.equal(proto.canBalance({...uploaded,fixedAnswerKey:true}),false);
 assert.equal(proto.canBalance({...uploaded,rule:'answer-key-import'}),false);
 assert.equal(proto.canBalance({...uploaded,sourceRef:{sourceApproved:true}}),false);
 assert.equal(proto.canBalance({...reading,privateSource:{sourceId:'turkish_deep_eck'}}),false);
 assert.equal(proto.canBalance({...reading,externalAnswerKey:true}),false);
 assert.equal(proto.canBalance(actualPDF),false);
 assert.equal(proto.canBalance(ambiguous),false);
 assert.equal(proto.canBalance({...adapted,fixedAnswerKey:true}),false);
 assert.equal(proto.canBalance({...adapted,options:['A','B','C','D'],answer:'A'}),false);
 assert.equal(proto.canBalance({...adapted,sourceKind:'source-exact'}),false);
 const signatures=new Set(),extraLetters=new Set();
 for(let run=0;run<100;run++){
  const r=proto.prepare(Array.from({length:10},(_,i)=>({...adapted,prompt:'Generated '+i})));
  assert.equal(r.eligibleCount,10);assert.ok(r.generated.balanced);
  signatures.add(r.questions.map(q=>q.options.indexOf(q.answer)).join(''));
  r.generated.counts.forEach((v,i)=>{if(v===3)extraLetters.add(i);});
 }
 assert.ok(signatures.size>10&&extraLetters.size===4,'position sequence or surplus letters are fixed');
 console.log('QA_SOURCE_PROVENANCE_AND_RANDOMNESS_OK');
 const sessions=[];
 // Every topic, both generated test types and every available source-test part.
 // Fresh reload per topic, then reset the synthetic active attempt between test parts.
 for(const row of audit.bankRows){
  if(row.error)continue;
  await page.reload({waitUntil:'domcontentloaded',timeout:120000});
  await page.waitForFunction(()=>!!window.__DURU_PERF_V6657__);
  const results=await page.evaluate(({c,t,schoolCount})=>{
   const out=[],tr=window.__DURU_TURKISH_V6520_TEST__,api=window.__DURU_V651_TEST__;
   const clear=()=>{
    state.unlockAllV651=true;state.done=state.done||{};
    for(let i=0;i<(topics[c]?.length||0);i++)state.done[c+'|'+i]='2026-12-10T00:00:00Z';
    if(c==='Türkçe'){
     const p=state.turkishV6520;
     p.completed=Object.fromEntries(tr.curriculum.map(x=>[x.id,'2026-12-10T00:00:00Z']));
    }
    delete state.pendingSession;state.optionalRetrySessionsV6516={};localStorage.removeItem('duru_teacher_active_test_v617');
    session=null;chosenAnswer=null;window.__DURU_QA_LAST_BALANCE__=null;window.__DURU_PEDAGOGY_LAST_SELECTION__=null;window.__DURU_PEDAGOGY_MIXED_SELECTION__=null;
   };
   const snapshot=q=>JSON.stringify([q.prompt,q.answer,q.options,q.visualUrl||'',q.privateSource?.sourceId||'']);
   const cases=[{kind:'normal',part:null},{kind:'extra',part:null},...Array.from({length:schoolCount},(_,part)=>({kind:'school',part}))];
   for(const {kind,part} of cases){
    try{
     clear();let expected=null;
     if(kind==='school'){
      if(c==='Türkçe'){
       const p=state.turkishV6520,id=tr.curriculum[t].id;
       p.schoolNext=p.schoolNext||{};p.deepSchoolNextV6653=p.deepSchoolNextV6653||{};
       p.schoolNext[id]=part;p.deepSchoolNextV6653[id]=part;
       expected=tr.schoolParts(t)[part];window.startTurkishSchoolV6520(t);
      }else{
       expected=api.schoolPartsFromRowsV6520(api.schoolQuestions(c,t))[part];window.startSchoolTestV6519(c,t,part);
      }
     }else startQuiz(c,t,kind);
     const qs=session?.qs||[],counts=[0,0,0,0],seen=new Set();let invalid=0,duplicates=0,wrongTopic=0;
     for(const q of qs){
      const pos=q.options?.indexOf(q.answer)??-1;
      if(!q.prompt||q.options?.length!==4||new Set(q.options).size!==4||q.options.filter(o=>o===q.answer).length!==1||pos<0)invalid++;else counts[pos]++;
      const key=String(q.prompt).normalize('NFKC').trim().replace(/\s+/g,' ').toLocaleLowerCase('tr-TR')+'|'+(q.visualUrl||'');
      if(seen.has(key))duplicates++;seen.add(key);
      if(q.c!==c||Number(q.t)!==t)wrongTopic++;
     }
     const quality=window.__DURU_QUESTION_QUALITY_DRAFT__;
     const sourceMatch=expected?expected.length===qs.length&&expected.every((row,i)=>quality.canBalance(row,quality.authoredSourcePractice)?JSON.stringify(snapshot({...row,options:row.options.slice().sort()}))===JSON.stringify(snapshot({...qs[i],options:qs[i].options.slice().sort()})):snapshot(row)===snapshot(qs[i])):null;
     const eligibleCount=window.__DURU_QA_LAST_BALANCE__?.eligibleCount??0;
     const generatedRows=qs.filter(q=>quality.canBalance(q,kind==='school'?quality.authoredSourcePractice:quality.generated));
     const generatedDistribution=quality.distribution(generatedRows);
     const visible=!!document.querySelector('.answer');
     const difficulty=qs.reduce((o,q)=>{const d=q.difficulty||'etiketsiz';o[d]=(o[d]||0)+1;return o;},{}), authoredCount=qs.filter(q=>q.origin==='pedagogy-authored').length,reviewRequired=qs.filter(q=>q.difficultyStatus==='individual-review-required').length;
     const selection=window.__DURU_PEDAGOGY_LAST_SELECTION__||null;
     const mix=window.__DURU_PEDAGOGY_MIXED_SELECTION__;
     let mixed=null;
     if(mix&&mix.c===c&&mix.t===t&&mix.kind===kind){
       const expectedSource=window.__DURU_V649_TEST__?.exact?.(c,t)?.slice(0,5)||[];
       const source=qs.slice(5);
       const practice=qs.slice(0,5);
       const practiceDifficulty=practice.reduce((o,q)=>{const d=q.difficulty||'etiketsiz';o[d]=(o[d]||0)+1;return o;},{});
       mixed={sourceCount:source.length,practiceCount:practice.length,sourceMatch:expectedSource.length===5&&JSON.stringify(source.map(snapshot))===JSON.stringify(expectedSource.map(snapshot)),practiceDifficulty,target:{kolay:2,orta:2,zor:1},allPracticeEligible:practice.every(q=>window.__DURU_PEDAGOGY_V6668__?.eligible(q)),reviewRequired:practice.filter(q=>q.difficultyStatus==='individual-review-required').length};
     }
     const result={c,t,kind,part,n:qs.length,counts,invalid,duplicates,wrongTopic,difficulty,authoredCount,reviewRequired,selection,mixed,actualKind:session?.kind||null,visible,status:qs.length?'opened':'not-opened',balanceAudit:window.__DURU_QA_LAST_BALANCE__||null,balanced:qs.length>0&&Math.max(...counts)-Math.min(...counts)<=1,eligibleCount,generatedDistribution,generatedCount:generatedRows.length,sourceMatch};
     if(qs.length&&visible){const q=qs[0],pos=q.options.indexOf(q.answer);document.querySelectorAll('.answer')[pos]?.click();result.clickAccepted=chosenAnswer===q.answer&&!document.getElementById('next')?.disabled;}
     // Complete every real session through its visible answer, review, and submit controls.
     // Keep the original question payload unchanged and verify score and archived result.
     if(result.clickAccepted){
      const perf=window.__DURU_PERF_V6657__,active=session,n=qs.length;
      try{
       for(let i=0;i<n;i++){
        const q=active.qs[active.idx],pos=q.options.indexOf(q.answer),btn=document.querySelectorAll('.answer')[pos],next=document.querySelector('#next');
        if(!btn||!next)throw Error('answer/next control missing at '+i);
        btn.click();if(next.disabled)throw Error('answer was not accepted at '+i);next.click();
       }
       const review=document.querySelector('.pf-review button[onclick="perfSubmitV6657()"]'),p=perf.get(active);
       if(!review||!p||p.questions.length!==n)throw Error('review missing');
       review.click();if(!p.finalizedAt)throw Error('result not finalized');
       const initial=active.initial,pending=active.pending?.length,final=perf.stat(p.questions,'final').c;
       const finish=document.querySelector('button[onclick="finishSession()"]');
       if(!finish)throw Error('finish action missing');finish.click();
       const archived=perf.data().find(x=>x.id===p.id);
       result.full={n,initial,pending,final,net:p.net,complete:!!document.querySelector('.completion-card'),saved:!!archived?.completedAt,kind:archived?.kind};
      }catch(e){result.full={error:String(e)};}
     }
     out.push(result);
    }catch(e){out.push({c,t,kind,part,status:'error',error:String(e)});}
   }
   clear();return out;
  },{c:row.c,t:row.t,schoolCount:row.school?.length||0});
  sessions.push(...results);
  console.log('QA_TOPIC '+JSON.stringify({course:row.c,topic:row.t,title:row.title,results:results.map(({balanceAudit,...x})=>x)}));
 }
 const followup=[];
 const extraCases=['mixed-gtt','wrong-gtt','daily-wrong','resume','protected-balance','gds-finish','wrong-gtt-finish','daily-scoped','reward-bag','reset-audit','backup-integrity','uploaded-generated'];
 for(const scenario of extraCases){
  const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  try{
  await ctx.addInitScript(()=>{window.__DURU_SYNC_TEST_MODE__=true;if(!localStorage.getItem('qa-seeded')){localStorage.setItem('qa-seeded','yes');localStorage.setItem('duru_teacher_reset_v6_5',JSON.stringify({points:321,done:{},history:{},scores:{},mistakes:{},badges:[],collection:{},materials:{},unlockAllV651:true,migrations:{mathOfficialV67:true}}));}});
  const p=await ctx.newPage();p.on('pageerror',e=>errors.push(scenario+': '+e.message));p.on('dialog',d=>{dialogs.push(scenario+': '+d.message());if(d.type()==='confirm'&&(/Cevaplarını kesinleştirip/.test(d.message())||(scenario==='reward-bag'&&/satın alınsın mı|kullanıldı olarak/.test(d.message()))))d.accept().catch(()=>{});else d.dismiss().catch(()=>{});});
  await p.goto('http://localhost:8765',{waitUntil:'domcontentloaded',timeout:120000});await p.waitForFunction(()=>!!window.__DURU_PERF_V6657__);
  const result=await p.evaluate(async ({scenario})=>{
   const sample=()=>Array.from({length:10},(_,i)=>({id:'qa-mixed-'+i,c:i%2?'Türkçe':'Matematik',t:0,prompt:'Deneme '+i,answer:'doğru',options:['doğru','yanlış bir','yanlış iki','yanlış üç'],origin:'qa-original-draft',_qaGeneratedV6667:true}));
   const info=()=>{let qs=session?.qs||[],counts=[0,0,0,0];for(let q of qs){let p=q.options.indexOf(q.answer);if(p>=0)counts[p]++;}return {n:qs.length,counts,kind:session?.kind||null,courseSet:[...new Set(qs.map(q=>q.c))],visible:!!document.querySelector('.answer'),options:qs.map(q=>q.options),ids:qs.map(q=>q.id),index:session?.idx,selected:typeof chosenAnswer==='undefined'?null:chosenAnswer};};
   if(scenario==='gds-finish'||scenario==='wrong-gtt-finish'||scenario==='daily-scoped'){
    const perf=window.__DURU_PERF_V6657__,daily=window.__DURU_DAILY_V6519_TEST__,api=window.__DURU_V651_TEST__;
    const finish=(changeFirst=false)=>{
     const rows=session?.qs||[];if(!rows.length)throw Error('empty session');
     const before=Number(state.points),blocked=!!session._rewardPointBlockedV6540,multiplier=['extra','school'].includes(session.kind)?2:1;
     for(let i=0;i<rows.length;i++){
      const q=session.qs[session.idx],pos=q.options.indexOf(q.answer),chosen=changeFirst&&i===0?(pos+1)%4:pos;
      document.querySelectorAll('.answer')[chosen].click();document.querySelector('#next').click();
     }
     if(!document.querySelector('.pf-review'))throw Error('review not visible');
     const p=perf.get();if(changeFirst){
      window.perfReviewQuestionV6657(0);
      document.querySelectorAll('.answer')[rows[0].options.indexOf(rows[0].answer)].click();
      document.querySelector('#next').click();
     }
     document.querySelector('.pf-review button[onclick="perfSubmitV6657()"]').click();
     if(!p.finalizedAt)throw Error('submit not finalized');
     const result={id:p.id,kind:p.kind,wrongOnly:p.wrongOnly,n:p.questions.length,first:perf.stat(p.questions).c,final:perf.stat(p.questions,'final').c,net:p.net,initial:session.initial,pending:session.pending.length,pointsDelta:Number(state.points)-before,expectedPoints:blocked?0:p.net*multiplier,blocked};
     const complete=document.querySelector('button[onclick="finishSession()"]');
     if(!complete)throw Error('completion action absent');
     complete.click();
     const saved=perf.data().find(x=>x.id===p.id);
     return {...result,complete:!!document.querySelector('.completion-card'),saved:!!saved?.completedAt,storedKind:saved?.kind,storedWrongOnly:saved?.wrongOnly};
    };
    if(scenario==='gds-finish'){
     home();const button=document.querySelector('.teacher-gtt-card');const homeLabel=button?.textContent||'';button?.click();
     gttSetAllV644(false);gttSetTopicV644('Matematik|0',true);gttSetTopicV644('Fen Bilimleri|0',true);
     document.querySelector('button[onclick="startGlobalGTTSelected()"]').click();
     const keys=[...new Set(session.qs.map(q=>q.c+'|'+q.t))].sort();
     const result=finish(true);
     return {scenario,homeLabel,keys,result,passed:keys.every(k=>!!state.generalPassed[k]),pointsAfter:state.points,netCases:Array.from({length:30},(_,i)=>i+1).flatMap(n=>Array.from({length:n+1},(_,c)=>({n,c,actual:perf.net(c,n),expected:c/n>=.9?c:Math.max(0,c-(n-c))}))).every(x=>x.actual===x.expected)};
    }
    if(scenario==='wrong-gtt-finish'){
     state.wrongQuestionLogV651=sample().map(q=>({...q,eventId:q.id,chosen:'yanlış bir',kind:'normal',loggedAt:new Date().toISOString()}));state.wrongLegacyMigratedV651=true;
     startWrongGttV651('Matematik');
     const scoped=session.qs.every(q=>q.c==='Matematik'),ids=session.qs.map(api.questionId);
     const first=finish(),firstStreak=ids.map(id=>state.wrongGttMasteryV6519[id]?.streak);
     home();startWrongGttV651('Matematik');const second=finish();
     const resolved=ids.every(id=>state.wrongGttMasteryV6519[id]?.resolved===true),otherCount=api.wrongPool('Türkçe').length;
     return {scenario,scoped,first,second,firstStreak,resolved,otherCount};
    }
    const d=daily.ensureToday(true);d.active=true;
    for(const q of sample())daily.recordAnswer(q,'yanlış bir','test');
    daily.recordAnswer(sample()[0],'yanlış iki','test');
    d.active=false;d.segments.qaYesterday={day:'2000-01-01',total:1,wrong:1,correct:0,wrongDetails:[{course:'Matematik',topicIndex:0,questionId:'old-wrong',prompt:'Eski yanlış',options:['A','B','C','D'],answer:'A'}]};
    const pool=daily.dailyWrongPool('Matematik');startDailyWrongGttV6666('Matematik');
    const rows=session.qs,sourceExact=rows.length===5&&rows.every(q=>pool.some(x=>x.id===q.id&&x.answer===q.answer&&x.prompt===q.prompt));
    return {scenario,pool:pool.length,sourceExact,today:session._dailyWrongDayV6666===daily.dayKey(),scoped:rows.every(q=>q.c==='Matematik'),noYesterday:rows.every(q=>q.id!=='old-wrong')};
   }
   if(scenario==='reward-bag'){
    const api=window.__DURU_REWARD_STORE_V6600_TEST__,{store}=api.ensureStore(true);
    store.balance=1200;store.inventory={};store.sushiQueue=[];store.transactions=[];store.sushiAdventureV6649={saved:0,rate:0,claims:{},days:{},newTopics:{},firstUsed:{}};
    persist();home();
    const initial=state.points,baseBadges=JSON.stringify(state.badges),purchase=api.purchase('korebe');
    const purchased=api.ensureStore().store.balance===1100&&api.bagCount(api.ensureStore().store)===1;
    window.openRewardStoreV6600('bag');
    const bag=document.querySelector('.reward-bag-item-v6600'),childReady=bag?.textContent.includes('Kullanıma hazır')&&!bag.querySelector('button[onclick^="useReward"]');
    const childCannotUse=api.useReward('korebe')===false&&api.bagCount(api.ensureStore().store)===1;
    parentView();const parentButton=[...document.querySelectorAll('button[onclick^="useRewardV6600"]')].find(b=>b.getAttribute('onclick')==="useRewardV6600('korebe')");
    const parentCanUse=!!parentButton;parentButton?.click();
    const used=api.bagCount(api.ensureStore().store)===0&&api.ensureStore().store.balance===1100;
    const sushi1=api.purchase('evde-sushi'),sushi2=api.purchase('restoranda-sushi');
    const s1=api.ensureStore().store,first=s1.sushiQueue[0],second=s1.sushiQueue[1];
    const queueCorrect=first?.status==='ready'&&second?.status==='queued'&&s1.balance===400;
    parentView();const firstUsed=api.useReward('evde-sushi',first.id);
    const s2=api.ensureStore().store,after=s2.sushiQueue[1];
    const waiting=after.status==='waiting'&&Date.parse(after.availableAt)>Date.now()&&api.useReward('restoranda-sushi',after.id)===false;
    window.openRewardStoreV6600('bag');
    const bagCorrect=document.querySelector('.reward-bag-item-v6600.waiting')?.textContent.includes('Sırası bekliyor')===true&&!document.querySelector('.reward-bag-item-v6600 button[onclick^="useReward"]');
    const txn=s2.transactions.map(x=>({type:x.type,rewardId:x.rewardId,amount:x.amount}));
    return {scenario,purchase,purchased,childReady,childCannotUse,parentCanUse,used,sushi1,sushi2,queueCorrect,firstUsed,waiting,bagCorrect,balance:s2.balance,inventory:s2.inventory,queue:s2.sushiQueue.map(x=>x.status),txn,pointsPreserved:state.points===initial,badgesPreserved:JSON.stringify(state.badges)===baseBadges};
   }
   if(scenario==='backup-integrity'){
    const api=window.__DURU_SYNC_V646_TEST__,id='qa-source-byte-test',bytes=[0,1,2,127,128,255],stamp='2026-12-10T08:00:00Z';
    state.points=321;state.done['Matematik|0']=stamp;state.badges=['first'];state.collection={qa:1};persist();
    await v622PutFile(id,new File([new Uint8Array(bytes)],'qa-source.bin',{type:'application/octet-stream'}));
    const backup=await api.buildFullBackup('qa'),item=backup.files.find(x=>x.id===id);
    const copy=JSON.parse(JSON.stringify(backup)),valid=await api.validateBackupPayload(copy);
    const exact=!!item&&item.size===bytes.length&&Array.from(atob(item.data),x=>x.charCodeAt(0)).join(',')===bytes.join(',')&&item.sha256.length===64;
    const rejects=async change=>{const b=JSON.parse(JSON.stringify(copy));change(b);try{await api.validateBackupPayload(b);return false}catch(_){return true}};
    const badHash=await rejects(b=>b.files.find(x=>x.id===id).data=btoa(String.fromCharCode(9,1,2,127,128,255)));
    const badSize=await rejects(b=>b.files.find(x=>x.id===id).size++);
    const badDuplicate=await rejects(b=>b.files.push(b.files[0]));
    const badState=await rejects(b=>delete b.snapshot.appState.done);
    const fresh=api.resetLearningSnapshot(copy.snapshot),sourceKept=copy.snapshot.appState.done['Matematik|0']===stamp&&fresh.appState.points===321&&fresh.appState.badges[0]==='first'&&Object.keys(fresh.appState.done).length===0;
    return {scenario,valid,exact,badHash,badSize,badDuplicate,badState,sourceKept,files:backup.files.length,hash:item?.sha256};
   }
   if(scenario==='reset-audit'){
    const api=window.__DURU_SYNC_V646_TEST__,stamp='2026-12-10T08:00:00Z';
    const input={schemaVersion:1,appState:{points:321,badges:['first'],badgeDesigns:{first:{title:'QA'}},collection:{x:1},materials:{x:'source'},done:{'Matematik|0':stamp},scores:{'Matematik|0':90},wrongQuestionLogV651:[{id:'qa'}],performanceV6657:{qa:{finalizedAt:stamp}},learningArchiveV6663:{qa:{id:'qa'}},turkishV6520:{completed:{a:stamp},schoolDone:{a:{0:true}}},languageBankV6550:{attempts:{a:2},speaking:{a:stamp}},religionBankV6560:{attempts:{a:2}},coreBankAttemptsV6570:{a:2},dailyStudyV6519:{active:true,segments:{a:{total:10}}},blindMansBuffRewardsV6530:{rights:1,used:3,completions:{a:2},testLimits:{a:{blockedUntil:stamp}},rewardStoreV6600:{balance:100.25,migratedLegacyRights:true,inventory:{korebe:1,'evde-sushi':1},sushiQueue:[{id:'qa-ready',rewardId:'evde-sushi',status:'ready'},{id:'qa-queued',rewardId:'evde-sushi',status:'queued'},{id:'qa-used',rewardId:'restoranda-sushi',status:'used',usedAt:stamp}],transactions:[{id:'qa-earn',type:'earn',amount:100.25,date:stamp}],daily:{day:'2026-12-10',points:100.25,correct:10},sushiAdventureV6649:{saved:42.5,rate:25,claims:{a:{points:5}},days:{},newTopics:{a:stamp},firstUsed:{}}}}},aux:{activeTest:{id:'qa'},testRecovery:[{id:'qa'}],gtt:{a:true}}};
    const before=JSON.stringify(input),out=api.resetLearningSnapshot(input),a=out.appState;
    const oldProgress=['performanceV6657','learningArchiveV6663','turkishV6520','languageBankV6550','religionBankV6560','coreBankAttemptsV6570','dailyStudyV6519','blindMansBuffRewardsV6530'].filter(k=>JSON.stringify(a[k])===JSON.stringify(input.appState[k]));
    const pathCoverage=oldProgress.map(k=>({field:k,protectedFromStaleReplay:api.isLearningProgressPath(['appState',k])}));
    const current=JSON.parse(JSON.stringify(out));current.appState.done['Matematik|1']=stamp;current.appState.performanceV6657.new={finalizedAt:stamp};
    const stale={progressResetId:null,operations:[{type:'set',path:['appState'],value:input.appState},{type:'set',path:['aux'],value:input.aux},{type:'set',path:['appState','turkishV6520'],value:input.appState.turkishV6520},{type:'set',path:['appState','performanceV6657'],value:input.appState.performanceV6657},{type:'set',path:['appState','blindMansBuffRewardsV6530'],value:input.appState.blindMansBuffRewardsV6530}]};
    const filtered=api.filterOperationsForReset(stale,current),replayed=api.applyOps(current,filtered),merged=api.conservativeInitialMerge(input,current),reverse=api.conservativeInitialMerge(current,input);
    const bagEmpty=store=>Object.values(store.inventory||{}).every(n=>Number(n)===0)&&!(store.sushiQueue||[]).some(row=>row.status!=='used');
    const safe=x=>{const r=x.appState.blindMansBuffRewardsV6530.rewardStoreV6600;return !!x.appState.done['Matematik|1']&&!x.appState.done['Matematik|0']&&!!x.appState.performanceV6657.new&&!x.appState.performanceV6657.qa&&!Object.keys(x.appState.turkishV6520.completed).length&&r.balance===100.25&&r.sushiAdventureV6649.saved===42.5&&bagEmpty(r)};
    const reward=a.blindMansBuffRewardsV6530.rewardStoreV6600;
    const allCleared=Object.keys(a.performanceV6657).length===0&&Object.keys(a.learningArchiveV6663).length===0&&Object.keys(a.turkishV6520.completed).length===0&&Object.keys(a.turkishV6520.schoolDone).length===0&&Object.keys(a.languageBankV6550.attempts).length===0&&Object.keys(a.languageBankV6550.speaking).length===0&&Object.keys(a.religionBankV6560.attempts).length===0&&Object.keys(a.coreBankAttemptsV6570).length===0&&!a.dailyStudyV6519.active&&!Object.keys(a.dailyStudyV6519.segments).length&&bagEmpty(reward)&&a.blindMansBuffRewardsV6530.rights===0&&!Object.keys(a.blindMansBuffRewardsV6530.completions).length&&!Object.keys(a.blindMansBuffRewardsV6530.testLimits).length&&a.unlockAllV651===false;
    const walletPreserved=reward.balance===100.25&&reward.sushiAdventureV6649.saved===42.5&&reward.sushiAdventureV6649.rate===25&&reward.recoveryV6630.targetBalance===100.25&&reward.recoveryV6630.added===0;
    const rewardHistoryPreserved=JSON.stringify(reward.transactions)===JSON.stringify(input.appState.blindMansBuffRewardsV6530.rewardStoreV6600.transactions)&&reward.sushiQueue.length===1&&reward.sushiQueue[0].id==='qa-used'&&reward.sushiAdventureV6649.claims.a.points===5&&reward.sushiAdventureV6649.firstUsed['evde-sushi']===true&&reward.sushiAdventureV6649.firstUsed['restoranda-sushi']===true;
    // Regression: real runtime references, all lesson completion flags and gates
    // must respond immediately when a synced reset replaces state.
    const tr=window.__DURU_TURKISH_V6520_TEST__;
    const live=JSON.parse(JSON.stringify(state));
    state.done=Object.fromEntries(Object.entries(topics).flatMap(([c,list])=>list.map((_,i)=>[c+'|'+i,stamp])));
    state.turkishV6520.completed=Object.fromEntries(tr.curriculum.map(x=>[x.id,stamp]));
    state.unlockAllV651=true;
    const wasDone=tr.isDone(0)&&done('Sosyal Bilgiler',0);
    const runtimeReset=api.resetLearningSnapshot({schemaVersion:1,appState:state,aux:{}});
    api.applySnapshotLocally(runtimeReset,false);
    const runtimeLocked=wasDone&&!state.unlockAllV651&&Object.entries(topics).every(([c,list])=>list.every((_,i)=>!done(c,i)&&window.topicAccessibleV651(c,i)===(c==='Türkçe'?tr.groupPosition(i).position===0:c==='Peygamberimizin Hayatı'?false:i===0)));
    state=live;
    // Exercise actual reward store initialization after the reset, including recovery guard.
    state=JSON.parse(JSON.stringify(a));const reopened=window.__DURU_REWARD_STORE_V6600_TEST__.ensureStore(false).store;
    const reopenPreserved=reopened.balance===100.25&&reopened.sushiAdventureV6649.saved===42.5&&bagEmpty(reopened);
    const again=api.resetLearningSnapshot(out).appState.blindMansBuffRewardsV6530.rewardStoreV6600;
    const repeatSafe=again.balance===100.25&&again.sushiAdventureV6649.saved===42.5&&bagEmpty(again);
    const legacyInput={appState:{blindMansBuffRewardsV6530:{daily:{credit:145},rights:3}}};
    const legacy=api.resetLearningSnapshot(legacyInput).appState.blindMansBuffRewardsV6530.rewardStoreV6600;
    const legacyPreserved=legacy.balance===45&&bagEmpty(legacy)&&legacy.migratedLegacyRights===true;
    return {scenario,runtimeLocked,allCleared,walletPreserved,rewardHistoryPreserved,reopenPreserved,repeatSafe,legacyPreserved,balance:reward.balance,saved:reward.sushiAdventureV6649.saved,bagEmpty:bagEmpty(reward),staleBlocked:filtered.length===0&&safe(replayed)&&safe(merged)&&safe(reverse),nonMutating:JSON.stringify(input)===before,pointsPreserved:a.points===321,badgesPreserved:a.badges[0]==='first'&&a.badgeDesigns.first.title==='QA',collectionPreserved:a.collection.x===1,materialsPreserved:a.materials.x==='source',basicReset:Object.keys(a.done).length===0&&Object.keys(a.scores).length===0&&a.wrongQuestionLogV651.length===0&&!out.aux.activeTest&&out.aux.testRecovery.length===0,oldProgress,pathCoverage};
   }
   if(scenario==='uploaded-generated'){
    const uploaded={c:'Sosyal Bilgiler',t:0,id:'qa-upload-q0',prompt:'QA: Kaynakta açıklanan kavram hangisidir?',answer:'QA doğru',options:['QA doğru','QA yanlış 1','QA yanlış 2','QA yanlış 3'],source:'uploaded',rule:'explicit-definition',sourceRef:{file:'qa.pdf',page:1,verification:'rule-checked',sourceApproved:true}};
    state.materials['Sosyal Bilgiler|0']=[{id:'qa-upload',name:'qa.pdf',approvedQuestionsV6640:[uploaded]}];
    startQuiz('Sosyal Bilgiler',0,'normal');
    const qs=session?.qs||[],row=qs.find(q=>q.id===uploaded.id),audit=window.__DURU_QA_LAST_BALANCE__;
    return {scenario,n:qs.length,inserted:!!row,correctPreserved:row?.answer===uploaded.answer,optionsPreserved:JSON.stringify(row?.options?.slice().sort())===JSON.stringify(uploaded.options.slice().sort()),balanceAudit:audit,eligible:!!row&&window.__DURU_QUESTION_QUALITY_DRAFT__.canBalance(row)};
   }
   if(scenario==='protected-balance'){
    const keyed={...sample()[0],id:'fixed',answer:'D',options:['A','B','C','D'],privateSource:{sourceId:'qa-fixed'}};
    const rows=[...sample(),keyed],out=window.__DURU_QUESTION_QUALITY_DRAFT__.prepare(rows,{isGenerated:q=>q.origin==='qa-original-draft'});
    return {scenario,generated:out.generated,protectedUnchanged:JSON.stringify(out.questions[10])===JSON.stringify(keyed)};
   }
   if(scenario==='mixed-gtt'){
    state.done={'Matematik|0':'2026-12-10T00:00:00Z','Fen Bilimleri|0':'2026-12-10T00:00:00Z'};
    globalGTTScreen();
    if(typeof gttSetAllV644==='function'&&typeof gttSetTopicV644==='function'){gttSetAllV644(false);gttSetTopicV644('Matematik|0',true);gttSetTopicV644('Fen Bilimleri|0',true);}
    else {window.__teacherGTTSelection={'Matematik|0':true,'Fen Bilimleri|0':true};}
    startGlobalGTTSelected();
   }
   if(scenario==='wrong-gtt'){
    state.wrongQuestionLogV651=sample().map(q=>({...q,eventId:q.id,chosen:'yanlış bir',kind:'normal',loggedAt:new Date().toISOString()}));
    state.wrongLegacyMigratedV651=true;startWrongGttV651('');
   }
   if(scenario==='daily-wrong'){
    const d=window.__DURU_DAILY_V6519_TEST__;d.ensureToday(true).active=true;for(const q of sample())d.recordAnswer(q,'yanlış bir','test');d.ensureToday(true).active=false;startDailyWrongGttV6666();
   }
   if(scenario==='resume'){
    startQuiz('Sosyal Bilgiler',0,'normal');if(session?.qs?.length){choose(0);nextQuestion();choose(1);}
   }
   return {scenario,...info(),replayMatches:!['wrong-gtt','daily-wrong'].includes(scenario)?null:(session?.qs?.length===10&&session.qs.every(q=>sample().some(x=>x.c===q.c&&x.t===q.t&&x.prompt===q.prompt&&x.answer===q.answer))),balanceAudit:window.__DURU_QA_LAST_BALANCE__||null};
  },{scenario});
  if(scenario==='resume'&&result.n){await p.reload({waitUntil:'domcontentloaded',timeout:120000});await p.waitForFunction(()=>!!window.__DURU_PERF_V6657__);const after=await p.evaluate(()=>({options:session?.qs?.map(q=>q.options),ids:session?.qs?.map(q=>q.id),index:session?.idx,selected:chosenAnswer}));result.resumeSame=JSON.stringify(result.options)===JSON.stringify(after.options)&&JSON.stringify(result.ids)===JSON.stringify(after.ids)&&result.index===after.index&&result.selected===after.selected;}
  if(scenario==='gds-finish'&&result.result?.id){
   await p.reload({waitUntil:'domcontentloaded',timeout:120000});await p.waitForFunction(()=>!!window.__DURU_PERF_V6657__);
   result.afterReload=await p.evaluate(({id,keys})=>{const saved=window.__DURU_PERF_V6657__.data().filter(x=>x.id===id);return {records:saved.length,complete:!!saved[0]?.completedAt,net:saved[0]?.net,points:state.points,passed:keys.every(k=>!!state.generalPassed[k])};},{id:result.result.id,keys:result.keys});
  }
  if(scenario==='gds-finish'&&result.result?.id){
   result.analysis=await p.evaluate(({id})=>{
    const perf=window.__DURU_PERF_V6657__,original=perf.data().find(x=>x.id===id);
    if(!original)throw Error('missing persisted GDS record');
    const old=JSON.parse(JSON.stringify(original)),past=new Date();past.setDate(past.getDate()-2);
    old.id='qa-past-gds';old.finalizedAt=past.toISOString();old.completedAt=past.toISOString();
    state.performanceV6657[old.id]=old;persist();
    const visible=e=>!!e&&!e.closest('[hidden]')&&getComputedStyle(e).display!=='none';
    const metric=name=>[...document.querySelectorAll('.pf-metric')].find(e=>e.querySelector('small')?.textContent===name)?.querySelector('strong')?.textContent||'';
    const testIds=()=>[...document.querySelectorAll('button[data-id]')].filter(visible).map(e=>e.dataset.id);
    window.openPerformanceV6657('30');
    const tabs=[...document.querySelectorAll('.analysis-menu-v6663 [role=tab]')].map(e=>e.textContent);
    const allCount=metric('Soru / doğru / yanlış');
    window.perfFilterV6657('course','Matematik');
    const filteredCount=metric('Soru / doğru / yanlış'),expected=2*original.questions.filter(q=>q.c==='Matematik').length;
    window.perfFilterV6657('course','');
    window.analysisTabV6663('progress');
    const progress=visible(document.querySelector('#analysis-progress-v6663'));
    window.analysisTabV6663('tests');
    const allIds=testIds();document.querySelector('button[data-id="'+id+'"]')?.click();
    const detailCount=document.querySelectorAll('.pf-panel details').length;
    window.backFromPerformanceDetailV6665();const returned=testIds().includes(id);
    window.openPerformanceV6657('today',true);
    const dailyCount=metric('Soru / doğru / yanlış'),dailyIds=testIds(),dailyHeading=document.querySelector('.pf-panel h1')?.textContent;
    const dailyBack=!!document.querySelector('#daily-perf-back-v6665');
    document.querySelector('#daily-perf-back-v6665')?.click();
    return {tabs,allCount,filteredCount,expected,progress,allIds,detailCount,returned,dailyCount,dailyIds,dailyHeading,dailyBack,homeAfter:!!document.querySelector('.teacher-gtt-card')};
   },{id:result.result.id});
  }
  if(scenario==='reward-bag'&&result.txn){
   await p.reload({waitUntil:'domcontentloaded',timeout:120000});await p.waitForFunction(()=>!!window.__DURU_REWARD_STORE_V6600_TEST__);
   result.afterReload=await p.evaluate(()=>{const {store}=window.__DURU_REWARD_STORE_V6600_TEST__.ensureStore();return {balance:store.balance,inventory:store.inventory,queue:store.sushiQueue.map(x=>x.status),txn:store.transactions.map(x=>({type:x.type,rewardId:x.rewardId,amount:x.amount}))};});
  }
  delete result.options;delete result.ids;followup.push(result);
  }catch(e){followup.push({scenario,error:String(e)});}finally{await ctx.close();}
 }
 const summary=audit.bankRows.reduce((o,r)=>{const x=o[r.c]??={topics:0,normalQuestions:0,normalInvalid:0,normalDifficulty:{},extraCandidateQuestions:0,schoolQuestions:0,schoolParts:0,keyedSchoolQuestions:0,errors:0};x.topics++;if(r.error){x.errors++;return o;}x.normalQuestions+=r.normal.n;x.normalInvalid+=r.normal.invalid;for(const [k,v] of Object.entries(r.normal.difficulty))x.normalDifficulty[k]=(x.normalDifficulty[k]||0)+v;x.extraCandidateQuestions+=r.extraCandidate.n;for(const p of r.school){x.schoolQuestions+=p.n;x.schoolParts++;x.keyedSchoolQuestions+=p.keyed;}return o;},{});
 console.log('QA_FOLLOWUP_JSON '+JSON.stringify({summary,followup}));
 const pedagogyGate=sessions.map(x=>{
 const protectedSchool=x.kind==='school',protectedSourceOnly=!protectedSchool&&x.n>0&&x.selection?.sourceLockedSlots===x.n&&x.selection?.protectedUnchanged===true,protectedTest=protectedSchool||protectedSourceOnly,target=x.kind==='extra'?{kolay:2,orta:4,zor:4}:{kolay:3,orta:4,zor:3};
 const d=x.mixed?x.mixed.practiceDifficulty:x.difficulty||{},actualTarget=x.mixed?x.mixed.target:target,deficit=Object.fromEntries(Object.entries(actualTarget).map(([k,n])=>[k,Math.max(0,n-(d[k]||0))]));
 const reasons=protectedSchool?(x.sourceMatch===true?[]:['source-content-changed']):protectedSourceOnly?[]:x.mixed?[
  ...(x.mixed.sourceMatch!==true?['mixed-source-content-changed']:[]),
  ...(x.mixed.sourceCount!==5||x.mixed.practiceCount!==5||!x.mixed.allPracticeEligible?['mixed-inventory-invalid']:[]),
  ...(Object.values(deficit).some(Boolean)?['mixed-practice-quota-not-met']:[]),
  ...(x.mixed.reviewRequired?['individual-review-required']:[]),
  ...(d.etiketsiz?['difficulty-unclassified']:[]),
  ...(!x.generatedDistribution?.balanced?['answer-position-imbalance']:[]),
  ...(x.duplicates?['duplicate-question']:[])
 ]:[
  ...(!x.selection?['selection-not-exercised']:[]),
  ...(x.selection?.protectedUnchanged===false?['protected-slot-changed']:[]),
  ...(Object.values(deficit).some(Boolean)?['difficulty-quota-not-met']:[]),
  ...(x.reviewRequired?['individual-review-required']:[]),
  ...((d.etiketsiz||0)>0?['difficulty-unclassified']:[]),
  ...(!x.generatedDistribution?.balanced?['answer-position-imbalance']:[]),
  ...(x.duplicates?['duplicate-question']:[])
 ];
 return {c:x.c,t:x.t,kind:x.kind,part:x.part,n:x.n,status:protectedTest?(reasons.length?'fail':'protected'):(reasons.length?'fail':'pass-provisional'),protection:protectedSchool?'school-original':protectedSourceOnly?'source-only-normal-extra':x.mixed?'mixed-original-source-and-graded-practice':null,reasons,deficit:protectedTest?null:deficit,difficulty:d,selection:x.selection,mixed:x.mixed,authored:x.authoredCount||0};
 });
 const gateSummary=pedagogyGate.reduce((o,x)=>{const c=o[x.c]??={total:0,protected:0,passed:0,failed:0,deficits:{kolay:0,orta:0,zor:0},reasons:{}};c.total++;if(x.status==='protected')c.protected++;else if(x.status==='pass-provisional')c.passed++;else c.failed++;for(const [k,n] of Object.entries(x.deficit||{}))c.deficits[k]+=n;for(const why of x.reasons)c.reasons[why]=(c.reasons[why]||0)+1;return o;},{});
 console.log('QA_PEDAGOGY_RELEASE_GATE '+JSON.stringify({total:pedagogyGate.length,protected:pedagogyGate.filter(x=>x.status==='protected').length,passed:pedagogyGate.filter(x=>x.status==='pass-provisional').length,failed:pedagogyGate.filter(x=>x.status==='fail').length,byCourse:gateSummary}));
 const report={audit,pedagogy,sessions,followup,summary,pedagogyGate,gateSummary,errors,dialogs,limitations:['Extra candidate inspection is not a proof of every final extra session.','All normal/extra topics and available school parts opened and every correct answer submitted through review and completion controls. Incorrect-answer repair and alternate selection paths require separate cases.','Question difficulty and source-page accuracy require human review.','No real student data used.']};
 fs.writeFileSync('question-quality-browser-report.json',JSON.stringify(report,null,2));
 console.log(JSON.stringify({title:audit.title,topics:audit.bankRows.length,bankErrors:audit.bankRows.filter(x=>x.error),sessions,errors,dialogs},null,2));
 assert.equal(audit.bankRows.length>0,true); const eligible=sessions.filter(x=>x.balanceAudit?.eligibleCount>0);assert.ok(eligible.length>=8,'too few generated sessions tested');const optimal=a=>!!a&&a.generated?.balanced===true&&a.generated.counts.reduce((n,x)=>n+x,0)===a.eligibleCount&&a.protectedUnchanged===true&&a.total.invalid===0;assert.ok(eligible.every(x=>optimal(x.balanceAudit)),'generated subset imbalance');assert.ok(followup.find(x=>x.scenario==='resume')?.resumeSame,'resume regression');assert.ok(followup.find(x=>x.scenario==='protected-balance')?.protectedUnchanged,'fixed-key regression');assert.ok(followup.filter(x=>['wrong-gtt','daily-wrong'].includes(x.scenario)).every(x=>x.replayMatches===true),'wrong replay substituted questions');// Release gate: fail closed when a real session or replay is missing or unbalanced.
 const allFollowups=['mixed-gtt','wrong-gtt','daily-wrong','resume','protected-balance','gds-finish','wrong-gtt-finish','daily-scoped','reward-bag','reset-audit','backup-integrity','uploaded-generated'];
 for(const name of allFollowups){
  const entry=followup.find(x=>x.scenario===name);
  assert.ok(entry&&!entry.error,'missing or failed scenario: '+name);
 }
 for(const name of ['mixed-gtt','wrong-gtt','daily-wrong']){
  const entry=followup.find(x=>x.scenario===name);
  assert.ok(entry.n>0&&entry.visible,'session did not open: '+name);
  assert.ok(entry.balanceAudit?.eligibleCount>0,'balancer not exercised: '+name);
  assert.ok(optimal(entry.balanceAudit),'nonoptimal distribution: '+name);
  if(entry.balanceAudit.eligibleCount===entry.n)
   assert.ok(Math.max(...entry.counts)-Math.min(...entry.counts)<=1,'visible session imbalance: '+name);
  if(name==='mixed-gtt')assert.ok(entry.courseSet.length>=2,'mixed GTT lost course coverage');
 }
 const upload=followup.find(x=>x.scenario==='uploaded-generated');
 assert.ok(upload.n===10&&upload.inserted&&upload.correctPreserved&&upload.optionsPreserved&&upload.eligible&&upload.balanceAudit.eligibleCount===10&&optimal(upload.balanceAudit),'uploaded generated question not balanced in real test');
 const gds=followup.find(x=>x.scenario==='gds-finish');
 const wg=followup.find(x=>x.scenario==='wrong-gtt-finish');
 const dg=followup.find(x=>x.scenario==='daily-scoped');
 console.log('QA_GTT_GDS_END_TO_END '+JSON.stringify({gds,wg,dg}));
 assert.ok(gds.homeLabel.includes('GDS')&&gds.keys.join(',')==='Fen Bilimleri|0,Matematik|0'&&gds.result.kind==='general'&&gds.result.first===gds.result.n-1&&gds.result.final===gds.result.n&&gds.result.net===gds.result.n&&gds.result.saved&&gds.result.complete&&gds.passed,'GDS completion/review/persistence');
 assert.ok(wg.scoped&&wg.first.saved&&wg.second.saved&&wg.first.storedWrongOnly&&wg.second.storedWrongOnly&&wg.first.storedKind==='repeat'&&wg.second.storedKind==='repeat'&&wg.firstStreak.every(x=>x===1)&&wg.resolved&&wg.otherCount===5,'wrong GTT mastery/analytics classification');
 assert.ok(gds.netCases&&gds.result.pointsDelta===gds.result.expectedPoints&&wg.first.pointsDelta===wg.first.expectedPoints&&wg.second.pointsDelta===wg.second.expectedPoints,'net score or reward point mismatch');
 assert.ok(gds.afterReload?.records===1&&gds.afterReload.complete&&gds.afterReload.net===gds.result.net&&gds.afterReload.points===gds.pointsAfter&&gds.afterReload.passed,'GDS persistence or duplicate reward after reload');
 const panel=gds.analysis;
 assert.ok(panel?.tabs.length===6&&panel.progress&&panel.allCount==='20 / 18 / 2'&&panel.filteredCount.split(' / ')[0]===String(panel.expected)&&panel.allIds.includes(gds.result.id)&&panel.allIds.includes('qa-past-gds')&&panel.detailCount===10&&panel.returned&&panel.dailyCount==='10 / 9 / 1'&&panel.dailyIds.includes(gds.result.id)&&!panel.dailyIds.includes('qa-past-gds')&&panel.dailyHeading.includes('Günlük Performans')&&panel.dailyBack&&panel.homeAfter,'analysis panel filters or navigation');
 const reward=followup.find(x=>x.scenario==='reward-bag'),reset=followup.find(x=>x.scenario==='reset-audit');
 console.log('QA_REWARD_RESET '+JSON.stringify({reward,reset}));
 assert.ok(reward.purchase&&reward.purchased&&reward.childReady&&reward.childCannotUse&&reward.parentCanUse&&reward.used&&reward.sushi1&&reward.sushi2&&reward.queueCorrect&&reward.firstUsed&&reward.waiting&&reward.bagCorrect&&reward.pointsPreserved&&reward.badgesPreserved,'reward purchase/bag/parent use/queue regression');
 assert.deepEqual(reward.afterReload,{balance:reward.balance,inventory:reward.inventory,queue:reward.queue,txn:reward.txn},'reward persistence');
 assert.ok(reset.nonMutating&&reset.pointsPreserved&&reset.badgesPreserved&&reset.collectionPreserved&&reset.materialsPreserved&&reset.basicReset,'basic reset snapshot regression');
 assert.equal(reset.oldProgress.length,0,'reset leaves newer learning/reward fields behind');
 assert.ok(reset.runtimeLocked&&reset.allCleared&&reset.staleBlocked&&reset.walletPreserved&&reset.rewardHistoryPreserved&&reset.reopenPreserved&&reset.repeatSafe&&reset.legacyPreserved&&reset.bagEmpty,'reset scope, reward balance or stale cross-device replay regression');
 const backup=followup.find(x=>x.scenario==='backup-integrity');
 console.log('QA_BACKUP_INTEGRITY '+JSON.stringify(backup));
 assert.ok(backup.valid&&backup.exact&&backup.badHash&&backup.badSize&&backup.badDuplicate&&backup.badState&&backup.sourceKept,'backup byte integrity and validation');
 assert.ok(dg.pool===5&&dg.sourceExact&&dg.today&&dg.scoped&&dg.noYesterday,'daily GTT date and course scope');
 assert.ok(audit.bankRows.every(r=>!r.error),'bank audit errors');
 const expectedCount=audit.bankRows.reduce((n,r)=>n+2+(r.school?.length||0),0);
 assert.equal(sessions.length,expectedCount,'topic/part coverage incomplete');
 const findings=sessions.filter(x=>x.status!=='opened'||!x.visible||!x.clickAccepted||x.invalid||x.wrongTopic||x.actualKind!==x.kind||(x.kind==='school'&&x.sourceMatch!==true)||(!x.balanceAudit||!optimal(x.balanceAudit)||x.generatedCount!==x.eligibleCount||!x.generatedDistribution?.balanced));
 const distributionByCourse=sessions.reduce((out,x)=>{const d=out[x.c]??={tests:0,generatedTests:0,generatedQuestions:0,generatedImbalanced:0,protectedOnly:0,protectedQuestions:0,schoolSourceChanged:0,wholeTestImbalanced:0};d.tests++;d.generatedTests+=Number(x.generatedCount>0);d.generatedQuestions+=x.generatedCount||0;d.generatedImbalanced+=Number(!x.generatedDistribution?.balanced);d.protectedOnly+=Number(x.generatedCount===0);d.protectedQuestions+=(x.n||0)-(x.generatedCount||0);d.schoolSourceChanged+=Number(x.kind==='school'&&x.sourceMatch!==true);d.wholeTestImbalanced+=Number(!x.balanced);return out;},{});
 console.log('QA_GENERATED_BALANCE_BY_COURSE '+JSON.stringify(distributionByCourse));
 console.log('QA_ALL_TOPICS_SUMMARY '+JSON.stringify({expectedCount,attempted:sessions.length,opened:sessions.filter(x=>x.status==='opened').length,findings,imbalanced:sessions.filter(x=>!x.balanced).map(x=>({c:x.c,t:x.t,kind:x.kind,part:x.part,counts:x.counts,eligibleCount:x.eligibleCount})),duplicates:sessions.filter(x=>x.duplicates).map(x=>({c:x.c,t:x.t,kind:x.kind,part:x.part,duplicates:x.duplicates}))}));
 assert.equal(findings.length,0,'all-topic findings require review');
 const dinSource=sessions.filter(x=>x.c==='Din Kültürü'&&x.kind==='school');
 assert.equal(dinSource.length,8);assert.ok(dinSource.every(x=>x.n===10&&x.generatedCount===10&&x.generatedDistribution.balanced));
 const readingSource=sessions.filter(x=>x.c==='Türkçe'&&x.kind==='school'&&[5,6].includes(x.t)&&x.part===0);
 assert.equal(readingSource.length,2);assert.ok(readingSource.every(x=>x.n===10&&x.generatedCount===10&&x.generatedDistribution.balanced));
 const generatedSessions=sessions.filter(x=>x.kind!=='school');
 const pedagogySummary=generatedSessions.reduce((o,x)=>{const p=o[x.c]??={sessions:0,withAuthored:0,authored:0,reviewRequired:0,difficulty:{},quotaMet:0};p.sessions++;p.withAuthored+=Number(x.authoredCount>0);p.authored+=x.authoredCount||0;p.reviewRequired+=x.reviewRequired||0;for(const [k,v] of Object.entries(x.difficulty||{}))p.difficulty[k]=(p.difficulty[k]||0)+v;const d=x.difficulty||{};p.quotaMet+=Number(d.kolay===(x.kind==='extra'?2:3)&&d.orta===4&&d.zor===(x.kind==='extra'?4:3));return o;},{});
 console.log('QA_PEDAGOGY_SESSION_SUMMARY '+JSON.stringify(pedagogySummary));
 const endToEndFailures=sessions.filter(x=>!x.full||x.full.error||x.full.initial!==x.n||x.full.pending!==0||x.full.final!==x.n||x.full.net!==x.n||!x.full.complete||!x.full.saved||x.full.kind!==x.kind).map(x=>({c:x.c,t:x.t,kind:x.kind,part:x.part,n:x.n,full:x.full}));
 console.log('QA_ALL_TOPICS_COMPLETION '+JSON.stringify({attempted:sessions.length,completed:sessions.length-endToEndFailures.length,failures:endToEndFailures}));
 assert.equal(endToEndFailures.length,0,'full test completion regression');
 assert.ok(sessions.filter(x=>x.kind==='extra'&&x.c==='Fen Bilimleri').every(x=>!x.duplicates),'duplicate science extra questions');
 for(const entry of sessions){
  if(entry.status==='no-source'&&entry.kind==='school')continue;
  assert.ok(entry.status==='opened'&&entry.n>0&&entry.visible,'session not opened: '+entry.c+'/'+entry.kind);
  assert.equal(entry.invalid,0,'invalid answer: '+entry.c+'/'+entry.kind);
  if(entry.kind!=='school'&&entry.balanceAudit?.eligibleCount===entry.n)
   assert.ok(entry.balanced,'full generated session imbalance: '+entry.c+'/'+entry.kind);
 }
 assert.deepEqual(errors,[]);
 assert.equal(sessions.length,464,'464-session baseline changed: verify inventory before release');
 assert.equal(pedagogyGate.filter(x=>x.status==='fail').length,0,'Pedagogical release blocked: see individual session reasons in report; provisional labels still require content review');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});

// Revalidate 459-item authored bank after all German and English topic additions.

// Revalidate all sessions with the expanded 549-item bank, including all 30 religion and biography topics.

// Recheck all 464 sessions with 1,032 curriculum practice items, including the expanded mathematics bank.

// Check that generated core extra selections prefer a fresh, graded set without replacing explicit source tests.

// Recheck all 464 sessions with 1,312 authored items after expansion of science and social studies.

// Verify all 464 sessions after adding the full 22-topic Turkish practice bank (1,455 authored items overall).

// Final inventory regression: 1,458 graded practice items and independently checked mixed-source halves.

// Trigger isolated 464-session regression after individual reviews of mathematics, Turkish, religion and languages; no deployment.
