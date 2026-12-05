/* V6.59.0: Derslere göre kaynak kütüphanesi, içerik tabanlı tekrar denetimi ve dosya indirme. */
(() => {
  'use strict';

  const VERSION = '6.59.0';
  const COURSE_ORDER = ['Matematik', 'Türkçe', 'Fen Bilimleri', 'Sosyal Bilgiler', 'Din Kültürü', 'Peygamberimizin Hayatı', 'Almanca', 'İngilizce'];
  const COURSE_ICONS = {Matematik:'📐', Türkçe:'📚', 'Fen Bilimleri':'🧪', 'Sosyal Bilgiler':'🌍', 'Din Kültürü':'🕌', 'Peygamberimizin Hayatı':'🌙', Almanca:'🇩🇪', İngilizce:'🇬🇧'};
  const STOP = new Set('acaba ama ancak artık ayrıca bazı belki ben beni benim beri bile bir biz bize bizim bu buna burada çünkü çok daha da de değil diye dolayı en fakat fakat gibi göre hangi hem hep her hiç için ile ise kadar karşı kendi ki kim mi mı mu mü nasıl ne neden niçin o olan olarak oldu onun onlar önce sonra şu tüm ve veya ya yani yeni'.split(' '));
  const RELEASE = 'https://github.com/oktay3111oktay/Ogretmenim/releases/download/v6.59.0/';
  const DOWNLOADS = {
    'matematik5-1.pdf':'https://tymm.meb.gov.tr/assets/pdf/matematik-5sinif-ders-kitabi-1kitap_20261021_185311_419.pdf',
    'matematik5-2.pdf':'https://tymm.meb.gov.tr/assets/pdf/matematik-5sinif-ders-kitabi-2kitap_20261021_190950_342.pdf',
    'Matematik EÇK.pdf':RELEASE+'matematik-ekc-1.pdf',
    'Fenomen Matematik Soru Bankası - 1.pdf':RELEASE+'matematik-fenomen-1.pdf',
    'Fenomen Matematik Soru Bankası -2.pdf':RELEASE+'matematik-fenomen-2.pdf',
    'Fenomen Matematik Soru Bankası -3.pdf':RELEASE+'matematik-fenomen-3.pdf',
    'Türkçe-1.pdf':'https://tymm.meb.gov.tr/assets/pdf/turkce-5sinif-ders-kitabi-1kitap_20261022_081334_211.pdf',
    'Türkçe - 2.pdf':'https://tymm.meb.gov.tr/assets/pdf/turkce-5sinif-ders-kitabi-2kitap_20261021_221648_843.pdf',
    'Turkce EÇK - 1.pdf':RELEASE+'turkce-ekc-1.pdf',
    'Turkce EÇK- 2.pdf':RELEASE+'turkce-ekc-2.pdf',
    'Türkçe Derin Öğrenme EÇK.pdf':RELEASE+'turkce-derin-ogrenme-ekc-1.pdf',
    'Nokta-Virgül.pdf':RELEASE+'turkce-nokta-virgul.pdf',
    'Büyük Harflerin Kullanımı.pdf':RELEASE+'turkce-buyuk-harfler.pdf',
    'Deyim-Atasözü.pdf':RELEASE+'turkce-deyim-atasozu.pdf',
    'İkilemeler-Pekiştirmeler.pdf':RELEASE+'turkce-ikilemeler-pekistirmeler.pdf',
    'İsim - Fiil Ayrımı.pdf':RELEASE+'turkce-isim-fiil-ayrimi.pdf',
    'fenbilimleri5-1.pdf':'https://tymm.meb.gov.tr/assets/pdf/fen-bilimleri-5sinif-ders-kitabi-1kitap_20261021_210925_690.pdf',
    'fenbilimleri5-2.pdf':'https://tymm.meb.gov.tr/assets/pdf/fen-bilimleri-5sinif-ders-kitabi-2kitap_20261021_211919_422.pdf',
    'Fen EÇK.pdf':RELEASE+'fen-bilimleri-ekc-1.pdf',
    'sosyalbilgiler5-1.pdf':'https://cdn.eba.gov.tr/temel-egitim/yayin/2026-2027/ktp/sosyalbilgiler5-1.pdf',
    'sosyalbilgiler5-2.pdf':'https://cdn.eba.gov.tr/temel-egitim/yayin/2026-2027/ktp/sosyalbilgiler5-2.pdf',
    'din-kulturu-ve-ahlak-bilgisi-5sinif-ders-kitabi.pdf':'https://tymm.meb.gov.tr/assets/pdf/din-kulturu-ve-ahlak-bilgisi-5sinif-ders-kitabi_20261003_183932_159.pdf',
    'din-511-eba.pdf':'assets/din-511-eba.pdf',
    'din-511-mebi.pdf':'assets/din-511-mebi.pdf',
    'peygamberimizin-hayati-5sinif-ders-kitabi.pdf':'https://tymm.meb.gov.tr/assets/pdf/peygamberimizin-hayati-5sinif-ders-kitabi_20261003_213845_403.pdf',
    'almanca5dkckl.pdf':'https://cdn.eba.gov.tr/temel-egitim/yayin/2026-2027/ktp/almanca5dkckl.pdf',
    'almanca5ckckl.pdf':'https://cdn.eba.gov.tr/temel-egitim/yayin/2026-2027/ktp/almanca5ckckl.pdf',
    'almanca5okckl.pdf':'https://cdn.eba.gov.tr/temel-egitim/yayin/2026-2027/ktp/almanca5okckl.pdf',
    'ingilizce5dk.pdf':'https://cdn.eba.gov.tr/temel-egitim/yayin/2026-2027/ktp/ingilizce5dk.pdf',
    'ingilizce5ck.pdf':'https://cdn.eba.gov.tr/temel-egitim/yayin/2026-2027/ktp/ingilizce5ck.pdf',
    'ingilizce5ok.pdf':'https://cdn.eba.gov.tr/temel-egitim/yayin/2026-2027/ktp/ingilizce5ok.pdf'
  };

  const fp = (fileHash, contentHash, topics = []) => ({fileHash, contentHash, topicSignature: topics});
  const KNOWN_FINGERPRINTS = {
    'Büyük Harflerin Kullanımı.pdf': fp('d6852a8cf0e98b19a2a5b8df044262343e696c7ce649e9b682331a3f39852d50','c8edfda8c2498b3951036c8170bdb347d138d508c9be18c22909fd96eab52ee0',['büyük','adları','harfle','başlar','küçük','özel','yazılır','bayramı','belirli','tarih','dünya','günü','türk','uyarı','gezegen','kişi','millet','kurum']),
    'Deyim-Atasözü.pdf': fp('0c653d8fe6c5c18993acd7c87161519a2f6e584964f04596dee847bd5f204410','9852f2b04129f77cb00406466c1e21ad5f43cc2a2de58451f2a05b7cd9b3812a',['damlaya','etekleri','deyimler','öğüt','deyim','kalıplaşmış','anlam','atasözleri','atasözü','ayağını','biçersin','toplumun','yorganına']),
    'Fen EÇK.pdf': fp('c4e70260ae25078bf65ccf41bcfa2a5cd6840ea6792a820a2d230417a44a93d6','ee04e12c72ca74e3bc2af15bc1749b3d78f99b9ed0d7195b1ca265b5ee8191e8',['güneş','dünya','hareket','çekim','zaman','gökyüzündeki','uzay','büyük','dolunay','evreleri','dönüş','kavram']),
    'Fenomen Matematik Soru Bankası - 1.pdf': fp('254ff121ceaf5606ad00a4f772986053d0a8ed6be6a463273a1afd1dfa058bdc','',[]),
    'Fenomen Matematik Soru Bankası -2.pdf': fp('1ed63a534aef0a02601f7d12ca7335fd6af01d01e8614990acc3ff7f7e6e0173','',[]),
    'Fenomen Matematik Soru Bankası -3.pdf': fp('c48f0fd3f0f539f810c3f9ebe31f61a434303d2dcf2c41bbe64a4cf965d8ec1e','',[]),
    'İkilemeler-Pekiştirmeler.pdf': fp('0775228820cbe08899197fda90fad495ce8224e71c753c29a040654ba5192604','25eae9b1ac17eb0bba86b242656c319dea99fde98b9f64089c32571c4eb87b35',['ağır','pekiştirmeli','ikilemeler','yazılır','ayrı','gündüz','hızlı','ikileme','kelimelerle','sözcüğün','yemyeşil','masmavi','pekiştirme']),
    'İsim - Fiil Ayrımı.pdf': fp('7b19f6f34de1d6e695009e3c36a9828c8f0e26488fb3d4cce28dd6107b77927d','af01558cb6494d3fe75e17d615b01af51a173a34617e9928865267f0f6feb83c',['fiil','isim','yüzme','çocuk','kitap','ağaca','isimdir','hareket','oluş','eylem','kavram']),
    'Matematik EÇK.pdf': fp('8fb9e181c0007db6692def05969c4e9da3f390b40acbb0c99565ebf08149398a','163ff1bb3010bb4b8589883fba29ef3bf0e164ddf184bb86fcebc8d55e1f8d3f',['örnek','verilen','sayı','doğru','ondalık','kesir','doğal','santimetre','dikdörtgenin','basamaklı','uzunluğu']),
    'Nokta-Virgül.pdf': fp('9f4d7b5f322d0904ca274a6cc203fb812607f9f7a7d63267250075bf9ce1ff09','aecf288e11097e166fee435a5f4fcc550a6dfa4db2d42ad70e8ff48f6c4cc3c0',['nokta','kullanılır','virgül','ayırmak','cümle','cümlenin','konur','noktalama','sıralama','sözcükleri']),
    'Turkce EÇK - 1.pdf': fp('ec263c55b27f403cfedb94a3dfc6e5a95a8e78a3cfc2ebc1315bd671fa900db0','9918442864e2efbabf5e043a1ecad3dabbc5d0342092c1fd5baace02358f9913',['çocuklar','atatürk','arkadaş','hayat','zaman','sorular','ankara','sözcüklerin','cümle','metnin','anlam','noktalama','sözlük']),
    'Turkce EÇK- 2.pdf': fp('4fad5f4a7c37f9788930982153e43e9e4e812582a1e87a430891db9d0ed13370','6b0b9f71c6ddb155136cf0b4c0998c140f3f59ba90a1101ad0bef0a525860f26',['arkadaş','kalem','konu','zaman','çocuk','kenan','silgi','sorular','anlam','cümlelerde','film','telefon','ankara']),
    'din-511-eba.pdf': fp('16d1ddd43b090a5e0ce6489c5e98a92b1cab440774ed5d568b55127843a7a56d','4a1d82ddcf4ee1dedfc6d0db4d9408a909c72d25a906739e6548b061bde676a3',['allah','örnek','cevap','öğrencinin','ahlak','kültürü','ders','güzel','evrendeki','ihlas','doğadaki','rahman']),
    'din-511-mebi.pdf': fp('ce4fbe7ee4f25d63d326b4f027f4a20da1c11bb330c331b0b3f72c5076c78bf3','65c76da735c248e7f3d4a16a84442c8f76f341cd00f84f6621e023986bd5fae0',['allah','ahlak','bilgisi','kültürü','ayet','ihlas','evrendeki','eğitim','düzen','surenin','kusursuz'])
  };

  const source = (course, kind, family, name, originalName, open, fingerprint) => ({course, kind, family, name, originalName, open, ...(fingerprint || {})});
  const STATIC = [
    source('Matematik','meb','meb','Matematik MEB-1','matematik5-1.pdf',{type:'math',book:1,page:17}),
    source('Matematik','meb','meb','Matematik MEB-2','matematik5-2.pdf',{type:'math',book:2,page:16}),
    source('Matematik','school','eck','Matematik EKÇ-1','Matematik EÇK.pdf',{type:'private',id:'math_eck',page:4},KNOWN_FINGERPRINTS['Matematik EÇK.pdf']),
    source('Matematik','school','fenomen','Matematik Fenomen-1','Fenomen Matematik Soru Bankası - 1.pdf',{type:'private',id:'fenomen_1',page:1},KNOWN_FINGERPRINTS['Fenomen Matematik Soru Bankası - 1.pdf']),
    source('Matematik','school','fenomen','Matematik Fenomen-2','Fenomen Matematik Soru Bankası -2.pdf',{type:'private',id:'fenomen_2',page:1},KNOWN_FINGERPRINTS['Fenomen Matematik Soru Bankası -2.pdf']),
    source('Matematik','school','fenomen','Matematik Fenomen-3','Fenomen Matematik Soru Bankası -3.pdf',{type:'private',id:'fenomen_3',page:1},KNOWN_FINGERPRINTS['Fenomen Matematik Soru Bankası -3.pdf']),

    source('Türkçe','meb','meb','Türkçe MEB-1','Türkçe-1.pdf',{type:'turkish',book:1,page:12}),
    source('Türkçe','meb','meb','Türkçe MEB-2','Türkçe - 2.pdf',{type:'turkish',book:2,page:12}),
    source('Türkçe','school','eck','Türkçe EKÇ-1','Turkce EÇK - 1.pdf',{type:'private',id:'turkish_eck_1',page:7},KNOWN_FINGERPRINTS['Turkce EÇK - 1.pdf']),
    source('Türkçe','school','eck','Türkçe EKÇ-2','Turkce EÇK- 2.pdf',{type:'private',id:'turkish_eck_2',page:6},KNOWN_FINGERPRINTS['Turkce EÇK- 2.pdf']),
    source('Türkçe','school','deep','Türkçe Derin Öğrenme-1','Türkçe Derin Öğrenme EÇK.pdf',{type:'private',id:'turkish_deep_eck',page:8}),
    source('Türkçe','school','material','Türkçe Okul Materyali - Nokta ve Virgül','Nokta-Virgül.pdf',{type:'asset',path:'assets/school-turkish-nokta-virgul-v6520-p-2.webp'},KNOWN_FINGERPRINTS['Nokta-Virgül.pdf']),
    source('Türkçe','school','material','Türkçe Okul Materyali - Büyük Harflerin Kullanımı','Büyük Harflerin Kullanımı.pdf',{type:'asset',path:'assets/school-turkish-buyuk-harf-v6520-p-2.webp'},KNOWN_FINGERPRINTS['Büyük Harflerin Kullanımı.pdf']),
    source('Türkçe','school','material','Türkçe Okul Materyali - Deyim ve Atasözü','Deyim-Atasözü.pdf',{type:'asset',path:'assets/school-turkish-deyim-atasozu-v6520-p-2.webp'},KNOWN_FINGERPRINTS['Deyim-Atasözü.pdf']),
    source('Türkçe','school','material','Türkçe Okul Materyali - İkilemeler ve Pekiştirmeler','İkilemeler-Pekiştirmeler.pdf',{type:'asset',path:'assets/school-turkish-ikileme-pekistirme-v6520-p-1.webp'},KNOWN_FINGERPRINTS['İkilemeler-Pekiştirmeler.pdf']),
    source('Türkçe','school','material','Türkçe Okul Materyali - İsim ve Fiil Ayrımı','İsim - Fiil Ayrımı.pdf',{type:'asset',path:'assets/school-turkish-isim-fiil-v6520-p-2.webp'},KNOWN_FINGERPRINTS['İsim - Fiil Ayrımı.pdf']),

    source('Fen Bilimleri','meb','meb','Fen Bilimleri MEB-1','fenbilimleri5-1.pdf',{type:'science',book:1,page:21}),
    source('Fen Bilimleri','meb','meb','Fen Bilimleri MEB-2','fenbilimleri5-2.pdf',{type:'science',book:2,page:16}),
    source('Fen Bilimleri','school','eck','Fen Bilimleri EKÇ-1','Fen EÇK.pdf',{type:'private',id:'science_eck',page:2},KNOWN_FINGERPRINTS['Fen EÇK.pdf']),

    source('Sosyal Bilgiler','meb','meb','Sosyal Bilgiler MEB-1','sosyalbilgiler5-1.pdf',{type:'social',book:1,page:12}),
    source('Sosyal Bilgiler','meb','meb','Sosyal Bilgiler MEB-2','sosyalbilgiler5-2.pdf',{type:'social',book:2,page:12}),

    source('Din Kültürü','meb','meb','Din Kültürü MEB-1','din-kulturu-ve-ahlak-bilgisi-5sinif-ders-kitabi.pdf',{type:'religion',course:'Din Kültürü',topic:0,page:14}),
    source('Din Kültürü','school','eba','Din Kültürü EBA-1','din-511-eba.pdf',{type:'pdf',path:'assets/din-511-eba.pdf'},KNOWN_FINGERPRINTS['din-511-eba.pdf']),
    source('Din Kültürü','school','mebi','Din Kültürü MEBİ-1','din-511-mebi.pdf',{type:'pdf',path:'assets/din-511-mebi.pdf'},KNOWN_FINGERPRINTS['din-511-mebi.pdf']),

    source('Peygamberimizin Hayatı','meb','meb','Peygamberimizin Hayatı MEB-1','peygamberimizin-hayati-5sinif-ders-kitabi.pdf',{type:'religion',course:'Peygamberimizin Hayatı',topic:0,page:12}),

    source('Almanca','meb','meb','Almanca MEB Ders Kitabı-1','almanca5dkckl.pdf',{type:'german',topic:0,book:'L',page:11}),
    source('Almanca','meb','meb','Almanca MEB Çalışma Kitabı-1','almanca5ckckl.pdf',{type:'german',topic:0,book:'A',page:11}),
    source('Almanca','meb','meb','Almanca MEB Öğretmen Kılavuzu-1','almanca5okckl.pdf',{type:'german',topic:0,book:'H',page:9}),

    source('İngilizce','meb','meb','İngilizce MEB Ders Kitabı-1','ingilizce5dk.pdf',{type:'english',topic:0,book:'L',page:27}),
    source('İngilizce','meb','meb','İngilizce MEB Çalışma Kitabı-1','ingilizce5ck.pdf',{type:'english',topic:0,book:'A',page:9}),
    source('İngilizce','meb','meb','İngilizce MEB Öğretmen Kılavuzu-1','ingilizce5ok.pdf',{type:'english',topic:0,book:'H',page:26})
  ];

  function normalize(value) {
    return String(value || '').normalize('NFKC').toLocaleLowerCase('tr-TR').replace(/[^a-z0-9çğıöşü]+/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function words(text) {
    const count = new Map();
    normalize(text).split(' ').filter(x => x.length > 3 && !STOP.has(x) && !/^\d+$/.test(x)).forEach(x => count.set(x, (count.get(x) || 0) + 1));
    return [...count].sort((a,b) => b[1] - a[1] || a[0].localeCompare(b[0], 'tr')).slice(0, 36).map(x => x[0]);
  }
  async function digest(value) {
    const bytes = value instanceof ArrayBuffer ? value : new TextEncoder().encode(String(value || ''));
    const data = await crypto.subtle.digest('SHA-256', bytes);
    return [...new Uint8Array(data)].map(x => x.toString(16).padStart(2, '0')).join('');
  }
  async function fingerprint(item, file) {
    if (file?.arrayBuffer) item.fileHash = await digest(await file.arrayBuffer());
    const clean = normalize(item.text || '');
    item.contentHash = clean ? await digest(clean) : '';
    item.topicSignature = words(item.text || item.name);
    item.originalName = item.originalName || item.name;
    return item;
  }
  function similarity(a, b) {
    const A = new Set(a || []), B = new Set(b || []);
    if (A.size < 12 || B.size < 12) return 0;
    const common = [...A].filter(x => B.has(x)).length;
    return common / (A.size + B.size - common);
  }
  function allStored() {
    const rows = [...STATIC];
    Object.entries(state?.materials || {}).forEach(([key, items]) => {
      const at = key.lastIndexOf('|'), c = key.slice(0, at), t = Number(key.slice(at + 1));
      (Array.isArray(items) ? items : []).forEach((item, index) => rows.push({...item, course:c, kind:'school', family:item.family || inferFamily(item.originalName || item.name), stored:{course:c, topic:t, index}}));
    });
    (Array.isArray(state?.resourceCatalogV6580) ? state.resourceCatalogV6580 : []).forEach(item => rows.push(item));
    return rows;
  }
  function inferFamily(name) {
    const x = normalize(name);
    if (/derin öğrenme/.test(x)) return 'deep';
    if (/fenomen/.test(x)) return 'fenomen';
    if (/\b(eçk|ekç|eck|ekc)\b|ek çalışma|çalışma kitabı/.test(x)) return 'eck';
    if (/\beba\b/.test(x)) return 'eba';
    if (/\bmebi\b|mebi̇/.test(x)) return 'mebi';
    return 'material';
  }
  function familyLabel(course, family) {
    if (family === 'eck') return `${course} EKÇ`;
    if (family === 'deep') return `${course} Derin Öğrenme`;
    if (family === 'fenomen') return `${course} Fenomen`;
    if (family === 'eba') return `${course} EBA`;
    if (family === 'mebi') return `${course} MEBİ`;
    return `${course} Okul Kaynağı`;
  }
  function nextName(course, family, rows = allStored()) {
    const prefix = familyLabel(course, family), re = new RegExp('^' + prefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '-(\\d+)$', 'i');
    const used = rows.filter(x => x.course === course && (x.family || inferFamily(x.originalName || x.name)) === family).map(x => Number(String(x.name || '').match(re)?.[1] || 0));
    return `${prefix}-${Math.max(0, ...used) + 1}`;
  }
  function duplicateOf(item, course, rows = allStored()) {
    return rows.find(existing =>
      (item.fileHash && existing.fileHash && item.fileHash === existing.fileHash) ||
      (item.contentHash && existing.contentHash && item.contentHash === existing.contentHash) ||
      (existing.course === course && similarity(item.topicSignature, existing.topicSignature) >= .92)
    );
  }
  function prepareImport(item, course, topicIndex, requestedName) {
    item.originalName = item.originalName || item.name || requestedName;
    const duplicate = duplicateOf(item, course);
    if (duplicate) return {ok:false, message:`Bu kaynak zaten eklenmiş: ${duplicate.name}. Dosya adı farklı olsa bile içerik veya konu yapısı aynı.`};
    const family = inferFamily(requestedName || item.originalName);
    return {ok:true, family, name:nextName(course, family), originalName:item.originalName, topicIndex};
  }
  function registerIntegratedSource(meta) {
    if (!meta?.course || !COURSE_ORDER.includes(meta.course)) throw new Error('Kaynağın dersi belirtilmeli.');
    const item = {...meta, kind:meta.kind || 'school', family:meta.family || inferFamily(meta.originalName || meta.name)};
    const duplicate = duplicateOf(item, item.course);
    if (duplicate) return {ok:false, duplicate:duplicate.name};
    item.originalName = item.originalName || item.name || 'Yeni kaynak';
    item.name = nextName(item.course, item.family);
    state.resourceCatalogV6580 = Array.isArray(state.resourceCatalogV6580) ? state.resourceCatalogV6580 : [];
    state.resourceCatalogV6580.push(item); persist();
    return {ok:true, name:item.name};
  }

  function openAsset(path, title) {
    document.getElementById('resource-preview-v6580')?.remove();
    const modal = document.createElement('div'); modal.id = 'resource-preview-v6580'; modal.className = 'resource-preview-v6580';
    modal.innerHTML = `<div><div class="row between"><strong>${esc(title)}</strong><button type="button">✕ Kapat</button></div><img src="${esc(path)}" alt="${esc(title)}"></div>`;
    modal.querySelector('button').onclick = () => modal.remove(); document.body.appendChild(modal);
  }
  function openSource(index) {
    const row = collect()[index]; if (!row) return;
    if (row.stored) return v622ViewSource(row.stored.course, row.stored.topic, row.stored.index);
    const o = row.open || {};
    if (o.type === 'math') return openMebBookV618(o.book, o.page, row.name);
    if (o.type === 'turkish') return turkOpenPage(o.book, o.page);
    if (o.type === 'science') return fenOpenSource(o.book, o.page);
    if (o.type === 'social') return socialOpenPage(o.book, o.page);
    if (o.type === 'religion') return relOpenPage(o.course, o.topic, o.page);
    if (o.type === 'german') return germanOpenPage(o.topic, o.book, o.page);
    if (o.type === 'english') return englishOpenPage(o.topic, o.book, o.page);
    if (o.type === 'private') return openPrivateSourceV649(o.id, o.page);
    if (o.type === 'asset') return openAsset(o.path, row.name);
    if (o.type === 'pdf') return window.open(o.path, '_blank', 'noopener');
    alert('Bu kaynağın uygulama içi önizlemesi henüz yok.');
  }
  function saveBlob(blob, name) {
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = name || 'kaynak'; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 120000);
  }
  async function downloadSource(index) {
    const row = collect()[index]; if (!row) return;
    if (row.stored) {
      const item = (state.materials?.[key(row.stored.course,row.stored.topic)] || [])[row.stored.index];
      if (!item?.blobId) return alert('Bu kaynağın özgün dosyası bu cihazda saklanmamış.');
      try {
        const blob = await v622GetFile(item.blobId);
        if (!blob) throw new Error('Dosya bu cihazda bulunamadı.');
        saveBlob(blob, item.originalName || item.name);
      } catch (error) { alert('Kaynak indirilemedi: ' + error.message); }
      return;
    }
    const url = row.download || DOWNLOADS[row.originalName];
    if (!url) return alert('Bu kaynağın indirilebilir özgün dosyası henüz bağlı değil.');
    if (!/^https?:/i.test(url)) {
      const a = document.createElement('a'); a.href = url; a.download = row.originalName || row.name;
      document.body.appendChild(a); a.click(); a.remove(); return;
    }
    const opened = window.open(url, '_blank', 'noopener');
    if (!opened) location.href = url;
  }
  function collect() {
    const seen = new Set(), out = [];
    allStored().forEach(row => {
      const key = row.fileHash || row.contentHash || `${row.course}|${normalize(row.originalName || row.name)}`;
      if (!key || seen.has(key)) return; seen.add(key); out.push(row);
    });
    return out.sort((a,b) => COURSE_ORDER.indexOf(a.course)-COURSE_ORDER.indexOf(b.course) || (a.kind==='meb'?-1:1) - (b.kind==='meb'?-1:1) || String(a.name).localeCompare(String(b.name),'tr',{numeric:true}));
  }
  function rowMarkup(row, index) {
    return `<div class="resource-row-v6580"><div><strong>${esc(row.name)}</strong><small>Asıl dosya: ${esc(row.originalName || row.name)}</small></div><span class="resource-actions-v6590"><button type="button" onclick="openResourceV6580(${index})">Aç</button><button type="button" class="resource-download-v6590" onclick="downloadResourceV6590(${index})">⬇ İndir</button></span></div>`;
  }
  function openLibrary() {
    view = 'resource-library-v6580'; const rows = collect();
    const body = COURSE_ORDER.map(courseName => {
      const indexes = rows.map((row,index) => ({row,index})).filter(x => x.row.course === courseName);
      const meb = indexes.filter(x => x.row.kind === 'meb'), school = indexes.filter(x => x.row.kind !== 'meb');
      const group = (title, list, empty) => `<div class="resource-group-v6580"><h3>${title} <span>${list.length}</span></h3>${list.length ? list.map(x => rowMarkup(x.row,x.index)).join('') : `<p class="muted">${empty}</p>`}</div>`;
      return `<section class="resource-course-v6580" data-course="${esc(courseName)}"><h2>${COURSE_ICONS[courseName]} ${esc(courseName)}</h2>${group('MEB Kaynakları',meb,'MEB kaynağı kayıtlı değil.')}${group('Okul Kaynakları',school,'Bu ders için okul kaynağı bulunmuyor.')}</section>`;
    }).join('');
    app.innerHTML = `${nav()}<div class="resource-head-v6580"><div><h1>📚 Kaynak Kütüphanesi</h1><p>MEB ve okul kaynakları derslere göre tek yerde.</p></div><button type="button" onclick="home()">← Ana sayfa</button></div><div class="resource-library-v6580">${body}</div>`;
    window.scrollTo(0,0);
  }
  function patchHome() {
    const button = document.querySelector('.v651-meb-tool'); if (!button) return;
    button.textContent = '📚 Kaynak Kütüphanesi'; button.onclick = openLibrary;
  }

  const style = document.createElement('style'); style.id = 'resource-library-v6580-style'; style.textContent = `
    .resource-head-v6580{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:16px}.resource-head-v6580 h1{margin-bottom:4px}.resource-head-v6580 p{margin:0;color:#b9c7da}
    .resource-library-v6580{display:grid;gap:16px}.resource-course-v6580{padding:16px;border-radius:18px;background:#29364d;border:1px solid #829bc444}.resource-course-v6580>h2{margin:0 0 12px}
    .resource-group-v6580{margin-top:12px;padding:12px;border-radius:14px;background:#1e2b40}.resource-group-v6580 h3{display:flex;justify-content:space-between;margin:0 0 9px;font-size:16px}.resource-group-v6580 h3 span{padding:2px 8px;border-radius:999px;background:#536b91;color:#fff;font-size:12px}
    .resource-row-v6580{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 0;border-top:1px solid #ffffff13}.resource-row-v6580:first-of-type{border-top:0}.resource-row-v6580>div{min-width:0}.resource-row-v6580 strong,.resource-row-v6580 small{display:block}.resource-row-v6580 small{margin-top:3px;color:#aebdd1;overflow-wrap:anywhere}.resource-actions-v6590{display:flex;gap:7px;flex:0 0 auto}.resource-download-v6590{background:#2f8d64!important;color:#fff!important;border-color:#75caa7!important}
    .resource-preview-v6580{position:fixed;inset:0;z-index:10050;padding:12px;background:#07111de8;overflow:auto}.resource-preview-v6580>div{max-width:850px;margin:auto;padding:14px;border-radius:18px;background:#1c2c43}.resource-preview-v6580 img{display:block;width:100%;max-height:82vh;object-fit:contain;margin-top:12px;border-radius:10px;background:#fff}
    @media(min-width:760px){.resource-library-v6580{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:520px){.resource-course-v6580{padding:12px}.resource-row-v6580{align-items:flex-start;flex-direction:column}.resource-actions-v6590{width:100%}.resource-actions-v6590 button{flex:1;padding:9px 12px}}
  `; document.head.appendChild(style);

  window.openResourceLibraryV6580 = openLibrary;
  window.openResourceV6580 = openSource;
  window.downloadResourceV6590 = downloadSource;
  window.registerTeacherSourceV6580 = registerIntegratedSource;
  window.__DURU_RESOURCE_LIBRARY_V6580__ = {VERSION, COURSE_ORDER, STATIC, DOWNLOADS, collect, fingerprint, prepareImport, duplicateOf, nextName, registerIntegratedSource, similarity, normalize};
  const beforeHome = window.home;
  window.home = home = function() { const result = beforeHome.apply(this, arguments); setTimeout(patchHome, 0); patchHome(); return result; };
  patchHome();
})();

/* V6.64: staged source review; full-page extraction; approved source questions. */
(()=>{
'use strict';
const lib=window.__DURU_RESOURCE_LIBRARY_V6580__;
const pending=()=>state.sourceReviewV6640||(state.sourceReviewV6640=[]);
const norm=s=>String(s||'').trim().replace(/\s+/g,' ').toLocaleLowerCase('tr');
let busy=false;
async function analyze(file,kind,progress){
 const pages=[];
 if(kind==='PDF'){
  await loadExternalScript('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js','pdfjsLib');
  pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  const pdf=await pdfjsLib.getDocument({data:new Uint8Array(await file.arrayBuffer())}).promise;
  try{for(let n=1;n<=pdf.numPages;n++){
   progress(n,pdf.numPages);let text='',error='',visual=false;
   try{const p=await pdf.getPage(n),tc=await p.getTextContent();text=tc.items.map(x=>x.str+(x.hasEOL?'\n':' ')).join('');
    const ops=await p.getOperatorList();visual=ops.fnArray.some(x=>[pdfjsLib.OPS.paintImageXObject,pdfjsLib.OPS.paintInlineImageXObject,pdfjsLib.OPS.constructPath].includes(x));
    if(text.trim().length<45){const v=p.getViewport({scale:1.5}),canvas=document.createElement('canvas');canvas.width=v.width;canvas.height=v.height;await p.render({canvasContext:canvas.getContext('2d'),viewport:v}).promise;text=await recognizeImage(canvas);canvas.width=canvas.height=0;}
    p.cleanup();
   }catch(e){error=String(e.message||e)}
   pages.push({n,text,error,visual});
  }}finally{await pdf.destroy()}
 }else{progress(1,1);try{pages.push({n:1,text:kind==='fotoğraf'?await recognizeImage(file):await file.text(),visual:kind==='fotoğraf',error:''})}catch(e){pages.push({n:1,text:'',visual:kind==='fotoğraf',error:String(e.message||e)})}}
 return pages;
}
function candidates(pages,courseName){
 const out=[],seen=new Set(),terms=[];
 const clean=s=>String(s||'').trim().replace(/\s+/g,' ');
 function add(p,prompt,answer,wrong,explain,rule){
  const opts=[answer,...wrong].map(clean);if(!prompt||!answer||opts.length!==4||new Set(opts.map(norm)).size!==4||seen.has(norm(prompt)))return;
  seen.add(norm(prompt));out.push({prompt,answer:opts[0],options:opts,explain,page:p.n,rule});
 }
 const numerical=(p,expression,result,evidence)=>{if(!Number.isSafeInteger(result)||Math.abs(result)>1e9)return;const wrong=[result+1,result-1,result+10].map(String);add(p,expression+' işleminin sonucu kaçtır?',String(result),wrong,expression+' = '+result+' (kaynak s. '+p.n+').', 'checked-arithmetic')};
 const geo=[
  ['pergel',/pergel.{0,130}(?:çember|daire)|(?:çember|daire).{0,130}pergel/,'Çember çizmek için hangi geometrik araç kullanılır?','Pergel',['Cetvel','Gönye','Açıölçer'],'Pergel, sabit yarıçaplı çember çizmek için kullanılır.'],
  ['cetvel',/cetvel.{0,100}(?:uzunlu[ğk]|ölç|doğru parçası)|(?:uzunlu[ğk]|doğru parçası).{0,100}cetvel/,'Bir doğru parçasının uzunluğunu ölçmek için hangi araç kullanılır?','Cetvel',['Pergel','Gönye','Açıölçer'],'Cetvel üzerindeki uzunluk birimleriyle ölçüm yapılır.'],
  ['açıölçer',/(?:açıölçer|açı ölçer|iletki).{0,100}(?:açı|derece|ölç)|(?:açı|derece).{0,100}(?:açıölçer|açı ölçer|iletki)/,'Bir açının derece cinsinden ölçüsünü bulmak için hangi araç kullanılır?','Açıölçer (iletki)',['Cetvel','Pergel','Silgi'],'Açıölçer, açının derece cinsinden ölçüsünü belirler.'],
  ['gönye',/gönye.{0,100}(?:dik|90)|(?:dik|90).{0,100}gönye/,'Dik açı çizmek için özellikle hangi geometrik çizim aracı kullanılır?','Gönye',['Pergel','Silgi','Metre'],'Gönyenin dik açısı, dik çizimler yapmayı sağlar.'],
  ['yarıçap',/yarıçap.{0,120}(?:merkez|çember)|(?:merkez|çember).{0,120}yarıçap/,'Çemberin merkezinden çember üzerindeki bir noktaya çizilen doğru parçasına ne denir?','Yarıçap',['Çap','Teğet','Yay'],'Yarıçap, merkez ile çember üzerindeki nokta arasındaki doğru parçasıdır.'],
  ['çap',/(?:çap.{0,100}yarıçap|yarıçap.{0,100}çap)/,'Bir çemberin çapı yarıçapının kaç katıdır?','2',['1','3','4'],'Çap, iki yarıçap uzunluğuna eşittir.'],
  ['dik açı',/dik açı.{0,70}90|90.{0,70}dik açı/,'Dik açının ölçüsü kaç derecedir?','90',['45','180','360'],'Dik açı 90 derecedir.'],
  ['doğru açı',/doğru açı.{0,70}180|180.{0,70}doğru açı/,'Doğru açının ölçüsü kaç derecedir?','180',['90','45','360'],'Doğru açı 180 derecedir.']
 ];
 for(const p of pages){
  if(p.error||!p.text.trim())continue;
  const txt=clean(p.text),lower=norm(txt);
  for(const [_,rx,prompt,answer,wrong,explain] of geo)if(courseName==='Matematik'&&rx.test(lower))add(p,prompt,answer,wrong,explain+' Kaynak s. '+p.n+'.','geometry-text');
  if(courseName==='Matematik'){
   for(const m of txt.matchAll(/(?<![\d.,])(\d{1,7})\s*([+×*−–-]|÷)\s*(\d{1,7})\s*=\s*(\d{1,9})(?![\d.,])/g)){
    const a=+m[1],b=+m[3],op=m[2],r=op==='+'?a+b:op==='×'||op==='*'?a*b:op==='÷'?a/b:a-b;
    if(r===+m[4])numerical(p,m[1]+' '+op+' '+m[3],r,m[0]);
   }
   // Explicit textual angle measures: only unambiguous numeric evidence, never infer from an image.
   for(const m of txt.matchAll(/(?:ölçüsü|ölçüsünde|ölçüsündeki)\s+(\d{1,3})\s*(?:°|derece)/gi)){
    const n=+m[1];if(n>0&&n<180&&n!==90)add(p,n+'° ölçüsündeki açı hangi tür açıdır?',n<90?'Dar açı':'Geniş açı',n<90?['Geniş açı','Dik açı','Doğru açı']:['Dar açı','Dik açı','Doğru açı'],n+'° '+(n<90?'90°’den küçüktür.':'90° ile 180° arasındadır.')+' Kaynak s. '+p.n+'.','checked-angle');
   }
  }
  for(const line of p.text.split(/\n+|(?<=[.!?])\s+/)){
   for(const q of v622SourceStudyCards(line)){if(/^\d+$/.test(q.answer)){const n=+q.answer;add(p,q.prompt,q.answer,[n+1,n-1,n+10].map(String),q.explain,'checked-arithmetic')}else terms.push({p,...q});}
   const s=clean(line),m=s.match(/^([\p{L}][\p{L}\s-]{1,45})\s*[:=]\s*([\p{L}][^?!]{12,180})[.]?$/u);
   if(m&&m[1].split(' ').length<=5&&!/\b(?:soru|cevap|etkinlik|örnek|sayfa|not|test)\b/i.test(m[1])&&!m[2].includes('...'))terms.push({p,prompt:'Kaynakta “'+m[2].replace(/\.$/,'')+'” açıklaması hangi kavram için verilmiştir?',answer:m[1],explain:s});
  }
 }
 const answers=[...new Map(terms.map(q=>[norm(q.answer),q.answer])).values()];
 for(const q of terms){const wrong=answers.filter(x=>norm(x)!==norm(q.answer)&&!norm(q.prompt).includes(norm(x))).slice(0,3);if(wrong.length===3)add(q.p,q.prompt,q.answer,wrong,q.explain,'explicit-definition')}
 return out;
}
function duplicateCheck(x){
 const same=y=>!!((x.fileHash&&y.fileHash===x.fileHash)||(x.contentHash&&y.contentHash===x.contentHash));
 return lib.collect().find(y=>(!x.legacyId||y.blobId!==x.legacyId)&&same(y))||pending().slice(0,pending().indexOf(x)<0?pending().length:pending().indexOf(x)).find(y=>y!==x&&same(y))||null;
}
async function linkLegacy(x){
 if(x.legacyId)return;
 if(!x.fileHash)return;
 for(const [k,items] of Object.entries(state.materials||{}))for(const old of items||[]){
  if(!old.blobId)continue;
  let hash=old.fileHash;
  if(!hash){try{const f=await v622GetFile(old.blobId);if(f)hash=(await lib.fingerprint({name:old.name},f)).fileHash}catch(_){}}
  if(hash&&hash===x.fileHash){
   x.legacyId=old.blobId;x.legacyKey=k;x.name=old.name;
   const at=k.lastIndexOf('|');x.c=k.slice(0,at);x.i=Number(k.slice(at+1));return;
  }
 }
}
function autoPrepare(x,pages){
 const valid=topics[x.c]?.[x.i],txt=pages.map(p=>p.text).join('\n');
 const qs=candidates(pages,x.c);x.count=qs.length;x.autoVersion=6648;
 delete x.readyV6642;
 const mapped=!!valid&&(!!x.legacyId||!!x.mappingConfirmed||v622GetSuggest(x.originalName||x.name,txt)?.score>=12);
 const existing=new Set(questionPool(x.c,x.i).map(q=>norm(q.prompt)));
 const approved=[];let duplicates=0;
 for(const q of qs){
  if(existing.has(norm(q.prompt))){duplicates++;continue}
  existing.add(norm(q.prompt));const options=q.options.slice(),shift=approved.length%4;options.push(...options.splice(0,shift));
  approved.push({...q,options,id:x.id+'-q'+approved.length,source:'uploaded',sourceRef:{file:x.originalName||x.name,page:q.page,verification:'rule-checked',verifiedByUser:false}});
 }
 x.autoInfo={mapped,duplicates,newCount:approved.length,visualUnverified:x.visual>0};
 if(mapped&&x.fileHash&&x.total>0&&x.read===x.total&&!duplicateCheck(x)&&approved.length){
  x.readyV6642={courseName:x.c,t:x.i,part:v623GuessPage(x.c,x.i,null,txt),approved,duplicates};
 }
 return qs;
}
async function refreshDrafts(){
 if(busy)return;const list=pending().filter(x=>x.autoVersion!==6648);if(!list.length)return;
 busy=true;
 try{for(const x of list){try{
  const saved=await v622GetFile(x.id+'-analysis');if(!saved)throw Error('Analiz kaydı bulunamadı.');
  const {pages}=JSON.parse(await saved.text());if(!Array.isArray(pages)||pages.length!==x.total)throw Error('Sayfa kaydı eksik.');
  await linkLegacy(x);const qs=autoPrepare(x,pages);
  await v622PutFile(x.id+'-analysis',new Blob([JSON.stringify({pages,qs})],{type:'application/json'}));delete x.autoError;persist();
 }catch(e){x.autoError=String(e.message||e);x.autoVersion=6648;delete x.readyV6642;persist()}}}finally{busy=false;library()}
}
function library(){
 originalLibrary();
 const head=document.querySelector('.resource-head-v6580');if(!head)return;
 const panel=document.createElement('section');panel.className='card';
 panel.innerHTML='<h2>📎 Kaynak yükle</h2><p>Yeni dosyalar aşağıdaki derslerin okul kaynaklarında taslak olarak görünür. Onaylanana kadar testlere eklenmez.</p><button class="primary" id="sr-upload">Dosya seç ve yükle</button><p id="sr-progress" aria-live="polite"></p>';
 head.after(panel);auditPanel(panel);panel.querySelector('#sr-upload').onclick=()=>v622ChooseFiles();
 const target=c=>[...document.querySelectorAll('.resource-course-v6580')].find(d=>d.dataset.course===c)?.querySelector('.resource-group-v6580:last-child');
 const make=(parent,name,desc)=>{const d=document.createElement('div');d.className='resource-row-v6580';const info=document.createElement('div');const title=document.createElement('strong');title.textContent=name;const sub=document.createElement('small');sub.textContent=desc;info.append(title,sub);const actions=document.createElement('span');actions.className='resource-actions-v6590';actions.style.flexWrap='wrap';d.append(info,actions);parent.append(d);return actions};
 const btn=(parent,label,fn,primary=false)=>{const b=document.createElement('button');b.type='button';b.textContent=label;if(primary){b.className='primary';b.style.setProperty('background','#237b58','important');b.style.setProperty('color','#fff','important');}if(/İncele|Yeniden analiz/.test(label)){b.style.setProperty('background','#b42336','important');b.style.setProperty('color','#fff','important');}b.onclick=fn;parent.append(b)};
 for(const x of pending()){
  const dest=target(x.c)||target('Matematik');if(!dest)continue;
  const dup=duplicateCheck(x),ready=!!x.fileHash&&!!x.readyV6642&&!dup&&x.read===x.total&&x.total>0&&x.readyV6642.approved?.length>0;
  const oldRow=x.legacyId?[...dest.querySelectorAll('.resource-row-v6580')].find(d=>d.querySelector('strong')?.textContent===x.name):null;
  const actions=oldRow?(oldRow.querySelector('.resource-actions-v6590')||oldRow):make(dest,x.name,(dup?'Mükerrer: '+dup.name:ready?'Onaya hazır':x.read!==x.total?'Eksik sayfa metni · kontrol gerekli':!x.count?'Yeni soru bulunamadı · kontrol gerekli':'İçerik kontrolü bekliyor')+' · '+x.read+'/'+x.total+' sayfa · '+(x.readyV6642?.approved?.length??x.count)+' soru · '+(x.fileHash?'Dosya parmak izi var':'Parmak izi yok'));
  if(oldRow){const s=oldRow.querySelector('small');if(s)s.textContent=(x.originalName||x.name)+' · '+x.read+'/'+x.total+' sayfa · '+(x.autoInfo?.newCount??x.count)+' yeni soru · '+(ready?'Onaya hazır':dup?'Mükerrer':'Kontrol gerekli')}
  if(!oldRow&&x.autoError){const d=actions.parentElement.querySelector('small');if(d)d.textContent+=' · '+x.autoError;}
  btn(actions,ready?'Ayrıntılar':'İncele',()=>review(x));if(ready)btn(actions,'ONAY',()=>publishSource(x),true);
 }
 for(const section of document.querySelectorAll('.resource-course-v6580')){
  const group=section.querySelector('.resource-group-v6580:last-child');if(group){const count=group.querySelector('h3 span');if(count)count.textContent=group.querySelectorAll('.resource-row-v6580').length;if(group.querySelector('.resource-row-v6580'))group.querySelector('p.muted')?.remove()}
 }
 Object.entries(state.materials||{}).forEach(([k,items])=>items.forEach((x,j)=>{
  const dest=target(k.slice(0,k.lastIndexOf('|')));if(!dest)return;
  const existing=[...dest.querySelectorAll('.resource-row-v6580')].find(d=>d.querySelector('strong')?.textContent===x.name);
  if(!existing)return;
  if(x.reviewV6640){const a=x.reviewV6640,small=existing.querySelector('small');if(small)small.textContent=(small.textContent||'')+' · '+a.read+'/'+a.total+' sayfa · '+(x.approvedQuestionsV6640||[]).length+' onaylı soru';}
  else if(x.blobId&&!pending().some(y=>y.legacyId===x.blobId))btn(existing.querySelector('.resource-actions-v6590')||existing,'Yeniden analiz et',async()=>{if(busy)return;try{const f=await v622GetFile(x.blobId);if(!f)throw Error('Dosya bu cihazda bulunamadı');await stage(f,x.originalName||x.name,x.kind,x.blobId,k)}catch(e){alert(e.message)}});
 }));
 if(!busy&&pending().some(x=>x.autoVersion!==6648))void refreshDrafts();
}
function publishSource(x){
 const draft=x.readyV6642;if(!draft||!draft.approved?.length||x.read!==x.total||!x.total||!x.fileHash)return alert('Tüm kontroller tamamlanmadı.');
 const dup=duplicateCheck(x);if(dup)return alert('Mükerrer kaynak: '+dup.name);
 const {courseName,t,part,approved,duplicates}=draft,k=key(courseName,t);
 const old=x.legacyId?Object.values(state.materials).flat().find(a=>a.blobId===x.legacyId):null;
 const prepared=old?{ok:true,name:old.name,family:old.family,originalName:old.originalName}:lib.prepareImport(x,courseName,t,x.name);
 if(!prepared.ok)return alert(prepared.message);
 const existing=new Set(actualBank(courseName,t).map(q=>norm(q.prompt)));
 for(const item of state.materials[k]||[])if(item!==old)for(const q of item.approvedQuestionsV6640||[])existing.add(norm(q.prompt));
 const fresh=approved.filter(q=>!existing.has(norm(q.prompt))).map(q=>({...q,c:courseName,t,sourceCourseId:courseName,sourceTopicId:t}));
 if(!fresh.length)return alert('Yeni ve farklı soru kalmadı. İnceleme ekranında yeni soru hazırla.');
 const {readyV6642,...meta}=x;
 const item={...meta,name:prepared.name,originalName:prepared.originalName||x.name,family:prepared.family,lessonPart:part,text:old?.text||'',status:'Onaylandı ve konuya eklendi',approvedQuestionsV6640:[...(old?.approvedQuestionsV6640||[]),...fresh].filter((q,i,a)=>a.findIndex(v=>norm(v.prompt)===norm(q.prompt))===i),reviewV6640:{total:x.total,read:x.read,visual:x.visual,count:x.count,duplicates:duplicates+approved.length-fresh.length}};
 const previous=state.materials,prevPending=pending().slice();
 state.materials={...previous};if(old)state.materials[x.legacyKey]=(previous[x.legacyKey]||[]).filter(a=>a!==old);
 state.materials[k]=[...(state.materials[k]||[]),item];pending().splice(pending().indexOf(x),1);
 try{persist()}catch(e){state.materials=previous;state.sourceReviewV6640=prevPending;return alert('Kayıt başarısız: '+e.message)}
 v622CloseModal();library();
}
async function stage(file,name,kind,legacyId=null,legacyKey=null){
 if(busy)return;busy=true;const id=v622UniqueId();
 try{
  if(!legacyId)await v622PutFile(id,file);
  const pages=await analyze(file,kind,(n,total)=>{const el=document.getElementById('sr-progress');if(el)el.textContent=name+' · sayfa '+n+'/'+total;});
  const text=pages.map(p=>p.text).join('\n'),item={id,blobId:legacyId||id,name,kind,legacyId,legacyKey,total:pages.length,read:pages.filter(p=>!p.error&&p.text.trim()).length,visual:pages.filter(p=>p.visual).length,count:0};
  await lib.fingerprint({...item,text},file).then(fp=>{item.fileHash=fp.fileHash;item.contentHash=fp.contentHash;item.topicSignature=fp.topicSignature;item.originalName=fp.originalName});const pick=v622GetSuggest(name,text);
  item.c=pick?.c||'Matematik';item.i=pick?.i||0;
  if(legacyKey){const p=legacyKey.lastIndexOf('|');item.c=legacyKey.slice(0,p);item.i=Number(legacyKey.slice(p+1));}
  await linkLegacy(item);const qs=autoPrepare(item,pages);
  await v622PutFile(id+'-analysis',new Blob([JSON.stringify({pages,qs})],{type:'application/json'}));
  pending().push(item);try{persist()}catch(e){pending().pop();throw e}
 }catch(e){alert('Kaynak işlenemedi: '+e.message)}finally{busy=false;library()}
}
async function review(x){
 if(busy)return;
 try{
 const blob=await v622GetFile(x.id+'-analysis');if(!blob)throw Error('Analiz kaydı bulunamadı');
 const {pages,qs}=JSON.parse(await blob.text());
 const modal=v622Modal('Kaynak kontrolü','<p>'+esc(x.name)+'</p><p>Toplam: '+x.total+' · Metni okunan: '+x.read+' · Görsel/çizim işareti: '+x.visual+' · Aday: '+qs.length+'</p><p>Grafik anlamı doğrulanmadı. Okunamayan sayfaları ve tüm soruları kontrol et.</p><label>Ders <select id="sr-c"></select></label><label>Konu / kazanım <select id="sr-i"></select></label><label>Anlatım sayfası <select id="sr-part"></select></label><details><summary>Sayfa metinleri ve hatalar</summary><div id="sr-pages"></div></details><button id="sr-original">Orijinal dosyayı aç</button><h3>Soru kontrolü</h3><p>Yalnızca işaretlenen, dört farklı seçeneği ve doğru cevabı bulunan sorular eklenir.</p><div id="sr-qs"></div><button id="sr-add">Elle soru ekle</button><label><input type="checkbox" id="sr-content-ok"> Tüm sayfaları, görselleri, kazanım eşleşmesini ve seçili soruların doğruluğunu kontrol ettim.</label><button class="primary" id="sr-ok">Kontrolleri kaydet</button><button id="sr-reject">Reddet</button>');
 const $=s=>modal.querySelector(s),c=$('#sr-c'),i=$('#sr-i'),part=$('#sr-part');
 c.innerHTML=Object.keys(topics).map(k=>'<option>'+esc(k)+'</option>').join('');c.value=x.c;
 const parts=()=>{part.innerHTML=v623PageOptions(c.value,+i.value,0)};
 const fill=()=>{v622FillTopics(i,c.value,c.value===x.c?x.i:0);parts()};c.onchange=fill;i.onchange=parts;fill();
 for(const p of pages){const d=document.createElement('details');d.innerHTML='<summary>Sayfa '+p.n+(p.error?' · Hata':!p.text.trim()?' · Metin yok':'')+'</summary><pre style="white-space:pre-wrap"></pre>';d.querySelector('pre').textContent=p.error||p.text;$('#sr-pages').append(d)}
 $('#sr-original').onclick=async()=>{const f=await v622GetFile(x.blobId);if(!f)return alert('Dosya bulunamadı');const url=URL.createObjectURL(f),a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.click();setTimeout(()=>URL.revokeObjectURL(url),120000)};
 const add=q=>{const d=document.createElement('div');d.className='sr-question';d.style.cssText='border:1px solid #829bc455;padding:10px;margin:8px 0';d.innerHTML='<label><input type="checkbox" class="sr-checked"> Bu soruyu onayla</label><label>Sayfa <input class="sr-page" type="number" min="1" max="'+x.total+'"></label><label>Soru <textarea class="sr-prompt"></textarea></label><label>Doğru cevap <input class="sr-answer"></label><label>Üç yanlış seçenek (her satıra bir tane)<textarea class="sr-wrong"></textarea></label><label>Açıklama <textarea class="sr-explain"></textarea></label>';const f=s=>d.querySelector(s);f('.sr-page').value=q.page||1;f('.sr-prompt').value=q.prompt||'';f('.sr-answer').value=q.answer||'';f('.sr-wrong').value=(q.options||[]).filter(a=>a!==q.answer).join('\n');f('.sr-explain').value=q.explain||'';$('#sr-qs').append(d)};
 (x.readyV6642?.approved||qs).forEach(add);$('#sr-add').onclick=()=>add({});
 $('#sr-reject').onclick=async()=>{if(!confirm('Kaynak taslağı reddedilsin mi?'))return;pending().splice(pending().indexOf(x),1);persist();await v622DeleteFile(x.id+'-analysis');if(!x.legacyId||x.blobId!==x.legacyId)await v622DeleteFile(x.blobId);v622CloseModal();library()};
 $('#sr-ok').onclick=()=>{
 const courseName=c.value,t=+i.value,k=key(courseName,t),existing=questionPool(courseName,t),seen=new Set(existing.map(q=>norm(q.prompt))),approved=[];let duplicates=0;
 for(const d of modal.querySelectorAll('.sr-question')){const f=s=>d.querySelector(s);if(!f('.sr-checked').checked)continue;
 const prompt=f('.sr-prompt').value.trim(),answer=f('.sr-answer').value.trim(),wrong=f('.sr-wrong').value.split('\n').map(s=>s.trim()).filter(Boolean),page=+f('.sr-page').value,explain=f('.sr-explain').value.trim();
 if(!prompt||!answer||wrong.length!==3||new Set([answer,...wrong].map(norm)).size!==4||!Number.isInteger(page)||page<1||page>x.total||!explain)return alert('İşaretli her soru için dört farklı seçenek, açıklama ve geçerli sayfa gerekli.');
 if(seen.has(norm(prompt))){duplicates++;continue}seen.add(norm(prompt));
 const options=[answer,...wrong];const shift=approved.length%4;options.push(...options.splice(0,shift));
 approved.push({prompt,answer,options,explain,source:'uploaded',sourceRef:{file:x.name,page,verifiedByUser:true},id:x.id+'-q'+approved.length,page});
 }
 if(x.read!==x.total||!x.total)return alert('Bütün sayfaların metni okunmadan onaya hazır olamaz.');
 if(!x.fileHash)return alert('Dosya parmak izi yok; yeniden analiz gerekli.');
 if(!$('#sr-content-ok').checked)return alert('İçerik ve görsel kontrolünü tamamla.');
 if(!approved.length)return alert('En az bir farklı, doğrulanmış yeni test sorusu gerekli.');
 const dup=duplicateCheck(x);if(dup)return alert('Mükerrer kaynak: '+dup.name);
 const old=x.legacyId?Object.values(state.materials).flat().find(a=>a.blobId===x.legacyId):null;
 const prepared=old?{ok:true}:lib.prepareImport(x,courseName,t,x.name);if(!prepared.ok)return alert(prepared.message);
 const prior={...x};x.c=courseName;x.i=t;x.readyV6642={courseName,t,part:+part.value,approved,duplicates};
 try{persist()}catch(e){Object.assign(x,prior);if(!prior.readyV6642)delete x.readyV6642;return alert('Kayıt başarısız: '+e.message)}
 v622CloseModal();library();
 };
 }catch(e){alert(e.message)}
}
const baseQuestions=v622AllQuestions;
function sourceBank(c,t){return (state.materials[key(c,t)]||[]).flatMap(x=>(x.approvedQuestionsV6640||[]).map(q=>({...q,c,t,sourceCourseId:c,sourceTopicId:t})));}
function actualBank(c,t){const lang=window.__DURU_LANGUAGE_V6550_TEST__,rel=window.__DURU_RELIGION_V6560__,core=window.__DURU_CORE_V6570__,tr=window.__DURU_TURKISH_V6520_TEST__;if(['Almanca','İngilizce'].includes(c)&&lang?.bank)return lang.bank(c,t);if(['Din Kültürü','Peygamberimizin Hayatı'].includes(c)&&rel?.bank)return rel.bank(c,t);if(['Matematik','Fen Bilimleri','Sosyal Bilgiler'].includes(c)&&core?.normalBank)return core.normalBank(c,t);if(c==='Türkçe'&&tr?.item)return tr.item(t)?.topicQuestions||[];return baseQuestions(c,t);}
function questionPool(c,t){return [...actualBank(c,t),...sourceBank(c,t)];}
v622AllQuestions=function(c,t){
 const added=(state.materials[key(c,t)]||[]).flatMap(x=>x.approvedQuestionsV6640||[]),seen=new Set();
 return [...added,...baseQuestions(c,t)].filter(q=>{const p=norm(q.prompt);if(seen.has(p))return false;seen.add(p);return true});
};
// Include approved sources in the actual topic-specific question selectors without altering completed tests.
const priorMake=makeQuestion;
window.makeQuestion=makeQuestion=function(c,t,n){
 const rows=sourceBank(c,t),num=Number(n)||0;
 if(rows.length&&num%5===0)return {...rows[Math.abs(Math.floor(num/5))%rows.length],options:[...rows[Math.abs(Math.floor(num/5))%rows.length].options]};
 return priorMake.apply(this,arguments);
};
const priorSession=startSession;
window.startSession=startSession=function(qs,kind,keys){
 if(!Array.isArray(qs)||!['normal','extra','general'].includes(kind)||savedTestV617()||state.pendingSession)return priorSession.apply(this,arguments);
 const list=qs.slice();
 // Keep test lengths and existing progression; insert one approved source question per eligible topic.
 for(const k of keys||[]){
  const at=String(k).lastIndexOf('|'),c=String(k).slice(0,at),t=Number(String(k).slice(at+1));
  const bank=sourceBank(c,t);if(!bank.length)continue;
  const used=new Set(list.map(q=>norm(q.prompt)));
  let choices=bank.filter(q=>!used.has(norm(q.prompt)));
  if(kind==='extra'){const history=state.normalQuestionHistoryV651?.[k]||[];const ids=new Set(Array.isArray(history)?history.map(h=>typeof h==='string'?h:h?.id):[]);choices=choices.filter(q=>!ids.has(q.id)&&!ids.has(q._v651id));}
  if(!choices.length)continue;
  const slot=list.findIndex(q=>q.c===c&&Number(q.t)===t&&!q.sourceRef?.verifiedByUser);
  if(slot>=0){const n=Number(state.coreBankAttemptsV6570?.[k]||0);list[slot]={...choices[n%choices.length],options:[...choices[n%choices.length].options]}}
 }
 return priorSession.call(this,list,kind,keys);
};
const input=document.getElementById('v622-global-file');
async function intake(e){const files=[...e.target.files||[]];e.target.value='';if(busy)return alert('Önce devam eden taramayı bitir.');for(const f of files){if(!/\.(pdf|png|jpe?g|webp|txt|md)$/i.test(f.name)&&!f.type.startsWith('image/')){alert('Desteklenmeyen dosya: '+f.name);continue}const kind=/\.pdf$/i.test(f.name)||f.type==='application/pdf'?'PDF':f.type.startsWith('image/')||/\.(png|jpe?g|webp)$/i.test(f.name)?'fotoğraf':'metin';await stage(f,f.name,kind)}}
if(input){const fresh=input.cloneNode();input.replaceWith(fresh);fresh.addEventListener('change',intake)}
window.handleCourseFiles=handleCourseFiles=intake;

// Explicitly reviewed orthography questions: case is part of the tested skill.
const caseReviewedV6647=[{"prompt":"Hangi cümle doğru büyük harfle başlamıştır?","answer":"Bugün parka gittik.","options":["Bugün parka gittik.","bugün parka gittik.","BUGÜN parka gittik.","buGün parka gittik."]},{"prompt":"Hangi kişi adı doğru yazılmıştır?","answer":"Mustafa Kemal Atatürk","options":["Mustafa Kemal Atatürk","mustafa Kemal Atatürk","Mustafa kemal atatürk","mustafa kemal atatürk"]},{"prompt":"Hangi kurum adı doğru yazılmıştır?","answer":"Türk Dil Kurumu","options":["Türk Dil Kurumu","Türk dil kurumu","türk Dil Kurumu","Türk dil Kurumu"]},{"prompt":"Hangi dil adı doğru yazılmıştır?","answer":"Türkçe","options":["Türkçe","türkçe","TÜrkçe","tÜRKÇE"]},{"prompt":"Belirli bir tarihi bildiren doğru yazım hangisidir?","answer":"29 Ekim 1923","options":["29 Ekim 1923","29 ekim 1923","29 EKİM 1923","29 eKim 1923"]},{"prompt":"Genel zaman bildiren doğru kullanım hangisidir?","answer":"Her yaz temmuz ayında yüzeriz.","options":["Her yaz temmuz ayında yüzeriz.","Her yaz Temmuz ayında yüzeriz.","Her Yaz temmuz ayında yüzeriz.","Her yaz TEMMUZ ayında yüzeriz."]},{"prompt":"Hangi gezegen adı doğru yazılmıştır?","answer":"Mars","options":["Mars","mars","mArs","MARS gezegeni her durumda böyle yazılır"]},{"prompt":"Yalnız yön bildiren doğru kullanım hangisidir?","answer":"Kuzeye doğru yürüdük.","options":["Kuzeye doğru yürüdük.","kuzeye doğru yürüdük.","KUZEYE doğru yürüdük.","KuzeyE doğru yürüdük."]},{"prompt":"Hangi bayram adı doğru yazılmıştır?","answer":"Cumhuriyet Bayramı","options":["Cumhuriyet Bayramı","Cumhuriyet bayramı","cumhuriyet Bayramı","cumhuriyet bayramı"]},{"prompt":"Hangi tarihî dönem adı doğru yazılmıştır?","answer":"Kurtuluş Savaşı","options":["Kurtuluş Savaşı","Kurtuluş savaşı","kurtuluş Savaşı","kurtuluş savaşı"]}];
const exactOptionV6647=s=>String(s??'').normalize('NFC').trim().replace(/\s+/g,' ');
function isReviewedCaseV6647(q,c){
 if(c!=='Türkçe'||!Array.isArray(q?.options))return false;
 return caseReviewedV6647.some(x=>exactOptionV6647(q.prompt)===exactOptionV6647(x.prompt)&&exactOptionV6647(q.answer)===exactOptionV6647(x.answer)&&JSON.stringify(q.options.map(exactOptionV6647).sort())===JSON.stringify(x.options.map(exactOptionV6647).sort()));
}
function structuralIssueV6647(q,c){
 if(!norm(q?.prompt))return 'Soru metni boş';
 if(!Array.isArray(q.options)||q.options.length!==4)return 'Dört seçenek bulunmuyor';
 if(q.options.some(a=>!exactOptionV6647(a)))return 'Boş seçenek var';
 const normalize=isReviewedCaseV6647(q,c)?exactOptionV6647:norm;
 if(new Set(q.options.map(normalize)).size!==4)return 'Aynı anlama gelen veya tekrarlanan seçenek';
 if(q.options.filter(a=>exactOptionV6647(a)===exactOptionV6647(q.answer)).length!==1)return 'Doğru cevap seçeneklerde tekil olarak bulunmuyor';
 return '';
}
function auditPanel(anchor){
 const section=document.createElement('section');section.className='card';
 section.innerHTML='<h2>Kaynak ve soru bankası kalite kontrolü</h2><p>Yapısal denetim, içerik doğrulaması değildir. Grafik anlamı ve kazanım kapsamı ayrıca kontrol edilmelidir.</p><div class="qa-actions-v6642"><div><h3>📚 PDF kaynak denetimi</h3><p>Yalnızca Öğretmenim’e yüklenen PDF’lerin yerel orijinallerini ve bütün sayfalarını denetler. İnternet üzerindeki PDF bağlantılarını taramaz.</p><button id="qa-pdf">Yüklenmiş PDF’leri tara</button></div><div><h3>📝 Soru bankası denetimi</h3><p>Soru ve seçenek yapısını, tekrarları, kaynak doğrulamasını ve PDF tarama durumunu karşılaştırır.</p><button id="qa-bank">Soru bankalarını denetle</button></div></div><p id="qa-status" aria-live="polite"></p><button id="qa-retry" style="margin:8px 0">Hatalı kaynakları yeniden denetle</button><div id="qa-results"></div>';
 anchor.after(section);
 const status=section.querySelector('#qa-status'),results=section.querySelector('#qa-results');
 if(!document.getElementById('qa-style-v6642')){const s=document.createElement('style');s.id='qa-style-v6642';s.textContent='.qa-actions-v6642{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;margin:16px 0}.qa-actions-v6642>div{padding:16px;border:1px solid #8199bd66;border-radius:16px;background:#53678b20;display:flex;flex-direction:column;gap:8px}.qa-actions-v6642 h3,.qa-actions-v6642 p{margin:0}.qa-actions-v6642 button{margin-top:auto;padding:12px;background:#245b99;color:white}.qa-actions-v6642>div:nth-child(2) button{background:#23785a}.qa-table-v6642{width:100%;border-collapse:collapse;font-size:13px;color:#233854}.qa-table-v6642 th,.qa-table-v6642 td{border:1px solid #c9d3e2;padding:8px;text-align:right;vertical-align:top}.qa-table-v6642 th:first-child,.qa-table-v6642 td:first-child{text-align:left}.qa-table-v6642 th{background:#dce7f5}.qa-table-v6642 tbody tr:nth-child(even){background:#e8edf5}.qa-table-v6642 .bad{color:#a51e2d;font-weight:700}.qa-table-v6642 .good{color:#176b43}.qa-table-v6642 .unknown{color:#8b550d}.qa-details-v6642{padding:10px 0;border-bottom:1px solid #aab8cd}';document.head.append(s)}

 const records=()=>state.localPdfAuditV6646||(state.localPdfAuditV6646={});
 function sources(){
  const rows=new Map();
  const add=(x,c,kind)=>{if(x.kind!=='PDF'&&!/\.pdf$/i.test(x.originalName||x.name||''))return;const id=x.blobId||x.id||'missing:'+c+':'+(x.originalName||x.name);rows.set(id,{id,blobId:x.blobId,name:x.name,originalName:x.originalName||x.name,course:c,kind,analysisId:x.id,fileHash:x.fileHash});};
  for(const [k,items] of Object.entries(state.materials||{}))for(const x of items||[])add(x,k.slice(0,k.lastIndexOf('|')),'Yüklenmiş kaynak');
  for(const x of pending())add(x,x.c,'Onay bekleyen kaynak');
  for(const x of state.resourceCatalogV6580||[])if(x.blobId)add(x,x.course,'Yüklenmiş kaynak');
  return [...rows.values()];
 }
 const issue=a=>!!a&&(!!a.error||!!a.unread?.length);
 function render(){
  results.replaceChildren();
  const list=sources();
  const note=document.createElement('p');note.textContent=list.length+' yüklenmiş PDF kaydı. İnternet bağlantılı katalog kaynakları bu denetime dahil değildir.';results.append(note);
  if(!list.length){const p=document.createElement('p');p.textContent='Bu tarayıcıda yüklenmiş PDF kaydı bulunamadı. Başka cihazda yüklenen dosyalar burada otomatik olarak bulunmayabilir.';results.append(p)}
  for(const src of list){
   const a=records()[src.id],d=document.createElement('details');d.style.cssText='border:1px solid #829bc455;border-radius:12px;padding:10px;margin:8px 0;overflow-wrap:anywhere';
   const summary=document.createElement('summary');summary.textContent=src.name+' — '+(!a?'Henüz yerel denetim yapılmadı':a.error?'Yerel dosya / işleme hatası':issue(a)?a.read+'/'+a.total+' sayfa · eksik metin':(a.resolved?'Düzeltildi':'Yerel tarama başarılı')+' · '+a.read+'/'+a.total+' sayfa');summary.style.color=issue(a)?'#ff929d':a?'#79e2ae':'#b9c7da';d.append(summary);if(issue(a))d.open=true;
   const info=document.createElement('p');info.textContent=src.course+' · '+src.kind+' · '+src.originalName;d.append(info);
   if(a){const p=document.createElement('p');p.textContent=a.error||('Okunamayan sayfalar: '+(a.unread?.join(', ')||'yok')+'. Görsel işareti: '+a.visual+'. İçerik doğruluğu ayrıca kontrol edilmeli.');d.append(p);const dt=document.createElement('small');dt.textContent='Son denetim: '+new Date(a.date).toLocaleString('tr-TR');d.append(dt)}
   if(a?.history?.length){const h=document.createElement('details'),s=document.createElement('summary');s.textContent='Önceki yerel denetimler';h.append(s);for(const v of a.history){const p=document.createElement('p');p.textContent=new Date(v.date).toLocaleString('tr-TR')+' · '+(v.error||v.read+'/'+v.total+' sayfa');h.append(p)}d.append(h)}
   const row=document.createElement('div');row.style.cssText='display:flex;gap:8px;flex-wrap:wrap;margin-top:10px';d.append(row);
   const button=(label,fn,red=false)=>{const b=document.createElement('button');b.textContent=label;b.onclick=fn;if(red){b.style.setProperty('background','#b42336','important');b.style.setProperty('color','#fff','important')}row.append(b)};
   button(issue(a)?'Yeniden denetle':'Yüklü PDF’yi tara',()=>scan([src]),issue(a));
   if(a&&!a.error)button('Sayfa metinlerini incele',async()=>{try{const f=await v622GetFile('audit-local-v6646:'+src.id);if(!f)throw Error('Yerel analiz kaydı bulunamadı');const pages=JSON.parse(await f.text()),m=v622Modal(src.name,'<p>Yerel PDF metin analizi</p>');for(const p of pages){const d=document.createElement('details');d.innerHTML='<summary>Sayfa '+p.n+'</summary><pre style="white-space:pre-wrap"></pre>';d.querySelector('pre').textContent=p.error||p.text||'Metin bulunamadı';m.querySelector('.v622-source-panel').append(d)}}catch(e){alert(e.message)}});
   results.append(d);
  }
 }
 async function scan(list){
  if(busy)return;busy=true;
  try{for(const src of list){
   const prior=records()[src.id],history=[...(prior?.history||[]),...(prior?[{date:prior.date,error:prior.error,read:prior.read,total:prior.total}]:[])].slice(-20);
   try{
    if(!src.blobId)throw Error('Bu kaydın yerel orijinal PDF kimliği yok. Dosyanın bu cihazda yeniden yüklenmesi gerekiyor.');
    const blob=await v622GetFile(src.blobId);if(!blob)throw Error('Orijinal PDF bu cihazın dosya deposunda bulunamadı. Başka cihazda yüklenmiş olabilir.');
    const signature=new TextDecoder().decode(await blob.slice(0,1024).arrayBuffer());if(!signature.includes('%PDF-'))throw Error('Yerel dosya geçerli PDF değil.');
    if(src.fileHash){const fp=await lib.fingerprint({name:src.originalName},blob);if(fp.fileHash!==src.fileHash)throw Error('Yerel dosya parmak izi kayıtla eşleşmiyor.')}
    const pages=await analyze(blob,'PDF',(n,total)=>{status.textContent=src.name+' · '+n+'/'+total});
    await v622PutFile('audit-local-v6646:'+src.id,new Blob([JSON.stringify(pages)],{type:'application/json'}));
    const unread=pages.filter(p=>p.error||!p.text.trim()).map(p=>p.n);
    records()[src.id]={total:pages.length,read:pages.length-unread.length,visual:pages.filter(p=>p.visual).length,unread,date:new Date().toISOString(),history,resolved:!unread.length&&(issue(prior)||!!prior?.resolved)};
   }catch(e){records()[src.id]={error:String(e.message||e),date:new Date().toISOString(),history}}
   persist();render();
  }status.textContent=list.length?'Yerel PDF denetimi tamamlandı.':'Bu cihazda denetlenecek yüklenmiş PDF bulunamadı.'}catch(e){status.textContent=e.message}finally{busy=false}
 }
 section.querySelector('#qa-pdf').onclick=()=>scan(sources());
 section.querySelector('#qa-retry').onclick=()=>{const failed=sources().filter(src=>issue(records()[src.id]));if(!failed.length){status.textContent='Kayıtlı yerel hata yok.';return}scan(failed)};
 section.querySelector('#qa-bank').onclick=()=>{
  const m=v622Modal('Soru bankası ve PDF kaynak denetimi','<p>PDF erişim hatası ile soru bankası erişim hatası farklıdır. Tekrarlar, aynı soru metnini ifade eder; otomatik silinmez. Sayfa onayı, bilimsel doğruluk veya tam kazanım kapsamının otomatik kanıtı değildir.</p>');
  const pane=m.querySelector('.v622-source-panel'),wrap=document.createElement('div');wrap.style.overflowX='auto';pane.append(wrap);
  const headers=['Ders','Konu','Soru kaydı','Yapısal hata','Giderilen yapısal bulgu','Tekrar','Sayfa onayı yok','Boş konu','Soru erişim hatası','Yerel PDF hatası','Taranmamış yüklü PDF','Okunamayan sayfa'];
  const table=document.createElement('table');table.className='qa-table-v6642';table.innerHTML='<thead><tr>'+headers.map(h=>'<th>'+esc(h)+'</th>').join('')+'</tr></thead><tbody></tbody>';wrap.append(table);
  const totals=Array(11).fill(0);
  function append(name,nums,summary=false){const tr=document.createElement('tr');const h=document.createElement('td');h.textContent=name;if(summary)h.style.fontWeight='bold';tr.append(h);nums.forEach((v,i)=>{const td=document.createElement('td');td.textContent=String(v);if(i>=2)td.className=i===3?'good':v?(i===9?'unknown':'bad'):'good';if(summary)td.style.fontWeight='bold';tr.append(td)});table.tBodies[0].append(tr)}
  for(const [c,ts] of Object.entries(topics)){
   let total=0,invalid=0,duplicates=0,unverified=0,empty=0,errors=0;const seen=new Map(),findings=[],resolved=[];
   for(let t=0;t<ts.length;t++){
    let rows=[];try{rows=[...questionPool(c,t),...(c==='Türkçe'?(window.__DURU_TURKISH_V6520_TEST__?.schoolParts?.(t)||[]).flat():(window.__DURU_V651_TEST__?.schoolQuestions?.(c,t)||[]))]}catch(e){errors++;findings.push('Konu '+(t+1)+': '+e.message);continue}
    if(!rows.length)empty++;
    for(const q of rows){total++;const p=norm(q?.prompt),label=ts[t]?.[0]||'Konu '+(t+1);
     const problem=structuralIssueV6647(q,c);
     if(problem){invalid++;findings.push('Yapısal hata · '+problem+' · '+label+' · '+(q?.prompt||'(boş soru)')+' · Cevap: '+(q?.answer||'')+' · Seçenekler: '+(Array.isArray(q?.options)?q.options:[]).join(' / '))}
     else if(isReviewedCaseV6647(q,c))resolved.push({id:'TR:'+q.prompt+'|'+(q.id||label),title:q.prompt,note:'Denetim kuralı düzeltildi: büyük/küçük harf bu yazım sorusunda ölçülen özelliktir. Seçenekler değiştirilmedi.'});
     else if(c==='Almanca'&&q.id==='LANG-DE-00-03'&&q.answer==='Ben …-im'&&!problem)resolved.push({id:q.id,title:q.prompt,note:'Soru düzeltildi: eski “Ben / ben” tekrarının yerine dört farklı seçenek eklendi. Ich bin karşılığı ve açıklaması düzeltildi.'});

     if(seen.has(p)){duplicates++;findings.push('Tekrar · '+label+' / '+seen.get(p)+' · '+q.prompt)}else seen.set(p,label);
     if(!q.sourceRef?.verifiedByUser)unverified++;
    }
   }
   let pdfErrors=0,notScanned=0,unread=0;
   for(const src of sources().filter(s=>s.course===c)){const a=records()[src.id];if(!a){notScanned++;continue}if(a.error){pdfErrors++;findings.push('Yerel PDF · '+src.name+' · '+a.error)}else unread+=(a.unread||[]).length}
   const nums=[ts.length,total,invalid,resolved.length,duplicates,unverified,empty,errors,pdfErrors,notScanned,unread];nums.forEach((n,i)=>totals[i]+=n);append(c,nums);
   const d=document.createElement('details');d.className='qa-details-v6642';const summary=document.createElement('summary');summary.textContent=c+' · '+findings.length+' ayrıntılı bulgu';d.append(summary);
   for(const item of findings){const p=document.createElement('p');p.textContent=item;d.append(p)}pane.append(d);
   if(resolved.length){
    const done=document.createElement('details');done.className='qa-details-v6642';const h=document.createElement('summary');h.style.color='#176b43';h.textContent=c+' · '+resolved.length+' giderilmiş yapısal bulgu';done.append(h);
    const ack=state.structuralReviewV6647||(state.structuralReviewV6647={});
    for(const item of resolved){const row=document.createElement('div');row.style.cssText='padding:9px 0;border-bottom:1px solid #aab8cd';const p=document.createElement('p');p.textContent='✓ '+item.title+' — '+item.note;row.append(p);
     const btn=document.createElement('button');btn.textContent=ack[item.id]?'Kontrol edildi / onaylandı':'Kontrol ve onay';btn.disabled=!!ack[item.id];btn.onclick=()=>{ack[item.id]=new Date().toISOString();try{persist();btn.disabled=true;btn.textContent='Kontrol edildi / onaylandı'}catch(e){delete ack[item.id];alert(e.message)}};row.append(btn);done.append(row)}
    pane.append(done);
   }
  }
  append('TOPLAM',totals,true);
 };

 render();
}

const originalLibrary=window.openResourceLibraryV6580;
window.openResourceLibraryV6580=function(){return library()};
function patchHome(){
 const buttons=[...document.querySelectorAll('.v651-meb-tool,.v651-pdf-tool')];
 const keep=buttons.find(b=>b.classList.contains('v651-meb-tool'))||buttons[0];
 if(!keep)return;
 keep.classList.add('v651-meb-tool','v651-pdf-tool');
 keep.textContent='📚 Kütüphaneye Dosya Yükle';
 keep.title='Kaynak kütüphanesi, dosya yükleme, onay ve kalite denetimi';
 keep.onclick=library;
 for(const b of buttons)if(b!==keep)b.remove();
}
const priorHome=home;window.home=home=function(){const r=priorHome.apply(this,arguments);patchHome();setTimeout(patchHome,0);return r};
window.openCentralResourcesV651=library;
patchHome();
})();
