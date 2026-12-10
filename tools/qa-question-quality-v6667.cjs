const {chromium}=require('playwright');
const fs=require('node:fs');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
 const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 const errors=[],dialogs=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('dialog',d=>{dialogs.push(d.message());d.dismiss().catch(()=>{});});
 await page.addInitScript(()=>{window.__DURU_SYNC_TEST_MODE__=true;localStorage.setItem('duru_teacher_reset_v6_5',JSON.stringify({points:321,badges:[],collection:{},materials:{},done:{},history:{},scores:{},mistakes:{},unlockAllV651:true,migrations:{mathOfficialV67:true}}));});
 await page.goto('http://localhost:8765',{waitUntil:'domcontentloaded',timeout:120000});
 await page.waitForFunction(()=>window.__DURU_CORE_V6570__&&window.__DURU_LANGUAGE_V6550_TEST__&&window.__DURU_RELIGION_V6560__&&window.__DURU_PERF_V6657__,undefined,{timeout:60000});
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
    const extra=v651.extraQuestions(c,t);
    bankRows.push({c,t,title:c==='Türkçe'?tr.curriculum[t].title:topics[c][t][0],normal:measure(normal),extraCandidate:measure(extra),school:schools.map(measure)});
    }catch(e){bankRows.push({c,t,error:String(e)});}
   }
  }
  return {title:document.title,bankRows,points:state.points};
 });
 const sessions=[];
 for(const c of ['Matematik','Türkçe','Fen Bilimleri','Sosyal Bilgiler','Almanca','İngilizce','Din Kültürü','Peygamberimizin Hayatı']){
  for(const kind of ['normal','extra','school']){
   const row=audit.bankRows.find(r=>r.c===c&&(kind!=='school'||r.school?.length));
   if(!row){sessions.push({c,kind,status:'no-source'});continue;}
   // Each case gets a fresh isolated synthetic student. No cloud connection or real backup.
   await page.reload({waitUntil:'domcontentloaded',timeout:120000});
   await page.waitForFunction(()=>!!window.__DURU_PERF_V6657__);
   const result=await page.evaluate(({c,t,kind})=>{
    try{
     state.unlockAllV651=true;state.done=state.done||{};
     for(let i=0;i<=(topics[c]?.length||0);i++)state.done[c+'|'+i]='2026-12-10T00:00:00Z';
     if(c==='Türkçe'){state.turkishV6520=state.turkishV6520||{};state.turkishV6520.completed=Object.fromEntries(window.__DURU_TURKISH_V6520_TEST__.curriculum.map(x=>[x.id,'2026-12-10T00:00:00Z']));}
     delete state.pendingSession;state.optionalRetrySessionsV6516={};localStorage.removeItem('duru_teacher_active_test_v617');session=null;
     if(kind==='school'){if(c==='Türkçe')window.startTurkishSchoolV6520(t);else window.startSchoolTestV6519(c,t,0);}else startQuiz(c,t,kind);
     const qs=session?.qs||[],counts=[0,0,0,0];let invalid=0;
     for(const q of qs){const p=q.options.indexOf(q.answer);if(p<0||p>3)invalid++;else counts[p]++;}
     return {c,t,kind,n:qs.length,counts,invalid,actualKind:session?.kind||null,visible:!!document.querySelector('.answer'),status:qs.length?'opened':'not-opened',balanceAudit:window.__DURU_QA_LAST_BALANCE__||null,balanced:qs.length>0&&Math.max(...counts)-Math.min(...counts)<=1};
    }catch(e){return {c,t,kind,status:'error',error:String(e)};}
   },{c,t:row.t,kind});sessions.push(result);
  }
 }
 const followup=[];
 const extraCases=['mixed-gtt','wrong-gtt','daily-wrong','resume','protected-balance'];
 const prototype=fs.readFileSync('tools/question-quality-draft-v6667.cjs','utf8');
 for(const scenario of extraCases){
  const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  try{
  await ctx.addInitScript(()=>{window.__DURU_SYNC_TEST_MODE__=true;if(!localStorage.getItem('qa-seeded')){localStorage.setItem('qa-seeded','yes');localStorage.setItem('duru_teacher_reset_v6_5',JSON.stringify({points:321,done:{},history:{},scores:{},mistakes:{},badges:[],collection:{},materials:{},unlockAllV651:true,migrations:{mathOfficialV67:true}}));}});
  const p=await ctx.newPage();p.on('pageerror',e=>errors.push(scenario+': '+e.message));p.on('dialog',d=>{dialogs.push(scenario+': '+d.message());d.dismiss().catch(()=>{});});
  await p.goto('http://localhost:8765',{waitUntil:'domcontentloaded',timeout:120000});await p.waitForFunction(()=>!!window.__DURU_PERF_V6657__);
  await p.addScriptTag({content:prototype});
  const result=await p.evaluate(({scenario})=>{
   const sample=()=>Array.from({length:10},(_,i)=>({id:'qa-mixed-'+i,c:i%2?'Türkçe':'Matematik',t:0,prompt:'Deneme '+i,answer:'doğru',options:['doğru','yanlış bir','yanlış iki','yanlış üç'],origin:'qa-original-draft',_qaGeneratedV6667:true}));
   const info=()=>{let qs=session?.qs||[],counts=[0,0,0,0];for(let q of qs){let p=q.options.indexOf(q.answer);if(p>=0)counts[p]++;}return {n:qs.length,counts,kind:session?.kind||null,courseSet:[...new Set(qs.map(q=>q.c))],visible:!!document.querySelector('.answer'),options:qs.map(q=>q.options),ids:qs.map(q=>q.id),index:session?.idx,selected:typeof chosenAnswer==='undefined'?null:chosenAnswer};};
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
  delete result.options;delete result.ids;followup.push(result);
  }catch(e){followup.push({scenario,error:String(e)});}finally{await ctx.close();}
 }
 const summary=audit.bankRows.reduce((o,r)=>{const x=o[r.c]??={topics:0,normalQuestions:0,normalInvalid:0,normalDifficulty:{},extraCandidateQuestions:0,schoolQuestions:0,schoolParts:0,keyedSchoolQuestions:0,errors:0};x.topics++;if(r.error){x.errors++;return o;}x.normalQuestions+=r.normal.n;x.normalInvalid+=r.normal.invalid;for(const [k,v] of Object.entries(r.normal.difficulty))x.normalDifficulty[k]=(x.normalDifficulty[k]||0)+v;x.extraCandidateQuestions+=r.extraCandidate.n;for(const p of r.school){x.schoolQuestions+=p.n;x.schoolParts++;x.keyedSchoolQuestions+=p.keyed;}return o;},{});
 console.log('QA_FOLLOWUP_JSON '+JSON.stringify({summary,followup}));
 const report={audit,sessions,followup,summary,errors,dialogs,limitations:['Extra candidate inspection is not a proof of every final extra session.','Sessions are sampled per course/type; GTT/GDS and resume flows require separate cases.','Question difficulty and source-page accuracy require human review.','No real student data used.']};
 fs.writeFileSync('question-quality-browser-report.json',JSON.stringify(report,null,2));
 console.log(JSON.stringify({title:audit.title,topics:audit.bankRows.length,bankErrors:audit.bankRows.filter(x=>x.error),sessions,errors,dialogs},null,2));
 assert.equal(audit.bankRows.length>0,true); const eligible=sessions.filter(x=>x.balanceAudit?.eligibleCount>0);assert.ok(eligible.length>=8,'too few generated sessions tested');assert.ok(eligible.every(x=>x.balanceAudit.generated.balanced),'generated imbalance');assert.ok(followup.find(x=>x.scenario==='resume')?.resumeSame,'resume regression');assert.ok(followup.find(x=>x.scenario==='protected-balance')?.protectedUnchanged,'fixed-key regression');assert.ok(followup.filter(x=>['wrong-gtt','daily-wrong'].includes(x.scenario)).every(x=>x.replayMatches===true),'wrong replay substituted questions');// Release gate: fail closed when a real session or replay is missing or unbalanced.
 const allFollowups=['mixed-gtt','wrong-gtt','daily-wrong','resume','protected-balance'];
 for(const name of allFollowups){
  const entry=followup.find(x=>x.scenario===name);
  assert.ok(entry&&!entry.error,'missing or failed scenario: '+name);
 }
 for(const name of ['mixed-gtt','wrong-gtt','daily-wrong']){
  const entry=followup.find(x=>x.scenario===name);
  assert.ok(entry.n>0&&entry.visible,'session did not open: '+name);
  assert.ok(entry.balanceAudit?.eligibleCount>0,'balancer not exercised: '+name);
  assert.ok(entry.balanceAudit.generated.balanced,'generated imbalance: '+name);
  if(entry.balanceAudit.eligibleCount===entry.n)
   assert.ok(Math.max(...entry.counts)-Math.min(...entry.counts)<=1,'visible session imbalance: '+name);
  if(name==='mixed-gtt')assert.ok(entry.courseSet.length>=2,'mixed GTT lost course coverage');
 }
 assert.ok(audit.bankRows.every(r=>!r.error),'bank audit errors');
 for(const entry of sessions){
  if(entry.status==='no-source'&&entry.kind==='school')continue;
  assert.ok(entry.status==='opened'&&entry.n>0&&entry.visible,'session not opened: '+entry.c+'/'+entry.kind);
  assert.equal(entry.invalid,0,'invalid answer: '+entry.c+'/'+entry.kind);
  if(entry.kind!=='school'&&entry.balanceAudit?.eligibleCount===entry.n)
   assert.ok(entry.balanced,'full generated session imbalance: '+entry.c+'/'+entry.kind);
 }
 assert.deepEqual(errors,[]);
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
