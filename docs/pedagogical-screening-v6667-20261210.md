# İçerik kalite taraması — 10 Aralık 2026

Üretim verileri değişmemiştir. Bu tarama soru metni sinyallerini ölçer; kesin pedagojik zorluk sınıflandırması değildir.

| Ders | Tarama kapsamı | Tekrar eden soru metni (ilk örnek hariç) | Tanım/çeviri kalıbı sinyali | Zor etiketli | Zor etiketi + tanım/çeviri sinyali |
|---|---:|---:|---:|---:|---:|
| Sosyal Bilgiler | 569 | 8 | 379 | 209 | 76 |
| Fen Bilimleri | 731 | 5 | 521 | 252 | 105 |
| Almanca | 432 | 0 | 36 | 108 | 0 |
| İngilizce | 576 | 0 | 0 | 144 | 0 |
| Din Kültürü | 436 | 0 | 0 | 26 | 0 |
| Peygamberimizin Hayatı | 306 | 0 | 0 | 20 | 0 |
| Türkçe | 200 | 0 | 0 | 0 | 0 |
| Matematik | 230 | 53 | 0 | 0 | 0 |

Kapsam: Sosyal ve Fen genişletilmiş bankaları, dil/din beceri bankaları, Türkçe 200 konu sorusu ve 230 temel matematik üretici örneği. Okul görsel testleri, kullanıcı cevap anahtarlı kaynaklar ve tüm oturum yolları bu otomatik taramanın kapsamı dışındadır. Tekrarlar ders içi tüm konular arasında ölçülür; bilinçli tekrarlar da bulunabilir. Regex sinyali tüm tanım sorularını yakalamaz ve yanlış pozitif verebilir.

## Yeni örnekler
40 örnek, uygulamada tanımlı 19 Sosyal ve 21 Fen konusuyla eşleştirildi; dört farklı şık, tek doğru cevap, benzersiz kimlik ve açıklama kontrolü geçti. A/B/C/D = 10/10/10/10. Zorluk 'orta' etiketi geçicidir; MEB kaynak sayfalarıyla birebir doğrulama tamamlanmamıştır. Orijinal cevap anahtarlı sorulara dokunulmadı.

## Pedagojik değerlendirme ölçütü
- Kolay: doğrudan hatırlama, tek bilgi veya basit işlem.
- Orta: bilgiyi yeni bir örneğe uygulama, iki bilgiyi ilişkilendirme, tek çıkarım.
- Zor: 5. sınıf kazanımları içinde çok aşamalı muhakeme, veri/kanıt karşılaştırması, birden fazla kısıtı birlikte değerlendirme. Uzun metin veya soru sırası tek başına zorluk ölçütü değildir.
- Her soru için tek doğru cevap, birbirinden bağımsız ve makul çeldiriciler, açıklama, kaynak bağlamı. Gerçek öğrenci performansı ölçülene kadar zorluk uzman değerlendirmesi olarak belirtilmelidir.

## Yayın engelleri
Kaynak sayfaları ve yüklenen cevap anahtarlarının köken denetimi, tüm soruların pedagojik değerlendirmesi, tüm test akışları ve bulut sıfırlamasının tarayıcı regresyonu tamamlanmadan yayınlanmaz.
