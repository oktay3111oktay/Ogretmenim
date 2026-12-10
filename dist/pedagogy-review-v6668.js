/* V6.66.8 — cognitive-demand review, QA branch only. */
(function(root){
'use strict';
const authored=(root.__DURU_PEDAGOGY_AUTHORED_V6668__||[]).map(q=>{
 if(Number.isInteger(q.t))return q;
 let t=-1;
 if(q.c==='Matematik'&&typeof MATH_MEB_OUTCOMES!=='undefined')t=MATH_MEB_OUTCOMES.findIndex(row=>row[0]===q.topicId);
 if(q.c==='Türkçe')t=(root.__DURU_TURKISH_V6520_TEST__?.curriculum||[]).findIndex(row=>row.id===q.topicId);
 return {...q,t};
});
const quality=root.__DURU_QUESTION_QUALITY_DRAFT__;
const norm=x=>String(x??'').normalize('NFKC').trim().replace(/\s+/g,' ').toLocaleLowerCase('tr-TR');
const key=q=>norm(q.prompt)+'|'+String(q.visualUrl||'');
const sourceLocked=q=>!!q&&!!(q.sourceId||q.din511Source||q.deepPageVerifiedV6653||q.sourceKind==='source-exact'||q.answerKeyUploaded||q.fixedAnswerKey||q.originalSourceQuestion||q.externalAnswerKey||q.privateSource||q.schoolSource||q.sourceType==='school'||q.visualUrl);
const locked=q=>!q||sourceLocked(q)||quality.protectedQuestion(q);
function eligible(q){
 if(locked(q))return false;
 return q._qaGeneratedV6667===true||q.origin==='meb-source-adapted'||((q.origin==='source-adapted'||q.origin==='source-based-original')&&q.sourceType==='MEB'&&q.schoolSource===false)||/^T6520-[AC]-|^T6520-OLD-T-|^MEB-TR-|^TR-MEB-V6570-|^FEN-\d+-\d+-(?:normal|extra)$|^SOS-\d+-\d+-[EN]$|^v621-extra-|^MAT\.5\.\d+\.\d+\|\d+$/.test(String(q.id||''));
}
// Reviewed difficulty by stable ID for application-authored Turkish questions.
// K = direct identification, O = application/interpretation; no source answer-key row is retagged.
const turkishLevels={
 'ilelev-nokta-virgul':'OKKKKKKOKO',
 'ilelev-buyuk-harf':'-KKKKOKKKK',
 'ilelev-deyim-atasozu':'KKOOKKKOKO',
 'ilelev-ikileme-pekistirme':'KKKKOOKKOO',
 'ilelev-isim-fiil':'OKOKKOOOOO',
 'turkish_eck_1':'OOKOKOOOOO',
 'turkish_eck_2':'OKOOOOOOOO'
};
const themeLevels=['OOOOKOKOKK','KOKKKOOOKO','KKOKOKOKOO','KKOKKOKOKO','KOKKOOOKKO','KOKOKOKOKO'];
function reviewedTurkish(q){
 if(q.c!=='Türkçe'||sourceLocked(q))return null;
 const id=String(q.id||'');
 let m=id.match(/^T6520-A-(.+)-(\d+)$/),letter;
 if(m)letter=turkishLevels[m[1]]?.[Number(m[2])];
 m=id.match(/^T6520-OLD-T-(turkish_eck_[12])-(\d+)$/);
 if(m)letter=turkishLevels[m[1]]?.[Number(m[2])];
 m=id.match(/^MEB-TR-(\d+)-(\d+)$/);
 if(m)letter=themeLevels[Number(m[1])]?.[Number(m[2])];
 return letter==='K'?'kolay':letter==='O'?'orta':null;
}
function classify(q){
 if(!eligible(q))return q;
 if(q.origin==='pedagogy-authored')return q;
 const trReviewed=reviewedTurkish(q);
 if(trReviewed)return {...q,difficulty:trReviewed,difficultyStatus:'author-reviewed-provisional',difficultyBasis:trReviewed==='kolay'?'Doğrudan bilgi veya tek kavram tanıma':'Dil kuralını uygulama veya metin bağlamını yorumlama'};
 if(q.difficultyStatus==='rule-reviewed-provisional'||q.difficultyStatus==='individual-review-required')return q;
 const p=norm(q.prompt),s=q.skillType||q.skill||'';
 let level=null,basis='';
 const set=(l,b)=>{level=l;basis=b};
 if(['Almanca','İngilizce'].includes(q.c)){
  if(['vocabulary','listening'].includes(s))set('kolay','Tek sözcük veya ifade tanıma');
  else if(['functional-language','sentence-building','reading','contextual-use','grammar-correction','listening-dialogue'].includes(s))set('orta','Dil bilgisini veya bağlamı uygulama; çok aşamalı analiz kanıtlanmadı');
 }else if(['Din Kültürü','Peygamberimizin Hayatı'].includes(q.c)){
  if(['knowledge','evidence-match'].includes(s))set('kolay','Tek bilgi veya bilgi-cevap eşleştirmesi');
  else if(s==='misconception-correction'&&/doğru cevabı hangisidir/.test(p))set('kolay','Aynı bilginin tekrar sorulması');
  else if(['daily-life-application','reasoning','misconception-correction','multi-statement','source-reading','outcome-inference'].includes(s))set('orta','Uygulama veya sınırlı çıkarım; üst düzey analiz ayrıca incelenmeli');
 }else if(['Fen Bilimleri','Sosyal Bilgiler'].includes(q.c)){
  if(/açıklaması hangi kavram veya örnekle eşleşir|hangi kavrama aittir|hangi kavramın tanımıdır|ne anlama gelir|tanımı hangisidir/.test(p)||s==='source-reading'&&!String(q.prompt).includes('\n'))set('kolay','Doğrudan tanım ve kavram eşleştirmesi');
  else if(s==='multi-statement')set('orta','İki kısa bilgiyi ayrı ayrı denetleme');
  else if(s==='knowledge'&&/nedir\?|hangisidir\?|ne denir\?|neye denir\?/.test(p))set('kolay','Doğrudan bilgi tanıma');
 }else if(q.c==='Türkçe'&&s==='answer-question-match')set('orta','Cevap ile soru bağlamını eşleştirme');
 const legacy=q.difficulty||null;
 return {...q,legacyDifficulty:legacy,difficulty:level||'etiketsiz',difficultyStatus:level?'rule-reviewed-provisional':'individual-review-required',difficultyBasis:basis||'Kural temelli sınıflandırma yeterli değil; bireysel inceleme gerekli'};
}
function enrich(c,t,rows){
 const list=(rows||[]).map(classify);
 const seen=new Set(list.map(key));
 for(const q of authored.filter(q=>q.c===c&&q.t===Number(t))){
  if(!seen.has(key(q))){seen.add(key(q));list.push({...q,options:q.options.slice()})}
 }
 return list;
}
function select(c,t,kind,rows,pool,used=[]){
 if(!['normal','extra'].includes(kind))return rows;
 let result=rows.map(classify);
 const preferred=kind==='extra'?{kolay:2,orta:4,zor:4}:{kolay:3,orta:4,zor:3};
 const count=()=>result.reduce((o,q)=>{if(q.difficulty in o)o[q.difficulty]++;return o;},{kolay:0,orta:0,zor:0});
 // Extra practice may draw unseen generated questions from the same topic's normal bank.
 // Neither the original source-test bank nor fixed slots of an already selected test are modified.
 let candidateRows=pool||[];
 if(kind==='extra'&&['Matematik','Fen Bilimleri','Sosyal Bilgiler'].includes(c)){
  const normalBank=root.__DURU_CORE_V6570__?.normalBank?.(c,t)||[];
  candidateRows=[...candidateRows,...normalBank];
 }
 const candidateKeys=new Set();
 const candidates=enrich(c,t,candidateRows).filter(q=>{
  if(!eligible(q)||!quality.valid(q)||candidateKeys.has(key(q)))return false;
  candidateKeys.add(key(q));return true;
 });
 const usedSet=new Set(used);
 const wasUsed=q=>usedSet.has(q.id)||usedSet.has(q._v651id)||usedSet.has(root.__DURU_V651_TEST__?.questionId?.(q));
 const ranked=candidates.sort((a,b)=>Number(wasUsed(a))-Number(wasUsed(b))||Number(b.origin==='pedagogy-authored')-Number(a.origin==='pedagogy-authored'));
 // At creation of a new generated core extra test, prefer a complete graded
 // set, with unseen rows first; reuse reviewed rows only when necessary. Never rebuild a source-key
 // test or an active/saved session (which does not call this selector).
 const explicitOriginal=q=>sourceLocked(q)||q?.sourceLabel||q?.optionOrderLocked||
  (Array.isArray(q?.options)&&q.options.every(o=>/^[A-D][.)]?$/i.test(String(o).trim())));
 let rebuiltGeneratedExtra=false,skippedLegacy=0;
 if(kind==='extra'&&['Matematik','Fen Bilimleri','Sosyal Bilgiler'].includes(c)&&rows.length===10&&!rows.some(explicitOriginal)){
  const chosen=Object.entries(preferred).flatMap(([d,n])=>ranked.filter(q=>q.difficulty===d).slice(0,n));
  if(chosen.length===10&&new Set(chosen.map(key)).size===10){
   skippedLegacy=rows.filter(q=>!eligible(q)||!['kolay','orta','zor'].includes(q.difficulty)).length;
   result=chosen.map(q=>({...q,options:q.options.slice()}));
   rows=result.slice();rebuiltGeneratedExtra=true;
  }
 }
 // Preserve every locked row in its existing slot, and never reuse a prompt in one session.
 const seen=new Set(result.map(key));
 for(const level of ['zor','orta','kolay']){
  for(const q of ranked){
   const counts=count();if(counts[level]>=preferred[level])break;
   if(q.difficulty!==level||seen.has(key(q)))continue;
   const i=result.findIndex(x=>eligible(x)&&x.difficulty!==level&&(counts[x.difficulty]??0)> (preferred[x.difficulty]??-1));
   if(i<0)break;
   seen.delete(key(result[i]));result[i]={...q,options:q.options.slice()};seen.add(key(q));
  }
 }
 // Include at least one reviewed new item where possible even if its level quota is already full.
 if(!result.some(q=>q.origin==='pedagogy-authored')){
  const counts=count();
  const replacement=ranked.find(q=>q.origin==='pedagogy-authored'&&!seen.has(key(q))&&!wasUsed(q)&&result.some(x=>eligible(x)&&(x.difficulty===q.difficulty||!['kolay','orta','zor'].includes(x.difficulty)||(counts[x.difficulty]||0)>preferred[x.difficulty])));
  if(replacement){
   let i=result.findIndex(x=>eligible(x)&&x.difficulty===replacement.difficulty);
   if(i<0)i=result.findIndex(x=>eligible(x)&&(!['kolay','orta','zor'].includes(x.difficulty)||(counts[x.difficulty]||0)>preferred[x.difficulty]));
   if(i>=0)result[i]={...replacement,options:replacement.options.slice()};
  }
 }
 // Progress from easier to harder among generated questions; protected slots stay fixed.
 const order={kolay:0,orta:1,zor:2,etiketsiz:3};
 const ordered=result.filter(eligible).sort((a,b)=>(order[a.difficulty]??3)-(order[b.difficulty]??3));
 let idx=0;
 const final=result.map(q=>eligible(q)?ordered[idx++]:q);
 const counts=final.reduce((o,q)=>{const d=q.difficulty||'etiketsiz';o[d]=(o[d]||0)+1;return o;},{});
 const protectedSlots=rows.flatMap((q,i)=>eligible(q)?[]:[i]);
 root.__DURU_PEDAGOGY_LAST_SELECTION__={c,t,kind,counts,preferred,eligible:final.filter(eligible).length,authored:final.filter(q=>q.origin==='pedagogy-authored').length,rebuiltGeneratedExtra,skippedLegacy,reusedCount:final.filter(q=>eligible(q)&&wasUsed(q)).length,protectedSlots:protectedSlots.length,sourceLockedSlots:protectedSlots.filter(i=>sourceLocked(rows[i])).length,candidateSupply:candidates.reduce((o,q)=>{const d=q.difficulty||'etiketsiz';o[d]=(o[d]||0)+1;return o;},{}),protectedUnchanged:protectedSlots.every(i=>JSON.stringify(rows[i])===JSON.stringify(final[i])),deficit:Object.fromEntries(Object.entries(preferred).map(([d,n])=>[d,Math.max(0,n-(counts[d]||0))]))};
 return final;
}
const core=root.__DURU_CORE_V6570__;
if(core){const original=core.normalBank;core.normalBank=(c,t)=>enrich(c,t,original(c,t));}
for(const api of [root.__DURU_LANGUAGE_V6550_TEST__,root.__DURU_RELIGION_V6560__]){
 for(const [c,ts] of Object.entries(api?.content||{}))for(const [t,topic] of ts.entries())topic.questions=enrich(c,t,topic.questions);
}
const tr=root.__DURU_TURKISH_V6520_TEST__;
for(const [t,topic] of (tr?.curriculum||[]).entries()){
 const generated=(topic.topicQuestions||[]).map(q=>sourceLocked(q)||quality.protectedQuestion(q)?q:{...q,c:'Türkçe',t,_qaGeneratedV6667:true});
 topic.topicQuestions=enrich('Türkçe',t,generated);
}
root.__DURU_PEDAGOGY_V6668__={classify,enrich,select,eligible,authored,version:'V6.66.8'};
})(window);
