<?php
/**
 * Blog index (also the fallback for every list view).
 *
 * @package ebbatech-blog
 */
get_header();

if ( ebba_elementor_location( 'archive' ) ) {
	get_footer();
	return;
}

$blog_page = (int) get_option( 'page_for_posts' );
$heading   = get_theme_mod( 'ebba_blog_heading', '' );
$intro     = get_theme_mod( 'ebba_blog_intro', '' );
if ( '' === $heading ) {
	$heading = $blog_page ? get_the_title( $blog_page ) : __( 'Ebbatech Blog', 'ebbatech-blog' );
}
if ( '' === $intro ) {
	$intro = __( 'Practical guides on warehouse racking, shelving and storage planning in Nigeria.', 'ebbatech-blog' );
}
?>
<section class="hero-band">
	<div class="wrap">
		<span class="eyebrow"><?php esc_html_e( 'Blog', 'ebbatech-blog' ); ?></span>
		<h1><?php echo esc_html( $heading ); ?></h1>
		<p><?php echo esc_html( $intro ); ?></p>
	</div>
</section>

<main id="content" class="site-main">
	<div class="wrap layout">
		<div>
			<?php if ( have_posts() ) : ?>
				<div class="post-grid">
					<?php
					$i = 0;
					while ( have_posts() ) {
						the_post();
						get_template_part( 'template-parts/card', null, array( 'feature' => ( 0 === $i && ! is_paged() ) ) );
						++$i;
					}
					?>
				</div>
				<?php
				the_posts_pagination( array(
					'mid_size'  => 1,
					'prev_text' => __( '&larr; Newer', 'ebbatech-blog' ),
					'next_text' => __( 'Older &rarr;', 'ebbatech-blog' ),
				) );
				?>
			<?php else : ?>
				<div class="empty">
					<h2><?php esc_html_e( 'No articles yet', 'ebbatech-blog' ); ?></h2>
					<p><?php esc_html_e( 'New articles will appear here soon.', 'ebbatech-blog' ); ?></p>
				</div>
			<?php endif; ?>
		</div>
		<?php get_sidebar(); ?>
	</div>
</main>
<?php
get_template_part( 'template-parts/cta' );
get_footer();
