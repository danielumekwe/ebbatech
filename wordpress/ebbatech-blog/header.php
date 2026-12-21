<?php
/**
 * Site header.
 *
 * @package ebbatech-blog
 */
?><!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo( 'charset' ); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#1a4331">
<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<a class="skip-link" href="#content"><?php esc_html_e( 'Skip to main content', 'ebbatech-blog' ); ?></a>

<?php if ( ! ebba_elementor_location( 'header' ) ) : ?>
<div class="main-site-bar"><div class="wrap"><span><?php esc_html_e( 'Ebbatech Nigeria Limited: racking, shelving and storage solutions', 'ebbatech-blog' ); ?></span><a href="<?php echo esc_url( ebba_main_url( '/' ) ); ?>"><?php esc_html_e( 'Visit the main website', 'ebbatech-blog' ); ?> &rarr;</a></div></div>
<header class="site-header">
	<div class="wrap site-header__bar">
		<a class="site-brand" href="<?php echo esc_url( ebba_main_url( '/' ) ); ?>" aria-label="<?php esc_attr_e( 'Ebbatech Nigeria Limited, main website', 'ebbatech-blog' ); ?>">
			<?php if ( has_custom_logo() ) : ?>
				<?php echo wp_kses_post( get_custom_logo() ); ?>
			<?php else : ?>
				<img src="<?php echo esc_url( get_template_directory_uri() . '/assets/images/logo.webp' ); ?>" width="566" height="107" alt="Ebbatech Nigeria Limited">
			<?php endif; ?>
		</a>

		<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav" data-open="<?php esc_attr_e( 'Menu', 'ebbatech-blog' ); ?>" data-close="<?php esc_attr_e( 'Close', 'ebbatech-blog' ); ?>"><?php esc_html_e( 'Menu', 'ebbatech-blog' ); ?></button>

		<nav id="site-nav" class="site-nav" aria-label="<?php esc_attr_e( 'Primary', 'ebbatech-blog' ); ?>">
			<?php if ( has_nav_menu( 'primary' ) ) : ?>
				<div class="site-nav__menu">
				<?php
				wp_nav_menu( array(
					'theme_location' => 'primary',
					'container'      => false,
					'menu_class'     => 'site-nav__links',
					'depth'          => 1,
					'fallback_cb'    => false,
				) );
				?>
				</div>
			<?php else : ?>
				<div class="site-nav__links"><?php ebba_default_nav(); ?></div>
			<?php endif; ?>
			<a class="btn" href="<?php echo esc_url( ebba_main_url( '/#enquiry' ) ); ?>"><?php echo esc_html( get_theme_mod( 'ebba_cta_label', 'Request a Quote' ) ); ?></a>
		</nav>
	</div>
</header>
<?php endif; ?>
