# Öğretmenim V6.67.2

Mobil ve tablet web uygulaması: https://oktay3111oktay.github.io/Ogretmenim/

Bu depo yalnızca mobil web yayını içindir. Öğrenci verileri bu depoda tutulmaz; yetkilendirilmiş Supabase hesabında saklanır.

## V6.67.2 — 26 Aralık 2026

- Türkçe ilerleme ekranı artık buluttan değiştirilen güncel öğrenci kaydını kullanır. Yeni sıfırlama kimliği geldiğinde eski açık test/konu oturumu atılır, ana ekran yenilenir ve eski cihaz kuyruklarının sıfırlanan ilerlemeyi geri yazması önlenir.
- Tüm dersler için kontrollü sıfırlama sırasında eşitleme işlemleri sıraya alınır ve bulut kaydı tekrar okunarak sıfırlama doğrulanır. Puan bakiyeleri, rozetler, koleksiyon, materyaller ve dünya korunur. Gerçek hesap sıfırlaması yalnızca kullanıcı onayıyla bağlı cihazda yapılır; sürüm güncellemesi tek başına veri silmez.

## V6.67.1 — 20 Aralık 2026

- Kontrollü öğrenme sıfırlaması: testler, tamamlanan konular, analiz ve ödül çantası temizlenir; ana yıldız puanı, ödül puanı bakiyesi, Sushi kumbarası, rozetler, koleksiyon ve kaynaklar aynen korunur. Kullanılmış ödül geçmişi ve hak edilmiş bonus kayıtları korunur. İşlem yalnızca oturum açmış cihazda kullanıcının onayı ve tam yedekle yürütülür; kod yayını tek başına hiçbir öğrenci kaydını sıfırlamaz.

## V6.67.0 — Şık dengesi

- Soru sayısı değiştirilmez. Uygulamanın güvenle tanımlanabilen, kendi oluşturduğu çoktan seçmeli sorularında A/B/C/D doğru cevap adetleri arasındaki fark en fazla bir olur; sıra ve fazla pay alan şıklar rastgele seçilir.
- Orijinal PDF soru ve cevap anahtarları, seçenek sırasına bağlı sorular veya kaynağı kesin belirlenemeyen sorular aynen korunur. Karma testlerde yalnız üretilmiş soruların kendi içinde denge aranır.
- PDF'yi referans gösteren ancak seçenekleri uygulama tarafından oluşturulmuş alıştırmalar, doğrulanmış kaynak türü ve kimlikle ayrılır. 511 EBA/MEBİ açık uçlu kaynaklarından üretilen 80 Din sorusu ve iki görsel olarak doğrulanmış Türkçe okuma metninden üretilen 20 soru bu kapsamdadır. Yeni yüklenen belgelerden kaynak inceleme modülünün otomatik ürettiği ve kural doğrulamasından geçen yapay sorular da dengelenir; doğrudan aktarılmış cevap anahtarları korunur.
- Mevcut öğrenci kayıtları, soru sayısı, puanlama, rozetler ve ödüller değiştirilmez. Aktif kayıtlı oturum yeniden düzenlenmez.
- QA: 464 oturumluk denetimde üretilmiş ve korumalı alt kümeler ayrı kontrol edilir. Güncel sonuçlar GitHub Actions kayıtlarından doğrulanmalıdır.
- V6.66.8 genel kaynak/ödül regresyonunda Sushi sıra durumu hatası açık kalmıştır; bu sürüm onun düzeltmesi değildir.
