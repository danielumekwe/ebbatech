<?php
/**
 * Starter content: the three launch guides. Runs when the theme is activated.
 *
 * - Creates each guide once (matched by slug), so activating again never duplicates anything.
 * - Removes the untouched WordPress sample post ("Hello world!") and its sample comment.
 * - To run it by hand: wp eval 'ebba_seed_content();'
 *
 * @package ebbatech-blog
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function ebba_articles() {
	return array(
		array(
			'slug'     => 'what-affects-warehouse-racking-costs-in-nigeria',
			'title'    => 'What affects warehouse racking costs in Nigeria?',
			'category' => 'Warehouse Racking',
			'excerpt'  => 'Layout, pallet quantities, beam levels, loaded pallet size, guards, delivery and installation all move a racking quote. Here is what to tell a supplier, with a checklist.',
			'image'    => 'https://ebbatech.com.ng/assets/projects/high-bay-aisle-and-mesh-guards.webp',
			'days_ago' => 2,
		),
		array(
			'slug'     => 'selective-vs-drive-in-pallet-racking',
			'title'    => 'Selective vs drive-in pallet racking',
			'category' => 'Warehouse Racking',
			'excerpt'  => 'Selective racking reaches every pallet directly. Drive-in racking stores repeat stock in deep lanes. A short comparison to help you choose.',
			'image'    => 'https://ebbatech.com.ng/assets/deep-lane-aisle.webp',
			'days_ago' => 1,
		),
		array(
			'slug'     => 'single-sided-vs-double-sided-supermarket-shelving',
			'title'    => 'Single-sided vs double-sided supermarket shelving',
			'category' => 'Retail Shelving',
			'excerpt'  => 'How wall bays, centre aisles and end displays work together, and which store measurements and product details to share for a layout.',
			'image'    => 'https://ebbatech.com.ng/assets/black-double-sided-gondola.webp',
			'days_ago' => 0,
		),
	);
}

function ebba_seed_content() {
	foreach ( ebba_articles() as $a ) {
		if ( get_page_by_path( $a['slug'], OBJECT, 'post' ) ) {
			continue;
		}
		$file = get_template_directory() . '/inc/articles/' . $a['slug'] . '.html';
		if ( ! is_readable( $file ) ) {
			continue;
		}
		$term = term_exists( $a['category'], 'category' );
		if ( ! $term ) {
			$term = wp_insert_term( $a['category'], 'category' );
		}
		$cat_id = is_array( $term ) ? (int) $term['term_id'] : 0;
		$when   = time() - DAY_IN_SECONDS * (int) $a['days_ago'];
		$id     = wp_insert_post( array(
			'post_type'     => 'post',
			'post_status'   => 'publish',
			'post_title'    => $a['title'],
			'post_name'     => $a['slug'],
			'post_excerpt'  => $a['excerpt'],
			'post_content'  => file_get_contents( $file ), // phpcs:ignore WordPress.WP.AlternativeFunctions
			'post_category' => $cat_id ? array( $cat_id ) : array(),
			'post_date'     => wp_date( 'Y-m-d H:i:s', $when ),
			'post_author'   => get_current_user_id() ? get_current_user_id() : 1,
		) );
		if ( $id && ! is_wp_error( $id ) ) {
			update_post_meta( $id, 'ebba_card_image', esc_url_raw( $a['image'] ) );
		}
	}

	// Remove the stock sample post and comment, but only if they are still untouched.
	$hello = get_page_by_path( 'hello-world', OBJECT, 'post' );
	if ( $hello && 'Hello world!' === $hello->post_title && 0 === strpos( $hello->post_content, '<!-- wp:paragraph -->' ) && false !== strpos( $hello->post_content, 'Welcome to WordPress' ) ) {
		wp_delete_post( $hello->ID, true );
	}
	$sample = get_comments( array( 'author_email' => 'wapuu@wordpress.example', 'number' => 5 ) );
	foreach ( $sample as $c ) {
		wp_delete_comment( $c->comment_ID, true );
	}
	// "Uncategorized" is no longer needed once the posts have real categories.
	$default = (int) get_option( 'default_category' );
	if ( $default && 0 === (int) get_term( $default, 'category' )->count && 'uncategorized' === get_term( $default, 'category' )->slug ) {
		$cat = get_term_by( 'slug', 'warehouse-racking', 'category' );
		if ( $cat ) {
			update_option( 'default_category', (int) $cat->term_id );
			wp_delete_term( $default, 'category' );
		}
	}
}
add_action( 'after_switch_theme', 'ebba_seed_content' );

/**
 * Old sample-article URL: send it to the blog landing page instead of showing a 404.
 */
add_action( 'template_redirect', function () {
	if ( ! is_404() ) {
		return;
	}
	$path = trim( (string) wp_parse_url( isset( $_SERVER['REQUEST_URI'] ) ? wp_unslash( $_SERVER['REQUEST_URI'] ) : '', PHP_URL_PATH ), '/' ); // phpcs:ignore WordPress.Security
	if ( preg_match( '#(^|/)hello-world$#', $path ) ) {
		wp_safe_redirect( ebba_blog_home_url(), 301 );
		exit;
	}
} );

/**
 * Image for a post card: the featured image, or the "ebba_card_image" custom field.
 */
function ebba_card_image_url( $post_id = null ) {
	$post_id = $post_id ? $post_id : get_the_ID();
	$url     = get_post_meta( $post_id, 'ebba_card_image', true );
	return $url ? esc_url( $url ) : '';
}
