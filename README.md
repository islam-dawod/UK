# British V — UK Immigration Landing Page

A 1:1 implementation of the Figma artboard **"Option 2"** (1440 × 4504) for
**British V**, a UK immigration advisory brand.

Static site — plain HTML, CSS and vanilla JavaScript. No build step, no framework.

## Fidelity

Every value in the stylesheet was read out of the Figma file rather than estimated:

| | |
|---|---|
| Type | Times New Roman (with [Tinos](https://fonts.google.com/specimen/Tinos) as a metric-compatible web fallback); the four floating hero cards use **Inter**, as in the design |
| Type scale | H1 52/700 · H2 32/400 · lead 20/400 · card title 20/700 · body 18/400 · CTA 18/400 · "Apply Now" 16/700 · stats 54/700 |
| Navy | `#202257` · hero `#100F14` · red `#C61F2E` · cream `#FAF8F5` · body `#2B2B2B` · leads `#333333` · step rings `#C09428` |
| Geometry | Section bands at y 0 / 932 / 1506 / 2200 / 2938 / 3079 / 3906, cards 365 × 209 r25, buttons 261 × 56 r16, testimonial card 490 × 395 r15 — all exact |
| Line breaks | The artboard's own line breaks are reproduced, so every paragraph wraps exactly as designed |

### Layout model

`--u` is one design pixel: `min(1px, 100cqw / 1440)`. At ≥1440 px it is 1 px and the
page is pixel-identical to the artboard; below that the whole composition scales down
proportionally. Under 1024 px it switches to a hand-written responsive flow
(hamburger nav, stacked steps, single/two-column cards), and the forced line breaks
are disabled so text reflows naturally.

## Assets

All artwork comes from the Figma file itself:

- **Photography & textures** — statue, photo collage, aircraft, globe, avatar, logo,
  Union Jack, Big Ben line art, background textures. Exported from the source file
  and re-encoded to WebP; the whole image payload is ~1 MB.
- **Section backgrounds** — the hero / trust / footer glows are the artboard's own
  blurred-ellipse stacks, rasterised straight from the design rather than
  re-approximated in CSS.
- **Icons** — the 28 vectors (six service icons, floating-card icons, dashed flight
  paths and planes, slider arrows, stars, social and contact icons, Visa and PCI DSS
  badges) are the original Figma paths, extracted as standalone SVG.

```
index.html
assets/
  css/styles.css
  js/main.js
  img/     photography, textures, section backgrounds  (WebP)
  icons/   28 vectors lifted from the artboard         (SVG)
```

## Running locally

```bash
npx serve .
```

Or open `index.html` directly.

## Notes on the source design

Two things in the artboard look unintentional and were reproduced as-is:

- Card 01's title is regular weight while cards 02–06 are bold.
- In the footer, the "Legal" column sits ~17 px higher than "Immigration to Uk".

Say the word and either can be normalised.

---

## عربي

تنفيذ مطابق 1:1 للوحة Figma «Option 2» بمقاس 1440 × 4504 لعلامة **British V**
للاستشارات في هجرة المملكة المتحدة.

موقع ثابت بلا اعتماديات ولا خطوة بناء. كل الأرقام في ملف الأنماط مقروءة من ملف
Figma مباشرة: الخطوط ومقاساتها وأوزانها، الألوان، المسافات، وأنصاف الأقطار — حتى
مواضع كسر الأسطر داخل الفقرات مطابقة للتصميم.

كل الصور والأيقونات مستخرجة من ملف التصميم نفسه: الصور بصيغة WebP، والأيقونات
الـ 28 كمسارات SVG أصلية، وخلفيات الأقسام مأخوذة من طبقات التوهج في التصميم.

الصفحة مطابقة تمامًا عند عرض 1440px، وتتقلّص بالتناسب تحت ذلك، وتتحوّل إلى تخطيط
متجاوب مكتوب يدويًا تحت 1024px.
