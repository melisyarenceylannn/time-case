# TIME CASE — Zaman Dosyaları (4.2)

**Konsept:** TIB (Temporal Investigation Bureau) adına beş tarihsel dönemdeki zamansal sapmaları araştırdığımız, özgün hikâyeli bir web dedektiflik oyunu. Varyant 00'ın bıraktığı deliller, oyuncuyu TIB'ın alternatif zaman çizgilerini silme planına ulaştırır.

## Oynanış

| Vaka | Dönem | Mekanik |
| --- | --- | --- |
| Firavunun Paradoksu | MÖ 2500 | Sahnedeki üç gizli nesneyi bulma ve tarihsel sorular |
| Kırık Krallık | 1450 | Delilleri kronolojik sıralama |
| Londra’nın Sisleri | 1880 | Harf kaydırmalı şifre çözme |
| İstanbul Protokolü | 1950 | Tanık ifadelerini TIB kayıtlarıyla karşılaştırma |
| Milenyum Vakası | 1995 | Mantıksal ipuçlarından terminal kodu üretme |

İlk vaka kalan dört vakayı açar. Her vaka üç delili onarır; toplam 15 delil vardır. Görev brifingi, geçiş animasyonu, delil çantası, laboratuvar analizi, ajan kimlik kartı ve başarı rozetleri oyun deneyimini destekler.

## Hikâye ve güven sistemi

İlk ve dördüncü vakaların ardından oyuncu kısa operasyon mesajlarında Voss ya da Nova'ya güvenmeyi seçebilir. Londra vakasının kapanışında beklenmedik bir yayın alınır. Kararlar tarayıcıda kaydedilir; oyuncunun finalde alacağı tavsiyeyi etkiler. Güven, puanı değiştirmez ve iki final seçeneğini kilitlemez. Oyuncu her zaman son kararı kendisi verir. Dosya 000 için iki erişim yolu vardır: Hızlı Final, en az iki tamamlanmış vaka, 850 puan ve üç farklı onarılmış delilin laboratuvarda analiz edilmesiyle açılır. Tam Final, beş vaka tamamlanınca açılır; tarama veya puan eşiği yoktur. Her iki rotada alternatif zaman çizgileri hakkında karar verilir; rapor ve sertifika yalnız gerçekten tamamlanan vaka ve delilleri gösterir. Hızlı final diğer vakaları otomatik olarak tamamlamaz; oyuncu kalanları çözerek tam final ve Omega rütbesine ulaşabilir. Dosya 000 altıncı vaka değildir.

## Görsel dil

Dönemlerin görsel dili ayrı renk sistemleriyle belirlenmiştir: Mısır'da kehribar ve altın, Orta Çağ'da orman yeşili ve taş, Viktorya'da sepya ve koyu kahve, İstanbul'da nostaljik turkuaz ve sıcak sarı, Milenyum'da yeşil CRT terminal estetiği. Mevcut sahne ve nesne görselleri korunmuştur.

## Teknik yapı

- **HTML:** Ekranlar, görev alanları, olay diyalogları ve final.
- **CSS:** Döneme göre özel renk değişkenleri, animasyonlar ve mobil genişliklere uyum.
- **JavaScript:** Nesne bulma, dört bulmaca, olay dinleyicileri, güven, puan, süre, kayıt, delil ve final yönetimi.
- **SVG:** Kokpitteki etkileşimli zaman çizgisi.
- **localStorage:** Ajan adı, onarılan deliller, bulmaca seçimleri, güven kararları, puan istatistikleri, analizler, final kararı ve ses tercihi aynı tarayıcıda saklanır.
- **Web Audio API:** Harici müzik veya ses dosyası olmadan kısa özgün ses efektleri üretir. Kullanıcı sesi kapatabilir.
- **Canvas API:** Final bilgileriyle kişiselleştirilmiş PNG başarı belgesi üretir.
- **Fullscreen API:** Destekleyen tarayıcılarda tam ekran.
- **WebP görseller:** 27 orijinal görsel yaklaşık 156 MB'dan 4,4 MB'a optimize edilmiştir (yaklaşık %97 boyut azalması). Nesnelerin şeffaf arka planları korunmuştur.
- **Yayın:** Statik web sunucusu / GitHub Pages. Sunucu tarafı kodu, hesap ve harici servis gerekmez.

## Puanlama
Bulunan delil +50; doğru onarım +100; tamamlanan vaka +100. Yanlış deneme −25; ipucu −20. Vaka başına 2 ipucu, toplam azami 2750 puan. Güven seçimi isteğe bağlıdır ve puanı etkilemez. Biriken puan ve benzersiz laboratuvar taramaları hızlı finale ulaşma koşullarıdır. Aynı delili yeniden taramak koşula yeni bir tarama eklemez. Süre aktif görev sırasında kaydedilir. Vaka sıfırlama o vakanın delil, analiz, istatistik ve varsa güven kararını siler; diğer vakalar korunur. Final kararı yeniden tamamlanana kadar sıfırlanır.

## Geliştirme
İlk sürümde her dönem nesne bulma ve aynı soru döngüsünden oluşuyordu. Kullanıcı geri bildirimiyle 3.0 sürümünde dört farklı oynanış eklendi. 4.0'da aynı anlatı ve görseller korunurken karakterlerle kısa güven kararları, olay mesajları, dönemsel görsel farklılık, ses, kişiselleştirme ve performans eklendi. 4.2'de puan ve laboratuvar analizlerine işlevsel bir amaç kazandırmak için Hızlı Final rotası eklendi. Kurgusal tanık kayıtları ve terminal şifresi, gerçek tarihsel olay veya bilgisayar sistemleri değildir.
