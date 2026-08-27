# British V — UK Immigration Landing Page

A pixel-faithful, responsive implementation of the "Option 2" landing page from Figma
for **British V**, a UK immigration advisory brand.

Built as a dependency-free static site: plain HTML, CSS and vanilla JavaScript.
No build step, no framework — open `index.html` and it runs.

## Sections

| # | Section | Notes |
|---|---------|-------|
| 1 | Hero | Radial navy gradient, backlight glow, statue cut-out, four glass stat cards |
| 2 | Eligibility | Three numbered steps joined by dashed flight-path arcs |
| 3 | Built on Legal Expertise | Tilted photo collage with an aircraft overlay |
| 4 | Services | Six service cards (01–06) with line icons |
| 5 | Stats band | 90% success rate · 10 K customers · 10 years |
| 6 | Testimonials | Slider with arrows, dashed indicators, keyboard and swipe support |
| 7 | Footer | Overlapping wireframe globe, contact columns, payment badges, socials |

## Design tokens

Taken directly from the Figma file rather than eyeballed:

| Token | Value |
|-------|-------|
| Navy | `#202257` |
| Deep navy (hero edge) | `#0A0B24` |
| Red (CTA) | `#C61F2E` |
| Cream (page) | `#FAF8F5` |
| Gold (step rings) | `#C9A227` |
| Type | Times New Roman, with [Tinos](https://fonts.google.com/specimen/Tinos) as a metric-compatible web fallback |
| Artboard | 1440 × 4504 |

## Structure

```
index.html
assets/
  css/styles.css
  js/main.js
  img/            exported from the Figma file
```

## Assets

`statue`, `collage`, `plane`, `globe`, `avatar`, `logo`, `flag`, `bigben`, `backlight`
and the background texture were exported from the source Figma file at 2×, then
re-encoded to WebP. The whole image payload is under 800 KB.

Icons (service cards, contact, social), the step rings and flight paths, and the
payment badges are hand-authored inline SVG.

## Running locally

Any static server works:

```bash
npx serve .
```

Or just open `index.html` directly in a browser.

## Responsive behaviour

- **≥ 1081px** — full three-column desktop layout
- **901–1080px** — two-column service cards, tightened hero
- **≤ 900px** — hamburger navigation, stacked steps, single-column trust section
- **≤ 640px** — single-column cards and stats, compact slider

`prefers-reduced-motion` is respected: all transitions and smooth scrolling are disabled.

---

## عربي

تنفيذ مطابق وواستجابي لتصميم Figma الخاص بصفحة الهبوط "Option 2" لعلامة **British V**
للاستشارات في هجرة المملكة المتحدة.

موقع ثابت بدون أي اعتماديات — HTML و CSS و JavaScript فقط، بلا خطوة بناء.
الألوان والخطوط والمقاسات مأخوذة مباشرة من ملف Figma، والصور مُصدَّرة منه بدقة 2×.
