const assert=require('node:assert/strict');
const {quotas,select,fingerprint,oldId,valid,concept,similar}=require('../dist/staged-tests-v6673.js');
const levels=['kolay','orta','zor'];
const pool=Array.from({length:120},(_,i)=>({c:'Sosyal Bilgiler',t:0,id:'q'+i,prompt:'Unique reviewed question '+i,answer:'a',options:['a','b','c','d'],difficulty:levels[i%3]}));
const tests=[];function test(name,fn){fn();tests.push(name);console.log('PASS',name)}
test('all level plans have ten questions',()=>{for(let s=1;s<=4;s++)for(let p=0;p<=100;p++)assert.equal(quotas(s,p).reduce((a,b)=>a+b),10)});
test('90 percent increases difficulty for stages 2, 3 and extra',()=>{for(let s=2;s<=4;s++)assert(quotas(s,90)[2]>quotas(s,80)[2])});
test('three stages, extra sessions have no repeated prompts',()=>{let used=new Set();for(let s of [1,2,3,4,4,4]){let q=quotas(s,90),r=select(pool,used,q);assert.equal(r.rows.length,10);assert.deepEqual(r.counts,q);for(const x of r.rows){assert(!used.has(fingerprint(x)));used.add(fingerprint(x))}}assert.equal(used.size,60)});
test('previous topic-test id rejected',()=>{let used=new Set([oldId(pool[0])]);assert(!select(pool,used,[4,4,2]).rows.some(q=>q.id==='q0'))});
test('same prompt, reordered options or punctuation not new',()=>{let a=pool[0],b={...a,id:'dup',prompt:a.prompt+'!',options:['b','a','c','d']};assert.equal(fingerprint(a),fingerprint(b));assert.equal(select([a,b],new Set(),[4,4,2]).rows.length,1)});
test('approved new source selected with priority',()=>{const q={...pool[80],_source6673:'new'};assert(select([q,...pool],new Set(),[4,4,2],x=>x._source6673?10:0).rows.some(x=>x._source6673==='new'))});
test('exhausted novel variants fall back only to valid distinct prompts',()=>{let used=new Set(pool.slice(0,115).map(fingerprint));let r=select(pool,used,[4,4,2]);assert.equal(r.rows.length,10);assert.equal(new Set(r.rows.map(fingerprint)).size,10);assert.equal(r.rows.filter(q=>!used.has(fingerprint(q))).length,5);assert.equal(select(pool.slice(0,5),new Set(),[4,4,2]).rows.length,5)});
test('reverse definition templates cannot co-occur',()=>{const a={...pool[0],prompt:'“Ortak amaçları olan insanlar” açıklaması hangi kavram veya örnekle eşleşir?',answer:'Grup',options:['Grup','Aile','Okul','Sınıf']},b={...pool[1],prompt:'“Grup” kavramı aşağıdakilerden hangisini ifade eder?',answer:'Ortak amaçları olan insanlar',options:['Ortak amaçları olan insanlar','Ev','Bina','Şehir']};assert(similar(a,b));assert.equal(concept(a),concept(b));assert.equal(select([a,b],new Set(),[4,4,2]).rows.length,1)});
test('invalid multi-answer questions rejected',()=>{assert(!valid({...pool[0],options:['a','a','b','c']}));assert(!valid({...pool[0],answer:'z'}))});
console.log(tests.length+' tests passed');
