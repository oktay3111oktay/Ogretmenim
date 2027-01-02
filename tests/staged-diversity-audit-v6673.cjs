// Isolated real-bank audit; this script does not change the application or learner records.
const {withBrowser}=require('./staged-browser-fixture-v6673.cjs'),fs=require('node:fs'),assert=require('node:assert/strict');
const scores=[40,60,80,90,100];
withBrowser(async page=>{
 const all=[];
 for(const c of await page.evaluate(()=>Object.keys(topics))){
  const rows=await page.evaluate(({c,scores})=>{
   const a=__DURU_STAGED_V6673__,api=__DURU_V651_TEST__,ped=__DURU_PEDAGOGY_V6668__,quality=__DURU_QUESTION_QUALITY_DRAFT__;
   const levels=['kolay','orta','zor'],out=[];
   const norm=s=>String(s??'').normalize('NFKC').toLocaleLowerCase('tr-TR').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
   const original=q=>q.optionOrderLocked||q.originalSourceQuestion||q.fixedAnswerKey||q.externalAnswerKey||q.answerKeyUploaded||q.visualUrl||q.schoolSource||q.sourceKind==='source-exact'||q.sourceType==='school';
   function actual(t){
    const base=api.candidatePool(c,t);
    const direct=['Matematik','Fen Bilimleri','Sosyal Bilgiler'].includes(c)?window.__DURU_CORE_V6570__?.normalBank?.(c,t)||[]:[];
    const lang=['Almanca','İngilizce'].includes(c)?window.__DURU_LANGUAGE_V6550_TEST__?.bank?.(c,t)||[]:[];
    const rel=['Din Kültürü','Peygamberimizin Hayatı'].includes(c)?window.__DURU_RELIGION_V6560__?.bank?.(c,t)||[]:[];
    const tr=c==='Türkçe'?(window.__DURU_TURKISH_V6520_TEST__?.item?.(t)?.topicQuestions||[]):[];
    return [...a.sourceRows(c,t),...ped.enrich(c,t,[...direct,...lang,...rel,...tr,...base])]
      .filter(q=>q.c===c&&Number(q.t)===Number(t)&&((!original(q)&&!q.privateSource&&!q.sourceId&&!q.din511Source)||!!q._source6673))
      .map(q=>q._source6673?q:ped.classify(q));
   }
   const short=q=>({prompt:q.prompt,answer:q.answer,options:q.options,difficulty:q.difficulty||'etiketsiz',skill:q.skillType||q.skill||'',origin:q.origin||'',status:q.difficultyStatus||'',id:q.id||'',basis:q.difficultyBasis||''});
   function evalSet(list,p,n,score){
    // Simulate the same balancing hook used by startSession; fixed answers are not edited.
    const balanced=quality.prepare(p.rows,{random:()=>0.6180339887});
    const ungraded=p.rows.filter(x=>!levels.includes(x.difficulty)).length;
    return {n,score,quota:a.quotas(n,score),count:p.rows.length,counts:p.counts,deficit:p.deficit,available:p.available,ungraded,
      mean:ungraded||!p.rows.length?null:p.counts.reduce((v,x,i)=>v+x*(i+1),0)/p.rows.length,
      balanced:balanced.generated.balanced,totalBalanced:quality.distribution(balanced.questions).balanced,
      eligible:balanced.eligibleCount,positions:quality.distribution(balanced.questions).counts,
      repeated:list.length-new Set(list.map(a.fingerprint)).size,questions:p.rows.map(short)};
   }
   for(let t=0;t<topics[c].length;t++){
    const candidates=actual(t);const map=new Map();for(const q of candidates)if(a.valid(q)&&!map.has(a.fingerprint(q)))map.set(a.fingerprint(q),q);
    const bank=[...map.values()];
    state.stagedSeenV6673={};state.stagedResultsV6673={};state.stagedExtraScoreV6673={};
    const real=a.plan(c,t,1),test=a.select(candidates,new Set(),a.quotas(1,70));
    if(JSON.stringify(real.rows.map(a.fingerprint))!==JSON.stringify(test.rows.map(a.fingerprint)))throw Error('Planner mismatch: '+c+' '+t);
    const scenarios={};
    for(const score of scores){
     const used=new Set(),list=[],sets=[];
     for(let n=1;n<=4;n++){const p=a.select(candidates,used,a.quotas(n,score));list.push(...p.rows);for(const q of p.rows)used.add(a.fingerprint(q));sets.push(evalSet(list,p,n,score));}
     scenarios[score]=sets;
    }
    // Compare adaptive response while holding previous-question exposure constant.
    const one=a.select(candidates,new Set(),a.quotas(1,70));
    const used1=new Set(one.rows.map(a.fingerprint));
    const two=a.select(candidates,used1,a.quotas(2,90));
    const contexts=[{n:2,used:used1},{n:3,used:new Set([...used1,...two.rows.map(a.fingerprint)])}];
    const three=a.select(candidates,contexts[1].used,a.quotas(3,90));
    contexts.push({n:4,used:new Set([...contexts[1].used,...three.rows.map(a.fingerprint)])});
    const comparison=contexts.map(({n,used})=>({n,sets:scores.map(score=>{const p=a.select(candidates,used,a.quotas(n,score));return evalSet(p.rows,p,n,score)})}));
    const counts=Object.fromEntries([...levels,'etiketsiz'].map(d=>[d,bank.filter(q=>d==='etiketsiz'?!levels.includes(q.difficulty):q.difficulty===d).length]));
    // Detect the exact known reversible definition/term template pair.
    function reversePairs(qs){
      const map=new Map();
      for(const q of qs){
        const d=q.prompt.match(/^“([^”]+)” açıklaması hangi kavram veya örnekle eşleşir\?/);
        const t=q.prompt.match(/^“([^”]+)” kavramı aşağıdakilerden hangisini ifade eder\?/);
        if(!d&&!t)continue;
        const key=d?norm(d[1])+'|'+norm(q.answer):norm(q.answer)+'|'+norm(t[1]);
        map.set(key,(map.get(key)||0)|(d?1:2));
      }
      return [...map.values()].filter(v=>v===3).length;
    }
    const reverseBankPairs=reversePairs(bank),reverseMandatory90=reversePairs(scenarios[90].slice(0,3).flatMap(x=>x.questions));
    const keys=(q)=>norm(q.answer);
    // Near-duplicate signal: same normalized answer and >0.75 Jaccard token overlap in stems.
    // Numeric-only variations are separately flagged; neither signal proves semantic identity.
    const tokens=q=>new Set(norm(q.prompt).split(' ').filter(Boolean));
    const sims=(x,y)=>{let z=0;for(const x1 of x)if(y.has(x1))z++;return z/(x.size+y.size-z||1)};
    const toks=bank.map(tokens),near=[],numeric=[];
    const numSignature=q=>norm(q.prompt).replace(/\d+/g,'#');
    for(let i=0;i<bank.length;i++)for(let j=0;j<i;j++){
      if(keys(bank[i])===keys(bank[j])&&sims(toks[i],toks[j])>=.75)near.push([i,j]);
      if(norm(bank[i].prompt)!==norm(bank[j].prompt)&&numSignature(bank[i])===numSignature(bank[j]))numeric.push([i,j]);
    }
    const raw=candidates.filter(a.valid);
    const cues=bank.filter(q=>{const lens=q.options.map(o=>String(o).length),a=lens[q.options.indexOf(q.answer)],other=lens.filter((_,i)=>i!==q.options.indexOf(q.answer));return a>=20&&a>Math.max(...other)*1.6;}).length;
    out.push({c,t,title:String(topics[c][t][0]),candidateRows:candidates.length,validRows:raw.length,unique:bank.length,counts,
      hardStatuses:bank.filter(q=>q.difficulty==='zor').reduce((o,q)=>(o[q.difficultyStatus||'missing']=(o[q.difficultyStatus||'missing']||0)+1,o),{}),
      cueCount:cues,reverseBankPairs,reverseMandatory90,nearPairs:near.length,nearItems:new Set(near.flat()).size,numericPairs:numeric.length,numericItems:new Set(numeric.flat()).size,
      nearExamples:near.slice(0,3).map(([i,j])=>[short(bank[i]),short(bank[j])]),
      numericExamples:numeric.slice(0,2).map(([i,j])=>[short(bank[i]),short(bank[j])]),
      scenarios,comparison,bank:bank.map(short)});
   }
   return out;
  },{c,scores});
  all.push(...rows);
  console.log(c,rows.length,'topics',rows.reduce((s,r)=>s+r.unique,0),'eligible unique prompts');
  if(process.env.DURU_DIVERSITY_OUT)fs.writeFileSync(process.env.DURU_DIVERSITY_OUT,JSON.stringify(all));
 }
 console.log('Total',all.length);
}).catch(e=>{console.error(e);process.exitCode=1});
