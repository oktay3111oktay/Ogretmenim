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
 const visual=reviewedVisual(q);
 if(opaque(q)&&!visual)return q;
 if(q.difficultyRubric===version&&Object.values(criteria).some(([l])=>l===q.difficulty)&&criteria[q.difficultyCriterion]?.[0]===q.difficulty)return q;
 const k=visual||decide(q,reviewed),[difficulty,difficultyBasis]=criteria[k];
 return {...q,legacyDifficulty:q.legacyDifficulty??q.difficulty??null,legacyDifficultyBasis:q.legacyDifficultyBasis??q.difficultyBasis??null,
 difficulty,difficultyCriterion:k,difficultyBasis,difficultyRubric:version,difficultyStatus:visual?'source-page-reviewed-provisional':'rule-reviewed-provisional'};
}
return {version,criteria,opaque,decide,classify};
});
