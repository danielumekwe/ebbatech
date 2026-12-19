<?php
/**
 * Blog sidebar.
 *
 * @package ebbatech-blog
 */
?>
<aside class="sidebar" aria-label="<?php esc_attr_e( 'Sidebar', 'ebbatech-blog' ); ?>">
	<?php if ( is_active_sidebar( 'sidebar-1' ) ) : ?>
		<?php dynamic_sidebar( 'sidebar-1' ); ?>
	<?php else : ?>
		<div class="widget">
			<h2 class="widget-title"><?php esc_html_e( 'Search', 'ebbatech-blog' ); ?></h2>
			<?php get_search_form(); ?>
		</div>
		<div class="widget">
			<h2 class="widget-title"><?php esc_html_e( 'Categories', 'ebbatech-blog' ); ?></h2>
			<ul><?php wp_list_categories( array( 'title_li' => '', 'hide_empty' => true ) ); ?></ul>
		</div>
	<?php endif; ?>
	<div class="sidebar-cta">
		<h2><?php esc_html_e( 'Need racking advice?', 'ebbatech-blog' ); ?></h2>
		<p><?php esc_html_e( 'Use the Rack Finder or send us your space details for a layout review.', 'ebbatech-blog' ); ?></p>
		<a class="btn" href="<?php echo esc_url( ebba_main_url( '/#enquiry' ) ); ?>"><?php echo esc_html( get_theme_mod( 'ebba_cta_label', 'Request a Quote' ) ); ?></a>
	</div>
</aside>
