/* V6.67.4 — cognitive demand rubric. No random/index-based difficulty. */
(function(root,factory){
 const api=factory(); if(typeof module==='object'&&module.exports)module.exports=api;
 else root.__DURU_DIFFICULTY_V6674__=api;
})(typeof window==='undefined'?globalThis:window,function(){
'use strict';
const version='V6.67.4';
const criteria={
 recall:['kolay','Doğrudan bilgi hatırlama'],
 definition:['kolay','Kavram ve tanım eşleştirme'],
 simple:['kolay','Basit uygulama'],
 transfer:['orta','Bilgiyi farklı bir durumda kullanma'],
 compare:['orta','Karşılaştırma ve yorumlama'],
 steps:['zor','Çok aşamalı problem çözme'],
 links:['zor','Birden fazla bilgiyi ilişkilendirme'],
 inference:['zor','Analiz ve kapsamlı çıkarım']
};
const norm=v=>String(v??'').normalize('NFKC').toLocaleLowerCase('tr-TR').replace(/\s+/g,' ').trim();
const opaque=q=>!q||!norm(q.prompt)||(/(?:soruyu kaynak sayfasından çöz|soruyu görselden çöz|kaynak görselindeki soru)/.test(norm(q.prompt))&&Array.isArray(q.options)&&q.options.every(o=>/^[a-d][.)]?$/i.test(String(o).trim())));
// Original visual-only Fenomen school questions: inspected all 14 source pages.
// Index is the printed question number; ID and placeholder text must agree.
const visualReview={
 7:['compare','compare','compare','compare','steps','compare','compare','transfer','links','transfer','links'],
 8:['links','steps','links','definition','transfer','transfer','transfer','transfer'],
 10:['definition','recall','simple','compare','links','links','compare','compare','transfer','links','compare','simple'],
 11:['steps','steps','compare','recall','definition','transfer','transfer','compare','simple','steps','transfer','steps','compare'],
 12:['recall','definition','definition','recall','recall','simple','simple','simple','compare','links','definition','compare','transfer','transfer'],
 13:['links','links','compare','links','inference','compare','inference','compare'],
 14:['definition','compare','compare','steps','definition','compare','transfer','recall','links','steps','steps','links']
};

// Original Turkish school book, each printed question reviewed against its source page.
// Each page lists criteria in printed question-number order.
const deepVisualReview={
 14:["Test 1",[[14,"ssscsd"],[15,"sssccs"],[16,"sscsss"]]],
 17:["BTT 1",[[17,"scssc"],[18,"cc"]]],
 19:["ÜDT 1",[[19,"ll"]]],
 23:["Test 2",[[23,"ssssss"],[24,"sscdsd"]]],
 25:["BTT 2",[[25,"csc"],[26,"scct"]]],
 27:["ÜDT 2",[[27,"ssc"],[28,"sc"]]],
 34:["Test 3",[[34,"tdcddt"],[35,"sdscts"]]],
 36:["BTT 3",[[36,"pc"]]],
 37:["ÜDT 3",[[37,"cc"]]],
 38:["BDS 1",[[38,"tssccc"],[39,"cccdct"],[40,"ccl"]]],
 45:["Test 4",[[45,"ssccss"],[46,"scscst"]]],
 47:["BTT 4",[[47,"ccct"]]],
 48:["ÜDT 4",[[48,"lc"]]],
 52:["Test 5",[[52,"sssdcc"],[53,"cstscs"]]],
 54:["BTT 5",[[54,"tccs"]]],
 55:["ÜDT 5",[[55,"pp"]]],
 60:["Test 6",[[59,"ccsssl"],[60,"lssccc"]]],
 61:["BTT 6",[[61,"cs"],[62,"cc"]]],
 63:["ÜDT 6",[[63,"ttl"]]],
 67:["Test 7",[[67,"ssscscs"],[68,"ctccc"]]],
 69:["BTT 7",[[69,"tsss"]]],
 70:["ÜDT 7",[[70,"ps"]]],
 73:["Test 8",[[73,"sstscs"],[74,"scsccc"]]],
 75:["BTT 8",[[75,"ccccc"]]],
 76:["ÜDT 8",[[76,"cc"]]],
 77:["BDS 2",[[77,"slsc"],[78,"sssccc"],[79,"ccc"],[80,"csc"]]],
 85:["Test 9",[[85,"cccc"],[86,"cccc"]]],
 87:["BTT 9",[[87,"ccc"]]],
 88:["ÜDT 9",[[88,"ccc"]]],
 92:["Test 10",[[92,"cccc"],[93,"cccc"]]],
 94:["BTT 10",[[94,"ll"]]],
 95:["ÜDT 10",[[95,"ccc"]]],
 99:["Test 11",[[99,"lclc"],[100,"lccl"]]],
 101:["BTT 11",[[101,"lclc"]]],
 102:["ÜDT 11",[[102,"ccl"]]],
 105:["Test 12",[[105,"cttccc"],[106,"ctccct"]]],
 107:["BTT 12",[[107,"ll"]]],
 108:["ÜDT 12",[[108,"lc"]]],
 112:["Test 13",[[112,"rcsc"],[113,"cccc"]]],
 114:["BTT 13",[[114,"cctc"]]],
 115:["ÜDT 13",[[115,"lc"]]],
 116:["BDS 3",[[116,"ccc"],[117,"cccc"],[118,"l"]]],
 123:["Test 14",[[123,"llll"],[124,"lllll"]]],
 125:["BTT 14",[[125,"llll"],[126,"lpppl"]]],
 127:["ÜDT 14",[[127,"lllll"],[128,"lllll"]]],
 129:["BDS 4",[[129,"llll"],[130,"ll"],[131,"lll"],[132,"ll"]]],
 139:["Test 15",[[139,"rrdtct"],[140,"tdtct"]]],
 141:["BTT 15",[[141,"tltt"]]],
 142:["ÜDT 15",[[142,"clct"],[143,"rttt"]]],
 147:["Test 16",[[147,"ddcctr"],[148,"tdrttc"]]],
 149:["BTT 16",[[149,"ct"]]],
 150:["ÜDT 16",[[150,"cc"]]],
 151:["BDS 5",[[151,"rcctd"],[152,"cttcc"],[153,"rt"],[154,"ct"],[155,"l"],[156,"cc"]]],
 161:["Test 17",[[161,"sscscs"],[162,"scsccs"]]],
 163:["BTT 17",[[163,"cc"]]],
 164:["ÜDT 17",[[164,"plc"]]],
 168:["Test 18",[[168,"scssdc"],[169,"spsc"]]],
 170:["BTT 18",[[170,"lc"]]],
 171:["ÜDT 18",[[171,"cc"]]],
 175:["Test 19",[[175,"ssccss"],[176,"ssscss"]]],
 177:["BTT 19",[[177,"cp"]]],
 178:["ÜDT 19",[[178,"ll"]]],
 179:["BDS 6",[[179,"ccsccs"],[180,"psps"]]],
 186:["Test 20",[[186,"ssssss"],[187,"scssss"]]],
 188:["BTT 20",[[188,"csp"],[189,"cs"]]],
 190:["ÜDT 20",[[190,"ss"],[191,"sc"]]],
 192:["BDS 7",[[192,"dsss"],[193,"pss"],[194,"cscs"]]],
 199:["Test 21",[[199,"sdsssc"],[200,"dsscss"]]],
 201:["BTT 21",[[201,"sclsc"]]],
 202:["ÜDT 21",[[202,"ss"]]],
 206:["Test 22",[[206,"sscscl"],[207,"ssslds"]]],
 208:["BTT 22",[[208,"csslsc"]]],
 209:["ÜDT 22",[[209,"cscs"]]],
 210:["BDS 8",[[210,"sd"],[211,"ccsr"],[212,"lscc"]]],
 219:["Test 23",[[219,"srccdd"],[220,"rrdcrr"]]],
 221:["BTT 23",[[221,"rtrcc"]]],
 222:["ÜDT 23",[[222,"tdrc"]]],
 228:["Test 24",[[228,"scpcc"],[229,"cccc"]]],
 230:["BTT 24",[[230,"psscc"],[231,"ccccr"]]],
 232:["ÜDT 24",[[232,"cp"],[233,"cc"]]],
 234:["BDS 9",[[234,"l"],[235,"ccc"],[236,"ccc"],[237,"cccc"]]],
 238:["1. Ara Tatil",[[238,"scs"],[239,"cc"],[240,"ctsc"],[241,"clcc"],[242,"cs"],[243,"ssrcc"]]],
 244:["Yarıyıl",[[244,"lsst"],[245,"ccc"],[246,"scsc"],[247,"ccl"],[248,"p"],[249,"sstls"]]],
 250:["2. Ara Tatil",[[250,"csct"],[251,"csltc"],[252,"ls"],[253,"cc"],[254,"sscc"],[255,"lsc"]]],
 256:["Yıl Sonu",[[256,"cl"],[257,"cct"],[258,"cclt"],[259,"csc"],[260,"cssc"],[261,"sscc"]]],
};
const deepCriteria={"r":"recall","d":"definition","s":"simple","t":"transfer","c":"compare","p":"steps","l":"links","i":"inference"};

function reviewedDeep(q){
 if(!q||q.c!=='Türkçe'||!opaque(q))return null;
 const start=Number(q.deepStartV6653),n=Number(q.deepNumberV6653),record=deepVisualReview[start];
 if(!record||!Number.isInteger(n)||n<1||q.deepLabelV6653!==record[0]||q.id!=='DEEP-'+start+'-'+record[0].replace(/ /g,'-')+'-'+n)return null;
 const pages=record[1];
 if(!Array.isArray(q.deepPagesV6653)||q.deepPagesV6653.join(',')!==pages.map(x=>x[0]).join(','))return null;
 if(norm(q.prompt)!==norm(record[0]+', '+n+'. soruyu kaynak sayfasından çöz.'))return null;
 let index=n-1;
 for(const [page,code] of pages){if(index<code.length)return q.visualUrl==='assets/school-turkish-deep-v6520-p-'+page+'.webp'?{criterion:deepCriteria[code[index]],page}:null;index-=code.length;}
 return null;
}
function reviewedVisual(q){

 if(!q||!opaque(q)||q.c!=='Matematik')return null;
 const m=String(q.id||'').match(/^FENOMEN-(\d+)-(\d+)$/);
 if(!m||!String(q.visualUrl||'').startsWith('assets/school-fenomen_'))return null;
 const t=Number(m[1]),n=Number(m[2]),p=norm(q.prompt);
 if(p!==norm('Fenomen Test '+t+', '+n+'. soruyu kaynak sayfasından çöz.'))return null;
 return visualReview[t]?.[n-1]||null;
}
function decide(q,reviewed){
 const p=norm(q.prompt),s=norm(q.skillType||q.skill),b=norm(q.difficultyBasis),r=norm(q.rule);
 const isMath=q.c==='Matematik',lang=['Almanca','İngilizce'].includes(q.c);
 const authored=q.origin==='pedagogy-authored';
 // An explicit multi-operation expression is not a single direct calculation.
 if(isMath||/checked-arithmetic|checked-angle|geometry-text/.test(r)){
  if(/algoritma:.*sonucu|çevresi .*dikdörtgenin bir kenarı|diğer kenarı kaç|iç açıları.*üçüncü|iki açısı.*üçüncü|kalan açı|önce .*sonra .*?(?:hesap|kaç|bul)/.test(p))return 'steps';
  if(/\d\s*[×x*÷/+−-]\s*\(.*\d\s*[+−-]\s*\d|\d\s*[+−-]\s*\d+\s*[×x*÷/]\s*\d/.test(p))return 'steps';
  if(/daha olası|örüntü.*terim|en büyük|en küçük|hangisi daha|karşılaştır|sıralan|farklı ölçü|birbirine eşit|eşdeğer/.test(p)&&!authored)return 'compare';
  if(/bahçenin çevresine|tel çekilecek|çerçeve|halı kapla/.test(p)&&!authored)return 'transfer';
  if(/her birine .*toplam kitap|satır ve .*sütun|ankette.*toplam|eşitliğinin iki tarafına|alanı .*dikdörtgenin çevresi|hangi araç uygundur|hangi ayağı/.test(p)&&!authored)return 'simple';
 }
 // Existing author-reviewed content has question-specific annotations, not index-based labels.
 // Upgrade where its basis explicitly says multiple dependent steps/conditions and the skill agrees.
 if(authored&&['kolay','orta','zor'].includes(q.difficulty)){
  if(q.difficulty==='zor')return /aşamal|işlem adım|problem çöz/.test(b)?'steps':/analiz|kanıt|çıkarım/.test(b)?'inference':'links';
  if(q.difficulty==='orta'){
   if(/iki ve daha fazla işlem adımı|çok aşamalı/.test(b)&&s==='multi-step-reasoning')return 'steps';
   return /karşılaştır|yorum|çıkarım|sınıflandır/.test(b)?'compare':'transfer';
  }
  return /kavram|eşleştir|tanım/.test(b)?'definition':/uygulama|işlem/.test(b)?'simple':'recall';
 }
 // Explicit definition/recall templates occur across all subjects and new source generation.
 if(/explicit-definition/.test(r)||/açıklaması hangi kavram|açıklamasının karşılığı|hangi kavramın tanımı|kavramı aşağıdakilerden hangisini ifade|ile ilgili doğru açıklama hangisidir|hangi kavrama aittir|tanımı hangisidir|ne anlama gelir|ne demektir|kavramının tanımı|ne denir\?|neye denir\?/.test(p))return 'definition';
 if(reviewed==='kolay')return /tanım|kavram|anlam/.test(p)?'definition':'recall';
 if(reviewed==='orta')return 'transfer';
 // Multiple necessary conditions/evidence must be considered together, not merely a long stem.
 if(/(birden fazla|iki farklı|üç farklı|her iki|üç koşul|iki koşul|hem .{5,100} hem).{0,120}(birlikte|aynı anda|sağla|değerlendir|ilişkilendir)/.test(p)||/tüm koşulları|tüm kanıtları|bütün koşulları|birlikte değerlendirildiğinde|iki bilgiyi ilişkilendir|birden fazla bilgiyi ilişkilendir/.test(p))return 'links';
 if(/kanıtların tümü|kanıtları birlikte|en kapsamlı çıkarım|kapsamlı analiz|verilerin tamamına|değişkenleri birlikte/.test(p))return 'inference';
 if(/multi-step-(reasoning|problem)|multi-stage/.test(s))return isMath?'steps':'links';
 if(/vocabulary|^listening$|^knowledge$|^evidence-match$|^recall$/.test(s))return /kavram|eşleştir|tanım|anlam/.test(p)||s==='vocabulary'||s==='evidence-match'?'definition':'recall';
 if(/doğru cevabı hangisidir/.test(p)&&s==='misconception-correction')return 'recall';
 // Multiple statements can be evaluated independently; don't automatically mark them hard.
 if(/multi-statement|outcome-inference|reasoning|source-reading|answer-question-match/.test(s))return 'compare';
 if(lang){
  if(/sentence-building|grammar-correction/.test(s)&&!p.includes('dialog')&&!p.includes('text')&&!p.includes('conversation'))return 'simple';
  if(/reading|listening-dialogue/.test(s))return /according to|laut dem text|metne göre|what can|warum|why|inference|schluss/.test(p)?'compare':'transfer';
  if(/functional-language|contextual-use|application/.test(s))return 'transfer';
 }
 if(/daily-life-application|contextual-use|application|misconception-correction/.test(s))return 'transfer';
 if(/karşılaştır|yorumla|çıkarılabilir|çıkarım|sonucuna ulaş|metnin ana|metne göre|grafiğe göre|tabloya göre|hangi sonuca|amacı nedir|en uygun başlık|hangi çıkarım|hangi ilişki|hangi durum|hangisi örnek/.test(p))return 'compare';
 if(/örneğinde|bu olayda|bu durumda|bu örnekte|bu cümlede|bu metinde|aşağıdaki cümlelerden|hangi cümlede|hangi örnekte|günlük yaşam|uygulandığında|değişirse|artarsa|azalırsa|neden olur/.test(p))return 'transfer';
 if(/hesapla|sonucu kaç|kaçtır|kaç cm|kaç metre|kaç derece|kaç birim|kaç kişi|kaç tane|kaç lira|kaç tl|işlemin sonucu|eşitliğin|çizmek|ölçmek|büyük harf|noktalama|doğru yazım|doğru yazılmış|boşluğa/.test(p)||/checked-arithmetic|checked-angle|geometry-text/.test(r))return 'simple';
 // Direct question with no independent context is recall; a scenario or passage requiring interpretation is transfer.
 if(/nedir|hangisidir|hangi|kimdir|nerede|neresi|neresidir|nereye|ne zaman|kaç|what|which|who|when|where|wie|welche|wer|wann|wo/.test(p)){
  const sentences=p.split(/[.!?]\s+/).filter(Boolean);
  if(sentences.length>1||/“[^”]{35,}”|„[^“]{35,}“/.test(p))return 'transfer';
  return 'recall';
 }
 return 'transfer';
}
function classify(q,reviewed){
 const deep=reviewedDeep(q),visual=deep?.criterion||reviewedVisual(q);
 if(opaque(q)&&!visual)return q;
 if(q.difficultyRubric===version&&Object.values(criteria).some(([l])=>l===q.difficulty)&&criteria[q.difficultyCriterion]?.[0]===q.difficulty)return q;
 const k=visual||decide(q,reviewed),[difficulty,difficultyBasis]=criteria[k];
 return {...q,legacyDifficulty:q.legacyDifficulty??q.difficulty??null,legacyDifficultyBasis:q.legacyDifficultyBasis??q.difficultyBasis??null,
 difficulty,difficultyCriterion:k,difficultyBasis,difficultyRubric:version,...(deep?{difficultyReviewedPage:deep.page}:{}),difficultyStatus:visual?'source-page-reviewed-provisional':'rule-reviewed-provisional'};
}
return {version,criteria,opaque,decide,classify};
});
