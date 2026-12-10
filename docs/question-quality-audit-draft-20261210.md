# V6.66.7 — Soru kalitesi çalışma taslağı (10 Aralık 2026)

**Üretime bağlı değildir.** Bu dal yalnızca kalite inceleme prototipidir. Kaynak testler ve öğrenci verileri değiştirilmemiştir.

| Havuz | İncelenen kayıt | Otomatik düzenlemeye uygun | Korunan/inceleme gereken | Uygun kayıtlar için A/B/C/D |
|---|---:|---:|---:|---|
| Almanca | 432 | 430 | 2 | 107/107/108/108 |
| İngilizce | 576 | 576 | 0 | 144/144/144/144 |
| Din Kültürü | 436 | 435 | 1 | 109/109/108/109 |
| Peygamberimizin Hayatı | 306 | 286 | 20 | 71/72/71/72 |
| Türkçe konu | 200 | 198 | 2 | 50/49/49/50 |
| Türkçe görsel kaynak | 640 | 0 | 640 | 0/0/0/0 |
| Sosyal Bilgiler | 569 | 565 | 4 | 141/141/142/141 |
| Fen Bilimleri | 731 | 731 | 0 | 183/183/183/182 |
| Matematik temel üretici | 230 | 230 | 0 | 58/58/57/57 |
| Matematik Fenomen (anahtar temsili) | 78 | 0 | 78 | 0/0/0/0 |

Sayım; kaynak koddan çıkarılan havuz kayıtlarını, temel matematik üreticisinin 230 örneğini ve Fenomen anahtarlarının temsili kayıtlarını kapsar. Tekil tüm uygulama sorularının sayısı değildir. Testteki mevcut soru metni, doğru cevap ve seçenek kümesi prototipte değişmez. Kaynağa bağlı ve sıra-bağımlı seçenekler güvenli tarafta bırakılır. Orijinal cevap anahtarlarının korunması zorunludur. 2.000 ilk simülasyon + 2.000 önerme türü simülasyon başarılı. 

Zorluk bulguları: Sosyal Bilgiler ve Fen için sıra numarasına göre etiketleme, Almanca/İngilizce için kolay dil kalıplarına zor etiketi, Din ve Peygamberimizin Hayatı için temel bilgiye zor etiketi, Türkçe'de etiket eksikliği, Matematikte tek adımlı ve tekrarlanan kalıplar. Zorluk, içerik ve beceriye göre insan incelemesi gerektirir; mevcut etiketler ölçüm kanıtı değildir.

Açık işler: tüm gerçek soru yollarının tarayıcıda testi (konu, ekstra, okul, GTT, GDS, yanlış tekrar, kaldığı yerden devam), materyal/cevap anahtarı köken kontrolü, tüm soruların pedagojik değerlendirmesi ve revizyonu, eşitleme ile sıfırlama regresyonu. Bu işler tamamlanmadan main dalına aktarılmaz.
