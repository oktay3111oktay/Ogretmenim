/* V6.67.0 — Balance app-authored options only; original PDF keys remain unchanged. */
(function(root){
  'use strict';
  const normalize=x=>String(x??'').normalize('NFKC').trim();
  function valid(q){
    return !!q&&typeof q.prompt==='string'&&q.prompt.trim()&&Array.isArray(q.options)&&q.options.length===4&&new Set(q.options.map(normalize)).size===4&&q.options.filter(x=>x===q.answer).length===1;
  }
  // Explicit provenance of locally constructed options, even when a school page is attached.
  // Do not infer authorship merely from a visual URL, source label or test kind.
  function authoredSourcePractice(q){
    if(!q)return false;
    const id=String(q.id||'');
    // The 511 base file explicitly converts open-ended tasks into four-option questions;
    // the 511X additions explicitly construct options from learning outcomes.
    // The two legacy Turkish reading sources (EKÇ 1 pages 7–8, EKÇ 2 pages 6–7)
    // were visually checked: these 20 item IDs refer to prose/poetry, not a printed MCQ key.
    const sid=q.privateSource?.sourceId||q.sourceId||'';
    const legacyReading=(/^SCHOOL-TR-NEW-0-[0-9]$/.test(id)&&sid==='turkish_eck_1')||
      (/^SCHOOL-TR-NEW-13-[0-9]$/.test(id)&&sid==='turkish_eck_2');
    const dinAdapted=q.din511Source===true&&/^DIN-511(?:X)?-[0-3]-\d+$/.test(id);
    // Uploaded documents can also produce new questions through the rule-based library generator.
    // The producer sets all three fields; merely importing a PDF or answer key never qualifies.
    const uploadedAdapted=q.source==='uploaded'&&q.sourceRef?.sourceApproved===true&&q.sourceRef?.verification==='rule-checked'&&/^(?:geometry-text|checked-arithmetic|checked-angle|explicit-definition)$/.test(String(q.rule||''));
    return legacyReading||dinAdapted||uploadedAdapted||(q.origin==='school-source-original'&&/^TR-SCHOOL-V6570-/.test(id))||
      (q.origin==='school-topic-original'&&/^SCHOOL-V6570-(?:MAT|FEN)-/.test(id))||
      (q.sourceKind==='source-adapted'&&/^(?:T6520-S-|SCHOOL-(?:MATH|FEN)-)/.test(id))||
      (q.sourceKind==='source-question-adapted'&&/^SCHOOL-MATH-/.test(id));
  }
  function protectedQuestion(q,{allowAuthoredSource=false}={}){
    if(!q||!Array.isArray(q.options))return true;
    if(q.options.every(x=>/^[A-D][.)]?$/i.test(normalize(x))))return true;
    if(q.answerKeyUploaded||q.fixedAnswerKey||q.originalSourceQuestion||q.externalAnswerKey||q.optionOrderLocked||q.deepPageVerifiedV6653||q.sourceKind==='source-exact')return true;
    const adapted=allowAuthoredSource&&authoredSourcePractice(q);
    if((q.din511Source||q.source==='uploaded')&&!adapted)return true;
    if(q.sourceId&&!(adapted&&(q.sourceId===q.privateSource?.sourceId||(!q.privateSource&&/^SCHOOL-TR-NEW-(?:0|13)-[0-9]$/.test(String(q.id||''))))))return true;
    if(!adapted&&(q.privateSource||q.schoolSource||q.sourceType==='school'||q.visualUrl||q.sourceLabel||q.kind==='school'))return true;
    if(/(?<![\p{L}\p{N}_])[A-D](?:[.)’']?\s*)(?:şıkkı|şık[k]?ı|seçeneği)(?![\p{L}\p{N}_])/iu.test(q.prompt))return true;
    const statements=/\bI[.)\s]/.test(q.prompt)&&/\bII[.)\s]/.test(q.prompt);
    const statementOptions=q.options.every(x=>/^(?:I ve II|Yalnız I|Yalnız II|Hiçbiri|I ve II de yanlış|Her ikisi|İkisi de yanlış)$/i.test(normalize(x)));
    if(q.options.some(x=>/(?<![\p{L}\p{N}_])(?:[A-D](?:[.)])?\s+(?:ve|veya|ile|şıkkı|şık[k]?ı|seçeneği)|(?:yukarıdaki|aşağıdaki)\s+(?:şıklar|seçenekler))(?![\p{L}\p{N}_])/iu.test(normalize(x))))return true;
    if(!(statements&&statementOptions)&&q.options.some(x=>/^(?:hepsi|hiçbiri|tümü|yukarıdakilerin hepsi|yukarıdakilerin hiçbiri)$/i.test(normalize(x))))return true;
    return false;
  }
  function generated(q){
    if(!q)return false;
    if(authoredSourcePractice(q))return true;
    if(q.kind==='school'||q.sourceId||q.din511Source||q.deepPageVerifiedV6653||q.sourceKind==='source-exact'||q.sourceType==='school')return false;
    return q._qaGeneratedV6667===true||q.origin==='pedagogy-authored'||q.origin==='meb-source-adapted'||
      ((q.origin==='source-adapted'||q.origin==='source-based-original')&&q.sourceType==='MEB'&&q.schoolSource===false)||
      /^T6520-[AC]-|^T6520-OLD-T-|^MEB-TR-|^TR-MEB-V6570-|^FEN-\d+-\d+-(?:normal|extra)$|^SOS-\d+-\d+-[EN]$|^v621-extra-|^MAT\.5\.\d+\.\d+\|\d+$/.test(String(q.id||''));
  }
  function canBalance(q,isGenerated=generated){return !!valid(q)&&!protectedQuestion(q,{allowAuthoredSource:true})&&isGenerated(q);}
  function distribution(rows){
    const counts=[0,0,0,0];let invalid=0;
    for(const q of rows){if(!valid(q)){invalid++;continue;}counts[q.options.indexOf(q.answer)]++;}
    return {counts,invalid,balanced:invalid===0&&Math.max(...counts)-Math.min(...counts)<=1};
  }
  function shuffle(a,random){
    for(let i=a.length-1;i>0;i--){let j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;
  }
  // Only questions affirmatively identified as generated may be changed.
  // Source-based items remain unchanged even if the caller misclassifies them.
  function prepare(rows,{isGenerated=generated,random=Math.random}={}){
    const eligible=rows.map(q=>canBalance(q,isGenerated));
    const n=eligible.filter(Boolean).length;
    // Distribute only the generated subset; never compensate for imbalanced PDF answer keys.
    // Every answer letter occurs floor(n/4) or ceil(n/4) times; randomly choose the remainder.
    const fixed=distribution(rows.filter((_,i)=>!eligible[i])).counts;
    const quota=Array(4).fill(Math.floor(n/4));
    for(const p of shuffle([0,1,2,3],random).slice(0,n%4))quota[p]++;
    const target=fixed.map((count,p)=>count+quota[p]);
    const positions=shuffle(quota.flatMap((c,p)=>Array(c).fill(p)),random);
    let j=0;
    const result=rows.map((q,i)=>{
      if(!eligible[i])return q;
      const distractors=shuffle(q.options.filter(o=>o!==q.answer),random);
      distractors.splice(positions[j++],0,q.answer);
      return {...q,options:distractors};
    });
    return {questions:result,protectedUnchanged:result.every((q,i)=>eligible[i]||q===rows[i]),generated:distribution(result.filter((_,i)=>eligible[i])),
      protected:distribution(result.filter((_,i)=>!eligible[i])),eligibleCount:n,optimalTarget:target};
  }
  const api={valid,protectedQuestion,authoredSourcePractice,generated,canBalance,distribution,prepare};
  if(typeof module==='object'&&module.exports)module.exports=api;
  else {
    root.__DURU_QUESTION_QUALITY_DRAFT__=api;
    root.__DURU_QA_BALANCE_SESSION__=function(qs,kind){
      if(!Array.isArray(qs))return qs;
      // In a school session only positively identified locally authored source practice is eligible.
      const isGenerated=kind==='school'?authoredSourcePractice:generated;
      const result=prepare(qs,{isGenerated});
      root.__DURU_QA_LAST_BALANCE__={kind,eligibleCount:result.eligibleCount,generated:result.generated,protected:result.protected,protectedUnchanged:result.protectedUnchanged,total:distribution(result.questions),optimalTarget:result.optimalTarget};
      return result.questions.map((q,i)=>q===qs[i]?q:{...q,_qaGeneratedV6667:true});
    };
  }
})(typeof globalThis==='object'?globalThis:this);
