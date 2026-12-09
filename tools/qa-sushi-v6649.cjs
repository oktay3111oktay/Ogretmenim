const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
 const page=await browser.newPage({viewport:{width:390,height:844}}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.accept());
 await page.addInitScript(()=>{window.__DURU_SYNC_TEST_MODE__=true;if(!sessionStorage.getItem('sushi-qa')){sessionStorage.setItem('sushi-qa','1');localStorage.setItem('duru_teacher_reset_v6_5',JSON.stringify({points:321,badges:['first'],collection:{QA:true},materials:{},migrations:{mathOfficialV67:true}}))}});
 await page.goto(process.env.QA_URL||'http://localhost:8765',{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>window.__DURU_REWARD_STORE_V6600_TEST__?.sushiPrice);
 const initial=await page.evaluate(()=>{const a=window.__DURU_REWARD_STORE_V6600_TEST__,s=a.ensureStore(false).store;s.balance=1000;persist();openRewardStoreV6600('shop');return a.CATALOG.filter(x=>x.sushi).map(x=>a.sushiPrice(x,s))});
 assert.deepEqual(initial,[250,450]);await page.waitForSelector('.sushi-adventure-v6649');
 await page.waitForFunction(()=>[...document.querySelectorAll('.sushi-goal-v6649 img,.sushi-bank-head-v6650 img')].length===3&&[...document.querySelectorAll('.sushi-goal-v6649 img,.sushi-bank-head-v6650 img')].every(i=>i.complete&&i.naturalWidth>0&&i.src.startsWith('data:image/webp;base64,')));
 assert.match(await page.locator('.sushi-adventure-v6649').innerText(),/JIE’de Sushi Keyfi/);
 assert.equal((await page.locator('.sushi-adventure-v6649').innerText()).includes('🐷'),false);
 assert.equal(await page.locator('.sushi-goal-v6649').count(),2);
 assert.equal(await page.evaluate(()=>{const shop=document.querySelector('.reward-store-v6600'),groups=[...shop.querySelectorAll('.reward-group-v6600')],adventure=shop.querySelector('.sushi-adventure-v6649');return groups.length>0&&shop.lastElementChild===adventure&&groups.at(-1).nextElementSibling===adventure&&groups.at(-1).textContent.includes('JIE’de Sushi Keyfi')}),true,'Sushi adventure must follow the final family rewards group');
 console.log('PASS approved local illustrations, JIE title, jar and dynamic goals');
 const result=await page.evaluate(()=>{
 const a=window.__DURU_REWARD_STORE_V6600_TEST__,s=a.ensureStore(false).store,h=a.CATALOG.find(x=>x.id==='evde-sushi'),r=a.CATALOG.find(x=>x.id==='restoranda-sushi');
 a.sushiTransfer(50);const transfer=[s.balance,s.sushiAdventureV6649.saved,a.sushiFunds(s)];a.sushiSave(50);
 const meta={correct:20,uniqueCorrect:Object.fromEntries(Array.from({length:20},(_,i)=>['q'+i,true]))};
 const claim=(kind,keys,initial=10)=>a.collectBonuses(s,{kind,keys,qs:Array(10).fill({c:'Matematik'}),initial},meta,1);
 const bonuses=[...claim('normal',['Matematik|0']),...claim('normal',['Türkçe|0']),...claim('normal',['Almanca|0']),...claim('normal',['Matematik|1']),...claim('normal',['Matematik|2']),...claim('general',['Matematik|0'],9)];
 const repeated=claim('general',['Matematik|0'],9);
 const before=a.sushiFunds(s),savedBefore=s.sushiAdventureV6649.saved;
 a.purchase(h.id);const firstHome=a.sushiFunds(s);a.purchase(r.id);const firstRestaurant=a.sushiFunds(s);
 const prices=[a.sushiPrice(h,s),a.sushiPrice(r,s)];
 const row=s.sushiQueue.find(x=>x.rewardId===h.id);a.useReward(h.id,row.id);
 const wait=s.sushiQueue.find(x=>x.rewardId===r.id);
 return {transfer,bonuses:bonuses.map(x=>x.points).sort((a,b)=>a-b),repeated:repeated.length,before,savedBefore,firstHome,firstRestaurant,prices,wait:wait.status,days:Math.round((Date.parse(wait.availableAt)-Date.now())/86400000),points:state.points,queue:s.sushiQueue.length};
 });
 assert.deepEqual(result.transfer,[950,50,1000]);assert.deepEqual(result.bonuses,[5,10,25,30]);assert.equal(result.repeated,0);assert.equal(result.savedBefore,85);assert.equal(result.before-result.firstHome,250);assert.equal(result.firstHome-result.firstRestaurant,450);assert.deepEqual(result.prices,[350,600]);assert.equal(result.wait,'waiting');assert.equal(result.days,30);assert.equal(result.points,321);
 await page.reload({waitUntil:'domcontentloaded'});await page.waitForFunction(()=>window.__DURU_REWARD_STORE_V6600_TEST__?.sushiPrice);
 assert.deepEqual(await page.evaluate(()=>{const a=window.__DURU_REWARD_STORE_V6600_TEST__,s=a.ensureStore(false).store;return [s.sushiQueue.length,s.sushiAdventureV6649.rate,a.CATALOG.filter(x=>x.sushi).map(x=>a.sushiPrice(x,s))]}),[2,50,[350,600]]);
 await page.evaluate(()=>{const a=window.__DURU_REWARD_STORE_V6600_TEST__,s=a.ensureStore(false).store;s.inventory.balon=1;persist();openRewardStoreV6600('bag')});
 const regular=page.locator('.reward-bag-item-v6600:not(.sushi)').filter({hasText:'Balon'});
 assert.equal(await regular.count(),1);assert.match(await regular.locator('.reward-ready-v6600').innerText(),/Kullanıma hazır/);
 assert.equal(await regular.getByRole('button',{name:'Kullanıldı'}).count(),1);
 assert.equal(await page.locator('.reward-bag-item-v6600.sushi .reward-wait-v6600').count(),1);
 await page.evaluate(()=>parentView());
 assert.match(await page.locator('.reward-bag-item-v6600:not(.sushi)').filter({hasText:'Balon'}).locator('.reward-ready-v6600').innerText(),/Kullanıma hazır/);
 console.log('PASS regular rewards show ready status in bag and parent panel; sushi wait preserved');
 assert.deepEqual(errors,[]);console.log('PASS Sushi introductory and regular prices, savings transfer, automatic split, bonus idempotence, queue cooldown, persistence and student points');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
