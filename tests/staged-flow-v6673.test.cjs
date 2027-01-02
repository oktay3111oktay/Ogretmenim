/* Integration harness for stage wrapper; not a browser/production test. */
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync(require.resolve('../dist/staged-tests-v6673.js'),'utf8');
const c='Sosyal Bilgiler',topicKey=c+'|0',nextKey=c+'|1';
let alerts=[];
const ctx={state:{done:{},materials:{},points:1234},topics:{[c]:[['first'],['second']]},course:c,topic:0,session:null,view:'home',app:{},console,alert:m=>alerts.push(m),persist:()=>{},savedTestV617:()=>false,setTimeout:()=>{},MutationObserver:class{observe(){}},document:{createElement:()=>({}),head:{append(){}},querySelector:()=>null}};
const bank=(c,t)=>Array.from({length:100},(_,i)=>({c,t,id:'q'+t+'-'+i,prompt:'Reviewed '+t+' question '+i,answer:'a',options:['a','b','c','d'],difficulty:['kolay','orta','zor'][i%3]}));
ctx.window=ctx;
ctx.done=(c,t)=>!!ctx.state.done[c+'|'+t];
ctx.topicAccessibleV651=(c,t)=>t===0||ctx.done(c,t-1)||ctx.done(c,t)||ctx.state.unlockAllV651;
ctx.__DURU_V651_TEST__={candidatePool:bank,schoolRequirementDone:()=>true,topicAccessible:ctx.topicAccessibleV651};
ctx.__DURU_PEDAGOGY_V6668__={enrich:(c,t,b)=>b,classify:q=>q};
ctx.__DURU_V6521_TEST_FLOW__={resumeForStart:()=>false};
ctx.startQuiz=()=>{};ctx.openCourse=()=>{};ctx.question=()=>{};ctx.startSchoolTestV6519=()=>{};
let runId=0;ctx.startSession=(qs,kind,keys)=>{ctx.session={qs,keys,kind,answers:[],pending:[],initial:0,_sessionIdV648:'run-'+(++runId)}};
ctx.finishSession=()=>{let s=ctx.session;if(!s.pending.length&&s.kind==='normal'&&s.qs[0]._topicStageV6673===3)ctx.state.done[s.keys[0]]=true};
vm.runInNewContext(src,ctx);
const api=ctx.__DURU_STAGED_V6673__,complete=score=>{ctx.session.answers=ctx.session.qs.map((q,i)=>i<score?'a':'b');ctx.session.initial=score;ctx.session.pending=[];ctx.finishSession()};
assert(!api.stageOpen(c,0,2));api.start(c,0,2);assert.equal(alerts.length,1);
api.start(c,0,1);assert.equal(ctx.session.qs.length,10);ctx.session.answers=ctx.session.qs.map(()=> 'a');ctx.session.initial=10;ctx.session.pending=[ctx.session.qs[0]];ctx.finishSession();assert(!api.result(c,0,1));
complete(9);assert.equal(api.result(c,0,1).score,90);assert(!ctx.done(c,0));assert(api.stageOpen(c,0,2));assert(!api.stageOpen(c,1,1));
api.start(c,0,2);assert.equal(ctx.__DURU_STAGED_LAST_PLAN__.quota[2],5);complete(10);assert(!ctx.done(c,0));assert(api.stageOpen(c,0,3));api.start(c,0,3);complete(10);assert(ctx.done(c,0));assert(api.stageOpen(c,1,1));assert.equal(api.count(c,0),3);
ctx.state.materials[topicKey]=[{id:'new',name:'PDF',approvedQuestionsV6640:[{c,t:0,prompt:'New PDF question',answer:'a',options:['a','b','c','d'],difficulty:'orta'}]}];api.start(c,0,4);assert(ctx.session.qs.some(q=>q._source6673));complete(10);assert(Object.values(ctx.state.sourceCoverageV6673).some(x=>x.mode==='extra'));
const gtt=api.injectGeneral(bank(c,0).slice(0,5),[topicKey],'gtt'),gds=api.injectGeneral(bank(c,0).slice(0,5),[topicKey],'gds');assert(gtt.some(q=>q._source6673));assert(gds.some(q=>q._source6673));assert.equal(gtt.length,5);assert.equal(gds.length,5);
ctx.state.done[nextKey]=true;assert(api.stageOpen(c,1,2));assert.equal(api.count(c,1),1);assert.equal(ctx.state.points,1234);
console.log('PASS: stage sequence, repair gate, legacy progress, source injection in extra/GTT/GDS and unchanged fixture points');

for(let i=0;i<2;i++){api.start(c,0,4);complete(10)}
assert.equal(api.extraAllowance(c,0).remaining,0);
ctx.state.materials[topicKey].push({id:'copied-file',name:'Duplicate',approvedQuestionsV6640:[{c,t:0,prompt:'New PDF question',answer:'a',options:['a','b','c','d'],difficulty:'orta'}]});
assert.equal(api.extraAllowance(c,0).remaining,0);
ctx.state.materials[topicKey].push({id:'another',name:'New PDF',approvedQuestionsV6640:[{c,t:0,prompt:'Another independently approved source question',answer:'a',options:['a','b','c','d'],difficulty:'orta'}]});
assert.equal(api.extraAllowance(c,0).remaining,1);
api.start(c,0,4);assert(ctx.session.qs.some(q=>q.prompt==='Another independently approved source question'));complete(10);assert.equal(api.extraAllowance(c,0).remaining,0);
console.log('PASS: 3 extra attempts, duplicate source does not grant extra rights, novel source grants practice');
