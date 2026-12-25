# Devir belgesi

Son güncelleme: 25 Aralık 2026. Yeni bir oturum işe buradan başlar.

## Amaç
Beyin ve sinir cerrahı Dr. Öğr. Üyesi Ali Ekrem Adıyaman'ın tek sayfalık, Türkçe/İngilizce tanıtım sitesi. Yayında: https://aliekremadiyaman.com.tr. Sinan'la Türkçe konuşulur.

## Şu anki durum
| Ne | Nerede |
|---|---|
| **Yayındaki sürüm** | `main`, kökteki 4 dosya: `index.html`, `portrait.jpg`, `robots.txt`, `sitemap.xml`. Son yükleme 4 Aralık. 25 Aralık'ta `claude/project-thread-hf34wp` dalından birleştirildi. |
| Seçilen tasarım ve beyin figürünün kaynakları | `claude/project-thread-h3kdz1` dalı, `designs/entegre-04/` (PR #53) |
| İlk, eski tasarım | Yalnız geçmişte: `276ef55` commit'indeki `index.html` |

Yayındaki `index.html`, PR #53'teki sayfaya e-posta satırının eklenmiş hâlidir. Bu, yükleme sırasında saklanan kopyayla karşılaştırıldı; canlı adres 24 Aralık'ta ağ engeli yüzünden açılıp bakılamadı.

## Sinan'ın kalıcı kuralları
- Yayına yalnız Sinan isteyince alınır. Önce önizleme gösterilir.
- Barındırma doğrudan yüklemeyle kalır, GitHub Cloudflare'e bağlanmaz.
- Başka dala birleştirme Sinan'ın onayıyla yapılır.
- İndirilebilir zip paketi hazırlanmaz. Sinan yerelde `D:\DrWeb` ile çalışır.
- Yalnız istenen yer değiştirilir. Kaynağı olmayan bilgi eklenmez.
- Hasta yorumu ve üstünlük iddiası konmaz (sağlık tanıtımı kuralları).

## Stil tercihleri ve içerik kararları
- Kırmızı yok. Kompakt ölçek, az boşluk. Mobilde küçük portre.
- Omur adları (T6 gibi) sayfada görünmez; omurlar yalnız yılları temsil eder.
- "Randevu al" ve ayrı İletişim bölümü yok. E-posta yalnız "Kısaca"da, "Yabancı dil"in altında, altı çizgisiz.
- Son bölüm "Profiller".
- En üstteki yazı "Doç. Dr.", diğer her yer "Dr. Öğr. Üyesi". Bu Sinan'ın kararı, hata olarak raporlanmaz.
- Portre yapay zekâyla değiştirilmez.

Seçilen tasarım: **Entegre 04**, lacivert/altın, Fraunces ve Inter. Ayrıntılar ve reddedilen fikirler: [docs/devir/hafiza.md](docs/devir/hafiza.md).

## Sıradaki işler
1. **1 Ocak 2027 geçişi.** Yayındaki sayfa bugünü Hamidiye Etfal, Çapa'yı gelecek zamanla yazıyor. Yılbaşında TR ve EN birlikte değişmeli: açıklama ve paylaşım metinleri, JSON-LD `worksFor`, açılış paragrafı, kariyerdeki son iki bölüm ("Yakında" rozeti dahil), "Kısaca" listesi ve dosya sonundaki İngilizce açıklama metni. Çapa'daki unvan ve birim Sinan'a sorulmalı. Yükleme için onayı gerekir.
2. **Bing Webmaster kaydı.** Sinan'ın girişi gerekiyor.
3. **2. tur incelemesinin açık maddeleri.** Düzeltilmedi: [docs/devir/inceleme-tur2.md](docs/devir/inceleme-tur2.md).

## Sinan'dan bekleyen kararlar
- PR #53, #47'nin dalına birleştirilsin mi? 2 Aralık'taki soru yanıtsız kaldı.
- Elenen denemelerin PR'ları ve dalları kapatılsın mı?
- Sayfadaki şu bilgilerin teyidi: 22 yayın ve bildiri, 9 makale, 8 dizinli makale, 37 atıf; SBÜ'de Anabilim Dalı Başkanlığı; doktora alanı ve TÜBİTAK 2211; 2022 Utrecht ve Wisconsin; Çapa'nın adı ("Çapa Tıp Fakültesi" mi, "İstanbul Tıp Fakültesi" mi). Tam liste: [docs/devir/inceleme-tur1.md](docs/devir/inceleme-tur1.md).

## Yayınlama ve alan adı
Adımlar, DNS ve e-posta: [docs/devir/yayin-bilgileri.md](docs/devir/yayin-bilgileri.md). En önemlisi: depo kökünü olduğu gibi yükleme, yalnız dört site dosyasını yükle.

## Yalnız bilgisayarda olabilecekler
`D:\DrWeb` bu deponun kopyası. 2 Aralık'ta `claude/project-thread-h3kdz1` dalındaydı ve commit edilmemiş değişiklik yoktu. 24 Aralık'ta bilgisayar bağlı değildi, yeniden bakılamadı. Orada `git status` ile kontrol edilmeli.

## Diğer belgeler
- [Açık PR'lar ve dallar](docs/devir/acik-prlar.md)
- [claude.ai önizlemeleri ve depodaki karşılıkları](docs/devir/onizlemeler.md)
- [Lacivert/altın tasarımın ilk hâli](docs/devir/arsiv/temel-site-2026-12-02.html)
