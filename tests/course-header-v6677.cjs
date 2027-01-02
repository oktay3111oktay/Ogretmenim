const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']}: {})});try{
const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,serviceWorkers:'block'});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.addInitScript(()=>{window.__DURU_SYNC_TEST_MODE__=true;localStorage.setItem('duru_teacher_reset_v6_5',JSON.stringify({points:321,badges:[],collection:{},materials:{},migrations:{mathOfficialV67:true}}))});
await page.goto(process.env.QA_URL||'http://127.0.0.1:8765',{waitUntil:'domcontentloaded',timeout:120000});
await page.waitForFunction(()=>!!window.__DURU_STAGED_V6673__);
const names=await page.evaluate(()=>Object.keys(topics));assert.equal(names.length,8);
const unwanted='#app .course-screen > .course-summary,#app .teacher-lang-wrap > .language-overview-v6550,#app .rel-block > .religion-overview-v6560,#app .rel-block > .rel-note,#app .fen-section:has(> .fen-item) > .fen-note';
for(const theme of ['light','dark']){
await page.evaluate(t=>document.body.classList.toggle('dark',t==='dark'),theme);
for(const c of names){
await page.evaluate(c=>openCourse(c),c);
await page.waitForTimeout(120);
assert.equal(await page.locator(unwanted).filter({visible:true}).count(),0,c+' header intro');
const count=await page.evaluate(c=>topics[c].length,c);
assert.equal(await page.locator('.stage-v6673').count(),count,c+' staged controls');
assert.equal(await page.locator('.stage-learn-v6673').filter({visible:true}).count(),count,c+' lesson controls');
assert.equal(await page.locator('.stage-extra-v6673').count(),count,c+' extra controls');
assert.ok(await page.locator('.stage-v6673').first().getByRole('button',{name:'Test 1',exact:false}).isVisible(),c);
if(c==='Türkçe')assert.equal(await page.locator('.tr-group-v6520').count(),3);
if(c==='Din Kültürü'||c==='Peygamberimizin Hayatı')assert.equal(await page.locator('.duru-din-tabs button').count(),2);
assert.equal(await page.evaluate(()=>state.points),321);
assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),true,c+' width');
console.log('PASS',theme,c,count);
}}
assert.ok((await page.title()).includes('V6.67.7'));assert.deepEqual(errors,[]);
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
