/* V6.67.7: staged topic practice, adaptive targets and source/learning coverage. */
(function(root){
'use strict';
const norm=s=>String(s??'').normalize('NFKC').toLocaleLowerCase('tr-TR').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const fingerprint=q=>norm(q.prompt)+'|'+String(q.visualUrl||'');
// Explicit outcome identifiers are preferred. Recognize the reversible definition
// templates and compare near-identical stems with the same answer conservatively.
function concept(q){
 const d=String(q.prompt||'').match(/^“([^”]+)” açıklaması hangi kavram veya örnekle eşleşir\?/);
 const t=String(q.prompt||'').match(/^“([^”]+)” kavramı aşağıdakilerden hangisini ifade eder\?/);
 if(d||t)return 'definition|'+norm(d?d[1]:q.answer)+'|'+norm(d?q.answer:t[1]);
 return String(q.outcomeId||q.kazanimId||q.conceptId||'')?'outcome|'+String(q.outcomeId||q.kazanimId||q.conceptId):'question|'+fingerprint(q);
}
const tokenSet=q=>new Set(norm(q.prompt).split(' ').filter(Boolean));
function similar(a,b){
 if(fingerprint(a)===fingerprint(b)||concept(a)===concept(b))return true;
 if(norm(a.answer)!==norm(b.answer))return false;
 const x=tokenSet(a),y=tokenSet(b);let common=0;
 for(const v of x)if(y.has(v))common++;
 return Math.min(x.size,y.size)>=5&&common/(x.size+y.size-common)>=.85;
}
const levels=['kolay','orta','zor'];
const clamp=n=>Number.isFinite(n)?Math.max(0,Math.min(100,n)):70;
function quotas(stage,score){
 score=clamp(score);if(stage===1)return [4,4,2];
 if(stage===2)return score>=90?[1,4,5]:score<50?[4,5,1]:score<70?[3,5,2]:[2,5,3];
 if(stage===3)return score>=90?[0,3,7]:score<50?[3,5,2]:score<70?[2,5,3]:[1,4,5];
 return score>=90?[0,3,7]:score<50?[5,4,1]:score<70?[3,5,2]:[2,5,3];
}
const qid=q=>String(q.c||'')+'|'+Number(q.t)+'|'+String(q.prompt||'')+'|'+String(q.answer||'');
const oldId=q=>qid(q).normalize('NFKC').toLocaleLowerCase('tr-TR').replace(/\s+/g,' ').trim();
const valid=q=>!!q?.prompt?.trim()&&Array.isArray(q.options)&&q.options.length===4&&new Set(q.options).size===4&&q.options.filter(o=>o===q.answer).length===1;
const original=q=>q.privateSource||q.sourceId||q.din511Source||q.deepPageVerifiedV6653||q.optionOrderLocked||q.originalSourceQuestion||q.fixedAnswerKey||q.externalAnswerKey||q.answerKeyUploaded||q.visualUrl||q.schoolSource||q.sourceKind==='source-exact'||q.sourceType==='school';
const clone=q=>({...q,options:[...q.options]});
function select(rows,used,quota,priority=()=>0){
 const seen=new Set(),fresh=[];
 for(const q of rows){const f=fingerprint(q);if(!valid(q)||!f||seen.has(f)||used.has(f)||used.has(oldId(q))||used.has(q.id))continue;seen.add(f);fresh.push(q)}
 fresh.sort((a,b)=>priority(b)-priority(a));
 const selected=[],picked=new Set(),counts=[0,0,0],sources=new Set();
 const take=q=>{if(selected.some(x=>similar(x,q)))return false;selected.push(clone(q));picked.add(fingerprint(q));if(q._source6673)sources.add(q._source6673);const i=levels.indexOf(q.difficulty);if(i>=0)counts[i]++};
 // Give each uncovered source a slot before drawing additional questions from any one source.
 for(const q of fresh){const i=levels.indexOf(q.difficulty);if(priority(q)>1&&q._source6673&&!sources.has(q._source6673)&&i>=0&&counts[i]<quota[i]&&selected.length<10)take(q)}
 // Unknown or unavailable difficulty never silently excludes an uncovered source.
 for(const q of fresh){if(priority(q)>1&&q._source6673&&!sources.has(q._source6673)&&selected.length<10)take(q)}
 for(const q of fresh){const i=levels.indexOf(q.difficulty);if(priority(q)>0&&!picked.has(fingerprint(q))&&i>=0&&counts[i]<quota[i]&&selected.length<10)take(q)}
 for(let i=0;i<3;i++)for(const q of fresh){if(counts[i]>=quota[i]||selected.length>=10)break;if(q.difficulty===levels[i]&&!picked.has(fingerprint(q)))take(q)}
 // Prefer a genuine question over mislabelling difficulty. Deficits are returned for QA.
 for(const q of fresh){if(selected.length===10)break;if(!picked.has(fingerprint(q)))take(q)}
 // Exhausting novel questions must not lock a topic. Prefer a prior question
 // only after all eligible fresh variants have been exhausted.
 for(const q of rows){if(selected.length===10)break;if(valid(q)&&!picked.has(fingerprint(q)))take(q)}
 return {rows:selected,counts,deficit:quota.map((x,i)=>Math.max(0,x-counts[i])),available:fresh.length};
}
const core={quotas,select,fingerprint,oldId,valid,concept,similar};
if(typeof module==='object'&&module.exports){module.exports=core;return}
const api=root.__DURU_V651_TEST__,ped=root.__DURU_PEDAGOGY_V6668__,flow=root.__DURU_V6521_TEST_FLOW__;
const k=(c,t)=>c+'|'+Number(t),rk=(c,t,n)=>k(c,t)+'|'+n;
function map(field){if(!state[field]||typeof state[field]!=='object')state[field]={};return state[field]}
const results=()=>map('stagedResultsV6673'),seen=()=>map('stagedSeenV6673'),coverage=()=>map('sourceCoverageV6673'),extraStats=()=>map('stagedExtraScoreV6673'),extraRuns=()=>map('stagedExtraRunsV6676'),mastery=()=>map('stagedMasteryV6676');
function result(c,t,n){
 const saved=results()[rk(c,t,n)];if(saved)return saved;
 if(n===1&&done(c,t)){
  const tr=root.__DURU_TURKISH_V6520_TEST__,id=tr?.item?.(t)?.id;const old=c==='Türkçe'?state.turkishV6520?.history?.[id]?.[0]:state.history?.[k(c,t)]?.[0];return {legacy:true,score:Number.isFinite(old?.score)?old.score:null,completedAt:state.done?.[k(c,t)]||true};
 }
 return null;
}
function count(c,t){return [1,2,3].filter(n=>result(c,t,n)).length}
function accessible(c,t){return root.topicAccessibleV651(c,t)}
function schoolDone(c,t){return c==='Türkçe'?root.__DURU_TURKISH_V6520_TEST__.schoolComplete(t):api.schoolRequirementDone(c,t)}
function stageOpen(c,t,n){return accessible(c,t)&&(n===1||!!result(c,t,n-1))}
function score(c,t,n){return n===4?(extraStats()[k(c,t)]?.score??result(c,t,3)?.score??70):(result(c,t,n-1)?.score??70)}
function sourceRows(c,t){
 return (state.materials?.[k(c,t)]||[]).flatMap((item,i)=>{
  const sid=String(item.fileHash||item.blobId||item.id||item.name||i);
  return (item.approvedQuestionsV6640||[]).map(q=>({...q,c,t,sourceCourseId:c,sourceTopicId:t,_source6673:k(c,t)+'|'+sid,_sourceName6673:item.name||'Kaynak'}))
 });
}
function currentSourceQuestions(c,t){return [...new Set(sourceRows(c,t).filter(valid).map(fingerprint))].sort()}
function extraAllowance(c,t){
 const key=k(c,t),now=currentSourceQuestions(c,t);
 const all=Object.values(extraRuns()).filter(r=>r.topic===key).sort((a,b)=>String(a.at).localeCompare(String(b.at)));
 const last=all[all.length-1];
 if(!last)return {cycle:'initial',limit:3,used:0,remaining:3,snapshot:now};
 const records=all.filter(r=>r.cycle===last.cycle),used=records.length,limit=last.limit;
 if(used<limit)return {cycle:last.cycle,limit,used,remaining:limit-used,snapshot:last.snapshot||[]};
 const before=new Set(last.snapshot||[]),fresh=now.filter(q=>!before.has(q));
 const nextLimit=Math.min(3,Math.ceil(fresh.length/10));
 return nextLimit?{cycle:'after|'+last.id,limit:nextLimit,used:0,remaining:nextLimit,snapshot:now}:{cycle:last.cycle,limit,used,remaining:0,snapshot:last.snapshot||[]};
}
function recordExtra(c,t,s){
 const id=String(s._sessionIdV648||s._performanceV6657?.id||s._stagedExtraIdV6676||'');
 if(!id||extraRuns()[id])return;
 const a=extraAllowance(c,t);if(a.remaining<=0)return;
 // Initial period includes the source state at the time all initial rights are consumed.
 const snapshot=a.cycle==='initial'?currentSourceQuestions(c,t):a.snapshot;
 extraRuns()[id]={id,topic:k(c,t),cycle:a.cycle,limit:a.limit,snapshot,at:new Date().toISOString()};
}
function modeFor(stage){return stage===4?'extra':'test'+stage}
function covKey(q,mode){return q._source6673+'|'+mode+'|'+fingerprint(q)}
function needed(q,mode){return !!q._source6673&&!coverage()[covKey(q,mode)]}
function sourcePriority(q,mode){
 const record=mastery()[k(q.c,q.t)+'|'+concept(q)];
 if(q._source6673&&needed(q,mode))return 100;
 if(record?.needsPractice)return 50;
 if(!record)return 20;
 if(record.correctCount<2)return 10;
 return q._source6673?1:0;
}
function actual(c,t){
 const base=api.candidatePool(c,t);
 const direct=['Matematik','Fen Bilimleri','Sosyal Bilgiler'].includes(c)?root.__DURU_CORE_V6570__?.normalBank?.(c,t)||[]:[];
 const lang=['Almanca','İngilizce'].includes(c)?root.__DURU_LANGUAGE_V6550_TEST__?.bank?.(c,t)||[]:[];
 const rel=['Din Kültürü','Peygamberimizin Hayatı'].includes(c)?root.__DURU_RELIGION_V6560__?.bank?.(c,t)||[]:[];
 const tr=c==='Türkçe'?(root.__DURU_TURKISH_V6520_TEST__?.item?.(t)?.topicQuestions||[]):[];
 const source=sourceRows(c,t);
 return [...source,...ped.enrich(c,t,[...direct,...lang,...rel,...tr,...base])]
   .filter(q=>q.c===c&&Number(q.t)===Number(t)&&((!original(q)&&!q.privateSource&&!q.sourceId&&!q.din511Source)||!!q._source6673))
   .map(q=>ped.classify(q));
}
function usedSet(c,t,stage){
 const key=k(c,t),a=Object.keys(seen()).filter(x=>x.startsWith(key+'|')).map(x=>x.slice(key.length+1));
 const history=[...(state.normalQuestionHistoryV651?.[key]||[]),...(state.extraQuestionHistoryV651?.[key]||[])];
 return new Set([...a,...history]);
}
function plan(c,t,stage){
 const mode=modeFor(stage),rows=actual(c,t),used=usedSet(c,t,stage),quota=quotas(stage,score(c,t,stage));
 let out=select(rows,used,quota,q=>sourcePriority(q,mode));
 // A pending source with unknown difficulty is not silently excluded: reserve one slot.
 const fresh=rows.find(q=>needed(q,mode)&&valid(q)&&!used.has(fingerprint(q))&&!used.has(oldId(q))&&!out.rows.some(x=>fingerprint(x)===fingerprint(q)));
 if(fresh&&out.rows.length===10&&!out.rows.some(q=>needed(q,mode))){
  const at=out.rows.findIndex(q=>!q._source6673&&q.difficulty===fresh.difficulty);
  const i=at>=0?at:out.rows.findIndex(q=>!q._source6673);
  if(i>=0&&!out.rows.some((q,j)=>j!==i&&similar(q,fresh))){out.rows[i]=clone(fresh);out.counts=levels.map(d=>out.rows.filter(q=>q.difficulty===d).length);out.deficit=quota.map((n,j)=>Math.max(0,n-out.counts[j]))}
 }
 return {...out,quota};
}
function remember(s,mode){
 if(s._stageRememberedV6676)return;s._stageRememberedV6676=true;
 for(const [i,q] of (s.qs||[]).entries()){
  if(!topics[q.c]?.[q.t])continue;
  const conceptKey=k(q.c,q.t)+'|'+concept(q),old=mastery()[conceptKey]||{correctCount:0};
  const first=s._performanceV6657?.questions?.[i]?.first??s.answers?.[i];
  const correct=first===q.answer;
  mastery()[conceptKey]={correctCount:Number(old.correctCount||0)+(correct?1:0),needsPractice:!correct,at:new Date().toISOString()};

  const key=k(q.c,q.t);if(mode!=='gtt'&&mode!=='gds')seen()[key+'|'+fingerprint(q)]=true;
  if(q._source6673)coverage()[covKey(q,mode)]={source:q._source6673,course:q.c,topic:q.t,mode,question:fingerprint(q),firstCorrect:correct,at:new Date().toISOString()};
 }
}
function firstScore(s){
 const rows=s._performanceV6657?.questions;
 if(rows?.length&&rows.every(q=>q.first!=null))return Math.round(100*rows.filter(q=>q.first===q.answer).length/rows.length);
 return Math.round(100*s.initial/(s.qs?.length||1));
}
function stageOf(s){return Number(s?.qs?.[0]?._topicStageV6673||0)}
function start(c,t,n){
 t=Number(t);n=Number(n);
 if(!topics[c]?.[t]||n<1||n>4)return;
 if(n===4?count(c,t)!==3||!accessible(c,t)||extraAllowance(c,t).remaining<=0:!stageOpen(c,t,n)||!!result(c,t,n))return alert(n===4?'Önce Test 1, 2 ve 3 tamamlanmalı.':'Önce bir önceki testi tamamla ve yanlışlarını düzelt.');
 // Resume the existing saved attempt, not a regenerated question set.
 if(flow?.resumeForStart(c,t,n===4?'extra':'normal'))return true;
 if(state.pendingSession||savedTestV617())return alert('Önce açık testi tamamla veya duraklat.');
 const selected=plan(c,t,n);root.__DURU_STAGED_LAST_PLAN__={c,t,n,...selected,rows:undefined};
 if(selected.rows.length!==10)return alert('Bu konu için 10 farklı doğrulanmış soru bulunamadı. Yeni kaynak veya soru gereklidir.');
 course=c;topic=t;
 const rows=selected.rows.map(q=>({...q,...(n===4?{}:{_topicStageV6673:n}),_practiceModeV6673:modeFor(n)}));
 const started=startSession(rows,n===4?'extra':'normal',[k(c,t)]);if(n===4&&session?.kind==='extra'){session._stagedExtraIdV6676=session._stagedExtraIdV6676||('extra-'+Date.now()+'-'+Math.random().toString(36).slice(2));persist()}return started;
}
const priorQuiz=root.startQuiz;
root.startQuiz=startQuiz=function(c,t,kind){if(kind==='normal'){const n=[1,2,3].find(n=>!result(c,t,n));return n?start(c,t,n):start(c,t,4);}if(kind==='extra')return start(c,t,4);return priorQuiz.apply(this,arguments)};
const priorSchool=root.startSchoolTestV6519;
root.startSchoolTestV6519=function(c,t){if(count(c,t)!==3&&!done(c,t))return alert('Önce üç konu testini tamamla.');return priorSchool.apply(this,arguments)};
const prevFinish=root.finishSession;
root.finishSession=finishSession=function(){
 const s=session;if(s?.kind==='normal'&&!stageOf(s)&&!done(s.qs?.[0]?.c,s.qs?.[0]?.t))for(const q of s.qs||[])q._topicStageV6673=1;const n=stageOf(s),mode=s?.qs?.[0]?._practiceModeV6673;
 if(s?.qs?.length&&!s.pending?.length&&s.answers?.length===s.qs.length){
  if(n>=1&&n<=3){
   const q=s.qs[0];if(q.c==='Türkçe'&&n===3&&!s._turkishV6520)s._turkishV6520={topicId:root.__DURU_TURKISH_V6520_TEST__.item(q.t).id,index:q.t,kind:'normal'};const id=rk(q.c,q.t,n);if(!results()[id])results()[id]={score:firstScore(s),completedAt:new Date().toISOString()};
   remember(s,'test'+n);
  }else if(s.kind==='extra'){const q=s.qs[0];recordExtra(q.c,q.t,s);extraStats()[k(q.c,q.t)]={score:firstScore(s),completedAt:new Date().toISOString()};remember(s,'extra')}
  else if(s.kind==='general'&&!s._wrongOnlyV651)remember(s,mode||s.qs.find(q=>q._practiceModeV6673)?._practiceModeV6673||'gtt');
  persist();
 }
 return prevFinish.apply(this,arguments);
};
// Preserve test lengths, original school/source-key tests, and wrong-only GTT.
function injectGeneral(qs,keys,mode){
 const list=qs.map(clone),active=new Set(list.map(fingerprint));
 const queue=[];
 for(const key of keys||[]){const at=String(key).lastIndexOf('|'),c=key.slice(0,at),t=Number(key.slice(at+1));if(!done(c,t)||!schoolDone(c,t))continue;
  for(const q of sourceRows(c,t))if(valid(q)&&needed(q,mode)){
   const exact=list.findIndex(x=>x.c===q.c&&Number(x.t)===Number(q.t)&&fingerprint(x)===fingerprint(q)&&x.answer===q.answer&&!original(x));
   if(exact>=0){list[exact]={...list[exact],_source6673:q._source6673,_sourceName6673:q._sourceName6673};continue}
   if(!active.has(fingerprint(q)))queue.push(ped.classify(q));
  }
 }
 const replaced=new Set(),usedSources=new Set();
 for(const q of queue){
  if(usedSources.has(q._source6673)||active.has(fingerprint(q)))continue;
  const i=list.findIndex((x,j)=>!replaced.has(j)&&!original(x)&&!x._source6673&&x.c===q.c&&Number(x.t)===Number(q.t)&&!list.some((other,k)=>k!==j&&other.c===q.c&&Number(other.t)===Number(q.t)&&similar(other,q)));
  if(i<0)continue;active.delete(fingerprint(list[i]));list[i]={...clone(q),_practiceModeV6673:mode};active.add(fingerprint(q));replaced.add(i);usedSources.add(q._source6673);
 }
 // Reinforce previously missed knowledge in normal cumulative review, after
 // uncovered sources. Do not replace school or fixed source-key questions.
 for(const key of keys||[]){
  const at=String(key).lastIndexOf('|'),c=key.slice(0,at),t=Number(key.slice(at+1));
  if(!done(c,t)||!schoolDone(c,t))continue;
  const prefix=k(c,t)+'|',weak=new Set(Object.entries(mastery()).filter(([id,r])=>id.startsWith(prefix)&&r.needsPractice).map(([id])=>id.slice(prefix.length)));
  if(!weak.size)continue;
  const candidates=actual(c,t).filter(q=>valid(q)&&weak.has(concept(q))&&!active.has(fingerprint(q)));
  for(const q of candidates){
   if(list.some(x=>x.c===c&&Number(x.t)===t&&similar(x,q)))continue;
   const i=list.findIndex((x,j)=>!replaced.has(j)&&!original(x)&&!x._source6673&&x.c===c&&Number(x.t)===t&&!weak.has(concept(x)));
   if(i<0)break;active.delete(fingerprint(list[i]));list[i]=clone(q);active.add(fingerprint(q));replaced.add(i);
   if(weak.size>0)break;
  }
 }
 return list.map(q=>({...q,_practiceModeV6673:mode}));
}
const priorSession=root.startSession;
root.startSession=startSession=function(qs,kind,keys){
 if(kind==='general'&&!root.__DURU_QA_WRONG_REPLAY__&&!savedTestV617()&&!state.pendingSession)qs=injectGeneral(qs,keys,course==='GTT Genel'?'gds':'gtt');
 return priorSession.call(this,qs,kind,keys)
};
const style=document.createElement('style');style.textContent=`
/* The lesson list starts with the topic/group, not a source-bank introduction. Keep lesson content, pending-test notices, and navigation untouched. */
#app .course-screen > .course-summary,#app .teacher-lang-wrap > .language-overview-v6550,#app .rel-block > .religion-overview-v6560,#app .rel-block > .rel-note,#app .fen-section:has(> .fen-item) > .fen-note{display:none!important}
.stage-v6673,.stage-track-v6673,.stage-status-v6673,.stage-extra-v6673,.stage-learn-v6673{grid-column:1/-1;flex-basis:100%;width:100%}.stage-old-button-v6673{display:none!important}.stage-v6673{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;width:100%;margin:6px 0}.stage-v6673 button{min-width:0;padding:9px 3px;display:grid;justify-items:center;gap:3px;font-size:14px;min-height:56px}.stage-v6673 button small{font-size:11px;font-weight:600;white-space:nowrap}.stage-v6673 button.stage-ok{background:#d7f4e3;color:#17613e}.dark .stage-v6673 button.stage-ok{background:#356b53;color:white}.stage-track-v6673{height:5px;background:#9aa8c244;border-radius:5px;overflow:hidden;margin:5px 0}.stage-track-v6673 i{display:block;background:#39b67a;height:100%}.stage-extra-v6673{width:100%;margin:4px 0}.stage-status-v6673{display:flex;justify-content:space-between;gap:4px;font-size:12px;align-items:center;margin:7px 0}.stage-status-v6673 span:last-child{white-space:nowrap}.stage-summary-v6673{font-size:13px;margin:4px 0}.stage-v6673 button.stage-current{background:#8065ef;color:white}
`;document.head.append(style);
function decorate(c){
 if(view!=='course'||course!==c)return;
 const selector='.course-topic,.fen-item,.rel-item,.teacher-lang-topic,.ger-topic,.eng-card,.tr-topic-v6520,.tr-topic-card-v6520';
 for(const card of document.querySelectorAll(selector)){
  const learn=[...card.querySelectorAll('button')].find(b=>/Konuyu öğren|Tekrar çalış/i.test(b.textContent));if(!learn)continue;
  const match=String(learn.getAttribute('onclick')||'').match(/lesson\s*\(\s*(\d+)/);let t=match?Number(match[1]):Number(learn.dataset.topicIndex);
  if(!Number.isInteger(t))continue;
  const host=learn.parentElement;if(!host)continue;learn.classList.add('stage-learn-v6673');
  card.querySelectorAll('.stage-v6673,.stage-track-v6673,.stage-status-v6673,.stage-extra-v6673').forEach(el=>el.remove());
  for(const b of [...card.querySelectorAll('button')])if(/Konu testi|Ekstra test/i.test(b.textContent)&&b!==learn&&!b.classList.contains('duru-school-test')){b.hidden=true;b.classList.add('stage-old-button-v6673')};
  const total=count(c,t),locked=!accessible(c,t);
  const status=document.createElement('div');status.className='stage-status-v6673';status.innerHTML='<span>'+ (locked?'🔒 Kilitli':done(c,t)&&schoolDone(c,t)?'✅ Konu tamamlandı':total===3?'🏫 Okul testi bekliyor':total?'📚 Konu çalışılıyor':'📖 Öğrenmeye hazır')+'</span><span>'+total+'/3 test</span>';
  const track=document.createElement('div');track.className='stage-track-v6673';track.setAttribute('role','progressbar');track.setAttribute('aria-valuemin','0');track.setAttribute('aria-valuemax','3');track.setAttribute('aria-valuenow',String(total));track.innerHTML='<i style="width:'+total/3*100+'%"></i>';
  const grid=document.createElement('div');grid.className='stage-v6673';
  for(let n=1;n<=3;n++){const b=document.createElement('button'),r=result(c,t,n),allow=stageOpen(c,t,n);b.type='button';b.disabled=!allow||!!r;b.className=r?'stage-ok':allow?'stage-current':'';b.innerHTML='<strong>Test '+n+'</strong><small>'+(r?'✓ '+(r.score==null?'Tamamlandı':'%'+r.score):allow?'Başla':'🔒')+'</small>';b.onclick=()=>start(c,t,n);grid.append(b)}
  const e=document.createElement('button');e.type='button';e.className='stage-extra-v6673';const allowance=extraAllowance(c,t);e.disabled=locked||total!==3||allowance.remaining<=0;e.textContent='✨ Ekstra Test · '+allowance.remaining+'/'+allowance.limit+' hak'+(locked||total!==3?' 🔒':'');e.title='İsteğe bağlı · Yeni onaylı kaynakla yenilenir';e.onclick=()=>start(c,t,4);
  const old=card.querySelector('.v651-topic-status');if(old)old.hidden=true;
  learn.before(status,track);learn.after(grid,e);
  for(const b of card.querySelectorAll('.duru-school-test'))b.disabled=locked||(!done(c,t)&&total!==3);
 }
}
const priorOpen=root.openCourse;
root.openCourse=openCourse=function(c){const r=priorOpen.apply(this,arguments);decorate(c);setTimeout(()=>decorate(c),20);return r};
const priorQuestion=root.question;
root.question=question=function(){const r=priorQuestion.apply(this,arguments);const n=stageOf(session),b=document.querySelector('#app .card .row b');if(n&&b&&/Konu testi/i.test(b.textContent))b.textContent='📝 Test '+n;return r};
function renderCoverage(){
 if(view!=='performance'||document.getElementById('source-coverage-v6673'))return;
 const heading=document.querySelector('.analysis-menu-v6663');if(!heading)return;
 const b=document.createElement('button');b.type='button';b.id='source-coverage-v6673';b.className='analysis-tile-v6663';b.textContent='📚 Kaynak Kapsamı';heading.append(b);
 b.onclick=()=>{
  app.querySelector('#source-coverage-panel-v6673')?.remove();
  const panel=document.createElement('section');panel.id='source-coverage-panel-v6673';panel.className='card';panel.innerHTML='<h2>Kaynak Kapsam Analizi</h2><p class="muted">Onaylı yüklenen kaynaklar · çözülerek değerlendirilen özgün sorular</p>';
  let total=0,covered=0,questionTotal=0,questionCovered=0;const subjects=new Map();
  for(const [c,ts] of Object.entries(topics))for(let t=0;t<ts.length;t++){
   const groups=new Map();for(const q of sourceRows(c,t)){if(!groups.has(q._source6673))groups.set(q._source6673,[]);groups.get(q._source6673).push(q)}
   for(const [id,rows] of groups){total++;const rec=Object.values(coverage()).filter(x=>x.source===id),modes=[...new Set(rec.map(x=>x.mode))];if(rec.length)covered++;const solved=new Set(rec.map(x=>x.question).filter(Boolean)),correct=new Set(rec.filter(x=>x.firstCorrect).map(x=>x.question).filter(Boolean));questionTotal+=rows.length;questionCovered+=rows.filter(q=>solved.has(fingerprint(q))).length;const stats=subjects.get(c)||{total:0,covered:0};stats.total++;if(rec.length)stats.covered++;subjects.set(c,stats);const p=document.createElement('p');p.textContent=c+' · '+rows[0]._sourceName6673+' — '+solved.size+'/'+rows.length+' soru · İlk denemede doğru: '+correct.size+' · '+(modes.length?modes.join(', '):'Henüz değerlendirilmedi');panel.append(p)}
  }
  const summary=document.createElement('strong');summary.textContent=covered+'/'+total+' kaynak değerlendirildi · '+questionCovered+'/'+questionTotal+' soru · '+(total?Math.round(100*covered/total):0)+'%';panel.children[1].after(summary);for(const [c,r] of subjects){const p=document.createElement('p');p.textContent=c+': '+r.covered+'/'+r.total+' kaynak';summary.after(p)}heading.after(panel);
 };
}
const obs=new MutationObserver(()=>{if(view==='performance')renderCoverage()});obs.observe(app,{childList:true,subtree:true});
root.__DURU_STAGED_V6673__={...core,result,count,stageOpen,plan,start,stageOf,sourceRows,injectGeneral,decorate,extraAllowance,actual};
if(typeof document.title==='string')document.title=document.title.replace(/V\d+\.\d+\.\d+/i,'V6.67.7');
const headerRelease=document.getElementById?.('home-release-v6664');if(headerRelease)headerRelease.textContent='V6.67.7';
const homeRelease=document.querySelector('.home-visible-release-v6666');if(homeRelease)homeRelease.textContent='Öğretmenim · V6.67.7';
if(view==='course')decorate(course);
})(typeof window==='object'?window:globalThis);
