/* Review-only prototype. Not loaded by production index.html. */
(function(root){
  'use strict';
  const letters=['A','B','C','D'];
  const normalize=x=>String(x??'').normalize('NFKC').trim();
  function valid(q){
    return !!q&&typeof q.prompt==='string'&&q.prompt.trim()&&Array.isArray(q.options)&&q.options.length===4&&new Set(q.options.map(normalize)).size===4&&q.options.filter(x=>x===q.answer).length===1;
  }
  function protectedQuestion(q){
    if(!q||!Array.isArray(q.options))return true;
    if(q.options.every(x=>/^[A-D][.)]?$/i.test(normalize(x))))return true;
    if(q.answerKeyUploaded||q.fixedAnswerKey||q.originalSourceQuestion||q.externalAnswerKey||q.optionOrderLocked)return true;
    if(q.privateSource||q.schoolSource||q.sourceType==='school'||q.visualUrl||q.sourceLabel)return true;
    const statements=/\bI[.)\s]/.test(q.prompt)&&/\bII[.)\s]/.test(q.prompt);
    const statementOptions=q.options.every(x=>/^(?:I ve II|Yalnız I|Yalnız II|Hiçbiri|I ve II de yanlış|Her ikisi|İkisi de yanlış)$/i.test(normalize(x)));
    if(q.options.some(x=>/(?<![\p{L}\p{N}_])(?:[A-D](?:[.)])?\s+(?:ve|veya|ile|şıkkı|şık[k]?ı|seçeneği)|(?:yukarıdaki|aşağıdaki)\s+(?:şıklar|seçenekler))(?![\p{L}\p{N}_])/iu.test(normalize(x))))return true;
    if(!(statements&&statementOptions)&&q.options.some(x=>/^(?:hepsi|hiçbiri|tümü|yukarıdakilerin hepsi|yukarıdakilerin hiçbiri)$/i.test(normalize(x))))return true;
    return false;
  }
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
  function prepare(rows,{isGenerated=()=>false,random=Math.random}={}){
    const eligible=rows.map(q=>valid(q)&&!protectedQuestion(q)&&isGenerated(q));
    const n=eligible.filter(Boolean).length;
    // Protected answer positions are fixed constraints. Fill the least populated
    // positions first; this minimizes the sum of squared final position counts.
    const fixed=distribution(rows.filter((_,i)=>!eligible[i])).counts;
    const target=fixed.slice(),quota=[0,0,0,0];
    for(let i=0;i<n;i++){
      const min=Math.min(...target);
      const p=shuffle([0,1,2,3].filter(x=>target[x]===min),random)[0];
      target[p]++;quota[p]++;
    }
    const positions=shuffle(quota.flatMap((c,p)=>Array(c).fill(p)),random);
    let j=0;
    const result=rows.map((q,i)=>{
      if(!eligible[i])return q;
      const distractors=shuffle(q.options.filter(o=>o!==q.answer),random);
      distractors.splice(positions[j++],0,q.answer);
      return {...q,options:distractors};
    });
    return {questions:result,generated:distribution(result.filter((_,i)=>eligible[i])),
      protected:distribution(result.filter((_,i)=>!eligible[i])),eligibleCount:n,optimalTarget:target};
  }
  const api={valid,protectedQuestion,distribution,prepare};
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.__DURU_QUESTION_QUALITY_DRAFT__=api;
})(typeof globalThis==='object'?globalThis:this);
