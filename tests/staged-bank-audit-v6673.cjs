// Run: npm install --no-save playwright && npx playwright install chromium
// node tests/staged-bank-audit-v6673.cjs (fails release if actual banks do not meet requirements)
const {withBrowser}=require('./staged-browser-fixture-v6673.cjs');
const fs=require('node:fs');
withBrowser(async page=>{
  const data=[];
  for(const c of await page.evaluate(()=>Object.keys(topics))){
    const rows=await page.evaluate(c=>{
      const a=__DURU_STAGED_V6673__, out=[];
      for(let t=0;t<topics[c].length;t++){
        const key=c+'|'+t;state.stagedSeenV6673={};state.stagedResultsV6673={};state.stagedMasteryV6676={};
        const tests=[];
        for(const n of [1,2,3,4]){
          const p=a.plan(c,t,n);
          tests.push({n,count:p.rows.length,counts:p.counts,deficit:p.deficit,available:p.available,unknown:p.rows.some(q=>!['kolay','orta','zor'].includes(q.difficulty)),duplicate:p.rows.some((q,i)=>p.rows.slice(0,i).some(x=>a.similar(x,q)))});
          for(const q of p.rows)state.stagedSeenV6673[key+'|'+a.fingerprint(q)]=true;
          state.stagedResultsV6673[key+'|'+n]={score:90};
        }
        out.push({c,t,title:topics[c][t][0],tests});
      }
      return out;
    },c);
    data.push(...rows);
    const mandatory=rows.filter(r=>r.tests.slice(0,3).some(t=>t.count!==10));
    const extra=rows.filter(r=>r.tests[3].count!==10);
    const difficulty=rows.filter(r=>r.tests.slice(0,3).some(t=>t.deficit.some(Boolean)));
    console.log(c,JSON.stringify({topics:rows.length,mandatoryShort:mandatory.map(r=>r.title),extraShort:extra.length,difficultyShort:difficulty.length}));
  }
  if(process.env.DURU_AUDIT_OUT)fs.writeFileSync(process.env.DURU_AUDIT_OUT,JSON.stringify(data,null,2));
  const failed=data.filter(r=>r.tests.some(t=>t.count!==10||t.unknown||t.duplicate));
  console.log('Audit:',data.length,'topics;',failed.length,'release-policy failures.');
  if(failed.length)process.exitCode=1;
}).catch(e=>{console.error(e);process.exitCode=1});
