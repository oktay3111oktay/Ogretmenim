# Öğretmenim — Teknik kalite ilerleme kaydı

Geliştirme dalı: `qa/question-quality-20261210`. Üretim değişmedi; gerçek öğrenci verileri kullanılmadı.

## Doğrulanan çalışmalar

- Chromium run 48505253610: 157 konu, 464 oturum, 464 açılış, 0 kritik teknik bulgu; 171 dengesiz oturum, 2 Fen ekstra tekrar vakası.
- Chromium run 48506830049 (6f16561afff27225f08d9c96c52d06ee4b5953d4): 464/464 açılış; 0 kritik teknik bulgu; 0 tekrar vakası; 6.875 sabit cevap konumu dağılımı bağımsız optimum karşılaştırmasında geçti. Dengesiz oturum 145 (118 okul, 27 normal/ekstra). Orijinal okul testleri ve cevap anahtarları korunur. Kalan 27 oturumun kaynak kökeni ve güvenli alternatif soru seçimi incelenmelidir.
- 464 oturum testi, oturum açılışı ve ilk cevabın kabulünü ölçer; 464 testin tamamının sonuna kadar çözülmesi anlamına gelmez.

## GTT/GDS uçtan uca — doğrulandı

Commit bef4311f82c76c8522e642f643fed222ca405722: GDS ana sayfa girişi, karma ders seçimi, ilk cevabı gözden geçirme, sonuç ve kayıt; derse özel yanlış GTT iki doğru tekrar ile mastery; günlük GTT tarih/konu filtresi ve yinelenen yanlışların tekilleştirilmesi. Run 48507570073 başarıyla tamamlandı. GDS 10 soru (ilk 9, son 10, net 10), sonuç/başarı kaydı; yanlış GTT derse özel iki tam oturum, ilk tekrar streak=1 ve ikinci tekrar resolved=true; diğer dersteki 5 yanlış korundu. Günlük GTT 5 doğru kaynak sorusu, tarih/ders filtresi, geçmiş günün dışlanması ve tekilleştirme doğrulandı. 464/464 oturum açıldı, kritik bulgu ve tekrar yok.

## Kalan yayın kapıları

Korumalı kaynaklar ve diğer kaynak soruların köken denetimi; 27 normal/ekstra oturumun güvenli dengelenmesi; pedagojik zorluk incelemesi/özgün sorular; GTT/GDS tamamlanma ve kayıt; puan/başarı, devam, veli/analiz, ödül/rozet, bulut eşitleme, geri yüklenebilir yedek ve sentetik sıfırlama, mobil/performance ve son regresyon. Bütün koşullar doğrulanmadan üretime geçilmez ve canlı öğrenci verisi silinmez.

## Puan ve kayıt kalıcılığı — doğrulandı

Commit 2816b876000c0bcd994e6dc885939722c0356672, run 48508097311: GDS ve yanlış GTT gerçek puan farkları, 30 farklı sınav uzunluğu için tüm net hesapları, sayfa yenilemesinden sonra sonuç/puan/başarı kalıcılığı ve tek kayıt doğrulaması. Run 48508097311 başarıyla tamamlandı: GDS +10 puan, iki yanlış GTT oturumu ayrı ayrı +5 puan, tüm net formülü senaryoları doğru, yenilemede tek sonuç kaydı, 331 puan ve başarı işareti korundu.

## Analiz Merkezi — test çalışıyor

Commit 38635df57eaf1b301586ad6b52dab2f9e33f667c, run 48508463701: altı sekme, ders filtresi, geçmiş ve bugünkü sınavların ayrımı, ders ilerleme görünümü, test detayı ve geri dönüş, günlük performans ekranının tarih filtresi ve ana sayfaya dönüş. Sonuç henüz doğrulanmadı. Gerçek öğrenci verisi kullanılmadı.
