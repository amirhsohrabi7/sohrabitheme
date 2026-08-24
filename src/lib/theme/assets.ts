/**
 * دارایی‌های تم — CSS سیستم طراحی و JS حداقلی
 * این CSS مو‌به‌مو از Design System وب‌اپلیکیشن پورت شده است.
 */

export const themeCss = `/* ==========================================================================
   ادویه‌سرای سهرابی — Design System
   RTL-first · کاغذ گرم + سبز کاج + زعفرانی · Lalezar + Vazirmatn
   پورت مستقیم از Design System وب‌اپلیکیشن — همان توکن‌ها، همان حس
   ========================================================================== */

:root {
  /* ── رنگ (Color Tokens) — دقیقاً مطابق وب‌اپ ── */
  --color-paper:        #f6f1e6;  /* پس‌زمینهٔ کلی */
  --color-cream:        #fffdf6;  /* سطح کارت‌ها */
  --color-sand:         #ece4d2;  /* سطح کم‌رنگ */
  --color-line:         #ddd2ba;  /* خط و حاشیه */
  --color-line-soft:    #e8dfca;  /* خط کم‌رنگ */

  --color-ink:          #29231a;  /* متن اصلی */
  --color-ink-soft:     #756a56;  /* متن ثانویه */
  --color-ink-faint:    #a2967e;  /* متن کم‌رنگ */

  --color-pine:         #2f5240;  /* رنگ اصلی برند */
  --color-pine-deep:    #233f30;  /* حالت hover اصلی */
  --color-pine-soft:    #e3e9e0;  /* پس‌زمینهٔ کم‌رنگ اصلی */
  --color-night:        #1b2620;  /* فوتر و سطوح تیره */

  --color-saffron:      #d9962b;  /* رنگ تأکیدی */
  --color-saffron-soft: #f6e8cd;  /* پس‌زمینهٔ کم‌رنگ تأکیدی */
  --color-paprika:      #b23c20;  /* تخفیف / خطا */
  --color-paprika-soft: #f6e2da;
  --color-moss:         #3e7c4f;  /* موفقیت */
  --color-moss-soft:    #e2eddd;
  --color-warn:         #a87613;  /* هشدار */

  /* ── کانتینرها (Container System) ── */
  --container-shop:     1280px;
  --container-content:  1100px;
  --container-product:  1200px;
  --container-cart:     920px;
  --container-checkout: 1040px;
  --container-form:     760px;

  /* ── فاصله (Spacing Scale) ── */
  --sp-1: 4px;  --sp-2: 8px;  --sp-3: 12px; --sp-4: 16px;
  --sp-5: 24px; --sp-6: 32px; --sp-7: 48px; --sp-8: 64px;
  --sp-9: 96px; --sp-10: 128px;

  /* ── گوشه (Radius) — کنترل‌شده ── */
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 14px;
  --radius-xl: 20px;
  --radius-pill: 999px;

  /* ── سایه — فقط برای UI شناور ── */
  --shadow-sm: 0 1px 2px rgb(41 35 26 / 0.05);
  --shadow-md: 0 1px 2px rgb(41 35 26 / 0.05), 0 10px 32px -12px rgb(41 35 26 / 0.18);
  --shadow-lg: 0 2px 6px rgb(41 35 26 / 0.06), 0 24px 48px -16px rgb(41 35 26 / 0.28);

  /* ── تایپوگرافی ── */
  --font-display: 'Lalezar', 'Vazirmatn', sans-serif;
  --font-body:    'Vazirmatn', ui-sans-serif, system-ui, sans-serif;

  /* ── حرکت ── */
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  --dur: 220ms;
}

/* ── پایه ─────────────────────────────────────────────────────────── */
*, *::before, *::after { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; scroll-behavior: smooth; }

body {
  margin: 0;
  direction: rtl;
  font-family: var(--font-body);
  font-size: 1rem;
  line-height: 1.9;
  color: var(--color-ink);
  background: var(--color-paper);
  -webkit-font-smoothing: antialiased;
}

img { max-width: 100%; height: auto; display: block; }
a { color: inherit; }
button { font: inherit; }

h1, h2, h3, h4 {
  font-family: var(--font-display);
  font-weight: 400;
  line-height: 1.4;
  margin: 0;
}

p { margin: 0; }

:focus-visible {
  outline: 2px solid var(--color-saffron);
  outline-offset: 2px;
  border-radius: var(--radius-sm);
}

/* ── کلاس‌های کمکی تایپوگرافی ── */
.display { font-family: var(--font-display); font-weight: 400; line-height: 1.35; }
.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: var(--sp-2);
  font-size: 0.8125rem;
  font-weight: 700;
  color: var(--color-saffron);
  letter-spacing: 0;
}
.eyebrow::before {
  content: '';
  width: 24px;
  height: 3px;
  border-radius: var(--radius-pill);
  background: var(--color-saffron);
}

.screen-reader-text {
  position: absolute;
  width: 1px; height: 1px;
  margin: -1px; padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

/* ── کانتینرها ────────────────────────────────────────────────────── */
.container-shop     { max-width: var(--container-shop);     margin-inline: auto; padding-inline: clamp(16px, 4vw, 32px); }
.container-content  { max-width: var(--container-content);  margin-inline: auto; padding-inline: clamp(16px, 4vw, 32px); }
.container-product  { max-width: var(--container-product);  margin-inline: auto; padding-inline: clamp(16px, 4vw, 32px); }
.container-cart     { max-width: var(--container-cart);     margin-inline: auto; padding-inline: clamp(16px, 4vw, 24px); }
.container-checkout { max-width: var(--container-checkout); margin-inline: auto; padding-inline: clamp(16px, 4vw, 24px); }
.container-form     { max-width: var(--container-form);     margin-inline: auto; padding-inline: clamp(16px, 4vw, 24px); }

/* ── Skip Link (دسترس‌پذیری) ── */
.skip-link {
  position: absolute;
  inset-inline-start: var(--sp-4);
  top: -100%;
  z-index: 100;
  padding: var(--sp-2) var(--sp-4);
  background: var(--color-pine);
  color: var(--color-cream);
  border-radius: var(--radius-sm);
  text-decoration: none;
}
.skip-link:focus { top: var(--sp-4); }

/* ==========================================================================
   هدر — محیط Shopping
   ========================================================================== */
.site-header {
  position: sticky;
  top: 0;
  z-index: 40;
  background: var(--color-cream);
  border-bottom: 1px solid var(--color-line);
}

/* نوار اطلاع‌رسانی */
.announcement-bar {
  background: var(--color-pine);
  color: var(--color-cream);
  font-size: 0.8125rem;
  font-weight: 500;
  text-align: center;
  padding-block: var(--sp-2);
}
.announcement-bar strong { color: var(--color-saffron); font-weight: 700; }

/* ردیف اصلی هدر */
.shop-header {
  display: flex;
  align-items: center;
  gap: var(--sp-6);
  padding-block: var(--sp-3);
}

/* برند: مارک + نام */
.site-branding {
  display: inline-flex;
  align-items: center;
  gap: var(--sp-3);
  text-decoration: none;
  margin-inline-end: auto;
}
.brand-mark {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: var(--radius-md);
  background: var(--color-pine);
  color: var(--color-cream);
  flex-shrink: 0;
}
.brand-mark svg { width: 24px; height: 24px; }
.brand-name {
  font-family: var(--font-display);
  font-size: 1.25rem;
  line-height: 1.2;
  color: var(--color-ink);
}
.brand-name small {
  display: block;
  font-family: var(--font-body);
  font-size: 0.6875rem;
  font-weight: 500;
  color: var(--color-ink-faint);
}

/* منوی اصلی */
.primary-nav ul {
  display: flex;
  align-items: center;
  gap: var(--sp-5);
  list-style: none;
  margin: 0;
  padding: 0;
}
.primary-nav a {
  position: relative;
  text-decoration: none;
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--color-ink-soft);
  padding-block: var(--sp-2);
  transition: color var(--dur) var(--ease);
}
.primary-nav a::after {
  content: '';
  position: absolute;
  inset-inline: 0;
  bottom: -2px;
  height: 2px;
  border-radius: var(--radius-pill);
  background: var(--color-saffron);
  transform: scaleX(0);
  transition: transform var(--dur) var(--ease);
}
.primary-nav a:hover,
.primary-nav .current-menu-item > a,
.primary-nav .current_page_item > a { color: var(--color-ink); }
.primary-nav a:hover::after,
.primary-nav .current-menu-item > a::after,
.primary-nav .current_page_item > a::after { transform: scaleX(1); }

/* اکشن‌های هدر */
.header-actions {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  margin-inline-start: auto;
}

.icon-btn {
  position: relative;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1px solid transparent;
  border-radius: var(--radius-md);
  background: transparent;
  color: var(--color-ink);
  text-decoration: none;
  cursor: pointer;
  transition: background var(--dur) var(--ease), border-color var(--dur) var(--ease);
}
.icon-btn:hover {
  background: var(--color-sand);
  border-color: var(--color-line);
}
.icon-btn svg { width: 20px; height: 20px; }

/* نشان تعداد سبد */
.cart-count {
  position: absolute;
  top: 4px;
  inset-inline-start: 2px;
  display: grid;
  place-items: center;
  min-width: 18px;
  height: 18px;
  padding-inline: 4px;
  border-radius: var(--radius-pill);
  background: var(--color-saffron);
  color: var(--color-night);
  font-size: 0.6875rem;
  font-weight: 800;
  line-height: 1;
}
.cart-count[hidden] { display: none; }

/* ==========================================================================
   هدر — محیط Transaction (سبد / پرداخت) — ایزوله، بدون ناوبری
   ========================================================================== */
.tx-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-4);
  padding-block: var(--sp-4);
}
.tx-header__meta {
  display: flex;
  align-items: center;
  gap: var(--sp-5);
}
.tx-header__meta a {
  color: var(--color-ink-soft);
  font-size: 0.875rem;
  text-decoration: none;
  transition: color var(--dur) var(--ease);
}
.tx-header__meta a:hover { color: var(--color-pine); }

.secure-note {
  display: inline-flex;
  align-items: center;
  gap: var(--sp-2);
  color: var(--color-ink-soft);
  font-size: 0.8125rem;
}
.secure-note svg { width: 16px; height: 16px; color: var(--color-moss); }

/* ==========================================================================
   دکمه‌ها
   ========================================================================== */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--sp-2);
  min-height: 48px;
  padding-inline: var(--sp-6);
  border: 1px solid transparent;
  border-radius: var(--radius-md);
  font-family: var(--font-body);
  font-size: 0.9375rem;
  font-weight: 700;
  text-decoration: none;
  cursor: pointer;
  transition: background var(--dur) var(--ease), border-color var(--dur) var(--ease), transform var(--dur) var(--ease);
}
.btn:active { transform: scale(0.98); }
.btn svg { width: 18px; height: 18px; }

.btn--primary { background: var(--color-pine); color: var(--color-cream); }
.btn--primary:hover { background: var(--color-pine-deep); }

.btn--accent { background: var(--color-saffron); color: var(--color-night); }
.btn--accent:hover { background: #e8ab45; }

.btn--ghost { background: transparent; border-color: var(--color-line); color: var(--color-ink); }
.btn--ghost:hover { border-color: var(--color-ink-faint); }

.btn--block { width: 100%; }
.btn[disabled], .btn.is-loading { opacity: 0.7; pointer-events: none; }

/* ==========================================================================
   فرم‌ها
   ========================================================================== */
input[type="text"], input[type="tel"], input[type="email"],
input[type="search"], input[type="number"], select, textarea {
  width: 100%;
  min-height: 48px;
  padding: 0 var(--sp-4);
  border: 1px solid var(--color-line);
  border-radius: var(--radius-md);
  background: var(--color-cream);
  color: var(--color-ink);
  font: inherit;
  transition: border-color var(--dur) var(--ease);
}
input:focus, select:focus, textarea:focus {
  outline: none;
  border-color: var(--color-pine);
}
.field.has-error input, .field.has-error select { border-color: var(--color-paprika); }
.field__error {
  margin-top: var(--sp-1);
  color: var(--color-paprika);
  font-size: 0.8125rem;
}

/* ==========================================================================
   بج‌ها — فقط کاربردی، نه تزئینی
   ========================================================================== */
.badge {
  display: inline-flex;
  align-items: center;
  padding: 2px 10px;
  border-radius: var(--radius-pill);
  font-size: 0.75rem;
  font-weight: 700;
}
.badge--sale    { background: var(--color-paprika); color: #fff; }
.badge--new     { background: var(--color-pine); color: var(--color-cream); }
.badge--soldout { background: var(--color-sand); color: var(--color-ink-soft); }

/* ==========================================================================
   قیمت — واضح‌تر از اطلاعات ثانویه
   ========================================================================== */
.price { font-weight: 800; font-size: 1.0625rem; color: var(--color-ink); }
.price del {
  color: var(--color-ink-faint);
  font-weight: 400;
  font-size: 0.875em;
  margin-inline-end: var(--sp-2);
}
.price ins { text-decoration: none; color: var(--color-paprika); }

/* ==========================================================================
   کارت محصول — Image → Name → Price → Action
   ========================================================================== */
.product-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--sp-5);
}
@media (max-width: 1024px) { .product-grid { grid-template-columns: repeat(3, 1fr); } }
@media (max-width: 720px)  { .product-grid { grid-template-columns: repeat(2, 1fr); gap: var(--sp-3); } }

.product-card {
  background: var(--color-cream);
  border: 1px solid var(--color-line);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: border-color var(--dur) var(--ease);
}
.product-card:hover { border-color: var(--color-ink-faint); }
.product-card .product-card__media { aspect-ratio: 1; overflow: hidden; background: var(--color-sand); }
.product-card .product-card__media img {
  width: 100%; height: 100%; object-fit: cover;
  transition: transform 0.4s var(--ease);
}
.product-card:hover .product-card__media img { transform: scale(1.03); }
.product-card__body { padding: var(--sp-4); }
.product-card__title {
  font-family: var(--font-body);
  font-size: 0.9375rem;
  font-weight: 700;
  line-height: 1.6;
}
.product-card__title a { text-decoration: none; }
.product-card__title a:hover { color: var(--color-pine); }

/* ==========================================================================
   محیط Transaction — صفحه‌های سبد و پرداخت
   ========================================================================== */
body.sohrabi-transaction .site-main { padding-block: var(--sp-7); }

.tx-title {
  font-size: clamp(1.5rem, 3vw, 2rem);
  margin-block: var(--sp-6);
}

/* ==========================================================================
   فوتر
   ========================================================================== */
.site-footer {
  margin-top: var(--sp-10);
  background: var(--color-night);
  color: var(--color-cream);
}
.footer-inner {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr 1.2fr;
  gap: var(--sp-8);
  padding-block: var(--sp-8);
}
@media (max-width: 900px) { .footer-inner { grid-template-columns: 1fr 1fr; } }
@media (max-width: 560px) { .footer-inner { grid-template-columns: 1fr; } }

.footer-brand .brand-mark { background: rgba(255, 253, 246, 0.12); }
.footer-brand .brand-name { color: var(--color-cream); }
.footer-brand .brand-name small { color: rgba(246, 241, 230, 0.55); }
.footer-brand p {
  margin-top: var(--sp-4);
  max-width: 320px;
  font-size: 0.8125rem;
  line-height: 2;
  color: rgba(246, 241, 230, 0.65);
}

.footer-nav h3 {
  font-size: 1rem;
  color: var(--color-saffron);
  margin-bottom: var(--sp-4);
}
.footer-nav ul { list-style: none; margin: 0; padding: 0; }
.footer-nav li { margin-bottom: var(--sp-2); }
.footer-nav a {
  color: rgba(246, 241, 230, 0.65);
  font-size: 0.8125rem;
  text-decoration: none;
  transition: color var(--dur) var(--ease);
}
.footer-nav a:hover { color: var(--color-saffron); }

.footer-legal {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-4);
  padding-block: var(--sp-4);
  border-top: 1px solid rgba(246, 241, 230, 0.12);
  font-size: 0.75rem;
  color: rgba(246, 241, 230, 0.45);
}
@media (max-width: 560px) { .footer-legal { flex-direction: column; text-align: center; } }

/* ==========================================================================
   پنل جستجو
   ========================================================================== */
.search-panel {
  border-bottom: 1px solid var(--color-line);
  background: var(--color-cream);
  padding-block: var(--sp-4);
}
.search-panel[hidden] { display: none; }
.search-form { display: flex; gap: var(--sp-2); }
.search-form input[type="search"] { flex: 1; }

/* ==========================================================================
   بردکرامب
   ========================================================================== */
.breadcrumb {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--sp-2);
  padding-block: var(--sp-4);
  font-size: 0.8125rem;
  color: var(--color-ink-faint);
}
.breadcrumb a { color: var(--color-ink-soft); text-decoration: none; }
.breadcrumb a:hover { color: var(--color-pine); }
.breadcrumb [aria-current="page"] { color: var(--color-ink); font-weight: 600; }

/* ==========================================================================
   تیتر بخش‌ها
   ========================================================================== */
.section-title {
  font-size: clamp(1.4rem, 3vw, 2rem);
  margin-block: var(--sp-7) var(--sp-5);
}

/* ==========================================================================
   آرشیو محصول (فروشگاه)
   ========================================================================== */
.archive-head { margin-block: var(--sp-5); max-width: 640px; }
.archive-head h1 { font-size: clamp(1.8rem, 3.4vw, 2.4rem); }
.archive-head p { margin-top: var(--sp-3); color: var(--color-ink-soft); }

.archive-layout {
  display: grid;
  grid-template-columns: 250px 1fr;
  gap: var(--sp-7);
  align-items: start;
}
.archive-sidebar { position: sticky; top: 120px; }
.archive-main { min-width: 0; }
@media (max-width: 900px) {
  .archive-layout { grid-template-columns: 1fr; }
  .archive-sidebar { position: static; }
}

/* ابزارک‌های فیلتر */
.filter-widget { margin-bottom: var(--sp-6); }
.filter-widget .widget-title {
  font-family: var(--font-body);
  font-size: 0.9375rem;
  font-weight: 800;
  margin-bottom: var(--sp-3);
  padding-bottom: var(--sp-2);
  border-bottom: 1px solid var(--color-line);
}

/* ==========================================================================
   صفحهٔ محصول
   ========================================================================== */
.product-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--sp-8);
  align-items: start;
  margin-block: var(--sp-5);
}
@media (max-width: 900px) { .product-layout { grid-template-columns: 1fr; } }

.product-gallery img {
  width: 100%;
  border-radius: var(--radius-lg);
  background: var(--color-sand);
}

.product-info .price { display: block; margin-block: var(--sp-4); font-size: 1.35rem; }

.product-trust {
  list-style: none;
  margin: var(--sp-6) 0 0;
  padding: var(--sp-5);
  background: var(--color-cream);
  border: 1px solid var(--color-line);
  border-radius: var(--radius-lg);
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
}
.product-trust li {
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  font-size: 0.875rem;
  color: var(--color-ink-soft);
}
.product-trust svg { width: 18px; height: 18px; color: var(--color-saffron); flex-shrink: 0; }

.product-tabs { margin-top: var(--sp-8); }
.related { margin-top: var(--sp-9); }

/* ==========================================================================
   برگه‌ها و محتوا
   ========================================================================== */
.page-head { margin-block: var(--sp-6) var(--sp-4); }
.entry-content { max-width: 720px; line-height: 2.1; }
.entry-content h2 { margin-block: var(--sp-8) var(--sp-4); font-size: 1.5rem; }
.entry-content p { margin-block: var(--sp-3); }

/* ==========================================================================
   حالت خالی
   ========================================================================== */
.empty-state {
  margin-block: var(--sp-9);
  padding: var(--sp-8) var(--sp-6);
  text-align: center;
  border: 1px dashed var(--color-line);
  border-radius: var(--radius-lg);
  background: var(--color-cream);
}
.empty-state__title { font-family: var(--font-display); font-size: 1.35rem; }
.empty-state__desc {
  margin: var(--sp-3) auto 0;
  max-width: 420px;
  color: var(--color-ink-soft);
  font-size: 0.875rem;
  line-height: 2;
}
.empty-state .btn { margin-top: var(--sp-5); }

/* ==========================================================================
   ریسپانسیو — هدر
   ========================================================================== */
@media (max-width: 900px) {
  .primary-nav { display: none; } /* در موبایل از منوی کشویی استفاده می‌شود */
  .shop-header { gap: var(--sp-3); }
}

/* ==========================================================================
   صفحهٔ اصلی — دقیقاً مطابق ساختار وب‌اپلیکیشن
   ========================================================================== */

/* ── ۱. Hero نامتقارن ──────────────────────────────────────────────── */
.front-hero { position: relative; overflow: hidden; }
.front-hero::before {
  content: "";
  position: absolute;
  inset: 0;
  background:
    radial-gradient(640px 420px at 88% 8%, rgb(217 150 43 / 0.16), transparent 70%),
    radial-gradient(520px 520px at 6% 92%, rgb(47 82 64 / 0.09), transparent 70%);
  pointer-events: none;
}
.front-hero__grid {
  position: relative;
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: var(--sp-7);
  align-items: center;
  padding-block: var(--sp-8) var(--sp-7);
}
.hero__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: var(--sp-2);
  margin: 0;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--color-pine);
}
.hero__eyebrow::before { content: ""; width: 28px; height: 3px; border-radius: var(--radius-pill); background: var(--color-saffron); }
.hero__title {
  margin-top: var(--sp-4);
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(2.3rem, 5vw, 3.9rem);
  line-height: 1.32;
  color: var(--color-ink);
}
.hero__accent {
  color: var(--color-saffron);
  background: linear-gradient(transparent 72%, rgb(217 150 43 / 0.28) 0);
  border-radius: 4px;
  padding-inline: 0.12em;
}
.hero__lede {
  margin-top: var(--sp-4);
  max-width: 520px;
  color: var(--color-ink-soft);
  font-size: 1.02rem;
  line-height: 2.1;
}
.hero__cta { margin-top: var(--sp-6); display: flex; flex-wrap: wrap; gap: var(--sp-3); }
.hero__meta { margin-top: var(--sp-5); display: flex; align-items: center; gap: var(--sp-2); color: var(--color-ink-soft); font-size: 0.82rem; }
.hero__meta .stars { color: var(--color-saffron); letter-spacing: 2px; }

.hero__media { position: relative; }
.hero__media-frame {
  aspect-ratio: 4 / 4.3;
  border-radius: var(--radius-xl);
  overflow: hidden;
  border: 1px solid var(--color-line-soft);
  background: var(--color-sand);
  box-shadow: var(--shadow-md);
}
.hero__media-frame img { width: 100%; height: 100%; object-fit: cover; display: block; }
.hero__fallback {
  display: grid;
  place-items: center;
  height: 100%;
  color: var(--color-pine);
  background: linear-gradient(160deg, var(--color-sand), var(--color-cream));
}
.hero__fallback .icon { width: 96px; height: 96px; opacity: 0.45; }

.hero__card {
  position: absolute;
  bottom: var(--sp-5);
  inset-inline-start: calc(-1 * var(--sp-5));
  min-width: 220px;
  padding: var(--sp-4) var(--sp-5);
  background: var(--color-cream);
  border: 1px solid var(--color-line-soft);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
}
.hero__card small { display: block; font-size: 0.72rem; font-weight: 700; color: var(--color-saffron); }
.hero__card strong { display: block; margin-top: 2px; font-family: var(--font-display); font-weight: 400; font-size: 1.15rem; color: var(--color-ink); }
.hero__card p { margin: 2px 0 0; font-size: 0.78rem; color: var(--color-ink-soft); }
.hero__stamp {
  position: absolute;
  top: var(--sp-5);
  inset-inline-end: calc(-1 * var(--sp-3));
  width: 112px;
  height: 112px;
  display: grid;
  place-items: center;
  text-align: center;
  border: 2px dashed var(--color-saffron);
  border-radius: 50%;
  background: rgb(255 253 246 / 0.92);
  color: var(--color-saffron);
  font-family: var(--font-display);
  font-size: 0.95rem;
  transform: rotate(-8deg);
  box-shadow: var(--shadow-sm);
}

/* ── ۲. نوار متحرک ادویه‌ها ────────────────────────────────────────── */
.spice-marquee {
  overflow: hidden;
  padding-block: var(--sp-3);
  background: var(--color-pine);
  color: var(--color-cream);
}
.spice-marquee__track {
  display: flex;
  width: max-content;
  animation: sohrabi-marquee 32s linear infinite;
}
.spice-marquee:hover .spice-marquee__track { animation-play-state: paused; }
.spice-marquee__item {
  display: inline-flex;
  align-items: center;
  gap: var(--sp-7);
  padding-inline-end: var(--sp-7);
  white-space: nowrap;
  font-family: var(--font-display);
  font-size: 1.05rem;
  opacity: 0.92;
}
.spice-marquee__item::after { content: "✦"; color: var(--color-saffron); font-size: 0.72em; }
@keyframes sohrabi-marquee { to { transform: translateX(50%); } }

/* ── سرفصل بخش‌ها ──────────────────────────────────────────────────── */
.front-section { padding-block: var(--sp-8); }
.section-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--sp-4);
  margin-bottom: var(--sp-6);
}
.section-head__kicker {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  margin: 0;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--color-saffron);
}
.section-head__kicker::before { content: ""; width: 24px; height: 3px; border-radius: var(--radius-pill); background: currentColor; }
.section-head__title { margin-top: var(--sp-2); font-family: var(--font-display); font-weight: 400; font-size: clamp(1.6rem, 3vw, 2.1rem); color: var(--color-ink); }
.section-head__link {
  display: inline-flex;
  align-items: center;
  gap: var(--sp-2);
  white-space: nowrap;
  color: var(--color-pine);
  font-weight: 700;
  font-size: 0.88rem;
  text-decoration: none;
  transition: color var(--dur) var(--ease);
}
.section-head__link:hover { color: var(--color-saffron); }

/* ── ۳. دسته‌بندی‌ها ───────────────────────────────────────────────── */
.cat-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--sp-5); }
.cat-card {
  display: block;
  background: var(--color-cream);
  border: 1px solid var(--color-line-soft);
  border-radius: var(--radius-lg);
  overflow: hidden;
  text-decoration: none;
  transition: transform var(--dur) var(--ease), border-color var(--dur) var(--ease), box-shadow var(--dur) var(--ease);
}
.cat-card:hover { transform: translateY(-4px); border-color: var(--color-saffron); box-shadow: var(--shadow-md); }
.cat-card__media { display: block; aspect-ratio: 1; overflow: hidden; background: var(--color-sand); }
.cat-card__media img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s var(--ease); }
.cat-card:hover .cat-card__media img { transform: scale(1.05); }
.cat-card__fallback { display: grid; place-items: center; height: 100%; font-family: var(--font-display); font-size: 3rem; color: var(--color-pine); opacity: 0.3; }
.cat-card__body { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-2); padding: var(--sp-3) var(--sp-4); }
.cat-card__name { font-weight: 700; font-size: 0.95rem; color: var(--color-ink); }
.cat-card__count { font-size: 0.72rem; color: var(--color-ink-soft); background: var(--color-sand); border-radius: var(--radius-pill); padding: 2px 10px; white-space: nowrap; }

/* ── ۴ و ۶. حلقهٔ محصولات ووکامرس (شورت‌کد و آرشیو) ────────────────── */
ul.products {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--sp-5);
  margin: 0;
  padding: 0;
  list-style: none;
}
ul.products.columns-2 { grid-template-columns: repeat(2, 1fr); }
ul.products.columns-3 { grid-template-columns: repeat(3, 1fr); }
ul.products li.product {
  position: relative;
  display: flex;
  flex-direction: column;
  background: var(--color-cream);
  border: 1px solid var(--color-line-soft);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: transform var(--dur) var(--ease), border-color var(--dur) var(--ease), box-shadow var(--dur) var(--ease);
}
ul.products li.product:hover { transform: translateY(-3px); border-color: var(--color-ink-faint); box-shadow: var(--shadow-sm); }
ul.products li.product img { aspect-ratio: 1; width: 100%; object-fit: cover; }
ul.products li.product .onsale {
  position: absolute;
  top: var(--sp-3);
  inset-inline-start: var(--sp-3);
  z-index: 2;
  background: var(--color-paprika);
  color: #fff;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 3px 12px;
  border-radius: var(--radius-pill);
}
ul.products .woocommerce-loop-product__title {
  padding: var(--sp-3) var(--sp-4) 0;
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--color-ink);
}
ul.products .woocommerce-loop-product__title a { color: inherit; text-decoration: none; }
ul.products .woocommerce-loop-product__title a:hover { color: var(--color-pine); }
ul.products li.product .star-rating { margin: var(--sp-1) var(--sp-4) 0; font-size: 0.78rem; color: var(--color-saffron); }
ul.products li.product .price { display: block; padding: var(--sp-1) var(--sp-4); color: var(--color-pine); font-weight: 800; }
ul.products li.product .price del { color: var(--color-ink-faint); font-weight: 400; font-size: 0.85em; }
ul.products li.product .price ins { text-decoration: none; }
ul.products li.product .button {
  display: flex;
  align-items: center;
  justify-content: center;
  margin: auto var(--sp-4) var(--sp-4);
  min-height: 44px;
  border-radius: var(--radius-md);
  background: var(--color-pine);
  color: var(--color-cream);
  font-weight: 700;
  font-size: 0.88rem;
  text-decoration: none;
  transition: background var(--dur) var(--ease);
}
ul.products li.product .button:hover { background: var(--color-pine-deep); color: var(--color-cream); }
ul.products li.product .added_to_cart {
  display: block;
  margin: 0 var(--sp-4) var(--sp-4);
  text-align: center;
  font-size: 0.8rem;
  color: var(--color-moss);
  text-decoration: none;
}
.woocommerce .woocommerce-notices-wrapper:empty { display: none; }

/* ── ۵. باند داستان برند ───────────────────────────────────────────── */
.front-story { position: relative; overflow: hidden; background: var(--color-pine); color: var(--color-cream); }
.front-story::before {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(520px 320px at 92% 0%, rgb(217 150 43 / 0.14), transparent 70%);
  pointer-events: none;
}
.front-story__grid { position: relative; display: grid; grid-template-columns: 1.05fr 0.95fr; gap: var(--sp-8); padding-block: var(--sp-8); }
.front-story .section-head__kicker { color: var(--color-saffron); }
.front-story__title { margin-top: var(--sp-2); font-family: var(--font-display); font-weight: 400; font-size: clamp(1.8rem, 3.4vw, 2.5rem); color: var(--color-cream); }
.front-story__text { margin-top: var(--sp-4); max-width: 540px; color: rgb(246 241 230 / 0.82); line-height: 2.15; }
.front-story__link {
  display: inline-flex;
  align-items: center;
  gap: var(--sp-2);
  margin-top: var(--sp-5);
  color: var(--color-saffron);
  font-weight: 700;
  text-decoration: none;
}
.front-story__link:hover { text-decoration: underline; text-underline-offset: 4px; }
.advantages { align-self: center; display: flex; flex-direction: column; }
.advantage { display: flex; gap: var(--sp-4); padding-block: var(--sp-4); border-top: 1px solid rgb(246 241 230 / 0.16); }
.advantage:last-child { border-bottom: 1px solid rgb(246 241 230 / 0.16); }
.advantage__num { font-family: var(--font-display); font-size: 1.6rem; line-height: 1.5; color: var(--color-saffron); }
.advantage__title { margin: 0; font-weight: 800; }
.advantage__desc { margin: var(--sp-1) 0 0; font-size: 0.86rem; line-height: 1.95; color: rgb(246 241 230 / 0.72); }

/* ── ۷. حرف مردم ───────────────────────────────────────────────────── */
.quotes-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--sp-5); }
.quote-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
  padding: var(--sp-6) var(--sp-5) var(--sp-5);
  margin: 0;
  background: var(--color-cream);
  border: 1px solid var(--color-line-soft);
  border-radius: var(--radius-lg);
}
.quote-card::before {
  content: "«";
  position: absolute;
  top: var(--sp-1);
  inset-inline-start: var(--sp-4);
  font-family: var(--font-display);
  font-size: 3.2rem;
  line-height: 1;
  color: var(--color-saffron);
  opacity: 0.45;
}
.quote-card__stars { margin: 0; color: var(--color-saffron); letter-spacing: 3px; font-size: 0.85rem; }
.quote-card__stars-off { color: var(--color-line); }
.quote-card__text { margin: 0; color: var(--color-ink-soft); font-size: 0.92rem; line-height: 2; }
.quote-card__foot {
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-2);
  padding-top: var(--sp-3);
  border-top: 1px dashed var(--color-line-soft);
}
.quote-card__author { font-weight: 800; font-size: 0.85rem; color: var(--color-ink); }
.quote-card__product a { font-size: 0.75rem; color: var(--color-pine); text-decoration: none; }
.quote-card__product a:hover { color: var(--color-saffron); }
.quotes-empty { margin: 0; text-align: center; color: var(--color-ink-soft); padding-block: var(--sp-7); }

/* ── ظاهرشدن با اسکرول ─────────────────────────────────────────────── */
.reveal { opacity: 0; transform: translateY(26px); transition: opacity 0.7s var(--ease), transform 0.7s var(--ease); }
.reveal.is-visible { opacity: 1; transform: none; }

/* ── ریسپانسیو صفحهٔ اصلی ──────────────────────────────────────────── */
@media (max-width: 1024px) {
  .cat-grid { grid-template-columns: repeat(3, 1fr); }
  ul.products, ul.products.columns-4 { grid-template-columns: repeat(3, 1fr); }
}
@media (max-width: 900px) {
  .front-hero__grid, .front-story__grid { grid-template-columns: 1fr; }
  .front-hero__grid { padding-block: var(--sp-7) var(--sp-6); }
  .hero__media { max-width: 520px; }
  .hero__card { inset-inline-start: var(--sp-4); }
  .hero__stamp { inset-inline-end: var(--sp-3); width: 96px; height: 96px; font-size: 0.85rem; }
  .quotes-grid { grid-template-columns: 1fr; }
  .section-head { flex-direction: column; align-items: flex-start; gap: var(--sp-3); }
}
@media (max-width: 720px) {
  .cat-grid { grid-template-columns: repeat(2, 1fr); gap: var(--sp-3); }
  ul.products, ul.products.columns-4, ul.products.columns-3 { grid-template-columns: repeat(2, 1fr); gap: var(--sp-3); }
  .front-section { padding-block: var(--sp-7); }
}

/* ==========================================================================
   حرکت — احترام به prefers-reduced-motion
   ========================================================================== */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
  .reveal { opacity: 1; transform: none; }
  .spice-marquee__track { animation: none; }
}
`;

export const fontsCss = `/* ==========================================================================
   فونت‌های لوکال — همراه قالب (بدون وابستگی به سرویس خارجی)
   فقط وقتی assets/fonts/vazirmatn.woff2 موجود باشد enqueue می‌شود؛
   در غیر این صورت قالب به‌صورت خودکار به Google Fonts برمی‌گردد.
   ========================================================================== */

@font-face {
  font-family: 'Vazirmatn';
  src: url('../fonts/vazirmatn.woff2') format('woff2');
  font-weight: 100 900;
  font-style: normal;
  font-display: swap;
  /* فقط نویسه‌های عربی/فارسی — لاتین به فونت سیستم سپرده می‌شود. */
  unicode-range: U+0600-06FF, U+200C-200F, U+200E-200F, U+25CC, U+06F0-06F9, U+FB50-FDFF, U+FE70-FEFF;
}

@font-face {
  font-family: 'Lalezar';
  src: url('../fonts/lalezar.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
  unicode-range: U+0600-06FF, U+200C-200F, U+06F0-06F9, U+FB50-FDFF, U+FE70-FEFF, U+0030-0039;
}
`;

export const themeJs = `/**
 * ادویه‌سرای سهرابی — JS حداقلی و پیش‌رونده
 * بدون jQuery. فقط آنچه UX لازم دارد:
 *  1. تمرکز Skip-link
 *  2. باز و بسته کردن جستجو
 *  3. منوی موبایل
 */
(function () {
  "use strict";

  /* 1. Skip-link */
  var skip = document.querySelector(".skip-link");
  if (skip) {
    skip.addEventListener("click", function (e) {
      var target = document.querySelector(skip.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.setAttribute("tabindex", "-1");
        target.focus();
      }
    });
  }

  /* 2. جستجو */
  var searchToggle = document.querySelector("[data-search-toggle]");
  var searchPanel = document.querySelector("[data-search-panel]");
  if (searchToggle && searchPanel) {
    searchToggle.addEventListener("click", function () {
      var open = searchPanel.toggleAttribute("hidden") === false;
      searchToggle.setAttribute("aria-expanded", String(open));
      if (open) {
        var input = searchPanel.querySelector("input");
        if (input) input.focus();
      }
    });
  }

  /* 3. منوی موبایل */
  var menuToggle = document.querySelector("[data-menu-toggle]");
  var mobileMenu = document.querySelector("[data-mobile-menu]");
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", function () {
      var open = mobileMenu.toggleAttribute("hidden") === false;
      menuToggle.setAttribute("aria-expanded", String(open));
    });
  }

  /* 4. ظاهرشدن بخش‌ها با اسکرول (صفحهٔ اصلی) */
  var revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length) {
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if ("IntersectionObserver" in window && !reduced) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );
      revealEls.forEach(function (el) {
        io.observe(el);
      });
    } else {
      revealEls.forEach(function (el) {
        el.classList.add("is-visible");
      });
    }
  }
})();
`;
