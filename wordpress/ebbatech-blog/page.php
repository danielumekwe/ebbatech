<?php
/**
 * Pages. Pages built with Elementor render without the theme hero and spacing.
 *
 * @package ebbatech-blog
 */
get_header();

if ( is_singular() && ebba_elementor_location( 'single' ) ) {
	get_footer();
	return;
}

while ( have_posts() ) :
	the_post();
	if ( ebba_is_elementor_page() ) :
		?>
<main id="content" class="site-main site-main--elementor">
		<?php the_content(); ?>
</main>
	<?php else : ?>
<section class="hero-band">
	<div class="wrap">
		<h1><?php the_title(); ?></h1>
	</div>
</section>
<main id="content" class="site-main">
	<div class="wrap layout layout--single">
		<article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>
			<div class="entry-content">
				<?php
				the_content();
				wp_link_pages( array( 'before' => '<p class="page-links">' . esc_html__( 'Pages:', 'ebbatech-blog' ), 'after' => '</p>' ) );
				?>
			</div>
		</article>
		<?php
		if ( comments_open() || get_comments_number() ) {
			comments_template();
		}
		?>
	</div>
</main>
		<?php
	endif;
endwhile;

get_footer();
