# V6.65.7 — Performans ve sınav stratejisi

- Yeni oturumlarda ilk cevap, kesin cevap, ilk çözüm / kontrol / düzeltme süreleri, işaretler, tekrarlar, ipuçları ve dikkat mesajları ayrı kaydedilir. İlk turdan sonra puan veya doğru cevap açıklanmadan kontrol listesi açılır. Önceki oturumlar eski akışı korur.
- %90 ve üstünde doğru sayısı, altında max(0, doğru − yanlış); mevcut konu/okul/ekstra yıldız çarpanları, ödül tekrar katsayısı, yanlış GTT bonusu ve günlük çalışma koşulu korunur. Yeni oturumlarda çözüm açıklandıktan sonraki düzeltmeler net puanı yükseltmez. Eski bakiye değiştirilmez.
- Analiz Merkezi: dönem/ders/konu filtreleri, test ve soru ayrıntısı, ilk ve kesin başarı, çalışma süresi, paragraf uzunluğu, erken bitirme/kontrol, odak, temel erken uyarılar.
- 70 kelime başlangıç (yaklaşık 7 standart satır), yeterli geçmiş soru ile uyarlama; yalnızca metinli veya uzunluğu bilinen kaynaklar değerlendirilir. Görsel kaynak metni henüz ölçülmediyse bilinmiyor. Geçmiş süreler tahmin edilmez.
- Her türden testte en çok bir yumuşak koç mesajı; rastgele dönüşümlü metinler, canlı renkli gölgeli SVG karakter/animasyon ve isteğe bağlı düşük ses. Bunlar gerçek 3B model değil, 3B görünümlü çizimlerdir; mevcut avatar stüdyosu ve ödül görselleri korunmuştur.
- Yeni performans alanı var olan uygulama durumuna eklenir; Supabase senkronizasyonunda başlangıç birleşimi ve yeni alanın eşzamanlı eklenmesi korunur. Canlı öğrenci kaydına erişilmedi veya müdahale edilmedi.
- Yeni tarayıcı regresyon testi ilk çözüm, kontrol, net, geçmiş puan, düzeltme, mobil görünüm ve kayıt akışını kontrol etmeyi amaçlar. GitHub Actions ve cihaz üzerinde gerçek kullanım ayrı doğrulama gerektirir.
