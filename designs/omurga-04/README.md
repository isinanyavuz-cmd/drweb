# Omurga 04 · Gravür tarama

Klasik tıp kitabı gravürü diliyle kariyer omurgası. Hacim gölgeyle değil çizgi taramasıyla verilir; çizim düz 2D'dir.

- `spine.svg`: tek başına kullanılabilir çizim. Metin ve raster yok, `viewBox="0 0 176 437"`.
  - Dokuz omur: `<g class="sp-v" id="sp-v1…9" data-index="0…8">`. `data-x`/`data-y` etiket çizgisinin başladığı nokta (viewBox koordinatı).
  - Durumlar: omur grubuna `is-done` (geçilen) ve `is-on` (etkin) sınıfı verilir; tarama rengi değişir.
  - Omurilik: `#sp-cord`, `pathLength="1"`. İlerleme için `stroke-dashoffset = 1 − ilerleme`. Her omurun yol üzerindeki konumu `data-stops` içinde.
  - Uç noktası `#sp-tip` ve `#sp-halo`; sinir kökleri `.sp-root-on` (`pathLength="1"`).
  - Renkler CSS değişkenleriyle: `--sp-ink`, `--sp-hatch`, `--sp-paper`, `--sp-disc`, `--sp-track`, `--sp-done`, `--sp-accent`.
- `demo.html`: final sürüm (09-hikaye-final), omurga bölümünde bu çizimle. Kaydırınca omurilik ilerler.
- `build.mjs`: çizimi üretir. `node build.mjs <final/index.html>` demo'yu da yeniden kurar (`demo-spine.js`, `demo-spine.css` ile).
