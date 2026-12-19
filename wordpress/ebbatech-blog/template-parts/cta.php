<?php
/**
 * Call to action band linking to the enquiry form on the main site.
 *
 * @package ebbatech-blog
 */
?>
<section class="cta-band" aria-labelledby="cta-title">
	<div class="wrap cta-band__inner">
		<div>
			<h2 id="cta-title"><?php esc_html_e( 'Planning a racking or shelving project?', 'ebbatech-blog' ); ?></h2>
			<p><?php esc_html_e( 'Tell us about your space and what you store. We will suggest the right system and arrange a layout review.', 'ebbatech-blog' ); ?></p>
		</div>
		<a class="btn btn--light" href="<?php echo esc_url( ebba_main_url( '/#enquiry' ) ); ?>"><?php echo esc_html( get_theme_mod( 'ebba_cta_label', 'Request a Quote' ) ); ?></a>
	</div>
</section>
