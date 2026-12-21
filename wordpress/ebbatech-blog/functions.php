<?php
/**
 * Ebbatech Blog theme functions.
 *
 * @package ebbatech-blog
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'EBBA_VERSION', wp_get_theme()->get( 'Version' ) );

require get_template_directory() . '/inc/starter-content.php';

/**
 * URL on the main Ebbatech website (the Next.js site). Set in Appearance > Customize > Ebbatech site.
 */
function ebba_main_url( $path = '' ) {
	$base = untrailingslashit( esc_url_raw( get_theme_mod( 'ebba_main_site_url', 'https://ebbatech.com.ng' ) ) );
	return $base . $path;
}

function ebba_blog_home_url() {
	$page = (int) get_option( 'page_for_posts' );
	return $page ? get_permalink( $page ) : home_url( '/' );
}

add_action( 'after_setup_theme', function () {
	load_theme_textdomain( 'ebbatech-blog', get_template_directory() . '/languages' );

	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'automatic-feed-links' );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'align-wide' );
	add_theme_support( 'wp-block-styles' );
	add_theme_support( 'editor-styles' );
	add_theme_support( 'html5', array( 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script' ) );
	add_theme_support( 'custom-logo', array(
		'height'      => 107,
		'width'       => 566,
		'flex-width'  => true,
		'flex-height' => true,
	) );

	add_editor_style( 'assets/css/editor.css' );

	register_nav_menus( array(
		'primary' => __( 'Header menu', 'ebbatech-blog' ),
		'footer'  => __( 'Footer menu', 'ebbatech-blog' ),
	) );
} );

add_action( 'wp_enqueue_scripts', function () {
	wp_enqueue_style( 'ebbatech-blog', get_stylesheet_uri(), array(), EBBA_VERSION );
	wp_enqueue_script( 'ebbatech-blog', get_template_directory_uri() . '/assets/js/theme.js', array(), EBBA_VERSION, array( 'strategy' => 'defer', 'in_footer' => true ) );
	if ( is_singular() && comments_open() && get_option( 'thread_comments' ) ) {
		wp_enqueue_script( 'comment-reply' );
	}
} );

// Preload the two fonts used above the fold.
add_action( 'wp_head', function () {
	$dir = get_template_directory_uri() . '/assets/fonts/';
	foreach ( array( 'poppins-600.woff2', 'raleway-400.woff2' ) as $font ) {
		printf( '<link rel="preload" href="%s" as="font" type="font/woff2" crossorigin>' . "\n", esc_url( $dir . $font ) );
	}
}, 1 );

add_filter( 'excerpt_length', function () {
	return 28;
}, 999 );
add_filter( 'excerpt_more', function () {
	return '…';
} );

/**
 * Customizer: link back to the main website and set the header button.
 */
add_action( 'customize_register', function ( $wp_customize ) {
	$wp_customize->add_section( 'ebba_site', array(
		'title'    => __( 'Ebbatech site', 'ebbatech-blog' ),
		'priority' => 30,
	) );

	$wp_customize->add_setting( 'ebba_main_site_url', array(
		'default'           => 'https://ebbatech.com.ng',
		'sanitize_callback' => 'esc_url_raw',
	) );
	$wp_customize->add_control( 'ebba_main_site_url', array(
		'label'       => __( 'Main website address', 'ebbatech-blog' ),
		'description' => __( 'Header and footer links point here. No trailing slash.', 'ebbatech-blog' ),
		'section'     => 'ebba_site',
		'type'        => 'url',
	) );

	$wp_customize->add_setting( 'ebba_cta_label', array(
		'default'           => 'Request a Quote',
		'sanitize_callback' => 'sanitize_text_field',
	) );
	$wp_customize->add_control( 'ebba_cta_label', array(
		'label'   => __( 'Header button text', 'ebbatech-blog' ),
		'section' => 'ebba_site',
		'type'    => 'text',
	) );

	$wp_customize->add_setting( 'ebba_blog_heading', array(
		'default'           => '',
		'sanitize_callback' => 'sanitize_text_field',
	) );
	$wp_customize->add_control( 'ebba_blog_heading', array(
		'label'       => __( 'Blog page heading', 'ebbatech-blog' ),
		'description' => __( 'Leave empty to use the title of your Posts page.', 'ebbatech-blog' ),
		'section'     => 'ebba_site',
		'type'        => 'text',
	) );

	$wp_customize->add_setting( 'ebba_blog_intro', array(
		'default'           => '',
		'sanitize_callback' => 'sanitize_textarea_field',
	) );
	$wp_customize->add_control( 'ebba_blog_intro', array(
		'label'   => __( 'Blog page introduction', 'ebbatech-blog' ),
		'section' => 'ebba_site',
		'type'    => 'textarea',
	) );
} );

/**
 * Header navigation links to the main website. Used when no menu is assigned.
 */
function ebba_default_nav() {
	$items = array(
		array( __( 'Catalogue', 'ebbatech-blog' ), ebba_main_url( '/#catalogue' ) ),
		array( __( 'Rack Finder', 'ebbatech-blog' ), ebba_main_url( '/#finder' ) ),
		array( __( 'Services', 'ebbatech-blog' ), ebba_main_url( '/#services' ) ),
		array( __( 'Projects', 'ebbatech-blog' ), ebba_main_url( '/projects/' ) ),
		array( __( 'Coverage', 'ebbatech-blog' ), ebba_main_url( '/#coverage' ) ),
		array( __( 'Blog', 'ebbatech-blog' ), ebba_blog_home_url() ),
	);
	foreach ( $items as $item ) {
		$current = ( ebba_blog_home_url() === $item[1] && ( is_home() || is_singular( 'post' ) || is_archive() || is_search() ) );
		printf(
			'<a href="%s"%s>%s</a>',
			esc_url( $item[1] ),
			$current ? ' aria-current="page"' : '',
			esc_html( $item[0] )
		);
	}
}

function ebba_reading_time( $post_id = null ) {
	$words = str_word_count( wp_strip_all_tags( get_post_field( 'post_content', $post_id ) ) );
	return max( 1, (int) ceil( $words / 200 ) );
}

/**
 * First category of a post, for the small label above titles.
 */
function ebba_primary_category( $post_id = null ) {
	$cats = get_the_category( $post_id );
	foreach ( $cats as $cat ) {
		if ( 'uncategorized' !== $cat->slug ) {
			return $cat;
		}
	}
	return null;
}

/**
 * BlogPosting structured data on single posts (skipped when an SEO plugin already prints it).
 */
add_action( 'wp_head', function () {
	if ( ! is_singular( 'post' ) || defined( 'WPSEO_VERSION' ) || class_exists( 'RankMath' ) || defined( 'AIOSEO_VERSION' ) ) {
		return;
	}
	$data = array(
		'@context'         => 'https://schema.org',
		'@type'            => 'BlogPosting',
		'headline'         => get_the_title(),
		'datePublished'    => get_the_date( 'c' ),
		'dateModified'     => get_the_modified_date( 'c' ),
		'mainEntityOfPage' => get_permalink(),
		'author'           => array( '@type' => 'Person', 'name' => get_the_author() ),
		'publisher'        => array(
			'@type' => 'Organization',
			'name'  => 'Ebbatech Nigeria Limited',
			'url'   => ebba_main_url( '/' ),
			'logo'  => array( '@type' => 'ImageObject', 'url' => get_template_directory_uri() . '/assets/images/logo.webp' ),
		),
	);
	if ( has_post_thumbnail() ) {
		$data['image'] = get_the_post_thumbnail_url( null, 'large' );
	}
	echo '<script type="application/ld+json">' . wp_json_encode( $data, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE ) . "</script>\n"; // phpcs:ignore WordPress.Security.EscapeOutput
} );

/**
 * Wrap the pagination arrows' text for screen readers.
 */
add_filter( 'navigation_markup_template', function ( $template, $class ) {
	return '<nav class="navigation %1$s" aria-label="%4$s"><h2 class="screen-reader-text">%2$s</h2><div class="nav-links">%3$s</div></nav>';
}, 10, 2 );

/**
 * Brand colours and sizes in the block editor.
 */
add_action( 'after_setup_theme', function () {
	add_theme_support( 'editor-color-palette', array(
		array( 'name' => __( 'Ebbatech green', 'ebbatech-blog' ), 'slug' => 'ebba-green', 'color' => '#1a4331' ),
		array( 'name' => __( 'Ebbatech orange', 'ebbatech-blog' ), 'slug' => 'ebba-orange', 'color' => '#ee6e4c' ),
		array( 'name' => __( 'Charcoal', 'ebbatech-blog' ), 'slug' => 'ebba-charcoal', 'color' => '#262626' ),
		array( 'name' => __( 'Soft peach', 'ebbatech-blog' ), 'slug' => 'ebba-peach', 'color' => '#fcece6' ),
		array( 'name' => __( 'Warm off-white', 'ebbatech-blog' ), 'slug' => 'ebba-mist', 'color' => '#faf7f5' ),
		array( 'name' => __( 'White', 'ebbatech-blog' ), 'slug' => 'white', 'color' => '#ffffff' ),
	) );
} );

/**
 * Elementor compatibility.
 *
 * - Theme Builder locations (header, footer, single, archive) override the theme output when set (Elementor Pro).
 * - Pages built with Elementor skip the theme hero and spacing so they use the full width.
 * - Elementor Canvas / Full Width templates work through wp_head, wp_body_open and wp_footer.
 */
function ebba_elementor_location( $location ) {
	return function_exists( 'elementor_theme_do_location' ) && elementor_theme_do_location( $location );
}

function ebba_is_elementor_page( $post_id = null ) {
	if ( ! did_action( 'elementor/loaded' ) || ! class_exists( '\Elementor\Plugin' ) ) {
		return false;
	}
	$post_id = $post_id ? $post_id : get_queried_object_id();
	if ( ! $post_id ) {
		return false;
	}
	$document = \Elementor\Plugin::$instance->documents->get( $post_id );
	return $document && $document->is_built_with_elementor();
}

add_filter( 'body_class', function ( $classes ) {
	if ( is_singular() && ebba_is_elementor_page() ) {
		$classes[] = 'is-elementor-page';
	}
	return $classes;
} );

// Let Elementor use the theme's container width and keep its own typography choices.
add_action( 'after_setup_theme', function () {
	add_theme_support( 'elementor' );
} );

add_action( 'widgets_init', function () {
	register_sidebar( array(
		'name'          => __( 'Blog sidebar', 'ebbatech-blog' ),
		'id'            => 'sidebar-1',
		'before_widget' => '<section id="%1$s" class="widget %2$s">',
		'after_widget'  => '</section>',
		'before_title'  => '<h2 class="widget-title">',
		'after_title'   => '</h2>',
	) );
} );
