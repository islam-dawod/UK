# British V — UK Visa Application Support Services

Marketing site for **British V**, an independent UK visa application support service.

Static site — plain HTML, CSS and vanilla JavaScript. No build step, no framework.

## What this build is

The site was originally a 1:1 rebuild of a Figma artboard. It has since been reworked
to the **Website Redesign & Conversion Specification** (August 2026), which repositions
the brand from "UK immigration" to *UK visa application support*, removes unsubstantiated
claims, and adds the compliance guardrails the specification calls for.

### Positioning changes

| Removed | Reason |
|---|---|
| "Your Trusted Partner for UK Immigration" hero, Queen image, crest-style logo | Royal / official visual cues that could imply government endorsement |
| 94% Success Prediction · 90% Success Rate · 15,000+ Approved Cases · 10K Customer · 10 Years of Experience | Unverified measurable claims |
| "Built on Legal Expertise and Trust" | "Legal expertise" claim without a confirmed regulatory basis |
| Fabricated testimonial and stock portrait | Testimonials must be genuine and authorised |
| Payment-security / PCI DSS badges | Only displayable if they describe the real payment setup |
| "Privacy Police", "Refund police", "Moving to britishv", `iuenicvundcvoieeccvedwv` | Malformed and placeholder footer text |

### Page structure

Header → Hero → Visa Services → Why British V → Eligibility Assessment → How It Works →
What Our Service Includes → Common Mistakes & Resources → About → FAQ → Final CTA →
Disclaimer → Footer.

### Eligibility funnel

`#eligibility` is the lead-generation engine: four short steps with a progress bar,
inline validation and error states, a conditional follow-up question, a consent
checkbox linked to the privacy policy, and a result screen that states an *initial
assessment* only — no approval percentage and no statement that the visitor qualifies.

Conversion events are pushed to `window.dataLayer` and dispatched as DOM events
(`bv:eligibility_start`, `bv:eligibility_step_complete`, `bv:lead_submit`,
`bv:whatsapp_click`, `bv:service_card`, and the `data-ev` value on every CTA), so a tag
manager can be dropped in without touching the markup.

> **No backend is attached yet.** On submit the answers are handed to the team through
> the visitor's own mail client. Replace that block in `assets/js/main.js` with a POST to
> the CRM endpoint once one exists.

## Outstanding — needs the business, not the code

- **Regulatory position.** The legal entity, operating location, whether the service
  includes personalised immigration advice, who performs it, and the relevant
  regulator/authorisation. `legal.html` marks every such gap with a `to confirm` tag and
  carries a pre-publish callout; the page is `noindex` until they are filled in.
- **Legal pages.** Privacy retention periods, processors, liability, complaints,
  governing law, pricing and cancellation terms.
- **Team and company information**, and **genuine, authorised client reviews** — the
  reviews section is deliberately absent rather than filled with invented content.
- **Contact details.** The phone number carried over from the design is a US number;
  confirm it is the right one to publish for a UK visa service.

## Structure

```
index.html      homepage
legal.html      disclaimer, privacy, cookies, terms, cancellation & refund
assets/
  css/styles.css
  js/main.js
  img/          photography and section backgrounds (WebP)
  icons/        vectors lifted from the original artboard (SVG)
```

## Running locally

```bash
npx serve .
```

---

## عربي

موقع **British V** — خدمات دعم طلبات التأشيرة البريطانية.

أُعيد بناء الموقع وفق **مواصفات إعادة التصميم والتحويل** (أغسطس 2026): إعادة تموضع العلامة
من «الهجرة إلى بريطانيا» إلى «دعم طلبات التأشيرة»، وإزالة كل الادعاءات غير الموثقة
(نِسَب النجاح، أعداد الحالات، سنوات الخبرة)، وإزالة صورة الملكة والعناصر ذات الطابع الرسمي،
وتبسيط الشعار إلى شعار كتابي، وإصلاح أخطاء الفوتر ونصوصه المؤقتة.

مسار فحص الأهلية هو محرك جمع العملاء: أربع خطوات قصيرة مع شريط تقدم، وتحقق فوري ورسائل خطأ
واضحة، وسؤال شرطي، ومربع موافقة مربوط بسياسة الخصوصية، وشاشة نتيجة تقول «تقييم أولي» فقط —
بلا نسبة موافقة وبلا تأكيد أن مقدم الطلب «مؤهل».

**ما زال مطلوبًا من الشركة** (وليس من الكود): تأكيد الوضع التنظيمي والكيان القانوني، واستكمال
الصفحات القانونية، وإضافة معلومات حقيقية عن الفريق، وتقييمات عملاء حقيقية ومصرح بنشرها،
وتأكيد رقم الهاتف. كل فجوة من هذه مُعلَّمة داخل `legal.html`.
