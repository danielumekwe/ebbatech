<?php
/**
 * Search form.
 *
 * @package ebbatech-blog
 */
$uid = wp_unique_id( 'search-' );
?>
<form role="search" method="get" class="search-form" action="<?php echo esc_url( home_url( '/' ) ); ?>">
	<label for="<?php echo esc_attr( $uid ); ?>"><span class="screen-reader-text"><?php esc_html_e( 'Search articles', 'ebbatech-blog' ); ?></span>
		<input type="search" id="<?php echo esc_attr( $uid ); ?>" class="search-field" placeholder="<?php esc_attr_e( 'Search articles…', 'ebbatech-blog' ); ?>" value="<?php echo esc_attr( get_search_query() ); ?>" name="s">
	</label>
	<button type="submit" class="search-submit"><?php esc_html_e( 'Search', 'ebbatech-blog' ); ?></button>
</form>
