/**
 * هستهٔ تم — functions.php و ماژول‌های inc/
 * هر مسئولیت در فایل جداگانه؛ functions.php فقط بارگذاری می‌کند.
 */

export const styleCss = `/*
Theme Name:        ادویه‌سرای سهرابی
Theme URI:         https://sohrabi-spice.ir
Author:            استودیو سهرابی
Author URI:        https://sohrabi-spice.ir
Description:       قالب اختصاصی فروشگاه اینترنتی «ادویه‌سرای سهرابی» — مینیمال، پریمیوم و متمرکز بر تبدیل. دو محیط UX جداگانه: Shopping (خانه، فروشگاه، محصول) و Transaction (سبد و پرداخت ایزوله، بدون ناوبری و تبلیغ). کاملاً راست‌چین، سازگار با WooCommerce و دارای پنل تنظیمات در پیشخوان.
Version:           1.0.2
Requires at least: 6.2
Tested up to:      6.7
Requires PHP:      7.4
License:           GNU General Public License v2 or later
License URI:       http://www.gnu.org/licenses/gpl-2.0.html
Text Domain:       sohrabi
Tags:              e-commerce, rtl-language-support, custom-colors, translation-ready, woocommerce
*/

/* توکن‌های اصلی طراحی در assets/css/theme.css تعریف شده‌اند. */
`;

export const functionsPhp = `<?php
/**
 * ادویه‌سرای سهرابی — functions.php
 *
 * این فایل فقط مسئول بارگذاری ماژول‌هاست. منطق در inc/ قرار دارد:
 *  - theme-setup.php   : پشتیبانی‌ها، منوها، سایدبارها، اندازهٔ تصاویر
 *  - enqueue.php       : فونت‌ها و دارایی‌ها
 *  - woocommerce.php   : ایزوله‌سازی تراکنش، فرگمنت‌ها، گالری
 *  - customizer.php    : پنل تنظیمات قالب در پیشخوان
 *  - template-tags.php : توابع کمکی (لوگو، آیکون، کانتینر، بردکرامب)
 *
 * Business logic هرگز در تم نیست؛ مسئولیت آن با افزونه‌هاست.
 *
 * @package Sohrabi
 */

defined( 'ABSPATH' ) || exit;

define( 'SOHRABI_VERSION', '1.0.2' );
define( 'SOHRABI_DIR', get_template_directory() );
define( 'SOHRABI_URI', get_template_directory_uri() );

require_once SOHRABI_DIR . '/inc/theme-setup.php';
require_once SOHRABI_DIR . '/inc/enqueue.php';
require_once SOHRABI_DIR . '/inc/woocommerce.php';
require_once SOHRABI_DIR . '/inc/customizer.php';
require_once SOHRABI_DIR . '/inc/template-tags.php';
`;

export const themeSetupPhp = `<?php
/**
 * راه‌اندازی تم — پشتیبانی‌ها، منوها، سایدبارها و اندازهٔ تصاویر.
 *
 * @package Sohrabi
 */

defined( 'ABSPATH' ) || exit;

/**
 * پشتیبانی‌های تم و منوها.
 */
function sohrabi_setup() {
	load_theme_textdomain( 'sohrabi', SOHRABI_DIR . '/languages' );

	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'automatic-feed-links' );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'align-wide' );
	add_theme_support( 'editor-styles' );
	add_theme_support( 'wp-block-styles' );
	add_theme_support(
		'html5',
		array( 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script' )
	);
	add_theme_support( 'customize-selective-refresh-widgets' );

	// پشتیبانی WooCommerce (الزامی برای هستهٔ ووکامرس).
	add_theme_support( 'woocommerce' );
	add_theme_support( 'wc-product-gallery-zoom' );
	add_theme_support( 'wc-product-gallery-lightbox' );
	add_theme_support( 'wc-product-gallery-slider' );

	// منوها.
	register_nav_menus(
		array(
			'primary' => esc_html__( 'منوی اصلی', 'sohrabi' ),
			'footer'  => esc_html__( 'منوی پانوشت', 'sohrabi' ),
		)
	);
}
add_action( 'after_setup_theme', 'sohrabi_setup' );

/**
 * سایدبارها و ناحیه‌های ابزارک.
 */
function sohrabi_widgets_init() {
	// سایدبار فیلتر فروشگاه — برای استفاده در archive-product.
	register_sidebar(
		array(
			'name'          => esc_html__( 'فیلترهای فروشگاه', 'sohrabi' ),
			'id'            => 'shop-filters',
			'description'   => esc_html__( 'ابزارک‌های فیلتر در سایدبار صفحهٔ فروشگاه نمایش داده می‌شوند.', 'sohrabi' ),
			'before_widget' => '<section id="%1$s" class="widget filter-widget %2$s">',
			'after_widget'  => '</section>',
			'before_title'  => '<h2 class="widget-title">',
			'after_title'   => '</h2>',
		)
	);

	// ستون‌های فوتر.
	register_sidebar(
		array(
			'name'          => esc_html__( 'ستون فوتر', 'sohrabi' ),
			'id'            => 'footer-column',
			'description'   => esc_html__( 'ابزارک‌های نمایش‌داده‌شده در پانوشت سایت.', 'sohrabi' ),
			'before_widget' => '<div id="%1$s" class="footer-widget %2$s">',
			'after_widget'  => '</div>',
			'before_title'  => '<h3 class="widget-title">',
			'after_title'   => '</h3>',
		)
	);
}
add_action( 'widgets_init', 'sohrabi_widgets_init' );

/**
 * اندازهٔ تصاویر — برای جلوگیری از CLS، نسبت تصویر ثابت.
 */
function sohrabi_image_sizes() {
	// کارت محصول: مربع.
	add_image_size( 'sohrabi-product', 800, 800, true );
	// گالری محصول: مربع بزرگ.
	add_image_size( 'sohrabi-product-lg', 1200, 1200, true );
	// دسته‌بندی: مربع.
	add_image_size( 'sohrabi-category', 600, 600, true );
	// مقاله: ۱۶ به ۱۰.
	add_image_size( 'sohrabi-post', 960, 600, true );
}
add_action( 'after_setup_theme', 'sohrabi_image_sizes' );
`;

export const enqueuePhp = `<?php
/**
 * بارگذاری فونت‌ها و دارایی‌ها — versioned و بهینه.
 *
 * @package Sohrabi
 */

defined( 'ABSPATH' ) || exit;

/**
 * فونت‌های فارسی: Lalezar (تیتر) + Vazirmatn (متن).
 *
 * اولویت با فایل‌های لوکال همراه قالب است (بدون وابستگی به اینترنت و
 * مناسب هاست‌های ایران)؛ اگر فایل فونت در قالب نباشد، به‌صورت خودکار
 * از Google Fonts خوانده می‌شود.
 */
function sohrabi_fonts() {
	$local_font = get_template_directory() . '/assets/fonts/vazirmatn.woff2';

	if ( file_exists( $local_font ) ) {
		wp_enqueue_style(
			'sohrabi-fonts-local',
			SOHRABI_URI . '/assets/css/fonts.css',
			array(),
			SOHRABI_VERSION
		);
		return;
	}

	// فال‌بک: فونت ابری.
	wp_enqueue_style(
		'sohrabi-fonts',
		'https://fonts.googleapis.com/css2?family=Lalezar&family=Vazirmatn:wght@400;500;700;800&display=swap',
		array(),
		null
	);
}
add_action( 'wp_enqueue_scripts', 'sohrabi_fonts', 5 );

/**
 * استایل و اسکریپت تم.
 */
function sohrabi_assets() {
	// استایل اصلی (Design System کامل) — ذاتاً RTL-first است؛
	// هیچ نسخهٔ -rtl جداگانه‌ای لازم ندارد.
	wp_enqueue_style( 'sohrabi-style', get_stylesheet_uri(), array(), SOHRABI_VERSION );
	wp_enqueue_style( 'sohrabi-theme', SOHRABI_URI . '/assets/css/theme.css', array( 'sohrabi-style' ), SOHRABI_VERSION );

	// استایل پویا از تنظیمات پنل (customizer).
	sohrabi_customizer_css();

	// اسکریپت تم — defer و بدون وابستگی به jQuery.
	wp_enqueue_script(
		'sohrabi-theme',
		SOHRABI_URI . '/assets/js/theme.js',
		array(),
		SOHRABI_VERSION,
		array(
			'in_footer' => true,
			'strategy'  => 'defer',
		)
	);

	// پاسخ به دیدگاه‌های تودرتو.
	if ( is_singular() && comments_open() && get_option( 'thread_comments' ) ) {
		wp_enqueue_script( 'comment-reply' );
	}
}
add_action( 'wp_enqueue_scripts', 'sohrabi_assets' );
`;

export const woocommercePhp = `<?php
/**
 * یکپارچگی WooCommerce.
 *
 * اصل مهم: صفحات تراکنش (سبد، پرداخت، دریافت سفارش) از محیط Shopping
 * ایزوله می‌شوند — هدر ساده، بدون ناوبری و تبلیغ (UX isolation).
 *
 * @package Sohrabi
 */

defined( 'ABSPATH' ) || exit;

/**
 * آیا ووکامرس فعال است؟ همهٔ فراخوانی‌های WC() باید از این عبور کنند.
 */
function sohrabi_wc_active() {
	return class_exists( 'WooCommerce' );
}

/**
 * آیا صفحهٔ جاری یک صفحهٔ تراکنش است؟
 */
function sohrabi_is_transaction_page() {
	if ( ! sohrabi_wc_active() ) {
		return false;
	}
	return is_cart() || is_checkout() || is_checkout_pay_page() || is_order_received_page();
}

/**
 * ایزوله‌سازی صفحات تراکنش — حذف wrapper و سایدبار فروشگاه.
 */
function sohrabi_transaction_layout() {
	if ( ! sohrabi_is_transaction_page() ) {
		return;
	}
	remove_action( 'woocommerce_before_main_content', 'woocommerce_output_content_wrapper', 10 );
	remove_action( 'woocommerce_after_main_content', 'woocommerce_output_content_wrapper_end', 10 );
	remove_action( 'woocommerce_sidebar', 'woocommerce_get_sidebar', 10 );
}
add_action( 'template_redirect', 'sohrabi_transaction_layout' );

/**
 * فرگمنت سبد — به‌روزرسانی زندهٔ تعداد اقلام در هدر با AJAX.
 */
function sohrabi_cart_fragments( $fragments ) {
	if ( ! sohrabi_wc_active() || ! WC()->cart ) {
		return $fragments;
	}

	$count = WC()->cart->get_cart_contents_count();

	$fragments['.cart-count'] = sprintf(
		'<span class="cart-count"%s>%s</span>',
		$count ? '' : ' hidden',
		esc_html( $count )
	);

	return $fragments;
}
add_filter( 'woocommerce_add_to_cart_fragments', 'sohrabi_cart_fragments' );

/**
 * آدرس‌های امن فروشگاه — حتی اگر ووکامرس غیرفعال باشد خطا ندهد.
 */
function sohrabi_shop_url() {
	return sohrabi_wc_active() ? wc_get_page_permalink( 'shop' ) : home_url( '/' );
}

function sohrabi_cart_url() {
	return sohrabi_wc_active() ? wc_get_cart_url() : home_url( '/' );
}

function sohrabi_account_url() {
	return sohrabi_wc_active() ? wc_get_page_permalink( 'myaccount' ) : wp_login_url();
}

/**
 * تنظیمات ظریف فروشگاه.
 */
function sohrabi_woocommerce_tweaks() {
	// تعداد محصولات در هر ردیف — از تنظیمات پنل خوانده می‌شود.
	add_filter(
		'loop_shop_columns',
		function () {
			return (int) get_theme_mod( 'sohrabi_products_per_row', 4 );
		}
	);

	// تعداد محصولات در هر صفحه.
	add_filter(
		'loop_shop_per_page',
		function () {
			return (int) get_theme_mod( 'sohrabi_products_per_page', 12 );
		},
		20
	);
}
add_action( 'init', 'sohrabi_woocommerce_tweaks' );
`;

export const customizerPhp = `<?php
/**
 * پنل تنظیمات قالب — در پیشخوان: نمایش ← سفارشی‌سازی ← ادویه‌سرای سهرابی
 *
 * همهٔ رنگ‌ها و گزینه‌های کلیدی از اینجا قابل تنظیم‌اند و به‌صورت زنده
 * در قالب اعمال می‌شوند (بدون نیاز به CSS اضافه).
 *
 * @package Sohrabi
 */

defined( 'ABSPATH' ) || exit;

/**
 * ثبت بخش‌ها، تنظیمات و کنترل‌ها.
 */
function sohrabi_customize_register( $wp_customize ) {

	/* ── پنل اصلی ─────────────────────────────────────────────────── */
	$wp_customize->add_panel(
		'sohrabi_panel',
		array(
			'title'    => esc_html__( 'ادویه‌سرای سهرابی', 'sohrabi' ),
			'priority' => 30,
		)
	);

	/* ── بخش رنگ‌ها ───────────────────────────────────────────────── */
	$wp_customize->add_section(
		'sohrabi_colors',
		array(
			'title' => esc_html__( 'رنگ‌های برند', 'sohrabi' ),
			'panel' => 'sohrabi_panel',
		)
	);

	$sohrabi_colors = array(
		'sohrabi_color_pine'    => array(
			'label'   => esc_html__( 'رنگ اصلی (سبز کاج)', 'sohrabi' ),
			'default' => '#2f5240',
			'var'     => '--color-pine',
		),
		'sohrabi_color_saffron' => array(
			'label'   => esc_html__( 'رنگ تأکیدی (زعفرانی)', 'sohrabi' ),
			'default' => '#d9962b',
			'var'     => '--color-saffron',
		),
		'sohrabi_color_paper'   => array(
			'label'   => esc_html__( 'پس‌زمینه (کاغذ گرم)', 'sohrabi' ),
			'default' => '#f6f1e6',
			'var'     => '--color-paper',
		),
		'sohrabi_color_ink'     => array(
			'label'   => esc_html__( 'رنگ متن', 'sohrabi' ),
			'default' => '#29231a',
			'var'     => '--color-ink',
		),
	);

	foreach ( $sohrabi_colors as $setting_id => $args ) {
		$wp_customize->add_setting(
			$setting_id,
			array(
				'default'           => $args['default'],
				'sanitize_callback' => 'sanitize_hex_color',
				'transport'         => 'refresh',
			)
		);

		$wp_customize->add_control(
			new WP_Customize_Color_Control(
				$wp_customize,
				$setting_id,
				array(
					'label'   => $args['label'],
					'section' => 'sohrabi_colors',
				)
			)
		);
	}

	/* ── بخش هدر ──────────────────────────────────────────────────── */
	$wp_customize->add_section(
		'sohrabi_header',
		array(
			'title' => esc_html__( 'هدر و نوار اطلاع‌رسانی', 'sohrabi' ),
			'panel' => 'sohrabi_panel',
		)
	);

	$wp_customize->add_setting(
		'sohrabi_show_announcement',
		array(
			'default'           => true,
			'sanitize_callback' => 'sohrabi_sanitize_checkbox',
		)
	);
	$wp_customize->add_control(
		'sohrabi_show_announcement',
		array(
			'label'   => esc_html__( 'نمایش نوار اطلاع‌رسانی', 'sohrabi' ),
			'section' => 'sohrabi_header',
			'type'    => 'checkbox',
		)
	);

	$wp_customize->add_setting(
		'sohrabi_announcement_text',
		array(
			'default'           => esc_html__( 'ارسال رایگان برای خرید بالای ۵۰۰ هزار تومان به سراسر کشور', 'sohrabi' ),
			'sanitize_callback' => 'sanitize_text_field',
		)
	);
	$wp_customize->add_control(
		'sohrabi_announcement_text',
		array(
			'label'   => esc_html__( 'متن نوار اطلاع‌رسانی', 'sohrabi' ),
			'section' => 'sohrabi_header',
			'type'    => 'text',
		)
	);

	$wp_customize->add_setting(
		'sohrabi_brand_tagline',
		array(
			'default'           => esc_html__( 'ادویهٔ تازه، آسیابِ هفته', 'sohrabi' ),
			'sanitize_callback' => 'sanitize_text_field',
		)
	);
	$wp_customize->add_control(
		'sohrabi_brand_tagline',
		array(
			'label'   => esc_html__( 'شعار زیر نام برند', 'sohrabi' ),
			'section' => 'sohrabi_header',
			'type'    => 'text',
		)
	);

	/* ── بخش فروشگاه ──────────────────────────────────────────────── */
	$wp_customize->add_section(
		'sohrabi_shop',
		array(
			'title' => esc_html__( 'فروشگاه', 'sohrabi' ),
			'panel' => 'sohrabi_panel',
		)
	);

	$wp_customize->add_setting(
		'sohrabi_products_per_row',
		array(
			'default'           => 4,
			'sanitize_callback' => 'absint',
		)
	);
	$wp_customize->add_control(
		'sohrabi_products_per_row',
		array(
			'label'       => esc_html__( 'تعداد محصول در هر ردیف', 'sohrabi' ),
			'section'     => 'sohrabi_shop',
			'type'        => 'number',
			'input_attrs' => array(
				'min'  => 2,
				'max'  => 6,
				'step' => 1,
			),
		)
	);

	$wp_customize->add_setting(
		'sohrabi_products_per_page',
		array(
			'default'           => 12,
			'sanitize_callback' => 'absint',
		)
	);
	$wp_customize->add_control(
		'sohrabi_products_per_page',
		array(
			'label'       => esc_html__( 'تعداد محصول در هر صفحه', 'sohrabi' ),
			'section'     => 'sohrabi_shop',
			'type'        => 'number',
			'input_attrs' => array(
				'min'  => 4,
				'max'  => 48,
				'step' => 4,
			),
		)
	);

	/* ── بخش سبد و پرداخت ─────────────────────────────────────────── */
	$wp_customize->add_section(
		'sohrabi_checkout',
		array(
			'title'       => esc_html__( 'سبد خرید و پرداخت', 'sohrabi' ),
			'panel'       => 'sohrabi_panel',
			'description' => esc_html__( 'این صفحات محیط ایزولهٔ تراکنش هستند؛ تنظیمات اعتمادسازی آن‌ها اینجاست.', 'sohrabi' ),
		)
	);

	$wp_customize->add_setting(
		'sohrabi_isolate_transaction',
		array(
			'default'           => true,
			'sanitize_callback' => 'sohrabi_sanitize_checkbox',
		)
	);
	$wp_customize->add_control(
		'sohrabi_isolate_transaction',
		array(
			'label'       => esc_html__( 'ایزوله‌سازی سبد و پرداخت', 'sohrabi' ),
			'description' => esc_html__( 'با فعال‌بودن، سبد و پرداخت بدون منو و فوتر فروشگاه نمایش داده می‌شوند تا تمرکز کاربر حفظ شود.', 'sohrabi' ),
			'section'     => 'sohrabi_checkout',
			'type'        => 'checkbox',
		)
	);

	$wp_customize->add_setting(
		'sohrabi_secure_note',
		array(
			'default'           => esc_html__( 'پرداخت امن از طریق درگاه‌های معتبر بانکی', 'sohrabi' ),
			'sanitize_callback' => 'sanitize_text_field',
		)
	);
	$wp_customize->add_control(
		'sohrabi_secure_note',
		array(
			'label'   => esc_html__( 'متن اعتمادسازی پرداخت', 'sohrabi' ),
			'section' => 'sohrabi_checkout',
			'type'    => 'text',
		)
	);

	$wp_customize->add_setting(
		'sohrabi_support_link_text',
		array(
			'default'           => esc_html__( 'پشتیبانی و سوالات', 'sohrabi' ),
			'sanitize_callback' => 'sanitize_text_field',
		)
	);
	$wp_customize->add_control(
		'sohrabi_support_link_text',
		array(
			'label'   => esc_html__( 'متن لینک پشتیبانی', 'sohrabi' ),
			'section' => 'sohrabi_checkout',
			'type'    => 'text',
		)
	);

	$wp_customize->add_setting(
		'sohrabi_support_link_url',
		array(
			'default'           => '#',
			'sanitize_callback' => 'esc_url_raw',
		)
	);
	$wp_customize->add_control(
		'sohrabi_support_link_url',
		array(
			'label'   => esc_html__( 'آدرس لینک پشتیبانی', 'sohrabi' ),
			'section' => 'sohrabi_checkout',
			'type'    => 'url',
		)
	);

	/* ── بخش صفحهٔ اصلی ───────────────────────────────────────────── */
	$wp_customize->add_section(
		'sohrabi_homepage',
		array(
			'title'       => esc_html__( 'صفحهٔ اصلی', 'sohrabi' ),
			'description' => esc_html__( 'متن‌ها، تصویر Hero و بخش‌های صفحهٔ اصلی از اینجا تنظیم می‌شوند.', 'sohrabi' ),
			'panel'       => 'sohrabi_panel',
		)
	);

	$wp_customize->add_setting(
		'sohrabi_hero_eyebrow',
		array(
			'default'           => esc_html__( 'از ۱۳۴۲ · آسیابِ هفتگی', 'sohrabi' ),
			'sanitize_callback' => 'sanitize_text_field',
		)
	);
	$wp_customize->add_control(
		'sohrabi_hero_eyebrow',
		array(
			'label'   => esc_html__( 'تیتر کوچک بالای Hero', 'sohrabi' ),
			'section' => 'sohrabi_homepage',
			'type'    => 'text',
		)
	);

	$wp_customize->add_setting(
		'sohrabi_hero_title',
		array(
			'default'           => esc_html__( 'طعمِ راستهٔ عطارها، تازه تا خانهٔ شما', 'sohrabi' ),
			'sanitize_callback' => 'sanitize_text_field',
		)
	);
	$wp_customize->add_control(
		'sohrabi_hero_title',
		array(
			'label'   => esc_html__( 'تیتر اصلی Hero', 'sohrabi' ),
			'section' => 'sohrabi_homepage',
			'type'    => 'text',
		)
	);

	$wp_customize->add_setting(
		'sohrabi_hero_accent',
		array(
			'default'           => esc_html__( 'تازه', 'sohrabi' ),
			'sanitize_callback' => 'sanitize_text_field',
		)
	);
	$wp_customize->add_control(
		'sohrabi_hero_accent',
		array(
			'label'       => esc_html__( 'کلمهٔ تأکیدی تیتر', 'sohrabi' ),
			'description' => esc_html__( 'این کلمه در تیتر اصلی با رنگ زعفرانی هایلایت می‌شود.', 'sohrabi' ),
			'section'     => 'sohrabi_homepage',
			'type'        => 'text',
		)
	);

	$wp_customize->add_setting(
		'sohrabi_hero_lede',
		array(
			'default'           => esc_html__( 'از زعفران قائن تا سماق لارستان — هر آنچه می‌فروشیم، همان هفته‌ای آسیاب می‌شود که به دست شما می‌رسد. بدون رنگ، بدون اسانس، بدون تعارف.', 'sohrabi' ),
			'sanitize_callback' => 'sanitize_textarea_field',
		)
	);
	$wp_customize->add_control(
		'sohrabi_hero_lede',
		array(
			'label'   => esc_html__( 'توضیح زیر تیتر Hero', 'sohrabi' ),
			'section' => 'sohrabi_homepage',
			'type'    => 'textarea',
		)
	);

	$wp_customize->add_setting(
		'sohrabi_hero_cta_label',
		array(
			'default'           => esc_html__( 'مشاهدهٔ محصولات', 'sohrabi' ),
			'sanitize_callback' => 'sanitize_text_field',
		)
	);
	$wp_customize->add_control(
		'sohrabi_hero_cta_label',
		array(
			'label'   => esc_html__( 'متن دکمهٔ اصلی Hero', 'sohrabi' ),
			'section' => 'sohrabi_homepage',
			'type'    => 'text',
		)
	);

	$wp_customize->add_setting(
		'sohrabi_hero_image',
		array(
			'default'           => '',
			'sanitize_callback' => 'absint',
		)
	);
	$wp_customize->add_control(
		new WP_Customize_Image_Control(
			$wp_customize,
			'sohrabi_hero_image',
			array(
				'label'       => esc_html__( 'تصویر Hero', 'sohrabi' ),
				'description' => esc_html__( 'ترجیحاً تصویر مربع یا عمودی از ادویه‌ها با پس‌زمینهٔ روشن.', 'sohrabi' ),
				'section'     => 'sohrabi_homepage',
			)
		)
	);

	$wp_customize->add_setting(
		'sohrabi_featured_title',
		array(
			'default'           => esc_html__( 'دست‌چینِ سهرابی', 'sohrabi' ),
			'sanitize_callback' => 'sanitize_text_field',
		)
	);
	$wp_customize->add_control(
		'sohrabi_featured_title',
		array(
			'label'       => esc_html__( 'تیتر بخش محصولات ویژه', 'sohrabi' ),
			'description' => esc_html__( 'محصولاتی که در ووکامرس «ویژه» علامت‌گذاری شده‌اند اینجا نمایش داده می‌شوند.', 'sohrabi' ),
			'section'     => 'sohrabi_homepage',
			'type'        => 'text',
		)
	);

	$wp_customize->add_setting(
		'sohrabi_bestsellers_title',
		array(
			'default'           => esc_html__( 'پرفروش‌ترین‌های این ماه', 'sohrabi' ),
			'sanitize_callback' => 'sanitize_text_field',
		)
	);
	$wp_customize->add_control(
		'sohrabi_bestsellers_title',
		array(
			'label'   => esc_html__( 'تیتر بخش پرفروش‌ها', 'sohrabi' ),
			'section' => 'sohrabi_homepage',
			'type'    => 'text',
		)
	);

	$wp_customize->add_setting(
		'sohrabi_quotes_title',
		array(
			'default'           => esc_html__( 'مشتری‌ها چه می‌گویند؟', 'sohrabi' ),
			'sanitize_callback' => 'sanitize_text_field',
		)
	);
	$wp_customize->add_control(
		'sohrabi_quotes_title',
		array(
			'label'       => esc_html__( 'تیتر بخش دیدگاه‌ها', 'sohrabi' ),
			'description' => esc_html__( 'سه دیدگاه تأییدشدهٔ اخیر محصولات به‌صورت خودکار نمایش داده می‌شود.', 'sohrabi' ),
			'section'     => 'sohrabi_homepage',
			'type'        => 'text',
		)
	);

	$wp_customize->add_setting(
		'sohrabi_story_title',
		array(
			'default'           => esc_html__( 'سه نسل، یک قول', 'sohrabi' ),
			'sanitize_callback' => 'sanitize_text_field',
		)
	);
	$wp_customize->add_control(
		'sohrabi_story_title',
		array(
			'label'   => esc_html__( 'تیتر باند داستان برند', 'sohrabi' ),
			'section' => 'sohrabi_homepage',
			'type'    => 'text',
		)
	);

	$wp_customize->add_setting(
		'sohrabi_story_text',
		array(
			'default'           => esc_html__( 'سال ۱۳۴۲، حاج‌اسماعیل سهرابی در راستهٔ عطارهای بازار بزرگ تهران یک دکهِ دو متری اجاره کرد و رویش نوشت: «ادویهٔ تازه، وگرنه مفت نمی‌ارزد.» همان جمله هنوز قانون اول مغازه است. حالا همان دکه آنلاین شده؛ هر هفته فقط به‌اندازهٔ فروش آسیاب می‌کنیم و تاریخ آسیاب را روی بسته می‌زنیم.', 'sohrabi' ),
			'sanitize_callback' => 'sanitize_textarea_field',
		)
	);
	$wp_customize->add_control(
		'sohrabi_story_text',
		array(
			'label'   => esc_html__( 'متن داستان برند', 'sohrabi' ),
			'section' => 'sohrabi_homepage',
			'type'    => 'textarea',
		)
	);

	$sohrabi_adv_defaults = array(
		1 => array( __( 'تازه یا هیچ', 'sohrabi' ), __( 'ادویه‌ای که تاریخ آسیابش بیشتر از یک هفته باشد، وارد قفسه نمی‌شود.', 'sohrabi' ) ),
		2 => array( __( 'خلوصِ اثبات‌شده', 'sohrabi' ), __( 'نتیجهٔ آزمایش هر محموله منتشر می‌شود؛ بدون رنگ، بدون آرد، بدون اسانس.', 'sohrabi' ) ),
		3 => array( __( 'قولِ ساده', 'sohrabi' ), __( 'راضی نبودید، تا ۷ روز پس می‌گیریم. بدون فرم و بدون سؤال.', 'sohrabi' ) ),
	);

	foreach ( $sohrabi_adv_defaults as $num => $defaults ) {
		$wp_customize->add_setting(
			'sohrabi_adv_' . $num . '_title',
			array(
				'default'           => $defaults[0],
				'sanitize_callback' => 'sanitize_text_field',
			)
		);
		$wp_customize->add_control(
			'sohrabi_adv_' . $num . '_title',
			array(
				/* translators: %d: شمارهٔ مزیت */
				'label'   => sprintf( esc_html__( 'مزیت %d — عنوان', 'sohrabi' ), $num ),
				'section' => 'sohrabi_homepage',
				'type'    => 'text',
			)
		);

		$wp_customize->add_setting(
			'sohrabi_adv_' . $num . '_desc',
			array(
				'default'           => $defaults[1],
				'sanitize_callback' => 'sanitize_textarea_field',
			)
		);
		$wp_customize->add_control(
			'sohrabi_adv_' . $num . '_desc',
			array(
				/* translators: %d: شمارهٔ مزیت */
				'label'   => sprintf( esc_html__( 'مزیت %d — توضیح', 'sohrabi' ), $num ),
				'section' => 'sohrabi_homepage',
				'type'    => 'textarea',
			)
		);
	}

	/* ── بخش پانوشت ───────────────────────────────────────────────── */
	$wp_customize->add_section(
		'sohrabi_footer',
		array(
			'title' => esc_html__( 'پانوشت', 'sohrabi' ),
			'panel' => 'sohrabi_panel',
		)
	);

	$wp_customize->add_setting(
		'sohrabi_footer_about',
		array(
			'default'           => esc_html__( 'از ۱۳۴۲ در بازار بزرگ تهران؛ سه نسل است که ادویهٔ تازهٔ آسیاب‌شده را به خانه‌ها می‌رسانیم.', 'sohrabi' ),
			'sanitize_callback' => 'sanitize_textarea_field',
		)
	);
	$wp_customize->add_control(
		'sohrabi_footer_about',
		array(
			'label'   => esc_html__( 'متن معرفی در پانوشت', 'sohrabi' ),
			'section' => 'sohrabi_footer',
			'type'    => 'textarea',
		)
	);

	$wp_customize->add_setting(
		'sohrabi_footer_copyright',
		array(
			'default'           => esc_html__( 'ادویه‌سرای سهرابی — همهٔ حقوق محفوظ است.', 'sohrabi' ),
			'sanitize_callback' => 'sanitize_text_field',
		)
	);
	$wp_customize->add_control(
		'sohrabi_footer_copyright',
		array(
			'label'   => esc_html__( 'متن کپی‌رایت', 'sohrabi' ),
			'section' => 'sohrabi_footer',
			'type'    => 'text',
		)
	);

	$wp_customize->add_setting(
		'sohrabi_footer_signoff',
		array(
			'default'           => esc_html__( 'ساخته‌شده با وسواس، مثل خودِ ادویه‌ها.', 'sohrabi' ),
			'sanitize_callback' => 'sanitize_text_field',
		)
	);
	$wp_customize->add_control(
		'sohrabi_footer_signoff',
		array(
			'label'   => esc_html__( 'جملهٔ پایانی پانوشت', 'sohrabi' ),
			'section' => 'sohrabi_footer',
			'type'    => 'text',
		)
	);
}
add_action( 'customize_register', 'sohrabi_customize_register' );

/**
 * اعتبارسنجی checkbox.
 */
function sohrabi_sanitize_checkbox( $checked ) {
	return ( ( isset( $checked ) && true === (bool) $checked ) ? true : false );
}

/**
 * خروجی CSS پویا از تنظیمات پنل — متغیرهای رنگ را بازنویسی می‌کند.
 */
function sohrabi_customizer_css() {
	$css_vars = array(
		'--color-pine'    => get_theme_mod( 'sohrabi_color_pine', '#2f5240' ),
		'--color-saffron' => get_theme_mod( 'sohrabi_color_saffron', '#d9962b' ),
		'--color-paper'   => get_theme_mod( 'sohrabi_color_paper', '#f6f1e6' ),
		'--color-ink'     => get_theme_mod( 'sohrabi_color_ink', '#29231a' ),
	);

	$css = ':root {';
	foreach ( $css_vars as $var => $value ) {
		$css .= $var . ':' . esc_attr( $value ) . ';';
	}
	$css .= '}';

	wp_add_inline_style( 'sohrabi-theme', $css );
}
`;

export const templateTagsPhp = `<?php
/**
 * توابع کمکی قالب — لوگو، آیکون، کانتینر، بردکرامب.
 *
 * @package Sohrabi
 */

defined( 'ABSPATH' ) || exit;

/**
 * نمایش لوگو (مارک + نام برند + شعار).
 *
 * @param bool $light نسخهٔ روشن برای پس‌زمینهٔ تیره.
 */
function sohrabi_logo( $light = false ) {
	$tagline = get_theme_mod( 'sohrabi_brand_tagline', esc_html__( 'ادویهٔ تازه، آسیابِ هفته', 'sohrabi' ) );
	?>
	<a class="site-branding" href="<?php echo esc_url( home_url( '/' ) ); ?>" rel="home">
		<span class="brand-mark" aria-hidden="true">
			<?php sohrabi_icon( 'mortar' ); ?>
		</span>
		<span class="brand-name">
			<?php echo esc_html( get_bloginfo( 'name' ) ); ?>
			<?php if ( $tagline ) : ?>
				<small><?php echo esc_html( $tagline ); ?></small>
			<?php endif; ?>
		</span>
	</a>
	<?php
}

/**
 * نمایش آیکون SVG از template-parts/icons.
 *
 * @param string $name نام آیکون (shield, cart, user, truck, leaf, trash, mortar, search).
 */
function sohrabi_icon( $name ) {
	get_template_part( 'template-parts/icons/icon', sanitize_key( $name ) );
}

/**
 * کلاس کانتینر بر اساس نوع صفحه.
 *
 * @param string $type یکی از: shop, content, product, cart, checkout, form.
 * @return string کلاس CSS کانتینر.
 */
function sohrabi_container_class( $type = 'shop' ) {
	$allowed = array( 'shop', 'content', 'product', 'cart', 'checkout', 'form' );
	$type    = in_array( $type, $allowed, true ) ? $type : 'shop';
	return 'container-' . $type;
}

/**
 * بردکرامب سادهٔ تم — سبک و بدون وابستگی.
 */
function sohrabi_breadcrumb() {
	if ( is_front_page() ) {
		return;
	}
	?>
	<nav class="breadcrumb" aria-label="<?php esc_attr_e( 'مسیر صفحه', 'sohrabi' ); ?>">
		<a href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php esc_html_e( 'خانه', 'sohrabi' ); ?></a>
		<?php if ( is_shop() || is_product_category() || is_product() ) : ?>
			<span aria-hidden="true">/</span>
			<a href="<?php echo esc_url( sohrabi_shop_url() ); ?>"><?php esc_html_e( 'فروشگاه', 'sohrabi' ); ?></a>
		<?php endif; ?>
		<?php if ( is_product_category() || is_product() ) : ?>
			<span aria-hidden="true">/</span>
			<?php
			$terms = get_the_terms( get_the_ID(), 'product_cat' );
			if ( ! is_wp_error( $terms ) && ! empty( $terms ) ) :
				$term = $terms[0];
				?>
				<a href="<?php echo esc_url( get_term_link( $term ) ); ?>"><?php echo esc_html( $term->name ); ?></a>
			<?php endif; ?>
		<?php endif; ?>
		<?php if ( ! is_shop() ) : ?>
			<span aria-hidden="true">/</span>
			<span aria-current="page"><?php the_title(); ?></span>
		<?php endif; ?>
	</nav>
	<?php
}

/**
 * تعداد اقلام سبد برای نمایش در هدر.
 */
function sohrabi_cart_count() {
	if ( ! sohrabi_wc_active() || ! WC()->cart ) {
		return 0;
	}
	return WC()->cart->get_cart_contents_count();
}

/**
 * تبدیل عدد لاتین به فارسی (با امکان صفرِ پیرو برای شماره‌گذاری مثل ۰۱).
 *
 * @param int $number    عدد ورودی.
 * @param int $min_width حداقل تعداد رقم (با ۰ فارسی پر می‌شود).
 * @return string
 */
function sohrabi_persian_num( $number, $min_width = 0 ) {
	$persian = array( '۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹' );
	$str     = str_replace( range( 0, 9 ), $persian, (string) intval( $number ) );

	while ( mb_strlen( $str ) < (int) $min_width ) {
		$str = '۰' . $str;
	}

	return $str;
}

/**
 * جایگزین منوی پانوشت — وقتی هنوز منویی ساخته نشده، لینک‌های پایه را نشان می‌دهد.
 */
function sohrabi_footer_menu_fallback() {
	echo '<ul>';
	printf(
		'<li><a href="%s">%s</a></li>',
		esc_url( home_url( '/' ) ),
		esc_html__( 'خانه', 'sohrabi' )
	);
	printf(
		'<li><a href="%s">%s</a></li>',
		esc_url( sohrabi_shop_url() ),
		esc_html__( 'فروشگاه', 'sohrabi' )
	);
	echo '</ul>';
}

/**
 * خواندن یک تنظیم از پنل سفارشی‌سازی همراه با مقدار پیش‌فرض.
 *
 * @param string $key     نام تنظیم بدون پیشوند (مثلاً hero_title).
 * @param string $default مقدار پیش‌فرض.
 * @return string
 */
function sohrabi_get_opt( $key, $default = '' ) {
	$value = get_theme_mod( 'sohrabi_' . $key, $default );
	if ( '' === $value || false === $value ) {
		return $default;
	}
	return $value;
}
`;
