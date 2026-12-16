/* =========================================================
   TIME CASE — Zaman Dosyaları
   Ortak Oyun Motoru: Giriş, Kokpit, Antik Mısır ve Orta Çağ
   ========================================================= */

// localStorage üzerinde ilerlemeyi saklamak için kullanacağımız anahtar adı
const KAYIT_ANAHTARI = "timecase_oyun_ilerlemesi";
const TOPLAM_ANOMALI_SAYISI = 15;

// Oyundaki beş tarihsel dönemin bilgileri (PROJE.md planına göre)
const TARIHSEL_DONEMLER = [
    {
        id: "misir",
        yil: "MÖ 2500",
        ad: "Antik Mısır",
        aciklama: "Piramitlerin yükseldiği antik pazarda zamana aykırı üç nesne gizleniyor."
    },
    {
        id: "ortacag",
        yil: "1450",
        ad: "Orta Çağ",
        aciklama: "Taş sokaklı tarihi kasabada çağ dışı izler zaman çizelgesini zorluyor."
    },
    {
        id: "viktorya",
        yil: "1880",
        ad: "Viktorya Dönemi",
        aciklama: "Sisli Londra sokaklarında sanayi çağının gölgesine karışmış anomaliler var."
    },
    {
        id: "istanbul",
        yil: "1950",
        ad: "Eski İstanbul",
        aciklama: "Tramvayların çınladığı nostaljik caddelerde tarihe yabancı nesneler seni bekliyor."
    },
    {
        id: "milenyum",
        yil: "1995",
        ad: "Milenyum Öncesi",
        aciklama: "Kasetler ve tüplü bilgisayarlarla dolu odada geleceğin eşiğindeki hataları bul."
    }
];

// Oynanabilir tarihsel sahnelerin verileri (tek mekanizma tüm dönemleri çalıştırır)
const SAHNE_VERILERI = {
    misir: {
        baslik: "MÖ 2500 — Antik Mısır",
        gorev: "Antik pazarda bu çağa ait olmayan üç gizli nesneyi bul ve doğru zamana gönder.",
        arkaplan: "resimler/misir.jpg",
        arkaplanAlt: "MÖ 2500 Antik Mısır pazarı ve arka planda piramitler",
        yolculukYazisi: "MÖ 2500 — ANTİK MISIR'A ZAMAN YOLCULUĞU",
        tamamlandiBaslik: "Antik Mısır zaman çizelgesi onarıldı.",
        tamamlandiAciklama:
            "Üç tarihsel anomali doğru dönemlerine gönderildi. Kontrol kokpitindeki diğer dört dönemin kilidi açıldı.",
        anomaliler: {
            telefon: {
                kayitId: "misir_telefon",
                sinif: "nesne-telefon",
                ad: "Akıllı Telefon",
                gorsel: "resimler/telefon.png",
                soru: "Bu dokunmatik ekranlı modern akıllı telefonun yaygınlaşmaya başladığı dönem hangisidir?",
                secenekler: [
                    "1880'li yıllar (Viktorya Dönemi)",
                    "1950'li yıllar",
                    "21. yüzyıl başı (2007 sonrası)"
                ],
                dogruIndeks: 2,
                tarihselBilgi:
                    "İlk modern çoklu dokunmatik ekranlı akıllı telefonlar 2007 yılında piyasaya sürüldü ve 21. yüzyılın iletişim alışkanlıklarını değiştirdi."
            },
            bisiklet: {
                kayitId: "misir_bisiklet",
                sinif: "nesne-bisiklet",
                ad: "Klasik Güvenlik Bisikleti",
                gorsel: "resimler/bisiklet.png",
                soru: "Eşit tekerlekli ve zincir aktarmalı bu klasik güvenlik bisikleti modeli hangi dönemde ortaya çıkmıştır?",
                secenekler: [
                    "MÖ 5. yüzyıl (Antik Yunan)",
                    "1880'li yıllar (19. yüzyıl sonu)",
                    "1990'lı yıllar (Milenyum öncesi)"
                ],
                dogruIndeks: 1,
                tarihselBilgi:
                    "İki tekerleği eşit boyda ve zincir aktarmalı ilk başarılı güvenlik bisikleti modeli (Rover), 1885 yılında İngiltere'de geliştirildi."
            },
            kamera: {
                kayitId: "misir_kamera",
                sinif: "nesne-kamera",
                ad: "Güvenlik Kamerası (CCTV)",
                gorsel: "resimler/kamera.png",
                soru: "Duvara monte edilen bu kapalı devre (CCTV) güvenlik kamerası sistemleri tarihte hangi dönemde ortaya çıkıp gelişmiştir?",
                secenekler: [
                    "15. yüzyıl (Orta Çağ)",
                    "19. yüzyıl başı (1800'ler)",
                    "20. yüzyıl ortası ve sonrası (1940'lar - günümüz)"
                ],
                dogruIndeks: 2,
                tarihselBilgi:
                    "İlk kapalı devre televizyon (CCTV) sistemleri 1940'lı yıllarda teknik izleme amacıyla geliştirildi; güvenlik kameraları ise 20. yüzyılın ikinci yarısından itibaren yaygınlaştı."
            }
        }
    },
    ortacag: {
        baslik: "1450 — Orta Çağ",
        gorev: "Taş sokaklı tarihi kasabada bu çağa ait olmayan üç gizli nesneyi keşfet ve doğru zamana gönder.",
        arkaplan: "resimler/ortacag.jpg",
        arkaplanAlt: "1450 Orta Çağ taş sokaklı kasaba pazarı ve kale",
        yolculukYazisi: "1450 — ORTA ÇAĞ'A ZAMAN YOLCULUĞU",
        tamamlandiBaslik: "Orta Çağ zaman çizelgesi onarıldı.",
        tamamlandiAciklama:
            "1450 yılına ait üç tarihsel anomali doğru dönemlerine gönderildi. Kontrol kokpitine dönerek sıradaki dönemlere hazırlanabilirsin.",
        anomaliler: {
            otomobil: {
                kayitId: "ortacag_otomobil",
                sinif: "nesne-otomobil",
                ad: "Klasik Otomobil",
                gorsel: "resimler/otomobil.png",
                soru: "Krom tamponları ve yuvarlak hatlarıyla görseldeki bu klasik otomobil tasarımı hangi döneme aittir?",
                secenekler: [
                    "19. yüzyıl başı (1800'ler)",
                    "1950'li yıllar (20. yüzyıl ortası)",
                    "21. yüzyıl (2010 sonrası)"
                ],
                dogruIndeks: 1,
                tarihselBilgi:
                    "Görseldeki krom detaylı, yuvarlak çamurluklu gövde tasarımı 1940'ların sonu ile 1950'li yılların otomobillerine özgüdür. (İlk içten yanmalı motorlu otomobiller ise 1880'lerde ortaya çıkmıştı.)"
            },
            ampul: {
                kayitId: "ortacag_ampul",
                sinif: "nesne-ampul",
                ad: "Akkor Elektrikli Ampul",
                gorsel: "resimler/ampul.png",
                soru: "Elektrik şebekeleriyle birlikte akkor elektrikli ampullerin ev ve sokaklarda yaygınlaşmaya başladığı dönem hangisidir?",
                secenekler: [
                    "15. yüzyıl (Orta Çağ sonu)",
                    "19. yüzyıl sonu (1880'lerden itibaren)",
                    "1990'lı yıllar (Milenyum öncesi)"
                ],
                dogruIndeks: 1,
                tarihselBilgi:
                    "Pratik akkor elektrikli ampuller 1879-1880 sonrasında ticari olarak üretilip elektrik dağıtım ağlarının kurulmasıyla 19. yüzyıl sonundan itibaren yaygınlaştı."
            },
            televizyon: {
                kayitId: "ortacag_televizyon",
                sinif: "nesne-televizyon",
                ad: "Ahşap Kasalı Tüplü Televizyon",
                gorsel: "resimler/televizyon.png",
                soru: "Ahşap kasalı, çevirmeli kanal düğmeli ve çatal antenli bu tüplü televizyon modeli hangi döneme aittir?",
                secenekler: [
                    "18. yüzyıl (Sanayi Devrimi başı)",
                    "1960'lı yıllar (20. yüzyıl)",
                    "2010'lu yıllar (Akıllı ekran dönemi)"
                ],
                dogruIndeks: 1,
                tarihselBilgi:
                    "Ahşap görünümlü kabin, katot ışınlı tüp (CRT) ekran ve mekanik kanal seçiciler 1950'lerin sonu ile 1960'lı yılların ev tipi televizyonlarının tipik özellikleridir."
            }
        }
    },
    viktorya: {
        baslik: "1880 — Viktorya Dönemi",
        gorev: "Sisli Londra sokaklarında bu çağa ait olmayan üç nesneyi bul ve doğru zamana gönder.",
        arkaplan: "resimler/londra.jpg",
        arkaplanAlt: "1880 Londra sokakları",
        yolculukYazisi: "1880 — LONDRA'YA ZAMAN YOLCULUĞU",
        tamamlandiBaslik: "Viktorya Dönemi zaman çizelgesi onarıldı.",
        tamamlandiAciklama: "Üç anomali onarıldı. Kokpite dönerek diğer dönemleri keşfedebilirsin.",
        anomaliler: {
            drone: {
                kayitId: "viktorya_drone", sinif: "nesne-drone", ad: "Kameralı Drone",
                gorsel: "resimler/drone.png",
                soru: "Modern tüketici tipi kameralı drone'lar hangi dönemde yaygınlaştı?",
                secenekler: ["1880'ler", "1950'ler", "2010'lar"], dogruIndeks: 2,
                tarihselBilgi: "Kameralı tüketici drone'ları 2010'lu yıllarda yaygınlaştı."
            },
            laptop: {
                kayitId: "viktorya_laptop", sinif: "nesne-laptop", ad: "Dizüstü Bilgisayar",
                gorsel: "resimler/laptop.png",
                soru: "Dizüstü kişisel bilgisayarlar hangi dönemde yaygınlaşmaya başladı?",
                secenekler: ["19. yüzyıl", "1990'lar", "1450'ler"], dogruIndeks: 1,
                tarihselBilgi: "Taşınabilir kişisel bilgisayarlar 1980'lerde gelişti ve 1990'larda yaygınlaştı."
            },
            kasetcalar: {
                kayitId: "viktorya_kasetcalar", sinif: "nesne-kasetcalar", ad: "Taşınabilir Kasetçalar",
                gorsel: "resimler/kasetcalar.png",
                soru: "Kulaklıkla kullanılan taşınabilir kasetçalarlar hangi dönemde popüler oldu?",
                secenekler: ["1880'ler", "1920'ler", "1980'ler"], dogruIndeks: 2,
                tarihselBilgi: "1979'da piyasaya çıkan Walkman türü taşınabilir kasetçalarlar 1980'lerde popüler oldu."
            }
        }
    }
};

Object.assign(SAHNE_VERILERI, {
    "istanbul": {
        "baslik": "1950 — Eski İstanbul",
        "gorev": "Bu döneme ait olmayan üç nesneyi bul ve doğru zamana gönder.",
        "arkaplan": "resimler/istanbul.jpg",
        "arkaplanAlt": "1950 Beyoğlu",
        "yolculukYazisi": "1950 — ESKI İSTANBUL — ZAMAN YOLCULUĞU",
        "tamamlandiBaslik": "1950 — Eski İstanbul onarıldı.",
        "tamamlandiAciklama": "Üç anomali onarıldı. Kokpite dönerek yolculuğuna devam edebilirsin.",
        "anomaliler": {
            "tablet": {
                "kayitId": "istanbul_tablet",
                "sinif": "nesne-tablet",
                "ad": "Dokunmatik Tablet",
                "gorsel": "resimler/tablet.png",
                "soru": "Modern dokunmatik tabletler hangi dönemde yaygınlaştı?",
                "secenekler": [
                    "1950’ler",
                    "2010’lar",
                    "1880’ler"
                ],
                "dogruIndeks": 1,
                "tarihselBilgi": "Modern tüketici tabletleri 2010’lu yıllarda yaygınlaştı."
            },
            "scooter": {
                "kayitId": "istanbul_scooter",
                "sinif": "nesne-scooter",
                "ad": "Elektrikli Scooter",
                "gorsel": "resimler/scooter.png",
                "soru": "Paylaşımlı modern elektrikli scooterlar hangi dönemde yaygınlaştı?",
                "secenekler": [
                    "1990’lar",
                    "1950’ler",
                    "2010’ların sonu"
                ],
                "dogruIndeks": 2,
                "tarihselBilgi": "Paylaşımlı elektrikli scooterlar 2010’ların sonunda yaygınlaştı."
            },
            "kulaklik": {
                "kayitId": "istanbul_kulaklik",
                "sinif": "nesne-kulaklik",
                "ad": "Kablosuz Kulaklık",
                "gorsel": "resimler/kulaklik.png",
                "soru": "Tamamen kablosuz kulak içi kulaklıklar hangi dönemde yaygınlaştı?",
                "secenekler": [
                    "2010’ların sonu",
                    "1950’ler",
                    "1980’ler"
                ],
                "dogruIndeks": 0,
                "tarihselBilgi": "Tamamen kablosuz kulaklıklar 2010’ların ikinci yarısında yaygınlaştı."
            }
        }
    },
    "milenyum": {
        "baslik": "1995 — Milenyum Öncesi",
        "gorev": "Bu döneme ait olmayan üç nesneyi bul ve doğru zamana gönder.",
        "arkaplan": "resimler/milenyum.jpg",
        "arkaplanAlt": "1995 genç odası",
        "yolculukYazisi": "1995 — MILENYUM ÖNCESI — ZAMAN YOLCULUĞU",
        "tamamlandiBaslik": "1995 — Milenyum Öncesi onarıldı.",
        "tamamlandiAciklama": "Üç anomali onarıldı. Kokpite dönerek yolculuğuna devam edebilirsin.",
        "anomaliler": {
            "akillisaat": {
                "kayitId": "milenyum_akillisaat",
                "sinif": "nesne-akillisaat",
                "ad": "Modern Akıllı Saat",
                "gorsel": "resimler/akillisaat.png",
                "soru": "Dokunmatik ekranlı modern akıllı saatler hangi dönemde yaygınlaştı?",
                "secenekler": [
                    "1990’lar",
                    "2010’lar",
                    "1970’ler"
                ],
                "dogruIndeks": 1,
                "tarihselBilgi": "Modern akıllı saatler 2010’lu yıllarda yaygınlaştı."
            },
            "robot": {
                "kayitId": "milenyum_robot",
                "sinif": "nesne-robot",
                "ad": "Robot Süpürge",
                "gorsel": "resimler/robot.png",
                "soru": "Ev tipi robot süpürgeler hangi dönemde ticari olarak yaygınlaşmaya başladı?",
                "secenekler": [
                    "1950’ler",
                    "1990 öncesi",
                    "2000’ler"
                ],
                "dogruIndeks": 2,
                "tarihselBilgi": "Ev tipi robot süpürgeler 2000’li yıllarda tüketici pazarında yaygınlaşmaya başladı."
            },
            "akillihoparlor": {
                "kayitId": "milenyum_akillihoparlor",
                "sinif": "nesne-akillihoparlor",
                "ad": "Akıllı Hoparlör",
                "gorsel": "resimler/akillihoparlor.png",
                "soru": "Sesli asistanlı akıllı hoparlörler hangi dönemde yaygınlaştı?",
                "secenekler": [
                    "2010’lar",
                    "1980’ler",
                    "1995"
                ],
                "dogruIndeks": 0,
                "tarihselBilgi": "Sesli asistanlı akıllı hoparlörler 2010’lu yıllarda tüketici pazarına girdi."
            }
        }
    }
});

// Aktif sahne ve onarım paneli durum değişkenleri
let aktifSahneDonemi = "misir";
let aktifOnarimNesnesi = null;
let cevapOnaylandiMi = false;
let gecisDevamEdiyorMu = false;

// Sayfadaki tüm HTML elemanları yüklendikten sonra kodları çalıştırıyoruz
document.addEventListener("DOMContentLoaded", function () {
    // 1. Aşama elemanları (Giriş ekranı)
    const girisEkrani = document.getElementById("giris-ekrani");
    const tozKatmani = document.getElementById("toz-katmani");
    const calistirButonu = document.getElementById("calistir-butonu");
    const butonYazi = calistirButonu.querySelector(".buton-yazi");
    const durumMesaji = document.getElementById("durum-mesaji");

    // 2. Aşama elemanları (Kontrol kokpiti ve geçiş)
    const gecisPerdesi = document.getElementById("gecis-perdesi");
    const kontrolKokpiti = document.getElementById("kontrol-kokpiti");
    const laboratuvaraDonButonu = document.getElementById("laboratuvara-don-butonu");
    const yolculuguBaslatButonu = document.getElementById("yolculugu-baslat-butonu");

    // 3. Aşama elemanları (Ortak tarihsel sahne ve Zamanı Onar paneli)
    const zamanYolculuguPerdesi = document.getElementById("zaman-yolculugu-perdesi");
    const tarihselSahne = document.getElementById("tarihsel-sahne");
    const sahnedenKokpiteButonu = document.getElementById("sahneden-kokpite-butonu");
    const tamamlandiKokpitButonu = document.getElementById("tamamlandi-kokpit-butonu");
    const onarimKapatButonu = document.getElementById("onarim-kapat-butonu");
    const onarimDevamButonu = document.getElementById("onarim-devam-butonu");

    document.getElementById("final-ac").addEventListener("click", finaliGoster);
    document.getElementById("final-tekrar").addEventListener("click", oyunuSifirla);
    document.getElementById("oyun-sifirla").addEventListener("click", oyunuSifirla);
    document.getElementById("donem-sifirla").addEventListener("click", donemiSifirla);
    document.getElementById("donem-tekrar").addEventListener("click", donemiSifirla);
    document.getElementById("final-kokpit").addEventListener("click", function () {
        document.getElementById("final-ekrani").hidden = true;
        kontrolKokpiti.hidden = false;
        kontrolKokpiti.classList.remove("ekran-gizli");
        kokpitArayuzunuGuncelle(ilerlemeyiYukle());
    });
    // Laboratuvar havasında süzülen toz parçacıklarını oluştur
    tozParcaciklariniOlustur(tozKatmani, 36);

    // İlk açılışta localStorage kaydını ve kokpit göstergelerini hazırla
    kokpitArayuzunuGuncelle(ilerlemeyiYukle());

    // 1. Aşama -> 2. Aşama: "Zaman Makinesini Çalıştır"
    calistirButonu.addEventListener("click", function () {
        const ad = document.getElementById("ajan-ad");
        if (!ad.value.trim()) { ad.reportValidity(); return; }
        const kayit = ilerlemeyiYukle(); kayit.ajan = ad.value.trim(); ilerlemeyiKaydet(kayit);
        kokpiteGecisYap(
            girisEkrani,
            kontrolKokpiti,
            gecisPerdesi,
            calistirButonu,
            butonYazi,
            durumMesaji
        );
    });

    // 2. Aşama -> 1. Aşama: "Laboratuvara Dön"
    laboratuvaraDonButonu.addEventListener("click", function () {
        laboratuvaraDon(
            girisEkrani,
            kontrolKokpiti,
            gecisPerdesi,
            calistirButonu,
            butonYazi,
            durumMesaji
        );
    });

    // 2. Aşama -> 3. Aşama: "Yolculuğu Başlat"
    yolculuguBaslatButonu.addEventListener("click", function () {
        brifingAc(ilerlemeyiYukle(), () => yolculuguBaslat(
            kontrolKokpiti,
            tarihselSahne,
            zamanYolculuguPerdesi,
            yolculuguBaslatButonu,
            ilerlemeyiYukle()
        ));
    });

    // 3. Aşama -> 2. Aşama: Sahneden kokpite geri dönüş butonları
    sahnedenKokpiteButonu.addEventListener("click", function () {
        sahnedenKokpiteDon(tarihselSahne, kontrolKokpiti, gecisPerdesi);
    });

    tamamlandiKokpitButonu.addEventListener("click", function () {
        sahnedenKokpiteDon(tarihselSahne, kontrolKokpiti, gecisPerdesi);
    });

    // Zamanı Onar paneli kapatma ve devam etme butonları
    onarimKapatButonu.addEventListener("click", function () {
        onarimPaneliniKapatVeGerekirseKaldir();
    });

    onarimDevamButonu.addEventListener("click", function () {
        onarimPaneliniKapatVeGerekirseKaldir();
    });

    // Escape tuşuyla açık onarım panelini kapatabilme
    document.addEventListener("keydown", function (olay) {
        const panel = document.getElementById("onarim-paneli");
        if (olay.key === "Escape" && !panel.hidden) {
            onarimPaneliniKapatVeGerekirseKaldir();
        }
    });
});

/* =========================================================
   TOZ PARÇACIKLARI VE EKRAN GEÇİŞLERİ
   ========================================================= */

/**
 * Verilen kapsayıcı içinde rastgele konum ve boyutta toz taneleri oluşturur.
 */
function tozParcaciklariniOlustur(katman, adet) {
    for (let i = 0; i < adet; i++) {
        const parcacik = document.createElement("div");
        parcacik.className = "toz-parcacigi";

        const boyut = Math.random() * 3 + 2;
        parcacik.style.width = boyut + "px";
        parcacik.style.height = boyut + "px";

        parcacik.style.left = Math.random() * 100 + "%";
        parcacik.style.top = Math.random() * 100 + "%";

        const sure = Math.random() * 10 + 8;
        const gecikme = Math.random() * 8;
        parcacik.style.animationDuration = sure + "s";
        parcacik.style.animationDelay = gecikme + "s";

        katman.appendChild(parcacik);
    }
}

/**
 * Laboratuvar giriş ekranından kontrol kokpitine sinematik geçiş yapar.
 */
function kokpiteGecisYap(
    girisEkrani,
    kontrolKokpiti,
    gecisPerdesi,
    buton,
    butonYazi,
    durumMesaji
) {
    if (gecisDevamEdiyorMu) {
        return;
    }
    gecisDevamEdiyorMu = true;
    buton.disabled = true;
    girisEkrani.classList.add("makine-calisiyor");
    butonYazi.textContent = "Mekanizma Uyanıyor...";
    durumMesaji.textContent = "Krono-mekanik çekirdek ateşleniyor...";
    durumMesaji.classList.add("gorunur");

    setTimeout(function () {
        gecisPerdesi.classList.add("aktif");
    }, 550);

    setTimeout(function () {
        girisEkrani.classList.add("ekran-gizli");
        girisEkrani.hidden = true;

        kokpitArayuzunuGuncelle(ilerlemeyiYukle());
        kokpitMesajiTemizle();

        kontrolKokpiti.hidden = false;
        kontrolKokpiti.classList.remove("ekran-gizli");
        kontrolKokpiti.classList.add("kokpit-aciliyor");

        gecisPerdesi.classList.remove("aktif");
        gecisDevamEdiyorMu = false;
        window.scrollTo(0, 0);
    }, 1250);
}

/**
 * Kontrol kokpitinden laboratuvar giriş ekranına yumuşak bir geçişle döner.
 */
function laboratuvaraDon(
    girisEkrani,
    kontrolKokpiti,
    gecisPerdesi,
    buton,
    butonYazi,
    durumMesaji
) {
    if (gecisDevamEdiyorMu) {
        return;
    }
    gecisDevamEdiyorMu = true;
    gecisPerdesi.classList.add("aktif");

    setTimeout(function () {
        kontrolKokpiti.classList.add("ekran-gizli");
        kontrolKokpiti.classList.remove("kokpit-aciliyor", "gecit-parliyor");
        kontrolKokpiti.hidden = true;

        // Laboratuvar ekranını ilk açılış durumuna sıfırlıyoruz
        girisEkrani.classList.remove("ekran-gizli", "makine-calisiyor");
        girisEkrani.hidden = false;
        buton.disabled = false;
        butonYazi.textContent = "Zaman Makinesini Çalıştır";
        durumMesaji.textContent = "";
        durumMesaji.classList.remove("gorunur");

        gecisPerdesi.classList.remove("aktif");
        gecisDevamEdiyorMu = false;
        window.scrollTo(0, 0);
    }, 650);
}

/**
 * Tarihsel sahneden kontrol kokpitine döner ve güncel ilerlemeyi kokpitte gösterir.
 */
function sahnedenKokpiteDon(tarihselSahne, kontrolKokpiti, gecisPerdesi) {
    if (oyunBittiMi(ilerlemeyiYukle())) { finaliGoster(); return; }
    if (gecisDevamEdiyorMu) {
        return;
    }
    gecisDevamEdiyorMu = true;
    gecisPerdesi.classList.add("aktif");

    setTimeout(function () {
        tarihselSahne.classList.add("ekran-gizli");
        tarihselSahne.hidden = true;

        // Kokpit göstergelerini ve tamamlanan dönem rozetlerini yenile
        kokpitArayuzunuGuncelle(ilerlemeyiYukle());
        kokpitMesajiTemizle();

        kontrolKokpiti.hidden = false;
        kontrolKokpiti.classList.remove("ekran-gizli", "gecit-parliyor");
        kontrolKokpiti.classList.add("kokpit-aciliyor");

        gecisPerdesi.classList.remove("aktif");
        gecisDevamEdiyorMu = false;
        window.scrollTo(0, 0);
    }, 600);
}

/* =========================================================
   localStorage İLERLEME ALTYAPISI
   ========================================================= */

/**
 * Oyun ilk kez açıldığında kullanılacak başlangıç ilerleme verisini döndürür.
 */
function varsayilanIlerlemeyiOlustur() {
    return {
        acikDonemler: ["misir"], // Başlangıçta yalnızca Antik Mısır açıktır
        tamamlananDonemler: [],
        duzeltilenAnomaliler: [], // Toplam 15 anomaliden düzeltilenlerin benzersiz kimlikleri
        seciliDonem: "misir", ajan: "", istatistik: {}
    };
}

/**
 * Kayıtlı ilerlemeyi tarayıcının localStorage alanından okur.
 */
function ilerlemeyiYukle() {
    const varsayilan = varsayilanIlerlemeyiOlustur();

    try {
        const kayit = localStorage.getItem(KAYIT_ANAHTARI);
        if (!kayit) {
            ilerlemeyiKaydet(varsayilan);
            return varsayilan;
        }

        const cozulmusVeri = JSON.parse(kayit);
        const acikDonemler = Array.isArray(cozulmusVeri.acikDonemler) && cozulmusVeri.acikDonemler.length > 0
            ? cozulmusVeri.acikDonemler
            : varsayilan.acikDonemler;

        const seciliDonem = typeof cozulmusVeri.seciliDonem === "string" && acikDonemler.includes(cozulmusVeri.seciliDonem)
            ? cozulmusVeri.seciliDonem
            : acikDonemler[0];

        return {
            acikDonemler: acikDonemler,
            tamamlananDonemler: Array.isArray(cozulmusVeri.tamamlananDonemler)
                ? cozulmusVeri.tamamlananDonemler
                : [],
            duzeltilenAnomaliler: Array.isArray(cozulmusVeri.duzeltilenAnomaliler)
                ? cozulmusVeri.duzeltilenAnomaliler
                : [],
            seciliDonem: seciliDonem, ajan: cozulmusVeri.ajan || "", istatistik: cozulmusVeri.istatistik || {}, son: cozulmusVeri.son || ""
        };
    } catch (hata) {
        return varsayilan;
    }
}

/**
 * Güncel ilerleme bilgisini localStorage içine kaydeder.
 */
function ilerlemeyiKaydet(ilerleme) {
    try {
        localStorage.setItem(KAYIT_ANAHTARI, JSON.stringify(ilerleme));
    } catch (hata) {
        // Gizli sekme veya depolama kısıtı durumunda sessizce devam et
    }
}

/* =========================================================
   KOKPİT ARAYÜZÜ, GÖSTERGELER VE DÖNEM SEÇİMİ
   ========================================================= */

/**
 * Kokpitteki göstergeleri, tarih ekranını ve dönem düğmelerini günceller.
 */
function kokpitArayuzunuGuncelle(oyunIlerlemesi) {
    timelineGuncelle(oyunIlerlemesi);
    hudGuncelle();
    gostergePaneliniGuncelle(oyunIlerlemesi);
    tarihEkraniniGuncelle(oyunIlerlemesi.seciliDonem);
    donemDugmeleriniOlustur(oyunIlerlemesi);
    document.getElementById("final-ac").hidden = !oyunBittiMi(oyunIlerlemesi);
}

/**
 * Zaman çizelgesi bütünlüğü (%0-%100), analog ibre açısı ve anomali sayacını (0/15) günceller.
 */
function gostergePaneliniGuncelle(oyunIlerlemesi) {
    const duzeltilenSayi = oyunIlerlemesi.duzeltilenAnomaliler.length;
    const butunlukYuzdesi = Math.round((duzeltilenSayi / TOPLAM_ANOMALI_SAYISI) * 100);

    const butunlukYazi = document.getElementById("butunluk-yuzde");
    const anomaliYazi = document.getElementById("anomali-sayisi");
    const gostergeIbresi = document.getElementById("gosterge-ibresi");

    butunlukYazi.textContent = "%" + butunlukYuzdesi;
    anomaliYazi.textContent = duzeltilenSayi + " / " + TOPLAM_ANOMALI_SAYISI;

    // İbre -120 dereceden (%0) +120 dereceye (%100) kadar döner
    const ibreAcisi = -120 + (butunlukYuzdesi * 2.4);
    gostergeIbresi.style.transform = "translateX(-50%) rotate(" + ibreAcisi + "deg)";
}

/**
 * Mekanik tarih ekranında seçili dönemin yılını, adını ve açıklamasını gösterir.
 */
function tarihEkraniniGuncelle(donemId) {
    const secili = TARIHSEL_DONEMLER.find(function (donem) {
        return donem.id === donemId;
    }) || TARIHSEL_DONEMLER[0];

    document.getElementById("secili-yil").textContent = secili.yil;
    document.getElementById("secili-donem-adi").textContent = secili.ad;
    document.getElementById("donem-aciklamasi").textContent = secili.aciklama;
}

/**
 * Beş tarihsel dönem düğmesini oluşturur; açık, kilitli ve onarılmış durumlarını gösterir.
 */
function donemDugmeleriniOlustur(oyunIlerlemesi) {
    const panel = document.getElementById("donem-secici-paneli");
    panel.innerHTML = "";

    for (let i = 0; i < TARIHSEL_DONEMLER.length; i++) {
        const donem = TARIHSEL_DONEMLER[i];
        const acikMi = oyunIlerlemesi.acikDonemler.includes(donem.id);
        const seciliMi = oyunIlerlemesi.seciliDonem === donem.id;
        const tamamlandiMi = oyunIlerlemesi.tamamlananDonemler.includes(donem.id);

        const dugme = document.createElement("button");
        dugme.type = "button";
        dugme.className = "donem-dugmesi";

        if (seciliMi && acikMi) {
            dugme.classList.add("secili");
        }

        if (tamamlandiMi) {
            dugme.classList.add("tamamlandi");
        }

        if (!acikMi) {
            dugme.classList.add("kilitli");
            dugme.setAttribute("aria-disabled", "true");
            dugme.setAttribute("data-kilit-mesaji", "Önce Antik Mısır görevini tamamla");
            dugme.setAttribute("title", "Önce Antik Mısır görevini tamamla");
        }

        const ustBilgi = document.createElement("span");
        ustBilgi.className = "donem-ust-bilgi";

        const yilEtiketi = document.createElement("span");
        yilEtiketi.className = "donem-yil";
        yilEtiketi.textContent = donem.yil;
        ustBilgi.appendChild(yilEtiketi);

        if (acikMi) {
            const isik = document.createElement("span");
            isik.className = "dugme-isik";
            ustBilgi.appendChild(isik);
        } else {
            const kilit = document.createElement("span");
            kilit.className = "kilit-ikonu";
            kilit.textContent = "🔒";
            ustBilgi.appendChild(kilit);
        }

        const adEtiketi = document.createElement("span");
        adEtiketi.className = "donem-ad";
        adEtiketi.textContent = donem.ad;

        dugme.appendChild(ustBilgi);
        dugme.appendChild(adEtiketi);

        // Tamamlanan dönem kokpitte "Onarıldı" olarak işaretlenir
        if (tamamlandiMi) {
            const onarildiEtiketi = document.createElement("span");
            onarildiEtiketi.className = "donem-onarildi-etiket";
            onarildiEtiketi.textContent = "✓ Dosya kapalı";
            dugme.appendChild(onarildiEtiketi);
        }

        dugme.addEventListener("click", function () {
            if (!acikMi) {
                kilitUyarisiGoster(dugme);
                return;
            }

            oyunIlerlemesi.seciliDonem = donem.id;
            ilerlemeyiKaydet(oyunIlerlemesi);
            kokpitArayuzunuGuncelle(oyunIlerlemesi);
            kokpitMesajiTemizle();
        });

        panel.appendChild(dugme);
    }
}

/**
 * Kilitli bir döneme tıklandığında hafif titreme ve uyarı mesajı gösterir.
 */
function kilitUyarisiGoster(dugme) {
    dugme.classList.remove("titredi");
    void dugme.offsetWidth;
    dugme.classList.add("titredi");

    kokpitMesajiGoster("Önce Antik Mısır görevini tamamla");
}

/**
 * "Yolculuğu Başlat" butonuna basıldığında seçili dönemin sahnesini açar.
 * Şimdilik Antik Mısır ve Orta Çağ sahneleri oynanabilir durumdadır.
 */
function yolculuguBaslat(kontrolKokpiti, tarihselSahne, zamanYolculuguPerdesi, buton, oyunIlerlemesi) {
    if (gecisDevamEdiyorMu) {
        return;
    }

    const secili = TARIHSEL_DONEMLER.find(function (donem) {
        return donem.id === oyunIlerlemesi.seciliDonem;
    }) || TARIHSEL_DONEMLER[0];

    const butonYazi = buton.querySelector(".buton-yazi");
    kontrolKokpiti.classList.add("gecit-parliyor");

    // Seçilen dönem oynanabilir sahneler arasındaysa (misir veya ortacag) sahneyi aç
    const sahneVerisi = SAHNE_VERILERI[secili.id];
    if (sahneVerisi) {
        gecisDevamEdiyorMu = true;
        buton.disabled = true;
        if (butonYazi) {
            butonYazi.textContent = "Geçit Açılıyor...";
        }

        const yolculukYazisi = document.getElementById("yolculuk-yazisi");
        yolculukYazisi.textContent = sahneVerisi.yolculukYazisi;
        document.getElementById("portal-koordinat").textContent = "HEDEF: " + secili.yil + " / " + secili.ad;

        setTimeout(function () {
            zamanYolculuguPerdesi.classList.add("aktif");
        }, 60);

        setTimeout(function () {
            kontrolKokpiti.classList.add("ekran-gizli");
            kontrolKokpiti.classList.remove("gecit-parliyor");
            kontrolKokpiti.hidden = true;

            sahneyiHazirla(secili.id);

            tarihselSahne.hidden = false;
            tarihselSahne.classList.remove("ekran-gizli");

            zamanYolculuguPerdesi.classList.remove("aktif");
            buton.disabled = false;
            if (butonYazi) {
                butonYazi.textContent = "Yolculuğu Başlat";
            }
            gecisDevamEdiyorMu = false;
            window.scrollTo(0, 0);
        }, 2100);
        return;
    }

    // Henüz eklenmemiş diğer üç dönem için bilgilendirme mesajı göster
    kokpitMesajiGoster(
        secili.yil + " — " + secili.ad + " sahnesi sonraki geliştirme adımında eklenecek."
    );
    setTimeout(function () {
        kontrolKokpiti.classList.remove("gecit-parliyor");
    }, 1400);
}

/**
 * Kokpit altındaki durum mesajını gösterir veya temizler.
 */
function kokpitMesajiGoster(metin) {
    const mesajKutusu = document.getElementById("kokpit-durum-mesaji");
    mesajKutusu.textContent = metin;
    mesajKutusu.classList.add("gorunur");
}

function kokpitMesajiTemizle() {
    const mesajKutusu = document.getElementById("kokpit-durum-mesaji");
    mesajKutusu.textContent = "";
    mesajKutusu.classList.remove("gorunur");
}

/* =========================================================
   3. AŞAMA: ORTAK TARİHSEL SAHNE VE ZAMANI ONAR ETKİLEŞİMİ
   ========================================================= */

/**
 * Verilen döneme (misir veya ortacag) göre sahne başlığını, görselini,
 * gizli nesneleri ve bölüm tamamlama durumunu hazırlar.
 */
function sahneyiHazirla(donemId) {
    const sahne = SAHNE_VERILERI[donemId];
    if (!sahne) {
        return;
    }

    aktifSahneDonemi = donemId;
    const ilerleme = ilerlemeyiYukle();

    // Başlık, görev metni ve arka plan görselini seçilen döneme göre güncelle
    document.getElementById("sahne-baslik").textContent = sahne.baslik;
    document.getElementById("sahne-gorev").textContent = sahne.gorev;

    const arkaplanImg = document.getElementById("sahne-arkaplan-gorsel");
    arkaplanImg.src = sahne.arkaplan;
    arkaplanImg.alt = sahne.arkaplanAlt;

    // Bölüm tamamlama panelinin metinlerini güncelle
    document.getElementById("tamamlandi-baslik").textContent = sahne.tamamlandiBaslik;
    document.getElementById("tamamlandi-aciklama").textContent = sahne.tamamlandiAciklama;

    // Bu döneme ait üç gizli nesneyi sahneye yerleştir
    const nesneKapsayici = document.getElementById("sahne-nesneler");
    nesneKapsayici.innerHTML = "";

    const anahtarlar = Object.keys(sahne.anomaliler);
    for (let i = 0; i < anahtarlar.length; i++) {
        const anahtar = anahtarlar[i];
        const nesne = sahne.anomaliler[anahtar];

        const dugme = document.createElement("button");
        dugme.type = "button";
        dugme.id = "nesne-" + anahtar;
        dugme.className = "anomali-nesne " + nesne.sinif;
        dugme.setAttribute("data-nesne-id", anahtar);
        dugme.setAttribute("aria-label", "Şüpheli nesne: " + nesne.ad);

        if (ilerleme.duzeltilenAnomaliler.includes(nesne.kayitId)) {
            dugme.classList.add("duzeltildi");
        }

        const gorsel = document.createElement("img");
        gorsel.src = nesne.gorsel;
        gorsel.alt = nesne.ad;
        gorsel.className = "nesne-gorsel";

        const isikEfekti = document.createElement("span");
        isikEfekti.className = "nesne-isik-efekti";
        isikEfekti.setAttribute("aria-hidden", "true");

        dugme.appendChild(gorsel);
        dugme.appendChild(isikEfekti);

        dugme.addEventListener("click", function () {
            nesneTiklandi(anahtar);
        });

        nesneKapsayici.appendChild(dugme);
    }

    bolumSayaciniGuncelle(donemId, ilerleme);
    hudGuncelle();

    // Bölüm daha önce tamamlandıysa tamamlama mesajını göster
    const tamamlandiPaneli = document.getElementById("bolum-tamamlandi-paneli");
    if (bolumTamamlandiMi(donemId, ilerleme)) {
        tamamlandiPaneli.hidden = false;
        tamamlandiPaneli.classList.remove("ekran-gizli");
    } else {
        tamamlandiPaneli.classList.add("ekran-gizli");
        tamamlandiPaneli.hidden = true;
    }
}

/**
 * Seçili bölümdeki düzeltilen anomali sayacını (0 / 3 -> 3 / 3) günceller.
 */
function bolumSayaciniGuncelle(donemId, ilerleme) {
    const sahne = SAHNE_VERILERI[donemId];
    const toplam = Object.keys(sahne.anomaliler).length;
    const duzeltilen = bolumDuzeltilenSayisiniBul(donemId, ilerleme);

    document.getElementById("bolum-anomali-sayaci").textContent = duzeltilen + " / " + toplam;
}

/**
 * Verilen dönem için kaç anomalinin onarıldığını sayar.
 */
function bolumDuzeltilenSayisiniBul(donemId, ilerleme) {
    const sahne = SAHNE_VERILERI[donemId];
    if (!sahne) {
        return 0;
    }

    let sayi = 0;
    const anahtarlar = Object.keys(sahne.anomaliler);
    for (let i = 0; i < anahtarlar.length; i++) {
        const kayitId = sahne.anomaliler[anahtarlar[i]].kayitId;
        if (ilerleme.duzeltilenAnomaliler.includes(kayitId)) {
            sayi++;
        }
    }

    return sayi;
}

function bolumTamamlandiMi(donemId, ilerleme) {
    const sahne = SAHNE_VERILERI[donemId];
    if (!sahne) {
        return false;
    }
    const toplam = Object.keys(sahne.anomaliler).length;
    return bolumDuzeltilenSayisiniBul(donemId, ilerleme) >= toplam;
}

/**
 * Sahnedeki bir nesneye tıklandığında daha önce düzeltilmemişse onarım panelini açar.
 */
function nesneTiklandi(nesneAnahtari) {
    const sahne = SAHNE_VERILERI[aktifSahneDonemi];
    if (!sahne) {
        return;
    }

    const nesne = sahne.anomaliler[nesneAnahtari];
    if (!nesne) {
        return;
    }

    // Aynı nesne birden fazla kez puan/ilerleme kazandırmasın
    const ilerleme = ilerlemeyiYukle();
    if (ilerleme.duzeltilenAnomaliler.includes(nesne.kayitId)) {
        return;
    }

    const stat = istat(ilerleme, aktifSahneDonemi);
    if (!stat.bulunan.includes(nesne.kayitId)) { stat.bulunan.push(nesne.kayitId); ilerlemeyiKaydet(ilerleme); }
    hudGuncelle();
    onarimPaneliniAc(nesneAnahtari, nesne);
}

/**
 * Retro-steampunk "Zamanı Onar" panelini seçilen nesnenin soru ve görseliyle açar.
 */
function onarimPaneliniAc(nesneAnahtari, nesne) {
    aktifOnarimNesnesi = nesneAnahtari;
    cevapOnaylandiMi = false;

    const panel = document.getElementById("onarim-paneli");
    const kutu = document.getElementById("onarim-kutu");
    const gorsel = document.getElementById("onarim-gorsel");
    const ad = document.getElementById("onarim-nesne-adi");
    const soru = document.getElementById("onarim-soru");
    const seceneklerAlani = document.getElementById("onarim-secenekler");
    const geriBildirim = document.getElementById("onarim-geri-bildirim");
    const devamAlani = document.getElementById("onarim-devam-alani");

    kutu.classList.remove("hatali-isik", "dogru-isik");
    geriBildirim.textContent = "";
    geriBildirim.className = "onarim-geri-bildirim";
    devamAlani.classList.add("ekran-gizli");
    devamAlani.hidden = true;

    gorsel.src = nesne.gorsel;
    gorsel.alt = nesne.ad;
    ad.textContent = nesne.ad;
    soru.textContent = nesne.soru;

    seceneklerAlani.innerHTML = "";
    for (let i = 0; i < nesne.secenekler.length; i++) {
        const secenekButonu = document.createElement("button");
        secenekButonu.type = "button";
        secenekButonu.className = "onarim-secenek";
        secenekButonu.textContent = nesne.secenekler[i];

        secenekButonu.addEventListener("click", function () {
            cevabiKontrolEt(i, secenekButonu, nesne);
        });

        seceneklerAlani.appendChild(secenekButonu);
    }

    panel.hidden = false;
    panel.classList.remove("ekran-gizli");
}

/**
 * Kullanıcının seçtiği cevabı kontrol eder:
 * Doğruysa ilerlemeyi kaydeder ve bilgi gösterir; yanlışsa kırmızı ışıkla tekrar denettirir.
 */
function cevabiKontrolEt(secilenIndeks, tiklananButon, nesne) {
    if (cevapOnaylandiMi) {
        return;
    }

    const kutu = document.getElementById("onarim-kutu");
    const geriBildirim = document.getElementById("onarim-geri-bildirim");
    const devamAlani = document.getElementById("onarim-devam-alani");
    const tumSecenekler = document.querySelectorAll("#onarim-secenekler .onarim-secenek");

    // Yanlış cevap: Kırmızı ışık efekti ve tekrar deneme mesajı
    if (secilenIndeks !== nesne.dogruIndeks) {
        const kayit = ilerlemeyiYukle(); istat(kayit, aktifSahneDonemi).yanlis++; ilerlemeyiKaydet(kayit); hudGuncelle();
        tiklananButon.disabled = true;
        tiklananButon.classList.add("yanlis");
        kutu.classList.remove("hatali-isik");
        void kutu.offsetWidth;
        kutu.classList.add("hatali-isik");

        geriBildirim.textContent = "Zaman koordinatı hatalı. Tekrar dene.";
        geriBildirim.className = "onarim-geri-bildirim hata";
        return;
    }

    // Doğru cevap: Seçenekleri kilitle, tarihsel bilgiyi göster ve ilerlemeyi kaydet
    cevapOnaylandiMi = true;
    for (let i = 0; i < tumSecenekler.length; i++) {
        tumSecenekler[i].disabled = true;
    }

    tiklananButon.classList.add("dogru");
    kutu.classList.remove("hatali-isik");
    kutu.classList.add("dogru-isik");

    geriBildirim.textContent = "Doğru zaman koordinatı onaylandı! " + nesne.tarihselBilgi;
    geriBildirim.className = "onarim-geri-bildirim basari";

    // İlerlemeyi localStorage'a kaydediyoruz (aynı nesne ikinci kez eklenmez)
    const ilerleme = ilerlemeyiYukle();
    if (!ilerleme.duzeltilenAnomaliler.includes(nesne.kayitId)) {
        ilerleme.duzeltilenAnomaliler.push(nesne.kayitId);
    }

    // Aktif bölümdeki üç nesne de onarıldıysa bölümü tamamlandı olarak işaretle
    if (bolumTamamlandiMi(aktifSahneDonemi, ilerleme)) {
        if (!ilerleme.tamamlananDonemler.includes(aktifSahneDonemi)) {
            ilerleme.tamamlananDonemler.push(aktifSahneDonemi);
        }

        // Kural: Antik Mısır tamamlandığında diğer dört dönemin kilidi açılır
        if (aktifSahneDonemi === "misir") {
            ilerleme.acikDonemler = ["misir", "ortacag", "viktorya", "istanbul", "milenyum"];
        }
    }

    ilerlemeyiKaydet(ilerleme);
    hudGuncelle();
    bolumSayaciniGuncelle(aktifSahneDonemi, ilerleme);
    kokpitArayuzunuGuncelle(ilerleme);

    // Kullanıcının bilgiyi okuyup nesneyi sahneden uğurlayacağı devam butonunu göster
    devamAlani.hidden = false;
    devamAlani.classList.remove("ekran-gizli");
}

/**
 * Zamanı Onar panelini kapatır; doğru cevap verildiyse nesneyi kehribar ışığıyla sahneden siler.
 */
function onarimPaneliniKapatVeGerekirseKaldir() {
    const panel = document.getElementById("onarim-paneli");
    panel.classList.add("ekran-gizli");
    panel.hidden = true;

    if (!cevapOnaylandiMi || !aktifOnarimNesnesi) {
        aktifOnarimNesnesi = null;
        return;
    }

    const kaldirilacakAnahtar = aktifOnarimNesnesi;
    aktifOnarimNesnesi = null;
    cevapOnaylandiMi = false;

    const nesneElemani = document.getElementById("nesne-" + kaldirilacakAnahtar);
    nesneElemani.classList.add("kayboluyor");

    // Kehribar kaybolma animasyonu bitince nesneyi tamamen gizle
    setTimeout(function () {
        if (!nesneElemani.isConnected || document.getElementById("tarihsel-sahne").hidden) return;
        nesneElemani.classList.add("duzeltildi");
        nesneElemani.classList.remove("kayboluyor");

        // Aktif bölümdeki üç nesne de düzeltildiyse bölüm tamamlama mesajını aç
        const guncelIlerleme = ilerlemeyiYukle();
        if (bolumTamamlandiMi(aktifSahneDonemi, guncelIlerleme)) {
            const tamamlandiPaneli = document.getElementById("bolum-tamamlandi-paneli");
            tamamlandiPaneli.hidden = false;
            tamamlandiPaneli.classList.remove("ekran-gizli");
        }
    }, 1050);
}

function oyunBittiMi(ilerleme) {
    return TARIHSEL_DONEMLER.every(donem => bolumTamamlandiMi(donem.id, ilerleme));
}
function finaliGoster() {
    if (!oyunBittiMi(ilerlemeyiYukle())) return;
    for (const id of ["giris-ekrani", "kontrol-kokpiti", "tarihsel-sahne"]) {
        const ekran = document.getElementById(id);
        ekran.hidden = true;
        ekran.classList.add("ekran-gizli");
    }
    document.getElementById("final-ekrani").hidden = false;
    raporGuncelle();
    sonGuncelle();
    window.scrollTo(0, 0);
}

function donemIlerlemesiniSifirla(ilerleme, donemId) {
    const kimlikler = new Set(Object.values(SAHNE_VERILERI[donemId].anomaliler).map(n => n.kayitId));
    ilerleme.duzeltilenAnomaliler = ilerleme.duzeltilenAnomaliler.filter(id => !kimlikler.has(id));
    ilerleme.tamamlananDonemler = ilerleme.tamamlananDonemler.filter(id => id !== donemId);
    delete ilerleme.istatistik[donemId];
    ilerleme.son = "";
    return ilerleme;
}
function donemiSifirla() {
    if (gecisDevamEdiyorMu || !confirm("Bu dönemin ilerlemesi silinsin mi? Diğer dönemler korunacak.")) return;
    const ilerleme = donemIlerlemesiniSifirla(ilerlemeyiYukle(), aktifSahneDonemi);
    ilerlemeyiKaydet(ilerleme);
    aktifOnarimNesnesi = null;
    cevapOnaylandiMi = false;
    const panel = document.getElementById("onarim-paneli");
    panel.hidden = true;
    panel.classList.add("ekran-gizli");
    sahneyiHazirla(aktifSahneDonemi);
    kokpitArayuzunuGuncelle(ilerleme);
}
function oyunuSifirla() {
    if (gecisDevamEdiyorMu || !confirm("Tüm ilerleme silinsin ve oyun yeniden başlasın mı?")) return;
    ilerlemeyiKaydet(varsayilanIlerlemeyiOlustur());
    location.reload();
}

function istat(k, id) {
    return k.istatistik[id] ||= {bulunan: [], yanlis: 0, ipucu: 0, sure: 0};
}
function toplamlar(k) {
    let puan=0, sure=0, yanlis=0, ipucu=0;
    for (const d of TARIHSEL_DONEMLER) {
        const t=istat(k,d.id), n=bolumDuzeltilenSayisiniBul(d.id,k);
        puan += new Set([...t.bulunan,...Object.values(SAHNE_VERILERI[d.id].anomaliler).filter(a=>k.duzeltilenAnomaliler.includes(a.kayitId)).map(a=>a.kayitId)]).size*50+n*100+(n===3?100:0)-t.yanlis*25-t.ipucu*20;
        sure+=t.sure; yanlis+=t.yanlis; ipucu+=t.ipucu;
    }
    return {puan,sure,yanlis,ipucu,dogru:k.duzeltilenAnomaliler.length};
}
function sureYazi(n){return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');}
function hudGuncelle(){
    const k=ilerlemeyiYukle(), t=toplamlar(k);
    const metin=`Dedektif ${k.ajan || '—'} · ${t.puan} puan · ${sureYazi(t.sure)}`;
    for(const id of ['kokpit-hud','sahne-hud']) document.getElementById(id).textContent=metin;
    delilListesi(k);
    const b=document.getElementById('dedektor');
    const kalan=aktifSahneDonemi?2-istat(k,aktifSahneDonemi).ipucu:2;
    b.textContent=`Adli tarayıcı (${kalan}/2)`;
    b.disabled=kalan<=0 || !aktifSahneDonemi || bolumTamamlandiMi(aktifSahneDonemi,k);
}
function brifingAc(k, devam){
    const d=TARIHSEL_DONEMLER.find(x=>x.id===k.seciliDonem);
    document.getElementById('brifing-baslik').textContent=d.yil+' — '+d.ad;
    document.getElementById('brifing-portre').src='resimler/'+(d.id==='misir'||d.id==='ortacag'?'voss':'nova')+'.jpg';
    document.getElementById('brifing-metin').textContent=`${d.id==='misir'||d.id==='ortacag'?'Direktör Voss':'Analist Nova'}: Dedektif ${k.ajan}, ${d.aciklama} Üç delili bul ve tarihlerini doğrula. İki tarayıcı hakkın var.`;
    const dialog=document.getElementById('brifing');
    document.getElementById('brifing-devam').onclick=()=>{dialog.close();devam();};
    dialog.showModal();
}
function dedektorKullan(){
    const k=ilerlemeyiYukle(), t=istat(k,aktifSahneDonemi);
    const hedef=Object.entries(SAHNE_VERILERI[aktifSahneDonemi].anomaliler).find(([a,n])=>!k.duzeltilenAnomaliler.includes(n.kayitId));
    if(t.ipucu>=2 || !hedef)return;
    const el=document.getElementById('nesne-'+hedef[0]); if(!el)return;
    t.ipucu++; ilerlemeyiKaydet(k); hudGuncelle();
    el.classList.remove('dedektor-isik'); void el.offsetWidth; el.classList.add('dedektor-isik');
    setTimeout(()=>el.classList.remove('dedektor-isik'),2500);
}
function arsivAc(){
    const k=ilerlemeyiYukle(), alan=document.getElementById('arsiv-liste'); alan.replaceChildren();
    for(const d of TARIHSEL_DONEMLER) for(const n of Object.values(SAHNE_VERILERI[d.id].anomaliler)){
        const kart=document.createElement('article'); const acik=k.duzeltilenAnomaliler.includes(n.kayitId);
        const h=document.createElement('h3'); h.textContent=acik?n.ad:'Kilitli delil'; kart.append(h);
        const p=document.createElement('p'); p.textContent=acik?n.tarihselBilgi:d.ad+' — henüz analiz edilmedi';
        if(acik){const img=document.createElement('img');img.src=n.gorsel;img.alt=n.ad;kart.append(img);}
        kart.append(p);alan.append(kart);
    }
    document.getElementById('arsiv-baslik').textContent=`Delil arşivi · ${k.duzeltilenAnomaliler.length}/15`;
    document.getElementById('arsiv').showModal();
}
function raporGuncelle(){
    const k=ilerlemeyiYukle(),t=toplamlar(k), alan=document.getElementById('rapor');
    alan.replaceChildren();
    for(const [a,b] of [['Dedektif',k.ajan||'—'],['Toplam puan',t.puan],['Aktif görev süresi',sureYazi(t.sure)],['Doğru cevap oranı',Math.round(100*t.dogru/(t.dogru+t.yanlis||1))+'%'],['Yanlış cevap',t.yanlis],['Kullanılan ipucu',t.ipucu]]){
        const el=document.createElement('div'); const label=document.createElement('small');label.textContent=a;const val=document.createElement('strong');val.textContent=b;el.append(label,val);alan.append(el);
    }
}
document.addEventListener('DOMContentLoaded',()=>{
    document.getElementById('ajan-ad').value=ilerlemeyiYukle().ajan;
    document.getElementById('dedektor').onclick=dedektorKullan;
    document.getElementById('arsiv-ac').onclick=arsivAc;
    document.getElementById('final-arsiv').onclick=arsivAc;
    setInterval(()=>{
        if(document.hidden || document.getElementById('tarihsel-sahne').hidden || !aktifSahneDonemi)return;
        const k=ilerlemeyiYukle(); if(bolumTamamlandiMi(aktifSahneDonemi,k))return;
        istat(k,aktifSahneDonemi).sure++; ilerlemeyiKaydet(k);hudGuncelle();
    },1000);
});

const TC_DOSYALAR=[['Firavunun Paradoksu','Voss: Delillerin üzerinde aynı bilinmeyen imza var.'],['Kırık Krallık','Nova: İmza tekrarlandı. Bu sapmalar rastlantı değil.'],['Londra’nın Sisleri','Nova: İmza Varyant 00 adlı bir yolcuya ait.'],['İstanbul Protokolü','Nova: TIB arşivinde alternatif gerçeklikleri silme emri buldum.'],['Milenyum Vakası','Nova: Varyant 00’ın kimlik kaydı seninkiyle eşleşiyor. Dosya 000 açılabilir.']];
TARIHSEL_DONEMLER.forEach((d,i)=>{d.ad=TC_DOSYALAR[i][0]; const s=SAHNE_VERILERI[d.id];s.baslik=`DOSYA 00${i+1} / ${d.yil} — ${d.ad}`;s.gorev='Olay yerindeki üç delili bul ve tarihsel analizini tamamla.';s.tamamlandiBaslik='DOSYA 00'+(i+1)+' KAPATILDI';s.tamamlandiAciklama=TC_DOSYALAR[i][1];});
function timelineGuncelle(k){const root=document.getElementById('timeline');root.replaceChildren();const ns='http://www.w3.org/2000/svg';const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 800 180');const line=document.createElementNS(ns,'path');line.setAttribute('d','M15 90 H785');line.setAttribute('class','tc-mainline');svg.append(line);TARIHSEL_DONEMLER.forEach((d,i)=>{const x=35+i*145,y=i%2?145:35,end=x+90;const path=document.createElementNS(ns,'path');path.setAttribute('d',`M${x} 90 Q${x+25} 90 ${x+40} ${y} H${end}`);path.setAttribute('class',bolumTamamlandiMi(d.id,k)?'tc-stable':'tc-branch');svg.append(path);const g=document.createElementNS(ns,'g');g.setAttribute('class','tc-node');g.setAttribute('role','button');g.setAttribute('tabindex','0');g.setAttribute('aria-label',d.ad);const circle=document.createElementNS(ns,'circle');circle.setAttribute('cx',end);circle.setAttribute('cy',y);circle.setAttribute('r',k.seciliDonem===d.id?9:6);g.append(circle);const t=document.createElementNS(ns,'text');t.setAttribute('x',end);t.setAttribute('y',y+(i%2?24:-15));t.setAttribute('text-anchor','middle');t.textContent=d.yil;g.append(t);const pick=()=>{if(!k.acikDonemler.includes(d.id)){kokpitMesajiGoster('Önce ilk vakayı tamamla.');return;}const fresh=ilerlemeyiYukle();fresh.seciliDonem=d.id;ilerlemeyiKaydet(fresh);kokpitArayuzunuGuncelle(fresh);};g.addEventListener('click',pick);g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick();}});svg.append(g);});root.append(svg);}
function delilListesi(k){const root=document.getElementById('aranan-deliller');if(!aktifSahneDonemi)return;root.replaceChildren();const label=document.createElement('strong');label.textContent='ARANAN DELİLLER';root.append(label);for(const n of Object.values(SAHNE_VERILERI[aktifSahneDonemi].anomaliler)){const el=document.createElement('span');const done=k.duzeltilenAnomaliler.includes(n.kayitId);el.textContent=(done?'✓ ':'◇ ')+n.ad;el.className=done?'tc-found':'';root.append(el);}}
function sonGuncelle(){const k=ilerlemeyiYukle();document.getElementById('sonuc').textContent=k.son==='A'?'PROTOKOL A: Ana çizgi korundu. TIB düzeni sürüyor; alternatif gerçekliklerin kaderi belirsiz.':k.son==='B'?'PROTOKOL B: Silme emri durduruldu. Alternatif zaman çizgileri özgür; yeni bir çağ başlıyor.':'';for(const x of ['a','b'])document.getElementById('protokol-'+x).setAttribute('aria-pressed',String(k.son===x.toUpperCase()));}
document.addEventListener('DOMContentLoaded',()=>{for(const x of ['a','b'])document.getElementById('protokol-'+x).onclick=()=>{const k=ilerlemeyiYukle();if(!oyunBittiMi(k))return;k.son=x.toUpperCase();ilerlemeyiKaydet(k);sonGuncelle();};});
