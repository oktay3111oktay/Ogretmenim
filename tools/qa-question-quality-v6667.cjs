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
     return {c,t,kind,n:qs.length,counts,invalid,actualKind:session?.kind||null,visible:!!document.querySelector('.answer'),status:qs.length?'opened':'not-opened',balanced:qs.length>0&&Math.max(...counts)-Math.min(...counts)<=1};
    }catch(e){return {c,t,kind,status:'error',error:String(e)};}
   },{c,t:row.t,kind});sessions.push(result);
  }
 }
 const report={audit,sessions,errors,dialogs,limitations:['Extra candidate inspection is not a proof of every final extra session.','Sessions are sampled per course/type; GTT/GDS and resume flows require separate cases.','Question difficulty and source-page accuracy require human review.','No real student data used.']};
 fs.writeFileSync('question-quality-browser-report.json',JSON.stringify(report,null,2));
 console.log(JSON.stringify({title:audit.title,topics:audit.bankRows.length,bankErrors:audit.bankRows.filter(x=>x.error),sessions,errors,dialogs},null,2));
 assert.equal(audit.bankRows.length>0,true);
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
