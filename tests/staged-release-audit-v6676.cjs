const {withBrowser}=require('./staged-browser-fixture-v6673.cjs'),assert=require('node:assert/strict');
withBrowser(async page=>{
 const report=await page.evaluate(()=>{
 const R=window.__DURU_DIFFICULTY_V6674__,bad=[],deep=new Set(),pages=new Set(),unique=new Set();
 let total=0;
 const add=(rows)=>{for(const q of rows||[]){total++;unique.add([q.c,q.t,q.prompt,q.answer,q.visualUrl||''].join('|'));if(q.difficultyRubric!==R.version||R.criteria[q.difficultyCriterion]?.[0]!==q.difficulty)bad.push(q.id||q.prompt);if(String(q.id||'').startsWith('DEEP-')){deep.add(q.id);if(q.difficultyReviewedPage)pages.add(q.difficultyReviewedPage);if(q.difficultyReviewedPage!==Number(String(q.visualUrl||'').match(/p-(\d+)\.webp$/)?.[1]))bad.push(q.id+' source page');}}};
 for(const c of Object.keys(topics))for(let t=0;t<topics[c].length;t++){
  add(window.__DURU_V651_TEST__?.candidatePool?.(c,t));add(window.__DURU_STAGED_V6673__.actual(c,t));
  if(['Matematik','Fen Bilimleri','Sosyal Bilgiler'].includes(c))add(window.__DURU_CORE_V6570__?.normalBank?.(c,t));
  if(['Almanca','İngilizce'].includes(c))add(window.__DURU_LANGUAGE_V6550_TEST__?.bank?.(c,t));
  if(['Din Kültürü','Peygamberimizin Hayatı'].includes(c))add(window.__DURU_RELIGION_V6560__?.bank?.(c,t));
  if(c==='Türkçe'){const tr=window.__DURU_TURKISH_V6520_TEST__?.item?.(t);add(tr?.topicQuestions);add(tr?.schoolQuestions);}
  add(window.__DURU_V649_TEST__?.school?.(c,t));add(window.__DURU_DIN_511_TEST__?.school?.(c,t));
 }
 return {total,unique:unique.size,ungraded:bad.length,bad:bad.slice(0,10),deep:deep.size,pages:pages.size};
 });
 assert.equal(report.ungraded,0,JSON.stringify(report));assert.ok(report.unique>=7800);console.log('PASS all difficulty banks',report);
 await page.evaluate(()=>{openCourse('Sosyal Bilgiler');});
 assert.equal(await page.locator('.stage-v6673').first().locator('button').count(),3);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),true);
 await page.evaluate(()=>{toggleTheme();});
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),true);
 await page.evaluate(()=>{home();openPerformanceV6657('all')});
 await page.waitForSelector('#source-coverage-v6673');await page.locator('#source-coverage-v6673').click();
 assert(await page.locator('#source-coverage-panel-v6673').isVisible());
 assert.equal(await page.evaluate(()=>document.querySelector('#home-release-v6664').textContent),'V6.67.6');
 console.log('PASS compact mobile layout, dark theme, source coverage analysis, correct release');
}).catch(e=>{console.error(e);process.exitCode=1});
