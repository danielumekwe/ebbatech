<?php
/**
 * Category, tag, author and date archives.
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
		<span class="eyebrow"><?php esc_html_e( 'Blog', 'ebbatech-blog' ); ?></span>
		<?php the_archive_title( '<h1>', '</h1>' ); ?>
		<?php the_archive_description( '<p>', '</p>' ); ?>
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
				<?php the_posts_pagination( array( 'mid_size' => 1, 'prev_text' => __( '&larr; Newer', 'ebbatech-blog' ), 'next_text' => __( 'Older &rarr;', 'ebbatech-blog' ) ) ); ?>
			<?php else : ?>
				<div class="empty"><h2><?php esc_html_e( 'Nothing here yet', 'ebbatech-blog' ); ?></h2></div>
			<?php endif; ?>
		</div>
		<?php get_sidebar(); ?>
	</div>
</main>
<?php
get_template_part( 'template-parts/cta' );
get_footer();
