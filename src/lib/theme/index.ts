/**
 * مونتاژ قالب — همهٔ فایل‌های تم را در یک ساختار واحد جمع می‌کند.
 */

import { themeCss, fontsCss, themeJs } from './assets';
import {
  styleCss,
  functionsPhp,
  themeSetupPhp,
  enqueuePhp,
  woocommercePhp,
  customizerPhp,
  templateTagsPhp,
} from './core';
import {
  headerPhp,
  footerPhp,
  indexPhp,
  notFoundPhp,
  frontPagePhp,
  archiveProductPhp,
  singleProductPhp,
  siteHeaderPart,
  transactionHeaderPart,
  siteFooterPart,
  iconMortar,
  iconSearch,
  iconCart,
  iconUser,
  iconShield,
  iconTruck,
  iconLeaf,
  iconTrash,
  iconMenu,
  iconClose,
  readmeMd,
} from './templates';

export interface ThemeFile {
  path: string;
  content: string;
}

// theme.json — توکن‌های طراحی برای ویرایشگر بلوک.
const themeJson = `{
	"$schema": "https://schemas.wp.org/trunk/theme.json",
	"version": 3,
	"settings": {
		"layout": { "contentSize": "1100px", "wideSize": "1280px" },
		"color": {
			"custom": true,
			"palette": [
				{ "slug": "pine",      "color": "#2f5240", "name": "سبز کاج" },
				{ "slug": "pine-deep", "color": "#233f30", "name": "کاج تیره" },
				{ "slug": "saffron",   "color": "#d9962b", "name": "زعفرانی" },
				{ "slug": "paper",     "color": "#f6f1e6", "name": "کاغذ گرم" },
				{ "slug": "cream",     "color": "#fffdf6", "name": "کرم" },
				{ "slug": "sand",      "color": "#ece4d2", "name": "شنی" },
				{ "slug": "ink",       "color": "#29231a", "name": "مرکب" },
				{ "slug": "ink-soft",  "color": "#756a56", "name": "مرکب روشن" },
				{ "slug": "paprika",   "color": "#b23c20", "name": "پاپریکا" },
				{ "slug": "moss",      "color": "#3e7c4f", "name": "خزه" },
				{ "slug": "night",     "color": "#1b2620", "name": "شب" }
			]
		},
		"typography": {
			"fontFamilies": [
				{
					"slug": "lalezar",
					"name": "Lalezar",
					"fontFamily": "'Lalezar', 'Vazirmatn', sans-serif"
				},
				{
					"slug": "vazirmatn",
					"name": "Vazirmatn",
					"fontFamily": "'Vazirmatn', sans-serif"
				}
			],
			"fontSizes": [
				{ "slug": "small",   "size": "0.8125rem", "name": "کوچک" },
				{ "slug": "medium",  "size": "1rem",      "name": "متوسط" },
				{ "slug": "large",   "size": "1.25rem",   "name": "بزرگ" },
				{ "slug": "display", "size": "3rem",      "name": "نمایشی" }
			]
		},
		"spacing": {
			"spacingScale": { "steps": 0 },
			"spacingSizes": [
				{ "slug": "10", "size": "4px",   "name": "۴" },
				{ "slug": "20", "size": "8px",   "name": "۸" },
				{ "slug": "30", "size": "12px",  "name": "۱۲" },
				{ "slug": "40", "size": "16px",  "name": "۱۶" },
				{ "slug": "50", "size": "24px",  "name": "۲۴" },
				{ "slug": "60", "size": "32px",  "name": "۳۲" },
				{ "slug": "70", "size": "48px",  "name": "۴۸" },
				{ "slug": "80", "size": "64px",  "name": "۶۴" }
			]
		}
	},
	"styles": {
		"color": { "background": "var(--color-paper)", "text": "var(--color-ink)" },
		"typography": { "fontFamily": "var(--font-body)", "lineHeight": "1.9" }
	}
}
`;

export const THEME_FILES: ThemeFile[] = [
  // ریشه
  { path: 'style.css', content: styleCss },
  { path: 'functions.php', content: functionsPhp },
  { path: 'theme.json', content: themeJson },
  { path: 'header.php', content: headerPhp },
  { path: 'footer.php', content: footerPhp },
  { path: 'index.php', content: indexPhp },
  { path: '404.php', content: notFoundPhp },
  { path: 'front-page.php', content: frontPagePhp },

  // ماژول‌ها
  { path: 'inc/theme-setup.php', content: themeSetupPhp },
  { path: 'inc/enqueue.php', content: enqueuePhp },
  { path: 'inc/woocommerce.php', content: woocommercePhp },
  { path: 'inc/customizer.php', content: customizerPhp },
  { path: 'inc/template-tags.php', content: templateTagsPhp },

  // اجزای قالب
  { path: 'template-parts/header/site-header.php', content: siteHeaderPart },
  { path: 'template-parts/header/transaction-header.php', content: transactionHeaderPart },
  { path: 'template-parts/footer/site-footer.php', content: siteFooterPart },

  // آیکون‌ها
  { path: 'template-parts/icons/icon-mortar.php', content: iconMortar },
  { path: 'template-parts/icons/icon-search.php', content: iconSearch },
  { path: 'template-parts/icons/icon-cart.php', content: iconCart },
  { path: 'template-parts/icons/icon-user.php', content: iconUser },
  { path: 'template-parts/icons/icon-shield.php', content: iconShield },
  { path: 'template-parts/icons/icon-truck.php', content: iconTruck },
  { path: 'template-parts/icons/icon-leaf.php', content: iconLeaf },
  { path: 'template-parts/icons/icon-trash.php', content: iconTrash },
  { path: 'template-parts/icons/icon-menu.php', content: iconMenu },
  { path: 'template-parts/icons/icon-close.php', content: iconClose },

  // ووکامرس
  { path: 'woocommerce/archive-product.php', content: archiveProductPhp },
  { path: 'woocommerce/single-product.php', content: singleProductPhp },

  // دارایی‌ها
  { path: 'assets/css/theme.css', content: themeCss },
  { path: 'assets/css/fonts.css', content: fontsCss },
  { path: 'assets/js/theme.js', content: themeJs },

  // مستندات
  { path: 'README.md', content: readmeMd },
];

export const THEME_FOLDER = 'sohrabi-spice';
export const ZIP_FILENAME = 'sohrabi-spice-v1.0.2.zip';

/* ── دارایی‌های باینری که هنگام ساخت ZIP از شبکه واکشی و ضمیمه می‌شوند ──
 * اگر واکشی ناموفق باشد، قالب به‌صورت خودکار به فال‌بک خودش برمی‌گردد:
 * فونت ← Google Fonts ، تصویر Hero ← Placeholder گرافیکی. */
export const BINARY_ASSETS = [
  {
    path: 'assets/fonts/vazirmatn.woff2',
    url: 'https://cdn.jsdelivr.net/npm/@fontsource-variable/vazirmatn@5/files/vazirmatn-arabic-wght-normal.woff2',
  },
  {
    path: 'assets/fonts/lalezar.woff2',
    url: 'https://cdn.jsdelivr.net/npm/@fontsource/lalezar@5/files/lalezar-arabic-400-normal.woff2',
  },
  {
    path: 'assets/images/hero-default.png',
    url: 'https://image.qwenlm.ai/generated-images/5dfd597e-b64b-45ce-88d7-45024277a8fc/_result.png',
  },
];
