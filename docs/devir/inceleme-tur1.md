# Entegre-04 hata incelemesi (2 Aralık 2026)

5 ajan inceledi: mobil düzen, masaüstü düzen, omurga kaydırma, içerik/Türkçe, erişilebilirlik/SEO/kod.

## Yüksek öncelik
1. **Omurga yanlış yılı gösteriyor (masaüstü).** "Kariyerde 2021" bağlantısına ya da bir omura tıklanınca sayfa doğru yıla iniyor ama omurga ve yıl kutusu bir sonraki yılı gösteriyor (2021 → 2022, 2026 → 2027). Elle adım adım kaydırmada sorun yok; yalnızca atlamalarda oluyor. Mobil doğru.
2. **Hamidiye Etfal "2026 –" diye açık uçlu yazılmış.** Görev 2026'da bitiyor, Çapa Ocak 2027'de başlıyor; aralık kapalı olmalı.
3. **Sönük kariyer maddeleri okunmuyor (masaüstü).** Etkin olmayan 9 madde %55 saydamlıkta; gri metin 2,5:1 kontrastta (gerekli 4,5:1).
4. **JSON-LD'de sayfada olmayan üyelikler var:** EANS, Türk Omurga Derneği, Türk Nöroşirürji Derneği. Sayfada yalnızca AO Spine var. Doğru değilse kaldırılmalı.

## Orta öncelik
5. Çok boşluk (kompakt isteğine aykırı): bölüm araları masaüstünde ~160px, mobilde ~112px; hero'da metinle portre arası ~200px; "Öne çıkan"da sol sütun altında ~230px boşluk.
6. Tablet/yatay telefonda (≤800px) araştırma kartları tek sütun; bölüm ~1100–1300px uzuyor.
7. 320px genişlikte 2px yatay kaydırma ("Hemimyelomeningocele" kelimesi taşırıyor).
8. Bir bölüme atlayınca başlığın altında 12px'lik önceki bölüm şeridi görünüyor (scroll-padding 72px, başlık 60px).
9. Masaüstünde omurga paneli son 3 yılda (2025–2027) erken bırakılıyor; büyük yıl kutusu kayboluyor, omurga yarı saydam başlığın altına kayıyor.
10. Masaüstü menüsünde etkin bölüm vurgusu yok; "Hakkında"nın menü bağlantısı yok.
11. Yayın başlıkları geniş ekranda satır başına ~120 karakter; okunması zor.
12. Yayınlarda yazar ve DOI yok; başlıkların bir kısmı "Title Case", bir kısmı cümle düzeninde.
13. og:image göreli adres, canonical/og:url yok (alan adı bekleniyor, bilinen iş).
14. `<main>` ve "içeriğe atla" bağlantısı yok; klavye odak çizgisi tarayıcının siyah varsayılanı.
15. Masaüstünde omurga çizimi iki kez basılıyor, 25 kimlik (id) çift; geçersiz HTML.

## Düşük öncelik
16. Kaynak kodda omur adları duruyor (yorumlarda "T3–T12", SVG id'leri T3…T12). Ekranda, aria'da, JSON-LD'de yok; yalnızca kaynakta.
17. "Seçilmiş makaleler" başlığı ile makale başlıkları aynı seviyede (h3); alt başlıklar satır içi stille yazılmış.
18. Kongre listesi tarayıcının siyah noktalı varsayılan listesi; sitenin altın çizgi madde stiliyle uyumsuz.
19. Mobilde (≤480px) başlıkta doktorun adı görünmüyor.
20. "2025–2026" tirede iki satıra bölünüyor (320–360px).
21. Hareket azaltma tercihinde kart kalkma ve kariyer solma geçişleri hâlâ çalışıyor.
22. Portre kutusu 2:3, görsel 4:5; omuzlar kırpılıyor; 2x ekranda hafif yumuşak.
23. Satır 248: "…çalışmanın yürütücüsü." cümlesinin öznesi yok.
24. Meta description'da "makine öğrenmesi" var, og:description'da yok.
25. "Tümü" düğmesinin erişilebilir adı "Tüm makaleleri göster" (görünen sözcüğü içermiyor).
26. Etfal adı "Seyrantepe hizmet binası" yerine "…Hastanesi, Seyrantepe" olarak kısaltılmış.

## Sinan'ın teyidini bekleyen bilgiler
- Hero sayıları: 22 yayın ve bildiri, 9 makale, 8 WoS/Scopus, 37 Scopus atıfı.
- SBÜ Erzurum'da "Anabilim Dalı Başkanı".
- Doktora programı "Tıbbi Farmakoloji" ve "TÜBİTAK 2211 bursiyeri".
- Avcılar Toplum Sağlığı Merkezi 2015–2016.
- AO Spine üyeliği 2020, AO Spine Start-Up Grant 2021 (yürütücü).
- UMC Utrecht kısa dönem bursu ve Wisconsin-Madison gözlemciliği 2022.
- TND kongre numaraları (2022 = 35., 2018 = 32.).
- European J. Orthopaedic Surgery & Traumatology "ESCI" mi, "SCI-Expanded" mı?
- "Klinik ilgi alanı bel fıtığıdır", "İngilizce, C1".
- Kurum adı: "İstanbul Üniversitesi Çapa Tıp Fakültesi" resmî ad değil; doğrusu "İstanbul Tıp Fakültesi (Çapa)". Sayfada iki ad karışık.
- İngilizce sürüm hiç yok (dil düğmesi, EN metin yok). İstenmiyorsa sorun değil.

## Sorunsuz bulunanlar
Kırmızı yok; omur adları ekranda yok; Randevu/İletişim yok, son bölüm Profiller; unvan her yerde "Dr. Öğr. Üyesi"; doktora "Devam ediyor"; Etfal "Bugün", Çapa gelecek zamanla; mobil portre 112×140px; elle kaydırmada omurga her yılda doğru; konsolda hata yok.

> Devir notu: bu listedeki hatalar 2 Aralık'ta `05ff149` commit'iyle düzeltildi, İngilizce sürüm `81ecc74` ile eklendi. Kalan maddeler 2. tur raporunda. Teyit listesine Sinan'dan yanıt gelmedi.
