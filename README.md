# TIME CASE 4.2 — The Conspiracy

**Tek paket, doğrudan çalışır.** Bu sürüm optimize edilmiş tüm görselleri (media/) içerir. Ek indirme gerekmez.

## Bilgisayarda açma
ZIP'i açıp index.html dosyasını aç. Dosyalar ve media/ klasörü aynı seviyede kalmalıdır.

## Mevcut GitHub Pages sitesini güncelleme
ZIP içindeki index.html, style.css, script.js, README.md, PROJE.md ve media klasörünü mevcut proje klasörüne kopyala. Aynı isimli dosyaları değiştir. Mevcut proje klasörünü veya .git klasörünü silme. Eski resimler/ klasörü artık kullanılmıyor; önce yedeğini sakla.

Terminalde, mevcut GitHub projenin klasöründeyken:
```bash
git add index.html style.css script.js README.md PROJE.md media
git commit -m "TIME CASE 4.2: erken final erisimi"
git push
```
Güncelleme tamamlanınca mevcut yayındaki bağlantıyı yenile. Eski görselleri depoda tutmak yeni sitenin yükleme boyutunu artırmaz; çünkü yeni kod yalnızca media/ klasörünü kullanır.

## Oynanış
- Beş vaka, beş farklı görev ve 15 delil (önceki cevaplar değişmedi).
- Hızlı Final: en az 2 tamamlanmış vaka, 850 puan ve 3 farklı laboratuvar taraması. Ana menüde şartlar canlı gösterilir.
- Tam Final: beş vakayı tamamla; puan ve analiz eşiği yoktur. Hızlı final sonra kalan vakalar tekrar açılabilir ve tam final ayrı kazanılır.
- İki kısa, isteğe bağlı güven kararı ve bir beklenmedik mesaj. Puan veya kilitler etkilenmez, final tavsiyesi değişir.
- Ajan kartı, isteğe bağlı ses, desteklenen tarayıcılarda tam ekran, finalde PNG sertifikası.
- Yalnızca tarayıcıda çalışan localStorage kaydı; yeni sunucu gerekmez.
- Önceki kayıtları korur. Yeni olayları tekrar yaşamak için tamamlanan vakayı açabilir veya vakayı sıfırlayabilirsin. Baştan denemek için Oyunu Sıfırla düğmesini kullan.

## Klavye
M: ses aç/kapat. F: tam ekran (tarayıcı destekliyorsa). Kod yazarken ve diyalog açıldığında kısayollar devre dışı kalır.
