# Proje hafızası (24 Aralık 2026 itibarıyla)

Eski hesabın proje hafızasından derlendi. Kişisel e-posta, hesap kimlikleri ve doğrulama değerleri çıkarıldı.

## Kariyer bilgileri (kaynak: Sinan)
- SBÜ Erzurum Tıp Fakültesi 2025-2026, ardından 2026 sonuna kadar Hamidiye Etfal EAH, Seyrantepe. 1 Ocak 2027'den itibaren İstanbul Üniversitesi Çapa Tıp Fakültesi.
- Unvan Dr. Öğr. Üyesi, Etfal'de de geçerli. Atatürk Üniversitesi'ndeki doktora (2024-) devam ediyor.
- Kariyer çizelgesi 10 bölüm, 2009-2027; her bölüm bir omur.
- Bilinmiyor, uydurulmadı: Etfal'e başlama ayı, Çapa'daki unvan ve birim.
- Diğer bilgilerin kaynakları: AVESİS (avesis.istanbul.edu.tr/aeadiyaman), SBÜ personel sayfası ve özgeçmişi, doktorsitesi profili, AO Spine 2021 desteği.

## Tasarımın seyri
1. 1 Aralık: ilk site (petrol/lacivert). Artık yalnız geçmişte, `276ef55` commit'inde.
2. 2 Aralık: 10 farklı tasarım (PR 1-10), sonra "hikâye anlatan kaydırma" için 10 varyant (PR 11-20) ve final birleşimi (PR 21).
3. 2 Aralık: 10 teknik omurga çizimi (PR 22-31), 10 sırt omurgası çizimi (PR 32-41). Sinan geometrik olanı seçti (PR 32, `designs/sirt-omurga-03/spine-full.svg`).
4. 2 Aralık: Sinan lacivert/altın yeni bir temel sayfa verdi (`arsiv/temel-site-2026-12-02.html`). Omurga 10 yolla eklendi (PR 42-51).
5. Seçilen: **Entegre 04** (PR 47). Üzerine beyin figürü (PR 52), sonra düzeltmeler (PR 53) geldi.
6. 3-4 Aralık: aynı sürüme e-posta satırı, robots.txt ve sitemap.xml eklenip yayına alındı (`claude/project-thread-hf34wp`). 25 Aralık'ta `main`'e birleştirildi.

## Seçilen tasarımın ayrıntıları
- Renkler: lacivert `#0b2545`, altın `#b8893b`, zemin `#f7f5f0`. Yazı tipleri Fraunces ve Inter (Google Fonts).
- Kariyerde yapışkan omurga; etkin yılın omuru lacivert, geçmiş altın, gelecek gri. Yıl sayaç gibi sayarak değişir. İlerleme çizgisi etkin omurda durur.
- "Öne çıkan araştırma"da 2021, 2022 ve 2026, aynı yılın omuruna kavisli çizgilerle bağlanır.
- Fotoğraf `index.html` içine gömülü. `portrait.jpg` yine de yayınlanmalı, paylaşım görseli onu kullanıyor.
- İngilizce sürüm aynı dosyada, sağ üstteki TR/EN düğmesiyle (`?lang=en`). Metin iki dilde birlikte değiştirilir (`data-en`).

## Beyin figürü ("Çalışma başlıkları")
- Kart üzerine gelince ya da kaydırınca ilgili bölge öne çıkar. Beyin ve damarlar Canva çiziminden ince çizgiye çevrildi; kaynakları PR 53 dalında `designs/entegre-04/kaynak-beyin/`.
- Geometrik loplu beyin reddedildi, gerçekçi görünmeli. Canva beynine elle çizgi eklenmez.
- Sinir sinyali: tek, minik, saf beyaz, yumuşak kenarlı nokta; çok hızlı; 5-10 saniyede bir rastgele. Yapay zekâ noktaları aynı görünümde, 3-6 saniyede bir. Damarlar ince.
- Kart sırası Nörotravma ile başlar, Omurga hastalıkları alt sırada. Beynin üstü Nörotravma kutusunun üst kenarıyla hizalı.
- Damar görselinde omurga üzerinden inen çizgi yok. Cerrahi teknolojilerde iğne omura değil omurilik çizgisine ilerler.
- Mobilde etkin kart, yapışkan görselin hizasına gelen karttır (tetik çizgisi görsel yüksekliğinin yüzde 65'i).
- `bolum-ekle.js` yalnız araştırma bölümünü, `d64858d` temelinden üretir. Bölüm düzeltmeleri hem ona hem `index.html`'e işlenir.

## Reddedilenler
- Hareketli dalga, büyük kareler, Canva dalga görseli, tek yazı tipli sade sürüm, büyük fotoğraf, parça parça duran açılış.
- Portrenin yapay zekâyla yeniden üretilmesi. Yalnız gerçek fotoğraf, yalnız kırpma.
- Ayrı İletişim bölümü. 3 Aralık'ta denendi, Sinan sadeleştirtti.
