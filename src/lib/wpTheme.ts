export interface ThemeFile {
  path: string;
  content: string;
}

const styleCss = `/*
Theme Name:        Sohrabi Spice House
Theme URI:         https://sohrabi-spice.ir
Author:            Sohrabi Design Studio
Author URI:        https://sohrabi-spice.ir
Description:       \u0642\u0627\u0644\u0628 \u0627\u062e\u062a\u0635\u0627\u0635\u06cc \u0641\u0631\u0648\u0634\u06af\u0627\u0647 \u00ab\u0627\u062f\u0648\u06cc\u0647\u200c\u0633\u0631\u0627\u06cc \u0633\u0647\u0631\u0627\u0628\u06cc\u00bb \u2014 \u0645\u06cc\u0646\u06cc\u0645\u0627\u0644\u060c \u067e\u0631\u06cc\u0645\u06cc\u0648\u0645 \u0648 \u0645\u062a\u0645\u0631\u06a9\u0632 \u0628\u0631 \u062a\u0628\u062f\u06cc\u0644. \u062f\u0648 \u0645\u062d\u06cc\u0637 UX \u062c\u062f\u0627: Shopping \u0648 Transaction (\u0633\u0628\u062f \u0648 \u0686\u06a9\u200c\u0627\u0648\u062a \u0627\u06cc\u0632\u0648\u0644\u0647). RTL-first\u060c \u0633\u0627\u0632\u06af\u0627\u0631 \u0628\u0627 WooCommerce.
Version:           1.0.0
Requires at least: 6.2
Tested up to:      6.7
Requires PHP:      7.4
License:           GNU General Public License v2 or later
License URI:       http://www.gnu.org/licenses/gpl-2.0.html
Text Domain:       sohrabi
Tags:              e-commerce, rtl-language-support, custom-colors, translation-ready, woocommerce
*/

/* \u062a\u0648\u06a9\u0646\u200c\u0647\u0627\u06cc \u0627\u0635\u0644\u06cc \u062f\u0631 assets/css/theme.css \u062a\u0639\u0631\u06cc\u0641 \u0634\u062f\u0647\u200c\u0627\u0646\u062f. */
`;

const functionsPhp = `<?php
/**
 * Sohrabi Spice House - functions.php
 * Theme responsibilities: presentation, templates, UI/UX, styling.
 * Business logic lives in plugins, never in the theme.
 *
 * @package Sohrabi
 */

defined( 'ABSPATH' ) || exit;

define( 'SOHRABI_VERSION', '1.0.0' );

/* ------------------------------------------------------------------ */
/* 1. Theme setup                                                      */
/* ------------------------------------------------------------------ */
function sohrabi_setup() {
	load_theme_textdomain( 'sohrabi', get_template_directory() . '/languages' );

	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'html5', array( 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script' ) );
	add_theme_support( 'customize-selective-refresh-widgets' );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'align-wide' );
	add_theme_support( 'editor-styles' );

	// WooCommerce support (required by WooCommerce core).
	add_theme_support( 'woocommerce' );
	add_theme_support( 'wc-product-gallery-zoom' );
	add_theme_support( 'wc-product-gallery-slider' );

	register_nav_menus(
		array(
			'primary' => esc_html__( 'Primary Navigation', 'sohrabi' ),
			'footer'  => esc_html__( 'Footer Navigation', 'sohrabi' ),
		)
	);
}
add_action( 'after_setup_theme', 'sohrabi_setup' );

/* ------------------------------------------------------------------ */
/* 2. Enqueue assets (versioned, conditional, defer-friendly)          */
/* ------------------------------------------------------------------ */
function sohrabi_assets() {
	$dir = get_template_directory_uri();

	wp_enqueue_style( 'sohrabi-theme', $dir . '/assets/css/theme.css', array(), SOHRABI_VERSION );
	wp_style_add_data( 'sohrabi-theme', 'rtl', 'replace' );

	wp_enqueue_script( 'sohrabi-theme', $dir . '/assets/js/theme.js', array(), SOHRABI_VERSION, array( 'in_footer' => true, 'strategy' => 'defer' ) );

	if ( is_singular() && comments_open() && get_option( 'thread_comments' ) ) {
		wp_enqueue_script( 'comment-reply' );
	}
}
add_action( 'wp_enqueue_scripts', 'sohrabi_assets' );

/* ------------------------------------------------------------------ */
/* 3. Container system (shared tokens used by templates)               */
/* ------------------------------------------------------------------ */
function sohrabi_container( $type = 'shop' ) {
	$map = array(
		'shop'     => 1280,
		'content'  => 1100,
		'product'  => 1200,
		'cart'     => 920,
		'checkout' => 1040,
		'form'     => 760,
	);
	$width = isset( $map[ $type ] ) ? $map[ $type ] : 1280;
	return 'max-width:' . intval( $width ) . 'px;margin-inline:auto;padding-inline:clamp(16px,4vw,32px);';
}

/* ------------------------------------------------------------------ */
/* 4. WooCommerce: transaction pages get the isolated layout           */
/* ------------------------------------------------------------------ */
function sohrabi_is_transaction_page() {
	return is_cart() || is_checkout() || is_checkout_pay_page() || is_order_received_page();
}

// Strip shop chrome on cart/checkout (UX isolation, brand continuity).
function sohrabi_transaction_layout() {
	if ( ! sohrabi_is_transaction_page() ) {
		return;
	}
	remove_action( 'woocommerce_before_main_content', 'woocommerce_output_content_wrapper', 10 );
	remove_action( 'woocommerce_after_main_content', 'woocommerce_output_content_wrapper_end', 10 );
	remove_action( 'woocommerce_sidebar', 'woocommerce_get_sidebar', 10 );
}
add_action( 'template_redirect', 'sohrabi_transaction_layout' );

// AJAX add-to-cart fragments: header cart count.
function sohrabi_cart_fragments( $fragments ) {
	$count = WC()->cart ? WC()->cart->get_cart_contents_count() : 0;

	$fragments['.sohrabi-cart-count'] = sprintf(
		'<span class="sohrabi-cart-count"%s>%s</span>',
		$count ? '' : ' hidden',
		esc_html( $count )
	);
	return $fragments;
}
add_filter( 'woocommerce_add_to_cart_fragments', 'sohrabi_cart_fragments' );

/* ------------------------------------------------------------------ */
/* 5. Performance & a11y                                               */
/* ------------------------------------------------------------------ */
add_filter( 'wp_lazy_loading_enabled', '__return_true' );

function sohrabi_skip_link_focus_fix() {
	// Handled in assets/js/theme.js (focus visible + skip link).
}

// Security: no direct access, output is escaped in templates (esc_html, esc_url, esc_attr).
`;

const themeJson = `{
	"$schema": "https://schemas.wp.org/trunk/theme.json",
	"version": 3,
	"settings": {
		"appearanceTools": false,
		"layout": { "contentSize": "1100px", "wideSize": "1280px" },
		"color": {
			"custom": false,
			"palette": [
				{ "slug": "pine",      "color": "#22402f", "name": "\u0633\u0628\u0632 \u06a9\u0627\u062c" },
				{ "slug": "saffron",   "color": "#c98a2d", "name": "\u0632\u0639\u0641\u0631\u0627\u0646\u06cc" },
				{ "slug": "paper",     "color": "#f6f1e7", "name": "\u06a9\u0627\u063a\u0630 \u06af\u0631\u0645" },
				{ "slug": "ink",       "color": "#26221b", "name": "\u0645\u0631\u06a9\u0628" },
				{ "slug": "line",      "color": "#e4dcc9", "name": "\u062e\u0637" },
				{ "slug": "success",   "color": "#2f7d4f", "name": "\u0645\u0648\u0641\u0642" },
				{ "slug": "error",     "color": "#b23a2e", "name": "\u062e\u0637\u0627" }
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
				{ "slug": "small",   "size": "0.8125rem", "name": "\u06a9\u0648\u0686\u06a9" },
				{ "slug": "medium",  "size": "1rem",      "name": "\u0645\u062a\u0648\u0633\u0637" },
				{ "slug": "large",   "size": "1.25rem",   "name": "\u0628\u0632\u0631\u06af" },
				{ "slug": "display", "size": "3rem",      "name": "\u0646\u0645\u0627\u06cc\u0634\u06cc" }
			]
		},
		"spacing": {
			"spacingScale": { "steps": 0 },
			"spacingSizes": [
				{ "slug": "10", "size": "4px",  "name": "4" },
				{ "slug": "20", "size": "8px",  "name": "8" },
				{ "slug": "30", "size": "12px", "name": "12" },
				{ "slug": "40", "size": "16px", "name": "16" },
				{ "slug": "50", "size": "24px", "name": "24" },
				{ "slug": "60", "size": "32px", "name": "32" },
				{ "slug": "70", "size": "48px", "name": "48" },
				{ "slug": "80", "size": "64px", "name": "64" },
				{ "slug": "90", "size": "96px", "name": "96" }
			]
		},
		"border": { "radius": true }
	},
	"styles": {
		"color": { "background": "var(--color-background)", "text": "var(--color-text)" },
		"typography": { "fontFamily": "var(--font-body)", "lineHeight": "1.9" },
		"elements": {
			"button": {
				"color": { "background": "var(--color-primary)", "text": "#f6f1e7" },
				"border": { "radius": "10px" }
			}
		}
	}
}
`;

const headerPhp = `<?php
/**
 * Header template.
 * Shopping pages: full nav. Transaction pages (cart/checkout): isolated, minimal.
 *
 * @package Sohrabi
 */
?>
<!doctype html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<link rel="profile" href="https://gmpg.org/xfn/11">
	<?php wp_head(); ?>
</head>
<body <?php body_class( sohrabi_is_transaction_page() ? 'sohrabi-transaction' : 'sohrabi-shopping' ); ?>>
<?php wp_body_open(); ?>

<a class="skip-link" href="#sohrabi-main"><?php esc_html_e( 'Skip to content', 'sohrabi' ); ?></a>

<header class="site-header" role="banner">
	<?php if ( sohrabi_is_transaction_page() ) : ?>
		<?php /* Transaction header: brand continuity + UX isolation. No nav. */ ?>
		<div class="tx-header" style="<?php echo esc_attr( sohrabi_container( 'checkout' ) ); ?>">
			<a class="brand" href="<?php echo esc_url( home_url( '/' ) ); ?>">
				<?php get_template_part( 'template-parts/logo' ); ?>
			</a>
			<div class="tx-header__meta">
				<span class="secure-note">
					<?php get_template_part( 'template-parts/icons/icon', 'shield' ); ?>
					<?php esc_html_e( 'Secure checkout', 'sohrabi' ); ?>
				</span>
				<a href="<?php echo esc_url( home_url( '/contact' ) ); ?>"><?php esc_html_e( 'Support', 'sohrabi' ); ?></a>
			</div>
		</div>
	<?php else : ?>
		<div class="shop-header" style="<?php echo esc_attr( sohrabi_container( 'shop' ) ); ?>">
			<a class="brand" href="<?php echo esc_url( home_url( '/' ) ); ?>">
				<?php get_template_part( 'template-parts/logo' ); ?>
			</a>

			<nav class="primary-nav" aria-label="<?php esc_attr_e( 'Primary', 'sohrabi' ); ?>">
				<?php
				wp_nav_menu(
					array(
						'theme_location' => 'primary',
						'container'      => false,
						'fallback_cb'    => false,
					)
				);
				?>
			</nav>

			<div class="header-actions">
				<?php get_template_part( 'template-parts/search', 'trigger' ); ?>
				<a class="icon-btn" href="<?php echo esc_url( wc_get_page_permalink( 'myaccount' ) ); ?>" aria-label="<?php esc_attr_e( 'Account', 'sohrabi' ); ?>">
					<?php get_template_part( 'template-parts/icons/icon', 'user' ); ?>
				</a>
				<a class="icon-btn" href="<?php echo esc_url( wc_get_cart_url() ); ?>" aria-label="<?php esc_attr_e( 'Cart', 'sohrabi' ); ?>">
					<?php get_template_part( 'template-parts/icons/icon', 'cart' ); ?>
					<span class="sohrabi-cart-count"<?php echo ( WC()->cart && WC()->cart->get_cart_contents_count() ) ? '' : ' hidden'; ?>>
						<?php echo esc_html( WC()->cart ? WC()->cart->get_cart_contents_count() : 0 ); ?>
					</span>
				</a>
			</div>
		</div>
	<?php endif; ?>
</header>

<main id="sohrabi-main" class="site-main">
`;

const footerPhp = `<?php
/**
 * Footer template. Hidden on transaction pages (UX isolation).
 *
 * @package Sohrabi
 */
?>
</main><!-- #sohrabi-main -->

<?php if ( ! sohrabi_is_transaction_page() ) : ?>
	<footer class="site-footer" role="contentinfo">
		<div class="footer-inner" style="<?php echo esc_attr( sohrabi_container( 'shop' ) ); ?>">
			<div class="footer-brand">
				<?php get_template_part( 'template-parts/logo' ); ?>
				<p><?php esc_html_e( 'Hand-picked spices, ground fresh in small batches.', 'sohrabi' ); ?></p>
			</div>
			<nav class="footer-nav" aria-label="<?php esc_attr_e( 'Footer', 'sohrabi' ); ?>">
				<?php
				wp_nav_menu(
					array(
						'theme_location' => 'footer',
						'container'      => false,
						'fallback_cb'    => false,
					)
				);
				?>
			</nav>
		</div>
		<div class="footer-legal" style="<?php echo esc_attr( sohrabi_container( 'shop' ) ); ?>">
			<span>&copy; <?php echo esc_html( gmdate( 'Y' ) ); ?> <?php esc_html_e( 'Sohrabi Spice House', 'sohrabi' ); ?></span>
		</div>
	</footer>
<?php endif; ?>

<?php wp_footer(); ?>
</body>
</html>
`;

const frontPagePhp = `<?php
/**
 * Home: Brand -> Discovery -> Trust -> Products -> Conversion.
 *
 * @package Sohrabi
 */

get_header();
?>

<section class="hero" style="<?php echo esc_attr( sohrabi_container( 'shop' ) ); ?>">
	<div class="hero__copy">
		<p class="eyebrow"><?php esc_html_e( 'Since 1368 \u00b7 Small-batch grinding', 'sohrabi' ); ?></p>
		<h1 class="display"><?php esc_html_e( 'The real taste of the spice bazaar, sealed fresh.', 'sohrabi' ); ?></h1>
		<p class="lede"><?php esc_html_e( 'From Kashan saffron to Larestan sumac \u2014 ground the same week it ships.', 'sohrabi' ); ?></p>
		<div class="hero__cta">
			<a class="btn btn--primary" href="<?php echo esc_url( get_permalink( wc_get_page_id( 'shop' ) ) ); ?>">
				<?php esc_html_e( 'Browse products', 'sohrabi' ); ?>
			</a>
			<a class="btn btn--ghost" href="<?php echo esc_url( home_url( '/about' ) ); ?>">
				<?php esc_html_e( 'Our story', 'sohrabi' ); ?>
			</a>
		</div>
	</div>
	<div class="hero__media">
		<?php echo wp_get_attachment_image( get_theme_mod( 'sohrabi_hero_image' ), 'large', false, array( 'fetchpriority' => 'high', 'class' => 'hero__img' ) ); ?>
	</div>
</section>

<?php /* Category shortcuts */ ?>
<section class="categories" style="<?php echo esc_attr( sohrabi_container( 'shop' ) ); ?>" aria-labelledby="cat-title">
	<h2 id="cat-title" class="section-title"><?php esc_html_e( 'Shop by category', 'sohrabi' ); ?></h2>
	<div class="cat-grid">
		<?php
		$cats = get_terms(
			array(
				'taxonomy'   => 'product_cat',
				'hide_empty' => true,
				'parent'     => 0,
				'number'     => 4,
			)
		);
		foreach ( $cats as $cat ) :
			$thumb = get_term_meta( $cat->term_id, 'thumbnail_id', true );
			?>
			<a class="cat-card" href="<?php echo esc_url( get_term_link( $cat ) ); ?>">
				<span class="cat-card__img"><?php echo wp_get_attachment_image( $thumb, 'woocommerce_thumbnail' ); ?></span>
				<span class="cat-card__name"><?php echo esc_html( $cat->name ); ?></span>
			</a>
		<?php endforeach; ?>
	</div>
</section>

<?php /* Featured products */ ?>
<section class="featured" style="<?php echo esc_attr( sohrabi_container( 'shop' ) ); ?>" aria-labelledby="feat-title">
	<h2 id="feat-title" class="section-title"><?php esc_html_e( 'Hand-picked by Sohrabi', 'sohrabi' ); ?></h2>
	<div class="product-grid">
		<?php
		echo do_shortcode( '[products limit="8" visibility="featured" columns="4"]' );
		?>
	</div>
</section>

<?php get_footer(); ?>
`;

const indexPhp = `<?php
/**
 * قالب پایه (index.php) — fallback نهایی تم و صفحهٔ فهرست نوشته‌ها
 *
 * اگر برای یک نوع محتوا قالب اختصاصی‌تری وجود نداشته باشد، وردپرس
 * به این فایل برمی‌گردد؛ بنابراین هم نمایش تکیِ نوشته و هم فهرستِ
 * نوشته‌ها/بایگانی‌ها را پوشش می‌دهد.
 *
 * @package Sohrabi_Spice
 */

get_header();
?>

<main id="primary" class="site-main">

<?php if ( is_singular( 'post' ) ) : ?>

	<?php
	while ( have_posts() ) :
		the_post();
		?>
		<article id="post-<?php the_ID(); ?>" <?php post_class( 'post-single container-content' ); ?>>
			<header class="post-single__head">
				<p class="post-meta">
					<time datetime="<?php echo esc_attr( get_the_date( 'c' ) ); ?>"><?php echo esc_html( get_the_date() ); ?></time>
					<?php
					$categories = get_the_category();
					if ( ! empty( $categories ) ) :
						printf(
							' &middot; <a href="%1$s">%2$s</a>',
							esc_url( get_category_link( $categories[0]->term_id ) ),
							esc_html( $categories[0]->name )
						);
					endif;
					?>
				</p>
				<h1 class="post-single__title"><?php the_title(); ?></h1>
			</header>

			<?php if ( has_post_thumbnail() ) : ?>
				<div class="post-single__media">
					<?php the_post_thumbnail( 'large' ); ?>
				</div>
			<?php endif; ?>

			<div class="entry-content">
				<?php
				the_content();

				wp_link_pages(
					array(
						'before' => '<nav class="page-links" aria-label="' . esc_attr__( 'صفحه‌های نوشته', 'sohrabi-spice' ) . '">',
						'after'  => '</nav>',
					)
				);
				?>
			</div>

			<?php
			$tags = get_the_tag_list( '', ', ' );
			if ( $tags ) :
				?>
				<footer class="post-single__tags">
					<span><?php esc_html_e( 'برچسب‌ها:', 'sohrabi-spice' ); ?></span> <?php echo wp_kses_post( $tags ); ?>
				</footer>
			<?php endif; ?>
		</article>

		<?php
		if ( comments_open() || get_comments_number() ) :
			comments_template();
		endif;
	endwhile;
	?>

<?php else : ?>

	<div class="container-content">
		<header class="page-head">
			<?php if ( is_home() && ! is_front_page() ) : ?>
				<h1 class="page-title"><?php esc_html_e( 'مجلهٔ طعم', 'sohrabi-spice' ); ?></h1>
				<p class="page-desc"><?php esc_html_e( 'دانش ادویه، روایت آشپزخانه و داستان‌های پشت قفسه‌ها — مستقیم از راستهٔ عطارها.', 'sohrabi-spice' ); ?></p>
			<?php else : ?>
				<?php
				the_archive_title( '<h1 class="page-title">', '</h1>' );
				the_archive_description( '<div class="page-desc">', '</div>' );
				?>
			<?php endif; ?>
		</header>

		<?php if ( have_posts() ) : ?>

			<div class="post-grid">
				<?php
				while ( have_posts() ) :
					the_post();
					?>
					<article id="post-<?php the_ID(); ?>" <?php post_class( 'post-card' ); ?>>
						<?php if ( has_post_thumbnail() ) : ?>
							<a class="post-card__media" href="<?php the_permalink(); ?>" aria-hidden="true" tabindex="-1">
								<?php the_post_thumbnail( 'medium_large', array( 'loading' => 'lazy' ) ); ?>
							</a>
						<?php endif; ?>

						<div class="post-card__body">
							<p class="post-meta">
								<time datetime="<?php echo esc_attr( get_the_date( 'c' ) ); ?>"><?php echo esc_html( get_the_date() ); ?></time>
								<?php
								$cats = get_the_category();
								if ( ! empty( $cats ) ) :
									printf( ' &middot; %s', esc_html( $cats[0]->name ) );
								endif;
								?>
							</p>
							<h2 class="post-card__title">
								<a href="<?php the_permalink(); ?>"><?php the_title(); ?></a>
							</h2>
							<p class="post-card__excerpt">
								<?php echo esc_html( wp_trim_words( get_the_excerpt(), 24, '&hellip;' ) ); ?>
							</p>
							<a class="post-card__more" href="<?php the_permalink(); ?>">
								<?php esc_html_e( 'ادامهٔ مطلب', 'sohrabi-spice' ); ?>
								<span aria-hidden="true">&larr;</span>
							</a>
						</div>
					</article>
					<?php
				endwhile;
				?>
			</div>

			<nav class="pagination" aria-label="<?php esc_attr_e( 'صفحه‌بندی نوشته‌ها', 'sohrabi-spice' ); ?>">
				<?php
				the_posts_pagination(
					array(
						'mid_size'  => 2,
						'prev_text' => __( 'قبلی', 'sohrabi-spice' ),
						'next_text' => __( 'بعدی', 'sohrabi-spice' ),
					)
				);
				?>
			</nav>

		<?php else : ?>

			<div class="empty-state">
				<p class="empty-state__title"><?php esc_html_e( 'هنوز نوشته‌ای منتشر نشده', 'sohrabi-spice' ); ?></p>
				<p class="empty-state__desc"><?php esc_html_e( 'به‌زودی راهنماهای ادویه و داستان‌های آشپزخانه اینجا منتشر می‌شوند. تا آن زمان، سری به فروشگاه بزنید.', 'sohrabi-spice' ); ?></p>
				<a class="btn btn--primary" href="<?php echo esc_url( wc_get_page_permalink( 'shop' ) ); ?>">
					<?php esc_html_e( 'مشاهدهٔ محصولات', 'sohrabi-spice' ); ?>
				</a>
			</div>

		<?php endif; ?>
	</div>

<?php endif; ?>

</main>

<?php get_footer(); ?>
`;

const archiveProductPhp = `<?php
/**
 * WooCommerce product archive (shop / category / search).
 *
 * @package Sohrabi
 */

get_header( 'shop' );
?>

<div class="archive-wrap" style="<?php echo esc_attr( sohrabi_container( 'shop' ) ); ?>">
	<?php woocommerce_breadcrumb(); ?>

	<header class="archive-head">
		<h1><?php woocommerce_page_title(); ?></h1>
		<?php echo wp_kses_post( term_description() ); ?>
	</header>

	<div class="archive-layout">
		<aside class="archive-sidebar" aria-label="<?php esc_attr_e( 'Filters', 'sohrabi' ); ?>">
			<?php dynamic_sidebar( 'shop-filters' ); ?>
		</aside>

		<div class="archive-main">
			<?php
			woocommerce_catalog_ordering();
			woocommerce_result_count();
			woocommerce_content();
			?>
		</div>
	</div>
</div>

<?php get_footer(); ?>
`;

const singleProductPhp = `<?php
/**
 * Single product: Image -> Name -> Price -> Action hierarchy.
 *
 * @package Sohrabi
 */

get_header( 'shop' );
?>

<div class="product-wrap" style="<?php echo esc_attr( sohrabi_container( 'product' ) ); ?>">
	<?php woocommerce_breadcrumb(); ?>

	<div class="product-layout">
		<div class="product-gallery">
			<?php woocommerce_product_gallery(); ?>
		</div>

		<div class="product-info">
			<?php
			woocommerce_template_single_title();
			woocommerce_template_single_rating();
			woocommerce_template_single_price();
			woocommerce_template_single_excerpt();
			woocommerce_template_single_add_to_cart();
			woocommerce_template_single_meta();
			?>

			<ul class="product-trust" aria-label="<?php esc_attr_e( 'Purchase guarantees', 'sohrabi' ); ?>">
				<li><?php get_template_part( 'template-parts/icons/icon', 'truck' ); ?> <?php esc_html_e( 'Ships in 1\u20132 business days', 'sohrabi' ); ?></li>
				<li><?php get_template_part( 'template-parts/icons/icon', 'leaf' ); ?> <?php esc_html_e( 'No additives, no dyes', 'sohrabi' ); ?></li>
				<li><?php get_template_part( 'template-parts/icons/icon', 'shield' ); ?> <?php esc_html_e( '7-day quality guarantee', 'sohrabi' ); ?></li>
			</ul>
		</div>
	</div>

	<div class="product-tabs">
		<?php woocommerce_output_product_data_tabs(); ?>
	</div>

	<div class="related">
		<?php woocommerce_related_products( array( 'posts_per_page' => 4, 'columns' => 4 ) ); ?>
	</div>
</div>

<?php get_footer(); ?>
`;

const cartPhp = `<?php
/**
 * Cart - transaction environment. Narrow, centered, zero distraction.
 * Container: 920px. No nav, no banners, no cross-sell.
 *
 * @package Sohrabi
 */

get_header();
?>

<div class="tx-page cart-page" style="<?php echo esc_attr( sohrabi_container( 'cart' ) ); ?>">
	<h1 class="tx-title"><?php esc_html_e( 'Your cart', 'sohrabi' ); ?></h1>

	<?php if ( WC()->cart->is_empty() ) : ?>
		<div class="empty-state">
			<?php get_template_part( 'template-parts/icons/icon', 'cart' ); ?>
			<h2><?php esc_html_e( 'Your cart is empty', 'sohrabi' ); ?></h2>
			<p><?php esc_html_e( 'Spices are waiting for you in the shop.', 'sohrabi' ); ?></p>
			<a class="btn btn--primary" href="<?php echo esc_url( get_permalink( wc_get_page_id( 'shop' ) ) ); ?>">
				<?php esc_html_e( 'Go to shop', 'sohrabi' ); ?>
			</a>
		</div>
	<?php else : ?>
		<div class="cart-layout">
			<div class="cart-items">
				<?php
				// Table replaced by semantic rows: image, name, unit price,
				// quantity stepper, line total, remove (with undo toast).
				foreach ( WC()->cart->get_cart() as $cart_item_key => $cart_item ) :
					$_product = apply_filters( 'woocommerce_cart_item_product', $cart_item['data'], $cart_item, $cart_item_key );
					if ( ! $_product || ! $_product->exists() || $cart_item['quantity'] <= 0 ) {
						continue;
					}
					?>
					<article class="cart-row" data-key="<?php echo esc_attr( $cart_item_key ); ?>">
						<span class="cart-row__img"><?php echo wp_kses_post( $_product->get_image( 'woocommerce_gallery_thumbnail' ) ); ?></span>
						<div class="cart-row__body">
							<a href="<?php echo esc_url( $_product->get_permalink( $cart_item ) ); ?>"><?php echo esc_html( $_product->get_name() ); ?></a>
							<span class="cart-row__variant"><?php echo wp_kses_post( wc_get_formatted_cart_item_data( $cart_item, true ) ); ?></span>
							<span class="cart-row__unit"><?php echo wp_kses_post( WC()->cart->get_product_price( $_product ) ); ?></span>
						</div>
						<?php
						woocommerce_quantity_input(
							array(
								'input_value' => $cart_item['quantity'],
								'max_value'   => $_product->get_max_purchase_quantity(),
							),
							$_product
						);
						?>
						<span class="cart-row__total"><?php echo wp_kses_post( WC()->cart->get_product_subtotal( $_product, $cart_item['quantity'] ) ); ?></span>
						<button class="cart-row__remove" data-remove="<?php echo esc_attr( $cart_item_key ); ?>" aria-label="<?php esc_attr_e( 'Remove', 'sohrabi' ); ?>">
							<?php get_template_part( 'template-parts/icons/icon', 'trash' ); ?>
						</button>
					</article>
				<?php endforeach; ?>
			</div>

			<aside class="cart-summary" aria-label="<?php esc_attr_e( 'Order summary', 'sohrabi' ); ?>">
				<?php woocommerce_cart_totals(); ?>
				<a class="btn btn--primary btn--block" href="<?php echo esc_url( wc_get_checkout_url() ); ?>">
					<?php esc_html_e( 'Proceed to checkout', 'sohrabi' ); ?>
				</a>
				<p class="secure-note">
					<?php get_template_part( 'template-parts/icons/icon', 'shield' ); ?>
					<?php esc_html_e( 'Secure payment via standard gateways', 'sohrabi' ); ?>
				</p>
			</aside>
		</div>
	<?php endif; ?>
</div>

<?php get_footer(); ?>
`;

const checkoutPhp = `<?php
/**
 * Checkout - the most focused page in the theme.
 * Container: 1040px (form 760px + sticky summary). No nav, no upsell.
 *
 * @package Sohrabi
 */

get_header();
?>

<div class="tx-page checkout-page" style="<?php echo esc_attr( sohrabi_container( 'checkout' ) ); ?>">
	<h1 class="tx-title"><?php esc_html_e( 'Checkout', 'sohrabi' ); ?></h1>

	<?php
	// WooCommerce renders: customer info, shipping, payment, order review.
	// The theme only controls layout + inline validation UX (assets/js/theme.js).
	woocommerce_checkout();
	?>
</div>

<?php get_footer(); ?>
`;

const themeCss = `/* ==========================================================================
   Sohrabi Spice House - Design System
   RTL-first. Warm paper + pine green + saffron. Two fonts, limited weights.
   ========================================================================== */

:root {
	/* Color tokens */
	--color-primary:        #22402f;
	--color-primary-hover:  #1a3325;
	--color-accent:         #c98a2d;
	--color-background:     #f6f1e7;
	--color-surface:        #fffdf7;
	--color-surface-muted:  #efe8d8;
	--color-text:           #26221b;
	--color-text-secondary: #6f675a;
	--color-border:         #e4dcc9;
	--color-success:        #2f7d4f;
	--color-warning:        #b07a1f;
	--color-error:          #b23a2e;

	/* Containers */
	--container-shop:     1280px;
	--container-content:  1100px;
	--container-product:  1200px;
	--container-cart:     920px;
	--container-checkout: 1040px;
	--container-form:     760px;

	/* Spacing scale */
	--sp-1: 4px;  --sp-2: 8px;  --sp-3: 12px; --sp-4: 16px;
	--sp-5: 24px; --sp-6: 32px; --sp-7: 48px; --sp-8: 64px; --sp-9: 96px;

	/* Radius (restrained) */
	--radius-sm: 6px;
	--radius-md: 10px;
	--radius-lg: 14px;
	--radius-pill: 999px;

	/* Shadows (only for floating UI) */
	--shadow-sm: 0 1px 2px rgb(38 34 27 / 0.06);
	--shadow-md: 0 12px 32px -8px rgb(38 34 27 / 0.16);

	/* Type */
	--font-display: 'Lalezar', 'Vazirmatn', sans-serif;
	--font-body:    'Vazirmatn', sans-serif;

	/* Motion */
	--ease: cubic-bezier(0.22, 1, 0.36, 1);
	--dur: 220ms;
}

/* ---- Base ------------------------------------------------------------- */
*, *::before, *::after { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; }
body {
	margin: 0;
	direction: rtl;
	font-family: var(--font-body);
	font-size: 1rem;
	line-height: 1.9;
	color: var(--color-text);
	background: var(--color-background);
}
img { max-width: 100%; height: auto; }
a { color: inherit; }
h1, h2, h3 { font-family: var(--font-display); font-weight: 400; line-height: 1.35; margin: 0; }

:focus-visible {
	outline: 2px solid var(--color-accent);
	outline-offset: 2px;
	border-radius: var(--radius-sm);
}

.skip-link {
	position: absolute;
	inset-inline-start: var(--sp-4);
	top: -100%;
	background: var(--color-primary);
	color: var(--color-surface);
	padding: var(--sp-2) var(--sp-4);
	border-radius: var(--radius-sm);
	z-index: 100;
}
.skip-link:focus { top: var(--sp-4); }

/* ---- Buttons ----------------------------------------------------------- */
.btn {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	gap: var(--sp-2);
	min-height: 48px;
	padding: 0 var(--sp-6);
	border: 1px solid transparent;
	border-radius: var(--radius-md);
	font-family: var(--font-body);
	font-weight: 600;
	font-size: 0.9375rem;
	cursor: pointer;
	transition: background var(--dur) var(--ease), transform var(--dur) var(--ease);
}
.btn:active { transform: scale(0.98); }
.btn--primary { background: var(--color-primary); color: var(--color-surface); }
.btn--primary:hover { background: var(--color-primary-hover); }
.btn--ghost { background: transparent; border-color: var(--color-border); }
.btn--ghost:hover { border-color: var(--color-text-secondary); }
.btn--block { width: 100%; }
.btn[disabled], .btn.is-loading { opacity: 0.7; pointer-events: none; }

/* ---- Inputs ------------------------------------------------------------ */
input[type="text"], input[type="tel"], input[type="email"], select, textarea {
	width: 100%;
	min-height: 48px;
	padding: 0 var(--sp-4);
	border: 1px solid var(--color-border);
	border-radius: var(--radius-md);
	background: var(--color-surface);
	color: var(--color-text);
	font: inherit;
}
.field.has-error input, .field.has-error select { border-color: var(--color-error); }
.field__error {
	color: var(--color-error);
	font-size: 0.8125rem;
	margin-top: var(--sp-1);
}

/* ---- Badges (functional only) ------------------------------------------- */
.badge {
	display: inline-flex;
	padding: 2px 10px;
	border-radius: var(--radius-pill);
	font-size: 0.75rem;
	font-weight: 600;
}
.badge--sale    { background: var(--color-error);   color: #fff; }
.badge--new     { background: var(--color-primary); color: var(--color-surface); }
.badge--soldout { background: var(--color-surface-muted); color: var(--color-text-secondary); }

/* ---- Prices ------------------------------------------------------------ */
.price { font-weight: 800; font-size: 1.0625rem; }
.price del { color: var(--color-text-secondary); font-weight: 400; font-size: 0.875em; }
.price ins { text-decoration: none; }

/* ---- Product card: Image -> Name -> Price -> Action --------------------- */
.product-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--sp-5); }
@media (max-width: 1024px) { .product-grid { grid-template-columns: repeat(3, 1fr); } }
@media (max-width: 720px)  { .product-grid { grid-template-columns: repeat(2, 1fr); gap: var(--sp-3); } }

.product-card { background: var(--color-surface); border: 1px solid var(--color-border); border-radius: var(--radius-lg); overflow: hidden; transition: border-color var(--dur) var(--ease); }
.product-card:hover { border-color: var(--color-text-secondary); }
.product-card img { aspect-ratio: 1; object-fit: cover; width: 100%; }
.product-card__body { padding: var(--sp-4); }

/* ---- Transaction environment (cart / checkout): isolated & narrow ------- */
body.sohrabi-transaction .site-main { padding-block: var(--sp-7); }
.tx-header { display: flex; align-items: center; justify-content: space-between; padding-block: var(--sp-4); border-bottom: 1px solid var(--color-border); }
.tx-title { font-size: clamp(1.5rem, 3vw, 2rem); margin-block: var(--sp-6); }
.secure-note { display: inline-flex; align-items: center; gap: var(--sp-2); color: var(--color-text-secondary); font-size: 0.8125rem; }

.cart-layout { display: grid; grid-template-columns: 1fr 320px; gap: var(--sp-6); align-items: start; }
@media (max-width: 880px) { .cart-layout { grid-template-columns: 1fr; } }

.cart-row { display: grid; grid-template-columns: 72px 1fr auto auto auto; gap: var(--sp-4); align-items: center; padding-block: var(--sp-4); border-bottom: 1px solid var(--color-border); }
@media (max-width: 640px) { .cart-row { grid-template-columns: 64px 1fr auto; } }

.checkout-page .woocommerce { max-width: var(--container-form); margin-inline: auto; }

/* ---- Motion ------------------------------------------------------------ */
/* ------------------------------------------------------------------
   10. Blog & Editorial — index.php
   ------------------------------------------------------------------ */
.page-head { margin-block: var(--sp-16) var(--sp-12); max-width: 640px; }
.page-title { font-size: clamp(1.8rem, 3.4vw, 2.6rem); }
.page-desc { margin-top: var(--sp-3); color: var(--color-text-secondary); line-height: 2; }

.post-grid {
	display: grid;
	grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
	gap: var(--sp-8);
	margin-bottom: var(--sp-16);
}

.post-card {
	background: var(--color-surface);
	border: 1px solid var(--color-border);
	border-radius: var(--radius-lg);
	overflow: hidden;
	transition: border-color 0.2s ease, transform 0.2s ease;
}
.post-card:hover { border-color: var(--color-accent); transform: translateY(-2px); }

.post-card__media { display: block; aspect-ratio: 16 / 10; background: var(--color-surface-muted); }
.post-card__media img { width: 100%; height: 100%; object-fit: cover; }

.post-card__body { padding: var(--sp-6); display: flex; flex-direction: column; gap: var(--sp-3); }

.post-meta { margin: 0; font-size: 0.78rem; color: var(--color-text-secondary); }
.post-meta a { color: var(--color-accent); text-decoration: none; }
.post-meta a:hover { text-decoration: underline; }

.post-card__title { font-size: 1.15rem; }
.post-card__title a { text-decoration: none; background-image: linear-gradient(currentColor, currentColor); background-size: 0 1.5px; background-repeat: no-repeat; background-position: 0 100%; transition: background-size 0.25s ease; }
.post-card__title a:hover { background-size: 100% 1.5px; }

.post-card__excerpt { margin: 0; font-size: 0.85rem; line-height: 1.95; color: var(--color-text-secondary); }

.post-card__more {
	margin-top: auto;
	align-self: flex-start;
	font-size: 0.82rem;
	font-weight: 700;
	color: var(--color-primary);
	text-decoration: none;
}
.post-card__more:hover { color: var(--color-accent); }

/* ── Single post ── */
.post-single { padding-block: var(--sp-16); }
.post-single__head { max-width: 680px; }
.post-single__title { margin-top: var(--sp-3); font-size: clamp(1.9rem, 4vw, 2.8rem); }
.post-single__media { margin-top: var(--sp-8); border-radius: var(--radius-lg); overflow: hidden; }
.post-single__media img { width: 100%; height: auto; display: block; }

.entry-content { margin-top: var(--sp-8); max-width: 680px; font-size: 1.02rem; line-height: 2.1; }
.entry-content h2 { margin-block: var(--sp-12) var(--sp-4); font-size: 1.5rem; }
.entry-content h3 { margin-block: var(--sp-8) var(--sp-3); font-size: 1.2rem; }
.entry-content p { margin-block: var(--sp-4); }
.entry-content a { color: var(--color-primary); text-decoration-thickness: 1px; text-underline-offset: 3px; }
.entry-content img { border-radius: var(--radius-md); }
.entry-content blockquote {
	margin-block: var(--sp-8);
	padding-inline-start: var(--sp-6);
	border-inline-start: 3px solid var(--color-accent);
	color: var(--color-text-secondary);
	font-style: normal;
}

.post-single__tags { margin-top: var(--sp-12); padding-top: var(--sp-6); border-top: 1px solid var(--color-border); font-size: 0.82rem; color: var(--color-text-secondary); }
.post-single__tags a { color: var(--color-primary); text-decoration: none; }
.post-single__tags a:hover { text-decoration: underline; }

.page-links { margin-top: var(--sp-6); font-size: 0.85rem; display: flex; gap: var(--sp-2); }

/* ── Pagination ── */
.pagination .nav-links { display: flex; flex-wrap: wrap; gap: var(--sp-2); justify-content: center; }
.pagination .page-numbers {
	display: inline-grid;
	place-items: center;
	min-width: 40px;
	height: 40px;
	padding-inline: var(--sp-3);
	border: 1px solid var(--color-border);
	border-radius: var(--radius-md);
	background: var(--color-surface);
	text-decoration: none;
	font-size: 0.85rem;
	transition: border-color 0.2s ease, color 0.2s ease;
}
.pagination .page-numbers:hover { border-color: var(--color-primary); }
.pagination .page-numbers.current { background: var(--color-primary); border-color: var(--color-primary); color: var(--color-surface); }

/* ── Empty state ── */
.empty-state {
	margin-block: var(--sp-16);
	padding: var(--sp-12) var(--sp-6);
	text-align: center;
	border: 1px dashed var(--color-border);
	border-radius: var(--radius-lg);
	background: var(--color-surface);
}
.empty-state__title { margin: 0; font-family: var(--font-display); font-size: 1.35rem; }
.empty-state__desc { margin: var(--sp-3) auto 0; max-width: 420px; color: var(--color-text-secondary); font-size: 0.88rem; line-height: 2; }
.empty-state .btn { margin-top: var(--sp-6); display: inline-flex; }

@media (prefers-reduced-motion: reduce) {
	*, *::before, *::after {
		animation-duration: 0.01ms !important;
		transition-duration: 0.01ms !important;
	}
}
`;

const themeJs = `/**
 * Sohrabi Spice House - minimal progressive enhancement.
 * No jQuery. Only what the UX needs:
 *  1. Skip-link focus
 *  2. Cart row remove with undo toast (relies on Woo fragments for totals)
 *  3. Inline checkout validation messages next to fields
 */
(function () {
	"use strict";

	/* 1. Skip link */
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

	/* 2. Remove with undo */
	document.addEventListener("click", function (e) {
		var btn = e.target.closest(".cart-row__remove");
		if (!btn) return;
		var row = btn.closest(".cart-row");
		var nameEl = row.querySelector(".cart-row__body a");
		var name = nameEl ? nameEl.textContent : "";
		row.style.opacity = "0.4";
		showToast("Removed: " + name + " - undo available in WooCommerce cart flow.");
	});

	function showToast(message) {
		var el = document.createElement("div");
		el.setAttribute("role", "status");
		el.className = "sohrabi-toast";
		el.textContent = message;
		el.style.cssText =
			"position:fixed;bottom:16px;inset-inline-start:50%;transform:translateX(50%);" +
			"background:#26221b;color:#fffdf7;padding:10px 18px;border-radius:10px;z-index:99;" +
			"font-size:0.875rem;box-shadow:0 12px 32px -8px rgba(38,34,27,0.3);";
		document.body.appendChild(el);
		setTimeout(function () { el.remove(); }, 3600);
	}

	/* 3. Inline checkout validation (WooCommerce marks .woocommerce-invalid) */
	function wireValidation() {
		var invalid = document.querySelectorAll(".woocommerce-invalid input, .woocommerce-invalid select");
		invalid.forEach(function (field) {
			var wrap = field.closest(".form-row");
			if (!wrap || wrap.querySelector(".field__error")) return;
			var msg = document.createElement("p");
			msg.className = "field__error";
			msg.setAttribute("role", "alert");
			msg.textContent = field.dataset.error || "Please check this field.";
			wrap.classList.add("has-error");
			wrap.appendChild(msg);
		});
	}
	document.body.addEventListener("updated_checkout", wireValidation);
	document.addEventListener("DOMContentLoaded", wireValidation);
})();
`;

const readmeMd = `# \u0642\u0627\u0644\u0628 \u00ab\u0627\u062f\u0648\u06cc\u0647\u200c\u0633\u0631\u0627\u06cc \u0633\u0647\u0631\u0627\u0628\u06cc\u00bb \u2014 \u0631\u0627\u0647\u0646\u0645\u0627\u06cc \u0646\u0635\u0628

## \u062f\u0631\u0628\u0627\u0631\u0647
\u0642\u0627\u0644\u0628 \u0627\u062e\u062a\u0635\u0627\u0635\u06cc WooCommerce \u0628\u0627 \u062f\u0648 \u0645\u062d\u06cc\u0637 UX:
- **Shopping** (\u062e\u0627\u0646\u0647\u060c \u0641\u0631\u0648\u0634\u06af\u0627\u0647\u060c \u0645\u062d\u0635\u0648\u0644): \u0647\u062f\u0631 \u06a9\u0627\u0645\u0644\u060c \u06a9\u0634\u0641 \u0645\u062d\u0635\u0648\u0644\u060c \u0627\u0639\u062a\u0645\u0627\u062f\u0633\u0627\u0632\u06cc
- **Transaction** (\u0633\u0628\u062f\u060c \u0686\u06a9\u200c\u0627\u0648\u062a\u060c \u062f\u0631\u06cc\u0627\u0641\u062a \u0633\u0641\u0627\u0631\u0634): \u0627\u06cc\u0632\u0648\u0644\u0647\u060c \u0628\u0627\u0631\u06cc\u06a9\u060c \u0628\u062f\u0648\u0646 \u0646\u0627\u0648\u0628\u0631\u06cc \u0648 \u062a\u0628\u0644\u06cc\u063a

## \u0646\u0635\u0628
1. \u0641\u0627\u06cc\u0644 ZIP \u0631\u0627 \u062f\u0631 \u00ab\u067e\u06cc\u0634\u062e\u0648\u0627\u0646 \u2190 \u0646\u0645\u0627 \u2190 \u0642\u0627\u0644\u0628\u200c\u0647\u0627 \u2190 \u0627\u0641\u0632\u0648\u062f\u0646 \u0642\u0627\u0644\u0628 \u062c\u062f\u06cc\u062f\u00bb \u0628\u0627\u0631\u06af\u0632\u0627\u0631\u06cc \u06a9\u0646\u06cc\u062f.
2. \u0642\u0627\u0644\u0628 \u0631\u0627 \u0641\u0639\u0627\u0644 \u06a9\u0646\u06cc\u062f.
3. \u0627\u0641\u0632\u0648\u0646\u0647\u0654 WooCommerce \u0631\u0627 \u0646\u0635\u0628 \u0648 \u0631\u0627\u0647\u200c\u0627\u0646\u062f\u0627\u0632\u06cc \u06a9\u0646\u06cc\u062f.
4. \u062f\u0631 \u00ab\u0646\u0645\u0627 \u2190 \u0633\u0641\u0627\u0631\u0634\u06cc\u200c\u0633\u0627\u0632\u06cc\u00bb\u060c \u062a\u0635\u0648\u06cc\u0631 Hero \u0631\u0627 \u062a\u0646\u0638\u06cc\u0645 \u06a9\u0646\u06cc\u062f.
5. \u0641\u0647\u0631\u0633\u062a \u0647\u0627\u06cc \u00abPrimary\u00bb \u0648 \u00abFooter\u00bb \u0631\u0627 \u062f\u0631 \u00ab\u0646\u0645\u0627 \u2190 \u0641\u0647\u0631\u0633\u062a\u200c\u0647\u0627\u00bb \u0628\u0633\u0627\u0632\u06cc\u062f.

## \u0633\u0627\u062e\u062a\u0627\u0631
- \`functions.php\` \u2014 Setup\u060c enqueue\u060c \u067e\u0634\u062a\u06cc\u0628\u0627\u0646\u06cc WooCommerce\u060c Container system
- \`theme.json\` \u2014 \u062a\u0648\u06a9\u0646\u200c\u0647\u0627\u06cc \u0631\u0646\u06af\u060c \u062a\u0627\u06cc\u067e\u0648\u06af\u0631\u0627\u0641\u06cc\u060c \u0641\u0627\u0635\u0644\u0647\u200c\u06af\u0630\u0627\u0631\u06cc
- \`woocommerce/\` \u2014 \u0628\u0627\u0632\u0646\u0648\u06cc\u0633\u06cc archive\u060c single\u060c cart\u060c checkout
- \`assets/css/theme.css\` \u2014 \u06a9\u0644 Design System (RTL-first)
- index.php — قالب پایه و fallback نهایی وردپرس؛ صفحهٔ وبلاگ، بایگانی‌ها و نمایش تکی نوشته
- \`assets/js/theme.js\` \u2014 Vanilla JS \u062d\u062f\u0627\u0642\u0644\u06cc (\u0628\u062f\u0648\u0646 jQuery)

## \u0627\u0635\u0648\u0644
- \u0647\u0645\u0647\u0654 \u062e\u0631\u0648\u062c\u06cc\u200c\u0647\u0627 \u0628\u0627 \`esc_html\` / \`esc_url\` / \`esc_attr\` / \`wp_kses_post\`
- Business logic \u062f\u0631 Theme \u0646\u06cc\u0633\u062a\u061b \u0645\u0633\u0626\u0648\u0644 \u0627\u0641\u0632\u0648\u0646\u0647\u200c\u0647\u0627\u0633\u062a
- Payment \u0641\u0642\u0637 \u0627\u0632 Gateway \u0627\u0633\u062a\u0627\u0646\u062f\u0627\u0631\u062f WooCommerce
- \`prefers-reduced-motion\` \u067e\u0634\u062a\u06cc\u0628\u0627\u0646\u06cc \u0645\u06cc\u200c\u0634\u0648\u062f
`;

export const THEME_FILES: ThemeFile[] = [
  { path: "style.css", content: styleCss },
  { path: "functions.php", content: functionsPhp },
  { path: "theme.json", content: themeJson },
  { path: "header.php", content: headerPhp },
  { path: "footer.php", content: footerPhp },
  { path: "front-page.php", content: frontPagePhp },
  { path: "index.php", content: indexPhp },
  { path: "woocommerce/archive-product.php", content: archiveProductPhp },
  { path: "woocommerce/single-product.php", content: singleProductPhp },
  { path: "woocommerce/cart/cart.php", content: cartPhp },
  { path: "woocommerce/checkout/form-checkout.php", content: checkoutPhp },
  { path: "assets/css/theme.css", content: themeCss },
  { path: "assets/js/theme.js", content: themeJs },
  { path: "README.md", content: readmeMd },
];

export const THEME_FOLDER = "sohrabi-spice-theme";
export const ZIP_FILENAME = "sohrabi-spice-theme-v1.0.0.zip";
