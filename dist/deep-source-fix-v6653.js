/* V6.65.3: Correct historical source metadata on GTT selection; preserve original logs. */
(() => {
  'use strict';
  const deep=window.__DURU_TURKISH_DEEP_V6653__,api=window.__DURU_V651_TEST__;
  if(!deep||!api||typeof api.wrongPool!=='function')return;
  const old=api.wrongPool;
  api.wrongPool=function(scope=''){
    const result=old.call(this,scope),seen=new Set();
    return result.filter(q=>!deep.isInvalid(q)).map(q=>{
      const fixed=deep.resolve(q);
      if(fixed===q)return q;
      const id=api.questionId(fixed);
      // If the answer key changed, old mastery remains as history; new key is independently assessed.
      return {...fixed,id};
    }).filter(q=>{
      const id=q.id||api.questionId(q);
      if(seen.has(id)||state.wrongGttMasteryV6519?.[id]?.resolved)return false;
      seen.add(id);return true;
    });
  };
})();
