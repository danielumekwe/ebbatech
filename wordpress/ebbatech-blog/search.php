<?php
/**
 * Search results.
 *
 * @package ebbatech-blog
 */
get_header();

if ( ebba_elementor_location( 'archive' ) ) {
	get_footer();
	return;
}
?>
<section class="hero-band">
	<div class="wrap">
		<span class="eyebrow"><?php esc_html_e( 'Search', 'ebbatech-blog' ); ?></span>
		<h1><?php echo esc_html( sprintf( /* translators: %s: query */ __( 'Results for “%s”', 'ebbatech-blog' ), get_search_query( false ) ) ); ?></h1>
	</div>
</section>

<main id="content" class="site-main">
	<div class="wrap layout">
		<div>
			<?php if ( have_posts() ) : ?>
				<div class="post-grid">
					<?php
					while ( have_posts() ) {
						the_post();
						get_template_part( 'template-parts/card' );
					}
					?>
				</div>
				<?php the_posts_pagination( array( 'mid_size' => 1 ) ); ?>
			<?php else : ?>
				<div class="empty">
					<h2><?php esc_html_e( 'No matching articles', 'ebbatech-blog' ); ?></h2>
					<p><?php esc_html_e( 'Try a different word, or browse the categories.', 'ebbatech-blog' ); ?></p>
					<?php get_search_form(); ?>
				</div>
			<?php endif; ?>
		</div>
		<?php get_sidebar(); ?>
	</div>
</main>
<?php get_footer(); ?>
