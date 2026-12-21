<?php
/**
 * Post card. Set $args['feature'] = true for the large first card.
 *
 * @package ebbatech-blog
 */
$feature = ! empty( $args['feature'] );
$cat     = ebba_primary_category();
?>
<article id="post-<?php the_ID(); ?>" <?php post_class( 'card' . ( $feature ? ' card--feature' : '' ) ); ?>>
	<a class="card__media<?php echo ( has_post_thumbnail() || ebba_card_image_url() ) ? '' : ' card__media--empty'; ?>" href="<?php the_permalink(); ?>" tabindex="-1" aria-hidden="true">
		<?php if ( has_post_thumbnail() ) : ?>
			<?php the_post_thumbnail( $feature ? 'large' : 'medium_large', array( 'alt' => '' ) ); ?>
		<?php elseif ( ebba_card_image_url() ) : ?>
			<img src="<?php echo esc_url( ebba_card_image_url() ); ?>" alt="" loading="lazy" decoding="async">
		<?php else : ?>
			<img src="<?php echo esc_url( get_template_directory_uri() . '/assets/images/mark.png' ); ?>" alt="" width="46" height="46">
		<?php endif; ?>
	</a>
	<div class="card__body">
		<?php if ( $cat ) : ?>
			<a class="eyebrow card__cat" href="<?php echo esc_url( get_category_link( $cat ) ); ?>"><?php echo esc_html( $cat->name ); ?></a>
		<?php endif; ?>
		<h2 class="card__title"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
		<p class="card__meta"><time datetime="<?php echo esc_attr( get_the_date( 'c' ) ); ?>"><?php echo esc_html( get_the_date() ); ?></time> &middot; <?php echo esc_html( sprintf( /* translators: %d: minutes */ __( '%d min read', 'ebbatech-blog' ), ebba_reading_time() ) ); ?></p>
		<p class="card__excerpt"><?php echo esc_html( wp_trim_words( get_the_excerpt(), 28, '…' ) ); ?></p>
		<a class="card__more" href="<?php the_permalink(); ?>"><?php esc_html_e( 'Read article', 'ebbatech-blog' ); ?> <span aria-hidden="true">&rarr;</span><span class="screen-reader-text">: <?php the_title(); ?></span></a>
	</div>
</article>
