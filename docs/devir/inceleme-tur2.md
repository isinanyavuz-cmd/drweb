# Entegre-04 hata incelemesi, 2. tur (2 Aralık 2026)

İncelenen sürüm: PR #53 (beyin/omurga figürü ve mobil kaydırma düzeltmesi dahil). Masaüstü ve mobil (1440, 1024, 768, 390, 360, 320 px), TR ve EN tarandı. Hiçbir şey düzeltilmedi.

## Yüksek öncelik
1. **Unvan tutarsız.** Üst başlıktaki ad "Doç. Dr." (EN: "Assoc. Prof. Dr.") yazıyor. Sayfa başlığı, paylaşım başlığı (og:title), arama motoru verisi (JSON-LD), hero, kariyer, künye ve alt bilgi ise "Dr. Öğr. Üyesi" (EN: "Assist. Prof. Dr."). Hangisi doğru? Kayıtlarımızda "Dr. Öğr. Üyesi" var.

## Orta öncelik
2. **Beyin figürü mobilde yalnızca dokunmatik ekranda çalışıyor.** Telefonda kaydırınca doğru kart vurgulanıyor. Ancak dar pencere + fare (ya da fareli tablet) kullanan biri hiç vurgu görmüyor.
3. **Beyin figürü klavyeyle çalışmıyor.** Kartlar sekme tuşuyla seçilemiyor, figür değişmiyor.
4. **Mobil hero'da dekoratif daire çizgisi paragraf metninin üzerinden geçiyor.**
5. **Araştırma kart başlıkları masaüstünde farklı satır sayısında** ("Beyin damar hastalıkları" iki satır); kart metinleri farklı yükseklikte başlıyor.

## Düşük öncelik
6. ≤480 px'te başlıkta doktorun adı görünmüyor (1. turdan kalan).
7. Mobil menüde "Hakkında" yok (tasarım gereği, bilgi için).
8. Yayınlarda yazar ve DOI hâlâ yok (Crossref buradan erişilemiyor).

## Sorunsuz bulunanlar
Hiçbir genişlikte yatay taşma yok (TR ve EN). Konsolda hata yok. Çift kimlik (id) yok. Görseller yükleniyor. EN sürümde Türkçe kalıntı yalnızca özel adlar ve bilerek bırakılan "(Dr. Öğr. Üyesi)". Masaüstünde 6 kartın her biri figürü doğru duruma getiriyor, fare çekilince sıfırlanıyor. Figür çizimleri doğru görünüyor.

## Canlı siteyle karşılaştırma
aliekremadiyaman.com.tr bu ortamdan açılamıyor (ağ engeli, 403). Fark kontrol edilemedi. Canlıdaki son yükleme 2 Aralık 17:29 (v4). PR #53 ondan sonraki değişiklikleri içeriyor (beyin figürü, mobil kaydırma, sayaç, "Doç. Dr." başlığı vb.). Yani canlı site büyük olasılıkla eski sürüm.

## Hâlâ Sinan'ın onayını bekleyenler (1. turdan)
Hero sayıları (22/9/8/37), "Anabilim Dalı Başkanı", "Tıbbi Farmakoloji" + "TÜBİTAK 2211", Utrecht ve Wisconsin 2022, Çapa kurumunun resmî adı.

> Devir notu: 1. madde kapandı; üst yazının "Doç. Dr.", diğer yerlerin "Dr. Öğr. Üyesi" olması Sinan'ın kararı (2 Aralık). Canlı site 3-4 Aralık'ta PR #53 sürümü üzerine güncellendi. 2-6 ve 8. maddeler için düzeltme yapılmadı, Sinan da istemedi.
