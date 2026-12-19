<?php
/**
 * Single article.
 *
 * @package ebbatech-blog
 */
get_header();

if ( ebba_elementor_location( 'single' ) ) {
	get_footer();
	return;
}

while ( have_posts() ) :
	the_post();
	$cat = ebba_primary_category();
	?>
<section class="hero-band">
	<div class="wrap">
		<?php if ( $cat ) : ?>
			<a class="eyebrow" href="<?php echo esc_url( get_category_link( $cat ) ); ?>"><?php echo esc_html( $cat->name ); ?></a>
		<?php endif; ?>
		<h1><?php the_title(); ?></h1>
		<div class="hero-band__meta">
			<span><?php echo esc_html( sprintf( /* translators: %s: author */ __( 'By %s', 'ebbatech-blog' ), get_the_author() ) ); ?></span>
			<time datetime="<?php echo esc_attr( get_the_date( 'c' ) ); ?>"><?php echo esc_html( get_the_date() ); ?></time>
			<span><?php echo esc_html( sprintf( /* translators: %d: minutes */ __( '%d min read', 'ebbatech-blog' ), ebba_reading_time() ) ); ?></span>
		</div>
	</div>
</section>

<?php if ( ebba_is_elementor_page() ) : ?>
<main id="content" class="site-main site-main--elementor">
	<?php the_content(); ?>
</main>
<?php else : ?>
<main id="content" class="site-main">
	<div class="wrap">
		<nav class="crumbs" aria-label="<?php esc_attr_e( 'Breadcrumb', 'ebbatech-blog' ); ?>" style="padding:0 0 28px">
			<ol>
				<li><a href="<?php echo esc_url( ebba_main_url( '/' ) ); ?>"><?php esc_html_e( 'Home', 'ebbatech-blog' ); ?></a></li>
				<li><a href="<?php echo esc_url( ebba_blog_home_url() ); ?>"><?php esc_html_e( 'Blog', 'ebbatech-blog' ); ?></a></li>
				<li aria-current="page"><?php the_title(); ?></li>
			</ol>
		</nav>
		<div class="layout layout--single">
			<article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>
				<?php if ( has_post_thumbnail() ) : ?>
					<figure class="entry-featured">
						<?php the_post_thumbnail( 'large' ); ?>
						<?php if ( get_the_post_thumbnail_caption() ) : ?>
							<figcaption><?php echo esc_html( get_the_post_thumbnail_caption() ); ?></figcaption>
						<?php endif; ?>
					</figure>
				<?php endif; ?>

				<div class="entry-content">
					<?php
					the_content();
					wp_link_pages( array( 'before' => '<p class="page-links">' . esc_html__( 'Pages:', 'ebbatech-blog' ), 'after' => '</p>' ) );
					?>
				</div>

				<?php if ( has_tag() ) : ?>
					<footer class="entry-footer">
						<ul class="tag-list" aria-label="<?php esc_attr_e( 'Tags', 'ebbatech-blog' ); ?>">
							<?php foreach ( get_the_tags() as $tag ) : ?>
								<li><a href="<?php echo esc_url( get_tag_link( $tag ) ); ?>"><?php echo esc_html( $tag->name ); ?></a></li>
							<?php endforeach; ?>
						</ul>
					</footer>
				<?php endif; ?>

				<?php if ( get_the_author_meta( 'description' ) ) : ?>
					<div class="author-box">
						<?php echo get_avatar( get_the_author_meta( 'ID' ), 72 ); ?>
						<div>
							<h2><?php the_author(); ?></h2>
							<p><?php echo esc_html( get_the_author_meta( 'description' ) ); ?></p>
						</div>
					</div>
				<?php endif; ?>

				<?php
				$prev = get_previous_post();
				$next = get_next_post();
				if ( $prev || $next ) :
					?>
					<nav class="post-nav" aria-label="<?php esc_attr_e( 'More articles', 'ebbatech-blog' ); ?>">
						<?php if ( $prev ) : ?>
							<a href="<?php echo esc_url( get_permalink( $prev ) ); ?>" rel="prev"><small><?php esc_html_e( 'Previous', 'ebbatech-blog' ); ?></small><span><?php echo esc_html( get_the_title( $prev ) ); ?></span></a>
						<?php else : ?>
							<span></span>
						<?php endif; ?>
						<?php if ( $next ) : ?>
							<a class="post-nav__next" href="<?php echo esc_url( get_permalink( $next ) ); ?>" rel="next"><small><?php esc_html_e( 'Next', 'ebbatech-blog' ); ?></small><span><?php echo esc_html( get_the_title( $next ) ); ?></span></a>
						<?php endif; ?>
					</nav>
				<?php endif; ?>

				<?php
				if ( comments_open() || get_comments_number() ) {
					comments_template();
				}
				?>
			</article>
		</div>
	</div>
</main>
<?php endif; ?>

	<?php
	$related = new WP_Query( array(
		'post_type'           => 'post',
		'posts_per_page'      => 3,
		'post__not_in'        => array( get_the_ID() ),
		'category__in'        => wp_get_post_categories( get_the_ID() ),
		'ignore_sticky_posts' => true,
		'no_found_rows'       => true,
	) );
	if ( $related->have_posts() ) :
		?>
<section class="related" aria-labelledby="related-title">
	<div class="wrap">
		<h2 id="related-title"><?php esc_html_e( 'Related articles', 'ebbatech-blog' ); ?></h2>
		<div class="post-grid">
			<?php
			while ( $related->have_posts() ) {
				$related->the_post();
				get_template_part( 'template-parts/card' );
			}
			wp_reset_postdata();
			?>
		</div>
	</div>
</section>
<?php endif; ?>

	<?php
	get_template_part( 'template-parts/cta' );
endwhile;

get_footer();
