/* V6.65.5: corrected source snapshots and evidence-based historical score audit. */
(()=>{
'use strict';
const deep=window.__DURU_TURKISH_DEEP_V6653__,fen=window.__DURU_FENOMEN_V6520__,api=window.__DURU_V651_TEST__;
const norm=x=>String(x??'').trim();
const fenById=new Map((fen?.questions||[]).map(q=>[q.id,q]));
const sources=new Map();
const register=q=>{if(q?.privateSource?.sourceId&&q.prompt)sources.set(q.privateSource.sourceId+'|'+q.prompt,q);};
for(const c of ['Matematik','Türkçe','Fen Bilimleri'])for(let t=0;t<(topics[c]||[]).length;t++)for(const q of window.__DURU_V649_TEST__?.school?.(c,t)||[])register(q);
for(const t of window.DURU_TURKISH_V6520?.schoolTopics||[])for(const q of t.schoolQuestions||[])register(q);
function fix(q){
 if(!q||typeof q!=='object')return q;
 const sid=q.privateSource?.sourceId||q.sourceId||'';
 if(deep?.isInvalid(q))return null;
 let current;
 if(/^fenomen/i.test(sid)||/^FENOMEN-/.test(q.id||'')){
  const match=norm(q.prompt).match(/Fenomen Test (\d+),\s*(\d+)\./i);
  current=fenById.get(q.id)|| (match&&fenById.get('FENOMEN-'+match[1]+'-'+match[2]));
 }
 if(!current)current=sources.get(sid+'|'+q.prompt);
 if(current)return {...q,answer:current.answer,explain:current.explain,privateSource:current.privateSource,visualUrl:current.visualUrl,sourceLabel:current.sourceLabel,sourceKind:current.sourceKind};
 return deep?.resolve(q)||q;
}
function regrade(qs,answers){
 if(!Array.isArray(qs)||!qs.length||!Array.isArray(answers)||answers.length!==qs.length||qs.some((q,i)=>!q||answers[i]==null))return null;
 let oldCorrect=0,correct=0,total=0;const changes=[];
 qs.forEach((q,i)=>{const old=norm(q.answer)===norm(answers[i]),next=fix(q);oldCorrect+=Number(old);
 if(!next){changes.push({prompt:q.prompt,chosen:answers[i],oldAnswer:q.answer,newAnswer:null,status:'iptal'});return;}
 const ok=norm(next.answer)===norm(answers[i]);total++;correct+=Number(ok);
 if(next.answer!==q.answer)changes.push({prompt:q.prompt,chosen:answers[i],oldAnswer:q.answer,newAnswer:next.answer,status:ok?'doğru':'yanlış'});});
 return {oldCorrect,oldTotal:qs.length,oldScore:Math.round(100*oldCorrect/qs.length),correct,total,score:total?Math.round(100*correct/total):null,changes};
}
const LEDGER='duru_score_audit_attempts_v6655';
function read(){try{return JSON.parse(localStorage.getItem(LEDGER)||'[]')||[]}catch(e){return[]}}
function saveAttempt(s){
 if(!s||s._scoreAuditIdV6655||!Array.isArray(s.qs)||!Array.isArray(s.answers)||s.qs.length!==s.answers.length||s.answers.some(a=>a==null))return;
 if(!s.qs.some(q=>q.privateSource?.sourceId||q.sourceId))return;
 const row={id:globalThis.crypto?.randomUUID?.()||Date.now()+'-'+Math.random(),date:new Date().toISOString(),kind:s.kind,qs:s.qs.map(q=>({id:q.id,c:q.c,t:q.t,prompt:q.prompt,answer:q.answer,privateSource:q.privateSource,sourceId:q.sourceId})),answers:[...s.answers]};
 try{const rows=read();rows.push(row);localStorage.setItem(LEDGER,JSON.stringify(rows));s._scoreAuditIdV6655=row.id}catch(e){console.warn('Puan denetimi kaydedilemedi',e)}
}
function report(){
 const wrong=(state.wrongQuestionLogV651||[]).map(q=>{const n=fix(q);return {id:q.eventId,prompt:q.prompt,date:q.loggedAt,chosen:q.chosen,oldAnswer:q.answer,newAnswer:n?.answer??null,status:!n?'iptal':norm(n.answer)===norm(q.chosen)&&q.chosen!=null?'doğru':n.answer!==q.answer?'anahtar değişti; yanlış':'değişmedi'};}).filter(x=>x.status!=='değişmedi');
 const rows=[...read()];const add=(s,date)=>{if(s?.qs&&Array.isArray(s.answers)&&s.qs.length===s.answers.length&&s.answers.every(a=>a!=null)&&s.qs.some(q=>q.privateSource||q.sourceId))rows.push({id:s._scoreAuditIdV6655||'retained-'+rows.length,date,kind:s.kind,qs:s.qs,answers:s.answers})};
 add(state.pendingSession?.session,state.pendingSession?.date||'Saklanan oturum');
 for(const r of Object.values(state.optionalRetrySessionsV6516||{}))add(r?.session,r?.updatedAt||'Saklanan oturum');
 try{const r=JSON.parse(localStorage.getItem('duru_teacher_active_test_v617')||'null');add(r?.session,r?.updatedAt||'Aktif oturum')}catch(e){}
 const seen=new Set(),attempts=[];
 for(const row of rows){if(seen.has(row.id))continue;seen.add(row.id);const result=regrade(row.qs,row.answers);if(result)attempts.push({id:row.id,date:row.date,kind:row.kind,...result})}
 return {wrong,attempts,correctedWrong:wrong.filter(x=>x.status==='doğru').length,voidWrong:wrong.filter(x=>x.status==='iptal').length,legacyExactRegradeUnavailable:true};
}
if(typeof window.initialResult==='function'){const before=window.initialResult;window.initialResult=initialResult=function(){try{saveAttempt(session)}catch(e){console.warn(e)}return before.apply(this,arguments)}}
if(api&&typeof api.wrongPool==='function'){const before=api.wrongPool;api.wrongPool=function(scope=''){
 const evidence=new Map();
 for(const row of state.wrongQuestionLogV651||[]){const corrected=fix(row);if(!corrected)continue;const k=String(row.privateSource?.sourceId||row.sourceId||'')+'|'+row.prompt;
 const counts=evidence.get(k)||{wrong:0,correct:0};if(row.chosen!=null&&norm(row.chosen)===norm(corrected.answer))counts.correct++;else counts.wrong++;evidence.set(k,counts);}
 return before.call(this,scope).flatMap(q=>{const n=fix(q);if(!n)return [];const k=String(q.privateSource?.sourceId||q.sourceId||'')+'|'+q.prompt;const ev=evidence.get(k);
 if(ev?.correct&&!ev.wrong)return [];
 return [n.answer!==q.answer?{...n,id:api.questionId(n)}:n];});
}}
function show(){
 const r=report(),box=document.createElement('section');box.id='score-audit-v6655';box.className='card';
 const title=document.createElement('h2');title.textContent='Geçmiş test puanı denetimi';box.append(title);
 const p=document.createElement('p');p.textContent='Tam cevap kaydı olan '+r.attempts.length+' oturum yeniden hesaplandı. Yanlış işaretlenmiş '+r.correctedWrong+' cevap ve '+r.voidWrong+' iptal edilen soru kaydı tespit edildi. Eski toplu puanlar eksik cevap kaydı nedeniyle kesin olarak hesaplanamaz. Yıldız ve geçmiş kayıtlar korunur.';box.append(p);
 const list=document.createElement('details');const sum=document.createElement('summary');sum.textContent='Denetim ayrıntıları';list.append(sum);
 for(const x of r.attempts.filter(x=>x.changes.length)){const row=document.createElement('p');row.textContent=x.date+' · '+x.oldCorrect+'/'+x.oldTotal+' → '+x.correct+'/'+x.total+' · '+x.oldScore+'% → '+(x.score===null?'İptal':x.score+'%');list.append(row)}
 for(const x of r.wrong){const row=document.createElement('p');row.textContent=(x.date||'')+' · '+x.prompt+' · Seçim: '+(x.chosen??'boş')+' · Eski: '+x.oldAnswer+' · Yeni: '+(x.newAnswer??'iptal')+' · '+x.status;list.append(row)}
 box.append(list);return box;
}
function mount(){if(document.querySelector('#score-audit-v6655'))return;const root=document.querySelector('#app');if(root)root.append(show())}
if(typeof window.parentView==='function'){const before=window.parentView;window.parentView=parentView=function(){const result=before.apply(this,arguments);mount();return result}}
window.__DURU_SCORE_AUDIT_V6655__={fix,regrade,report,saveAttempt};
})();