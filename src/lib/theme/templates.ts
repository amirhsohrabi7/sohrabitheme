/**
 * قالب‌های تم — header، footer، index، 404، ووکامرس و template-parts
 */

export const headerPhp = `<?php
/**
 * هدر قالب — دو حالته:
 *  - محیط Shopping  : نوار اطلاع‌رسانی + برند + منو + اکشن‌ها
 *  - محیط Transaction (سبد/پرداخت) : هدر ایزوله، بدون ناوبری و تبلیغ
 *
 * @package Sohrabi
 */

defined( 'ABSPATH' ) || exit;

// آیا این صفحه باید ایزوله (تراکنش) نمایش داده شود؟
$sohrabi_is_transaction = sohrabi_is_transaction_page() && get_theme_mod( 'sohrabi_isolate_transaction', true );
?>
<!doctype html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<link rel="profile" href="https://gmpg.org/xfn/11">
	<?php wp_head(); ?>
</head>
<body <?php body_class( $sohrabi_is_transaction ? 'sohrabi-transaction' : 'sohrabi-shopping' ); ?>>
<?php wp_body_open(); ?>

<a class="skip-link" href="#sohrabi-main"><?php esc_html_e( 'پرش به محتوای اصلی', 'sohrabi' ); ?></a>

<header class="site-header" role="banner">
	<?php
	if ( $sohrabi_is_transaction ) {
		get_template_part( 'template-parts/header/transaction', 'header' );
	} else {
		get_template_part( 'template-parts/header/site', 'header' );
	}
	?>
</header>

<main id="sohrabi-main" class="site-main">
`;

export const footerPhp = `<?php
/**
 * پانوشت قالب — در صفحات تراکنش (سبد/پرداخت) نمایش داده نمی‌شود.
 *
 * @package Sohrabi
 */

defined( 'ABSPATH' ) || exit;
?>
</main><!-- #sohrabi-main -->

<?php if ( ! sohrabi_is_transaction_page() || ! get_theme_mod( 'sohrabi_isolate_transaction', true ) ) : ?>
	<?php get_template_part( 'template-parts/footer/site', 'footer' ); ?>
<?php endif; ?>

<?php wp_footer(); ?>
</body>
</html>
`;

export const indexPhp = `<?php
/**
 * قالب پایه — fallback نهایی وردپرس.
 *
 * همهٔ برگه‌ها (تماس، سبد، پرداخت و …) از اینجا رد می‌شوند و محتوایشان
 * با the_content() چاپ می‌شود؛ بنابراین شورت‌کدهای ووکامرس مانند
 * [woocommerce_cart] و [woocommerce_checkout] که داخل برگه‌ها هستند،
 * به‌درستی اجرا می‌شوند.
 *
 * @package Sohrabi
 */

get_header();

// کانتینر مناسب: صفحات تراکنش باریک‌تر و متمرکزترند.
$sohrabi_container = sohrabi_is_transaction_page() ? 'checkout' : 'content';
?>

<div class="<?php echo esc_attr( sohrabi_container_class( $sohrabi_container ) ); ?>">

	<?php
	if ( have_posts() ) :
		while ( have_posts() ) :
			the_post();
			?>

			<?php if ( is_singular() && ! is_front_page() ) : ?>
				<header class="page-head">
					<h1 class="tx-title"><?php the_title(); ?></h1>
				</header>
			<?php endif; ?>

			<div class="entry-content">
				<?php
				the_content();

				wp_link_pages(
					array(
						'before' => '<nav class="page-links" aria-label="' . esc_attr__( 'صفحه‌های نوشته', 'sohrabi' ) . '">',
						'after'  => '</nav>',
					)
				);
				?>
			</div>

			<?php
		endwhile;

		// ناوبری بین نوشته‌ها در فهرست‌ها.
		if ( ! is_singular() ) :
			the_posts_pagination(
				array(
					'mid_size'  => 2,
					'prev_text' => esc_html__( 'قبلی', 'sohrabi' ),
					'next_text' => esc_html__( 'بعدی', 'sohrabi' ),
				)
			);
		endif;
	else :
		?>

		<div class="empty-state">
			<p class="empty-state__title"><?php esc_html_e( 'چیزی پیدا نشد', 'sohrabi' ); ?></p>
			<p class="empty-state__desc"><?php esc_html_e( 'متأسفانه محتوایی مطابق درخواست شما وجود ندارد.', 'sohrabi' ); ?></p>
			<a class="btn btn--primary" href="<?php echo esc_url( home_url( '/' ) ); ?>">
				<?php esc_html_e( 'بازگشت به خانه', 'sohrabi' ); ?>
			</a>
		</div>

	<?php endif; ?>

</div>

<?php get_footer(); ?>
`;

export const notFoundPhp = `<?php
/**
 * خطای ۴۰۴ — ساده، دوستانه و با مسیر بازگشت.
 *
 * @package Sohrabi
 */

get_header();
?>

<div class="<?php echo esc_attr( sohrabi_container_class( 'content' ) ); ?>">
	<div class="empty-state">
		<p class="empty-state__title"><?php esc_html_e( '۴۰۴ — این صفحه پیدا نشد', 'sohrabi' ); ?></p>
		<p class="empty-state__desc">
			<?php esc_html_e( 'انگار این ادویه هنوز به قفسه نرسیده! از مسیرهای زیر به فروشگاه برگردید.', 'sohrabi' ); ?>
		</p>
		<a class="btn btn--primary" href="<?php echo esc_url( sohrabi_shop_url() ); ?>">
			<?php esc_html_e( 'مشاهدهٔ محصولات', 'sohrabi' ); ?>
		</a>
	</div>
</div>

<?php get_footer(); ?>
`;

export const frontPagePhp = `<?php
/**
 * صفحهٔ اصلی — Brand → Discovery → Trust → Products → Conversion
 *
 * ساختار دقیقاً مطابق وب‌اپلیکیشن:
 *  1. Hero نامتقارن (تیتر بزرگ + رسانه با کارت شناور)
 *  2. نوار متحرک نام ادویه‌ها
 *  3. دسته‌بندی‌های اصلی
 *  4. دست‌چین سهرابی (شورت‌کد محصولات ویژه)
 *  5. باند داستان برند + مزیت‌های شماره‌دار
 *  6. پرفروش‌ترین‌ها (شورت‌کد پرفروش)
 *  7. حرف مردم (آخرین دیدگاه‌های تأییدشدهٔ محصولات)
 *
 * @package Sohrabi
 */

get_header();

/* ── داده‌های قابل‌تنظیم از پنل (نمایش ← سفارشی‌سازی ← صفحهٔ اصلی) ── */
$hero_eyebrow = sohrabi_get_opt( 'hero_eyebrow', __( 'از ۱۳۴۲ · آسیابِ هفتگی', 'sohrabi' ) );
$hero_title   = sohrabi_get_opt( 'hero_title', __( 'طعمِ راستهٔ عطارها، تازه تا خانهٔ شما', 'sohrabi' ) );
$hero_accent  = sohrabi_get_opt( 'hero_accent', __( 'تازه', 'sohrabi' ) );
$hero_lede    = sohrabi_get_opt( 'hero_lede', __( 'از زعفران قائن تا سماق لارستان — هر آنچه می‌فروشیم، همان هفته‌ای آسیاب می‌شود که به دست شما می‌رسد. بدون رنگ، بدون اسانس، بدون تعارف.', 'sohrabi' ) );
$hero_cta     = sohrabi_get_opt( 'hero_cta_label', __( 'مشاهدهٔ محصولات', 'sohrabi' ) );
$hero_image   = absint( get_theme_mod( 'sohrabi_hero_image' ) );

$featured_title     = sohrabi_get_opt( 'featured_title', __( 'دست‌چینِ سهرابی', 'sohrabi' ) );
$bestsellers_title  = sohrabi_get_opt( 'bestsellers_title', __( 'پرفروش‌ترین‌های این ماه', 'sohrabi' ) );
$quotes_title       = sohrabi_get_opt( 'quotes_title', __( 'مشتری‌ها چه می‌گویند؟', 'sohrabi' ) );
$story_title        = sohrabi_get_opt( 'story_title', __( 'سه نسل، یک قول', 'sohrabi' ) );
$story_text         = sohrabi_get_opt( 'story_text', __( 'سال ۱۳۴۲، حاج‌اسماعیل سهرابی در راستهٔ عطارهای بازار بزرگ تهران یک دکهِ دو متری اجاره کرد و رویش نوشت: «ادویهٔ تازه، وگرنه مفت نمی‌ارزد.» همان جمله هنوز قانون اول مغازه است. حالا همان دکه آنلاین شده؛ هر هفته فقط به‌اندازهٔ فروش آسیاب می‌کنیم و تاریخ آسیاب را روی بسته می‌زنیم.', 'sohrabi' ) );

$advantages = array(
	array(
		'title' => sohrabi_get_opt( 'adv_1_title', __( 'تازه یا هیچ', 'sohrabi' ) ),
		'desc'  => sohrabi_get_opt( 'adv_1_desc', __( 'ادویه‌ای که تاریخ آسیابش بیشتر از یک هفته باشد، وارد قفسه نمی‌شود.', 'sohrabi' ) ),
	),
	array(
		'title' => sohrabi_get_opt( 'adv_2_title', __( 'خلوصِ اثبات‌شده', 'sohrabi' ) ),
		'desc'  => sohrabi_get_opt( 'adv_2_desc', __( 'نتیجهٔ آزمایش هر محموله منتشر می‌شود؛ بدون رنگ، بدون آرد، بدون اسانس.', 'sohrabi' ) ),
	),
	array(
		'title' => sohrabi_get_opt( 'adv_3_title', __( 'قولِ ساده', 'sohrabi' ) ),
		'desc'  => sohrabi_get_opt( 'adv_3_desc', __( 'راضی نبودید، تا ۷ روز پس می‌گیریم. بدون فرم و بدون سؤال.', 'sohrabi' ) ),
	),
);

$shop_url = sohrabi_shop_url();

/* تعداد محصولات منتشرشده — بخش‌های محصولی فقط وقتی محصول هست نمایش داده می‌شوند. */
$product_count = sohrabi_wc_active() ? (int) wp_count_posts( 'product' )->publish : 0;

/* ── تیتر با کلمهٔ تأکیدی ── */
ob_start();
if ( $hero_accent && false !== strpos( $hero_title, $hero_accent ) ) {
	$parts = explode( $hero_accent, $hero_title, 2 );
	echo esc_html( $parts[0] ) . '<span class="hero__accent">' . esc_html( $hero_accent ) . '</span>' . esc_html( $parts[1] );
} else {
	echo esc_html( $hero_title );
}
$hero_title_html = ob_get_clean();
?>

	<!-- ═══ ۱. Hero ═══ -->
	<section class="front-hero" aria-labelledby="front-hero-title">
		<div class="<?php echo esc_attr( sohrabi_container_class( 'shop' ) ); ?>">
			<div class="front-hero__grid">
				<div class="hero__copy reveal is-visible">
					<?php if ( $hero_eyebrow ) : ?>
						<p class="hero__eyebrow"><?php echo esc_html( $hero_eyebrow ); ?></p>
					<?php endif; ?>

					<h1 id="front-hero-title" class="hero__title"><?php echo $hero_title_html; // phpcs:ignore WordPress.Security.EscapeOutput -- اجزای آن در بالا escape شده‌اند. ?></h1>

					<?php if ( $hero_lede ) : ?>
						<p class="hero__lede"><?php echo esc_html( $hero_lede ); ?></p>
					<?php endif; ?>

					<div class="hero__cta">
						<a class="btn btn--primary" href="<?php echo esc_url( $shop_url ); ?>"><?php echo esc_html( $hero_cta ); ?></a>
						<a class="btn btn--ghost" href="#story"><?php esc_html_e( 'داستان ما', 'sohrabi' ); ?></a>
					</div>

					<p class="hero__meta">
						<span class="stars" aria-hidden="true">★★★★★</span>
						<span><?php esc_html_e( '۴٫۹ از ۵ — بیش از ۱٬۲۰۰ خرید موفق', 'sohrabi' ); ?></span>
					</p>
				</div>

				<div class="hero__media reveal is-visible">
					<div class="hero__media-frame">
						<?php
						if ( $hero_image ) :
							echo wp_get_attachment_image( $hero_image, 'large', false, array( 'fetchpriority' => 'high', 'class' => 'hero__img' ) );
						else :
							// تصویر پیش‌فرض همراه قالب — اگر تصویر دلخواه انتخاب نشده باشد.
							$sohrabi_default_hero = '';
							foreach ( array( 'hero-default.png', 'hero-default.jpg' ) as $sohrabi_hero_file ) {
								if ( file_exists( get_template_directory() . '/assets/images/' . $sohrabi_hero_file ) ) {
									$sohrabi_default_hero = get_template_directory_uri() . '/assets/images/' . $sohrabi_hero_file;
									break;
								}
							}

							if ( $sohrabi_default_hero ) :
								?>
								<img class="hero__img" src="<?php echo esc_url( $sohrabi_default_hero ); ?>" alt="<?php esc_attr_e( 'ادویه‌های تازهٔ سهرابی', 'sohrabi' ); ?>" width="1024" height="1100" fetchpriority="high">
							<?php else : ?>
								<div class="hero__fallback" aria-hidden="true">
									<?php sohrabi_icon( 'mortar' ); ?>
								</div>
								<?php
							endif;
						endif;
						?>
					</div>

					<div class="hero__card" aria-hidden="true">
						<small><?php esc_html_e( 'تازهٔ این هفته', 'sohrabi' ); ?></small>
						<strong><?php esc_html_e( 'زعفران سرگل قائن', 'sohrabi' ); ?></strong>
						<p><?php esc_html_e( 'آسیابِ امروز · عطر بی‌رقیب', 'sohrabi' ); ?></p>
					</div>

					<div class="hero__stamp" aria-hidden="true">
						<span><?php esc_html_e( 'آسیابِ امروز', 'sohrabi' ); ?></span>
					</div>
				</div>
			</div>
		</div>
	</section>

	<!-- ═══ ۲. نوار متحرک ادویه‌ها ═══ -->
	<div class="spice-marquee" aria-hidden="true">
		<?php
		$spices = array( 'زعفران', 'زردچوبه', 'سماق', 'فلفل سیاه', 'دارچین', 'هل', 'زیره', 'گلپر', 'آویشن', 'زنجبیل', 'جوز هندی', 'تخم گشنیز' );
		$marquee_items = '';
		foreach ( $spices as $spice ) {
			$marquee_items .= '<span class="spice-marquee__item">' . esc_html( $spice ) . '</span>';
		}
		?>
		<div class="spice-marquee__track">
			<?php echo $marquee_items . $marquee_items; // تکرار برای حلقهٔ بی‌درز. // phpcs:ignore WordPress.Security.EscapeOutput ?>
		</div>
	</div>

	<!-- ═══ ۳. دسته‌بندی‌ها ═══ -->
	<section class="front-section front-cats" aria-labelledby="front-cats-title">
		<div class="<?php echo esc_attr( sohrabi_container_class( 'shop' ) ); ?>">
			<div class="section-head reveal">
				<div>
					<p class="section-head__kicker"><?php esc_html_e( 'دسته‌بندی‌ها', 'sohrabi' ); ?></p>
					<h2 id="front-cats-title" class="section-head__title"><?php esc_html_e( 'از قفسهٔ کدام ادویه می‌گذری؟', 'sohrabi' ); ?></h2>
				</div>
				<a class="section-head__link" href="<?php echo esc_url( $shop_url ); ?>">
					<?php esc_html_e( 'همهٔ محصولات', 'sohrabi' ); ?><span aria-hidden="true">←</span>
				</a>
			</div>

			<?php
			$product_cats = array();
			if ( taxonomy_exists( 'product_cat' ) ) {
				$product_cats = get_terms(
					array(
						'taxonomy'   => 'product_cat',
						'hide_empty' => true,
						'parent'     => 0,
						'number'     => 4,
					)
				);
				if ( is_wp_error( $product_cats ) ) {
					$product_cats = array();
				}
			}
			?>

			<?php if ( ! empty( $product_cats ) ) : ?>
				<div class="cat-grid reveal">
					<?php foreach ( $product_cats as $cat ) : ?>
						<?php $thumb_id = absint( get_term_meta( $cat->term_id, 'thumbnail_id', true ) ); ?>
						<a class="cat-card" href="<?php echo esc_url( get_term_link( $cat ) ); ?>">
							<span class="cat-card__media">
								<?php if ( $thumb_id ) : ?>
									<?php echo wp_get_attachment_image( $thumb_id, 'woocommerce_thumbnail', false, array( 'loading' => 'lazy' ) ); ?>
								<?php else : ?>
									<span class="cat-card__fallback" aria-hidden="true"><?php echo esc_html( mb_substr( $cat->name, 0, 1, 'UTF-8' ) ); ?></span>
								<?php endif; ?>
							</span>
							<span class="cat-card__body">
								<span class="cat-card__name"><?php echo esc_html( $cat->name ); ?></span>
								<span class="cat-card__count"><?php echo esc_html( sohrabi_persian_num( $cat->count ) ); ?> <?php esc_html_e( 'قلم', 'sohrabi' ); ?></span>
							</span>
						</a>
					<?php endforeach; ?>
				</div>
			<?php else : ?>
				<div class="empty-state reveal">
					<p class="empty-state__title"><?php esc_html_e( 'هنوز دسته‌بندی‌ای ساخته نشده', 'sohrabi' ); ?></p>
					<p class="empty-state__desc"><?php esc_html_e( 'به‌محض افزودن محصول و دسته‌بندی در ووکامرس، اینجا پر می‌شود.', 'sohrabi' ); ?></p>
				</div>
			<?php endif; ?>
		</div>
	</section>

	<?php if ( $product_count > 0 ) : ?>

		<!-- ═══ ۴. دست‌چین سهرابی ═══ -->
		<section class="front-section front-featured" aria-labelledby="front-featured-title">
			<div class="<?php echo esc_attr( sohrabi_container_class( 'shop' ) ); ?>">
				<div class="section-head reveal">
					<div>
						<p class="section-head__kicker"><?php esc_html_e( 'پیشنهاد ما', 'sohrabi' ); ?></p>
						<h2 id="front-featured-title" class="section-head__title"><?php echo esc_html( $featured_title ); ?></h2>
					</div>
					<a class="section-head__link" href="<?php echo esc_url( $shop_url ); ?>">
						<?php esc_html_e( 'همهٔ محصولات', 'sohrabi' ); ?><span aria-hidden="true">←</span>
					</a>
				</div>

				<div class="reveal">
					<?php
					// شورت‌کد [products] حتی با صفر محصول هم پوستهٔ خالی برمی‌گرداند؛
					// پس اول بررسی می‌کنیم محصول «ویژه» واقعاً وجود دارد یا نه.
					$featured_ids = function_exists( 'wc_get_featured_product_ids' ) ? wc_get_featured_product_ids() : array();

					if ( ! empty( $featured_ids ) ) {
						echo do_shortcode( '[products limit="8" columns="4" visibility="featured"]' ); // phpcs:ignore WordPress.Security.EscapeOutput -- خروجی استاندارد ووکامرس.
					} else {
						echo do_shortcode( '[products limit="8" columns="4" orderby="date"]' ); // phpcs:ignore WordPress.Security.EscapeOutput -- خروجی استاندارد ووکامرس.
					}
					?>
				</div>
			</div>
		</section>

	<?php endif; ?>

	<!-- ═══ ۵. داستان برند + مزیت‌ها ═══ -->
	<section id="story" class="front-story" aria-labelledby="front-story-title">
		<div class="<?php echo esc_attr( sohrabi_container_class( 'shop' ) ); ?>">
			<div class="front-story__grid">
				<div class="reveal">
					<p class="section-head__kicker"><?php esc_html_e( 'داستان ما', 'sohrabi' ); ?></p>
					<h2 id="front-story-title" class="front-story__title"><?php echo esc_html( $story_title ); ?></h2>
					<p class="front-story__text"><?php echo esc_html( $story_text ); ?></p>
					<a class="front-story__link" href="<?php echo esc_url( $shop_url ); ?>">
						<?php esc_html_e( 'آشنایی با محصولات', 'sohrabi' ); ?><span aria-hidden="true">←</span>
					</a>
				</div>

				<div class="advantages reveal">
					<?php foreach ( $advantages as $i => $adv ) : ?>
					<div class="advantage">
						<span class="advantage__num" aria-hidden="true"><?php echo esc_html( sohrabi_persian_num( $i + 1, 2 ) ); ?></span>							<div>
								<p class="advantage__title"><?php echo esc_html( $adv['title'] ); ?></p>
								<p class="advantage__desc"><?php echo esc_html( $adv['desc'] ); ?></p>
							</div>
						</div>
					<?php endforeach; ?>
				</div>
			</div>
		</div>
	</section>

	<?php if ( $product_count > 0 ) : ?>

		<!-- ═══ ۶. پرفروش‌ترین‌ها ═══ -->
		<section class="front-section front-bestsellers" aria-labelledby="front-bestsellers-title">
			<div class="<?php echo esc_attr( sohrabi_container_class( 'shop' ) ); ?>">
				<div class="section-head reveal">
					<div>
						<p class="section-head__kicker"><?php esc_html_e( 'محبوب مردم', 'sohrabi' ); ?></p>
						<h2 id="front-bestsellers-title" class="section-head__title"><?php echo esc_html( $bestsellers_title ); ?></h2>
					</div>
				</div>

				<div class="reveal">
					<?php
					// پرفروش‌ها بر اساس متای total_sales مرتب می‌شوند؛ در فروشگاه تازه‌تأسیس
					// (بدون فروش ثبت‌شده) همان محصولات موجود را نمایش می‌دهد — پس نیازی به
					// فال‌بک نیست؛ فقط وجود محصول با $product_count تضمین شده است.
					echo do_shortcode( '[products limit="4" columns="4" best_selling="true"]' ); // phpcs:ignore WordPress.Security.EscapeOutput -- خروجی استاندارد ووکامرس.
					?>
				</div>
			</div>
		</section>

		<!-- ═══ ۷. حرف مردم ═══ -->
		<section class="front-section front-quotes" aria-labelledby="front-quotes-title">
			<div class="<?php echo esc_attr( sohrabi_container_class( 'shop' ) ); ?>">
				<div class="section-head reveal">
					<div>
						<p class="section-head__kicker"><?php esc_html_e( 'حرف مردم', 'sohrabi' ); ?></p>
						<h2 id="front-quotes-title" class="section-head__title"><?php echo esc_html( $quotes_title ); ?></h2>
					</div>
				</div>

				<?php
				$reviews = get_comments(
					array(
						'type'   => 'review',
						'status' => 'approve',
						'number' => 3,
					)
				);
				?>

				<?php if ( ! empty( $reviews ) ) : ?>
					<div class="quotes-grid reveal">
						<?php foreach ( $reviews as $review ) : ?>
							<?php
							$rating      = absint( get_comment_meta( $review->comment_ID, 'rating', true ) );
							$rating      = $rating ? min( $rating, 5 ) : 5;
							$product_url = get_permalink( $review->comment_post_ID );
							?>
							<blockquote class="quote-card">
								<?php if ( $rating ) : ?>
									<p class="quote-card__stars" aria-label="<?php echo esc_attr( sprintf( '%d ستاره از ۵', $rating ) ); ?>" aria-hidden="true">
										<?php echo esc_html( str_repeat( '★', $rating ) ); ?><span class="quote-card__stars-off"><?php echo esc_html( str_repeat( '★', 5 - $rating ) ); ?></span>
									</p>
								<?php endif; ?>
								<p class="quote-card__text"><?php echo esc_html( wp_trim_words( $review->comment_content, 30, '…' ) ); ?></p>
								<footer class="quote-card__foot">
									<span class="quote-card__author"><?php echo esc_html( $review->comment_author ); ?></span>
									<?php if ( $product_url ) : ?>
										<span class="quote-card__product">
											<a href="<?php echo esc_url( $product_url ); ?>"><?php echo esc_html( get_the_title( $review->comment_post_ID ) ); ?></a>
										</span>
									<?php endif; ?>
								</footer>
							</blockquote>
						<?php endforeach; ?>
					</div>
				<?php else : ?>
					<p class="quotes-empty reveal"><?php esc_html_e( 'هنوز دیدگاهی ثبت نشده — بعد از اولین خرید، حرف شما اینجا می‌نشیند.', 'sohrabi' ); ?></p>
				<?php endif; ?>
			</div>
		</section>

	<?php endif; ?>

<?php get_footer(); ?>
`;

export const archiveProductPhp = `<?php
/**
 * آرشیو محصول (فروشگاه / دسته / جستجو) — اسکلت تمیز.
 *
 * از حلقهٔ استاندارد ووکامرس استفاده می‌کند (شورت‌کد [products] برای
 * بخش‌های سفارشی صفحه اصلی مناسب‌تر است، نه آرشیو).
 * سایدبار فیلترها از ناحیهٔ ابزارک «فیلترهای فروشگاه» می‌آید.
 *
 * @package Sohrabi
 */

get_header();
?>

<div class="<?php echo esc_attr( sohrabi_container_class( 'shop' ) ); ?>">

	<?php sohrabi_breadcrumb(); ?>

	<header class="archive-head">
		<h1><?php woocommerce_page_title(); ?></h1>
		<?php echo wp_kses_post( term_description() ); ?>
	</header>

	<div class="archive-layout">

		<?php if ( is_active_sidebar( 'shop-filters' ) ) : ?>
			<aside class="archive-sidebar" aria-label="<?php esc_attr_e( 'فیلترها', 'sohrabi' ); ?>">
				<?php dynamic_sidebar( 'shop-filters' ); ?>
			</aside>
		<?php endif; ?>

		<div class="archive-main">
			<?php
			woocommerce_catalog_ordering();
			woocommerce_result_count();

			if ( woocommerce_product_loop() ) {

				woocommerce_product_loop_start();

				while ( have_posts() ) {
					the_post();
					wc_get_template_part( 'content', 'product' );
				}

				woocommerce_product_loop_end();

				woocommerce_pagination();

			} else {
				wc_get_template( 'loop/no-products-found.php' );
			}
			?>
		</div>

	</div>
</div>

<?php get_footer(); ?>
`;

export const singleProductPhp = `<?php
/**
 * صفحهٔ محصول — سلسله‌مراتب: تصویر ← نام ← قیمت ← اقدام.
 * از هوک‌های استاندارد ووکامرس استفاده می‌کند تا منطق (تنوع‌ها، قیمت،
 * افزودن به سبد) دست‌نخورده بماند و فقط چیدمان از تم باشد.
 *
 * @package Sohrabi
 */

get_header();
?>

<div class="<?php echo esc_attr( sohrabi_container_class( 'product' ) ); ?>">

	<?php sohrabi_breadcrumb(); ?>

	<?php
	while ( have_posts() ) :
		the_post();
		?>

		<div class="product-layout">
			<div class="product-gallery">
				<?php
				woocommerce_show_product_sale_flash();
				woocommerce_show_product_images();
				?>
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

				<ul class="product-trust" aria-label="<?php esc_attr_e( 'تضمین‌های خرید', 'sohrabi' ); ?>">
					<li><?php sohrabi_icon( 'truck' ); ?> <span><?php esc_html_e( 'ارسال سریع به سراسر کشور', 'sohrabi' ); ?></span></li>
					<li><?php sohrabi_icon( 'leaf' ); ?> <span><?php esc_html_e( 'طبیعی، بدون افزودنی و رنگ', 'sohrabi' ); ?></span></li>
					<li><?php sohrabi_icon( 'shield' ); ?> <span><?php esc_html_e( 'تضمین کیفیت و بازگشت وجه', 'sohrabi' ); ?></span></li>
				</ul>
			</div>
		</div>

		<div class="product-tabs">
			<?php woocommerce_output_product_data_tabs(); ?>
		</div>

		<div class="related">
			<?php woocommerce_related_products(); ?>
		</div>

	<?php endwhile; ?>

</div>

<?php get_footer(); ?>
`;

export const siteHeaderPart = `<?php
/**
 * هدر محیط Shopping — نوار اطلاع‌رسانی + برند + منو + اکشن‌ها.
 *
 * @package Sohrabi
 */

defined( 'ABSPATH' ) || exit;
?>

<?php if ( get_theme_mod( 'sohrabi_show_announcement', true ) ) : ?>
	<div class="announcement-bar">
		<div class="<?php echo esc_attr( sohrabi_container_class( 'shop' ) ); ?>">
			<?php echo esc_html( get_theme_mod( 'sohrabi_announcement_text', esc_html__( 'ارسال رایگان برای خرید بالای ۵۰۰ هزار تومان به سراسر کشور', 'sohrabi' ) ) ); ?>
		</div>
	</div>
<?php endif; ?>

<div class="shop-header <?php echo esc_attr( sohrabi_container_class( 'shop' ) ); ?>">

	<?php sohrabi_logo(); ?>

	<nav class="primary-nav" aria-label="<?php esc_attr_e( 'منوی اصلی', 'sohrabi' ); ?>">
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

		<button type="button" class="icon-btn" data-search-toggle aria-expanded="false" aria-label="<?php esc_attr_e( 'جستجو', 'sohrabi' ); ?>">
			<?php sohrabi_icon( 'search' ); ?>
		</button>

		<a class="icon-btn" href="<?php echo esc_url( sohrabi_account_url() ); ?>" aria-label="<?php esc_attr_e( 'حساب کاربری', 'sohrabi' ); ?>">
			<?php sohrabi_icon( 'user' ); ?>
		</a>

		<a class="icon-btn" href="<?php echo esc_url( sohrabi_cart_url() ); ?>" aria-label="<?php esc_attr_e( 'سبد خرید', 'sohrabi' ); ?>">
			<?php sohrabi_icon( 'cart' ); ?>
			<?php
			$sohrabi_count = sohrabi_cart_count();
			printf(
				'<span class="cart-count"%s>%s</span>',
				$sohrabi_count ? '' : ' hidden',
				esc_html( $sohrabi_count )
			);
			?>
		</a>

	</div>
</div>

<?php /* پنل جستجو — در فاز جستجو تکمیل می‌شود */ ?>
<div class="search-panel" data-search-panel hidden>
	<div class="<?php echo esc_attr( sohrabi_container_class( 'shop' ) ); ?>">
		<?php echo get_search_form( false ); ?>
	</div>
</div>
`;

export const transactionHeaderPart = `<?php
/**
 * هدر محیط Transaction — برند + اعتمادسازی + پشتیبانی.
 * بدون منو و بدون هیچ عنصر حواس‌پرت‌کن.
 *
 * @package Sohrabi
 */

defined( 'ABSPATH' ) || exit;
?>
<div class="tx-header <?php echo esc_attr( sohrabi_container_class( 'checkout' ) ); ?>">

	<?php sohrabi_logo(); ?>

	<div class="tx-header__meta">
		<span class="secure-note">
			<?php sohrabi_icon( 'shield' ); ?>
			<?php echo esc_html( get_theme_mod( 'sohrabi_secure_note', esc_html__( 'پرداخت امن از طریق درگاه‌های معتبر بانکی', 'sohrabi' ) ) ); ?>
		</span>
		<a href="<?php echo esc_url( get_theme_mod( 'sohrabi_support_link_url', '#/contact' ) ); ?>">
			<?php echo esc_html( get_theme_mod( 'sohrabi_support_link_text', esc_html__( 'پشتیبانی و سوالات', 'sohrabi' ) ) ); ?>
		</a>
	</div>
</div>
`;

export const siteFooterPart = `<?php
/**
 * پانوشت محیط Shopping — برند + ناوبری + تماس + نوار قانونی.
 *
 * @package Sohrabi
 */

defined( 'ABSPATH' ) || exit;
?>
<footer class="site-footer" role="contentinfo">

	<div class="footer-inner <?php echo esc_attr( sohrabi_container_class( 'shop' ) ); ?>">

		<div class="footer-brand">
			<?php sohrabi_logo( true ); ?>
			<p><?php echo esc_html( get_theme_mod( 'sohrabi_footer_about', esc_html__( 'از ۱۳۴۲ در بازار بزرگ تهران؛ سه نسل است که ادویهٔ تازهٔ آسیاب‌شده را به خانه‌ها می‌رسانیم.', 'sohrabi' ) ) ); ?></p>
		</div>

		<nav class="footer-nav" aria-label="<?php esc_attr_e( 'دسترسی سریع', 'sohrabi' ); ?>">
			<h3><?php esc_html_e( 'دسترسی سریع', 'sohrabi' ); ?></h3>
			<?php
			wp_nav_menu(
				array(
					'theme_location' => 'footer',
					'container'      => false,
					'fallback_cb'    => 'sohrabi_footer_menu_fallback',
				)
			);
			?>
		</nav>

		<?php if ( is_active_sidebar( 'footer-column' ) ) : ?>
			<div class="footer-nav">
				<?php dynamic_sidebar( 'footer-column' ); ?>
			</div>
		<?php endif; ?>

		<div class="footer-nav">
			<h3><?php esc_html_e( 'اعتماد شما', 'sohrabi' ); ?></h3>
			<ul>
				<li><?php sohrabi_icon( 'shield' ); ?> <?php esc_html_e( 'نماد اعتماد الکترونیکی', 'sohrabi' ); ?></li>
				<li><?php sohrabi_icon( 'leaf' ); ?> <?php esc_html_e( 'محصولات طبیعی و تازه', 'sohrabi' ); ?></li>
				<li><?php sohrabi_icon( 'truck' ); ?> <?php esc_html_e( 'ارسال به سراسر کشور', 'sohrabi' ); ?></li>
			</ul>
		</div>

	</div>

	<div class="footer-legal <?php echo esc_attr( sohrabi_container_class( 'shop' ) ); ?>">
		<p>&copy; <?php echo esc_html( gmdate( 'Y' ) ); ?> <?php echo esc_html( get_theme_mod( 'sohrabi_footer_copyright', esc_html__( 'ادویه‌سرای سهرابی — همهٔ حقوق محفوظ است.', 'sohrabi' ) ) ); ?></p>
		<p><?php echo esc_html( get_theme_mod( 'sohrabi_footer_signoff', esc_html__( 'ساخته‌شده با وسواس، مثل خودِ ادویه‌ها.', 'sohrabi' ) ) ); ?></p>
	</div>

</footer>
`;

export const footerMenuFallbackPhp = `<?php
/**
 * این فایل تابع fallback منوی پانوشت را تعریف می‌کند.
 * (در template-tags.php ثبت شده است — اینجا فقط برای شفافیت.)
 *
 * @package Sohrabi
 */

defined( 'ABSPATH' ) || exit;
`;

/** آیکون‌ها — هم‌وزن، stroke=2، مناسب RTL. */
const iconWrap = (name: string, paths: string) => `<?php
/**
 * آیکون ${name}.
 *
 * @package Sohrabi
 */
?>
<svg class="icon icon--${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
	${paths}
</svg>
`;

export const iconMortar = iconWrap(
	'mortar',
	`<path d="M15 3l-4.2 7.3" />\n\t<path d="M4 11h16" />\n\t<path d="M5.5 11c.4 4.4 3.2 7.5 6.5 7.5s6.1-3.1 6.5-7.5" />\n\t<path d="M9 21.5h6" />`
);
export const iconSearch = iconWrap(
	'search',
	`<circle cx="11" cy="11" r="7" />\n\t<path d="M16.5 16.5L21 21" />`
);
export const iconCart = iconWrap(
	'cart',
	`<circle cx="9" cy="20" r="1.5" />\n\t<circle cx="17.5" cy="20" r="1.5" />\n\t<path d="M3 3.5h2l2.4 11.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.2L20.5 8H6" />`
);
export const iconUser = iconWrap(
	'user',
	`<circle cx="12" cy="8" r="4" />\n\t<path d="M4.5 20c1.3-3.2 4.1-5 7.5-5s6.2 1.8 7.5 5" />`
);
export const iconShield = iconWrap(
	'shield',
	`<path d="M12 3l7 2.8v5.4c0 4.5-2.9 8.3-7 9.8-4.1-1.5-7-5.3-7-9.8V5.8L12 3z" />\n\t<path d="M9 11.8l2.2 2.2 3.8-4" />`
);
export const iconTruck = iconWrap(
	'truck',
	`<path d="M2 7h12v9H2z" />\n\t<path d="M14 10h4l3 3v3h-7" />\n\t<circle cx="7" cy="18" r="1.8" />\n\t<circle cx="17" cy="18" r="1.8" />`
);
export const iconLeaf = iconWrap(
	'leaf',
	`<path d="M5 19c0-8 5-13 14-14-.5 9-5.5 14-12 14" />\n\t<path d="M5 19c3-5 7-8 11-10" />`
);
export const iconTrash = iconWrap(
	'trash',
	`<path d="M4 7h16" />\n\t<path d="M9 7V4.5A1.5 1.5 0 0 1 10.5 3h3A1.5 1.5 0 0 1 15 4.5V7" />\n\t<path d="M6.5 7l1 12a1.5 1.5 0 0 0 1.5 1.4h6a1.5 1.5 0 0 0 1.5-1.4l1-12" />\n\t<path d="M10 11v6M14 11v6" />`
);
export const iconMenu = iconWrap(
	'menu',
	`<path d="M4 6h16M4 12h16M4 18h16" />`
);
export const iconClose = iconWrap(
	'close',
	`<path d="M6 6l12 12M18 6L6 18" />`
);

export const readmeMd = `# قالب «ادویه‌سرای سهرابی» — نسخهٔ وردپرس

## این بسته چیست؟
اسکلت (استخوان‌بندی) قالب اختصاصی فروشگاه — همان Design System وب‌اپلیکیشن،
با کدنویسی استاندارد وردپرس و پنل تنظیمات در پیشخوان.

## ساختار
- \`functions.php\` — فقط بارگذاری ماژول‌های \`inc/\`
- \`inc/theme-setup.php\` — پشتیبانی‌ها، منوها، سایدبارها، اندازهٔ تصاویر
- \`inc/enqueue.php\` — فونت‌ها (Lalezar + Vazirmatn) و دارایی‌ها
- \`inc/woocommerce.php\` — ایزوله‌سازی تراکنش، فرگمنت‌ها، تنظیمات فروشگاه
- \`inc/customizer.php\` — **پنل تنظیمات**: نمایش ← سفارشی‌سازی ← ادویه‌سرای سهرابی
- \`inc/template-tags.php\` — لوگو، آیکون، کانتینر، بردکرامب
- \`template-parts/\` — هدر (دو حالته)، فوتر، آیکون‌ها
- \`woocommerce/\` — قالب‌های آرشیو و محصول (هوک‌محور و تمیز)
- \`assets/css/theme.css\` — کل Design System (RTL-first)

## تنظیمات قالب
در پیشخوان: **نمایش ← سفارشی‌سازی ← ادویه‌سرای سهرابی**
شامل رنگ‌های برند، هدر و نوار اطلاع‌رسانی، فروشگاه، سبد و پرداخت، و پانوشت.

## شورت‌کدهای ووکامرس
- برگهٔ سبد خرید: \`[woocommerce_cart]\`
- برگهٔ تسویه حساب: \`[woocommerce_checkout]\`
- محصولات (صفحه اصلی): \`[products limit="8" columns="4"]\`

این شورت‌کدها داخل برگه‌ها قرار می‌گیرند و توسط \`index.php\` (با \`the_content()\`)
اجرا می‌شوند. **هرگز** شورت‌کد را داخل قالبی که خودش آن را فراخوانی می‌کند نگذارید (حلقهٔ بی‌پایان).

## فازهای بعدی
صفحه اصلی، تماس با ما، سبد خرید و پرداخت به‌صورت جداگانه ساخته می‌شوند.

## اصول
- همهٔ خروجی‌ها با \`esc_html\` / \`esc_url\` / \`esc_attr\` / \`wp_kses_post\`
- Business logic در تم نیست؛ مسئولیت افزونه‌هاست
- پرداخت فقط از درگاه استاندارد ووکامرس
- \`prefers-reduced-motion\` پشتیبانی می‌شود
`;
