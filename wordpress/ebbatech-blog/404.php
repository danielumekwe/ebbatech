<?php
/**
 * 404 page.
 *
 * @package ebbatech-blog
 */
get_header();
?>
<section class="hero-band">
	<div class="wrap">
		<span class="eyebrow">404</span>
		<h1><?php esc_html_e( 'Page not found', 'ebbatech-blog' ); ?></h1>
		<p><?php esc_html_e( 'The page you are looking for has moved or does not exist.', 'ebbatech-blog' ); ?></p>
	</div>
</section>
<main id="content" class="site-main">
	<div class="wrap">
		<div class="empty">
			<?php get_search_form(); ?>
			<div class="empty__links">
				<a class="btn" href="<?php echo esc_url( ebba_blog_home_url() ); ?>"><?php esc_html_e( 'Back to the blog', 'ebbatech-blog' ); ?></a>
				<a class="btn btn--ghost" href="<?php echo esc_url( ebba_main_url( '/' ) ); ?>"><?php esc_html_e( 'Ebbatech home', 'ebbatech-blog' ); ?></a>
			</div>
		</div>
	</div>
</main>
<?php get_footer(); ?>
