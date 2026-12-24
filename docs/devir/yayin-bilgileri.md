# Yayın bilgileri

- Adres: https://aliekremadiyaman.com.tr (ayrıca www ve aliekremadiyaman.pages.dev)
- Barındırma: Cloudflare Pages, proje `aliekremadiyaman`, doğrudan yükleme. GitHub bağlı değil ve bağlanmayacak: PR birleştirmek siteyi değiştirmez.
- Alan adı kaydı METUnic'te, ad sunucuları ve DNS Cloudflare'de. Hesap girişleri Sinan'da.

## Neyi yüklemeli
Yayındaki dosyalar `claude/project-thread-hf34wp` dalının kökündeki dört dosyadır: `index.html`, `portrait.jpg`, `robots.txt`, `sitemap.xml`.

**`main` dalını yükleme.** Oradaki `index.html` ilk, eski tasarım.
**Depo kökünü yükleme.** Dört dosyayı boş bir klasöre kopyala, yalnız o klasörü yükle. Böylece DEVIR.md ve docs/ siteye çıkmaz.

## Nasıl yüklenir (yalnız Sinan isteyince)
1. **Panel:** Cloudflare > Workers & Pages > aliekremadiyaman > Create deployment > klasörü sürükle, Production ortamını seç.
2. **Claude ile:** Sinan, Claude masaüstü uygulamasının yerleşik tarayıcısında Cloudflare'e girer; yükleme o oturumdan yapılır. 3-4 Aralık yüklemeleri böyle yapıldı.
3. **Wrangler:** Sinan'ın bilgisayarında `wrangler login` EPERM hatası veriyor. Çalışan başka bir makinede: `npx wrangler pages deploy . --project-name aliekremadiyaman --branch production`. İlk yayın notunda `--branch main` yazıyordu, ama 3 Aralık'ta üretim dalının `production` olduğu görüldü; yüklemeden önce panelden doğrula.

Sonra siteyi TR ve `?lang=en` olarak kontrol et. Geri almak için: Deployments listesinde eski sürüm > Rollback.

## E-posta
- info@aliekremadiyaman.com.tr, Cloudflare Email Routing ile Sinan'ın kişisel posta kutusuna yönlenir. Hedef adres panelde yazılı.
- Yönlendirmenin çalıştığı 3 Aralık'ta görüldü; iletiler Gmail'de spam'e düşüyordu, filtre önerildi. Filtrenin kurulup kurulmadığı bilinmiyor.
- Zoho 3 Aralık'ta bırakıldı. Silinen kayıtlar: MX mx.zoho.eu (10), mx2.zoho.eu (20), mx3.zoho.eu (50); SPF `v=spf1 include:zohomail.eu ~all`; DKIM `zmail._domainkey`; Zoho doğrulama TXT'si. Son ikisinin değerleri buraya yazılmadı, Zoho'ya dönülürse yeniden üretilir.
- Silinmemesi gereken DNS kayıtları: @ ve www CNAME, Email Routing'in MX/SPF/DKIM kayıtları, `google-site-verification` TXT, `anthropic-domain-verification` TXT.

## Arama motorları
- Google Search Console: alan adı doğrulandı, sitemap gönderildi, dizine ekleme istendi (3 Aralık).
- Bing Webmaster: yapılmadı. bing.com/webmasters > Import your sites from GSC. Sinan'ın girişi gerekiyor.
