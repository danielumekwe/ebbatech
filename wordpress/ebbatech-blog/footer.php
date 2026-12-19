<?php
/**
 * Site footer.
 *
 * @package ebbatech-blog
 */

if ( ! ebba_elementor_location( 'footer' ) ) :
	?>
<footer class="site-footer">
	<div class="wrap">
		<div class="footer-grid">
			<div>
				<img src="<?php echo esc_url( get_template_directory_uri() . '/assets/images/logo.webp' ); ?>" width="566" height="107" alt="Ebbatech Nigeria Limited" loading="lazy">
				<p><?php esc_html_e( 'Warehouse racking, shelving and storage systems, supplied and installed across Nigeria.', 'ebbatech-blog' ); ?></p>
			</div>
			<div>
				<h2><?php esc_html_e( 'Explore', 'ebbatech-blog' ); ?></h2>
				<?php
				if ( has_nav_menu( 'footer' ) ) {
					wp_nav_menu( array( 'theme_location' => 'footer', 'container' => false, 'depth' => 1, 'items_wrap' => '<ul>%3$s</ul>' ) );
				} else {
					?>
				<ul>
					<li><a href="<?php echo esc_url( ebba_main_url( '/#catalogue' ) ); ?>"><?php esc_html_e( 'Catalogue', 'ebbatech-blog' ); ?></a></li>
					<li><a href="<?php echo esc_url( ebba_main_url( '/#finder' ) ); ?>"><?php esc_html_e( 'Rack Finder', 'ebbatech-blog' ); ?></a></li>
					<li><a href="<?php echo esc_url( ebba_main_url( '/projects/' ) ); ?>"><?php esc_html_e( 'Projects', 'ebbatech-blog' ); ?></a></li>
					<li><a href="<?php echo esc_url( ebba_main_url( '/about/' ) ); ?>"><?php esc_html_e( 'About', 'ebbatech-blog' ); ?></a></li>
				</ul>
				<?php } ?>
			</div>
			<div>
				<h2><?php esc_html_e( 'Blog', 'ebbatech-blog' ); ?></h2>
				<ul>
					<li><a href="<?php echo esc_url( ebba_blog_home_url() ); ?>"><?php esc_html_e( 'All articles', 'ebbatech-blog' ); ?></a></li>
					<?php
					wp_list_categories( array( 'title_li' => '', 'number' => 5, 'orderby' => 'count', 'order' => 'DESC', 'hide_empty' => true ) );
					?>
				</ul>
			</div>
			<div>
				<h2><?php esc_html_e( 'Contact', 'ebbatech-blog' ); ?></h2>
				<p><a href="tel:+2348034484931">+234 803 448 4931</a></p>
				<p><a href="mailto:hello@ebbatech.com.ng">hello@ebbatech.com.ng</a></p>
				<p><a href="mailto:sales@ebbatech.com.ng">sales@ebbatech.com.ng</a></p>
				<p>Ikeja, Lagos, Nigeria</p>
			</div>
		</div>
		<div class="footer-bottom">
			<span>&copy; <?php echo esc_html( gmdate( 'Y' ) ); ?> Ebbatech Nigeria Limited</span>
			<ul>
				<li><a href="<?php echo esc_url( ebba_main_url( '/privacy/' ) ); ?>"><?php esc_html_e( 'Privacy', 'ebbatech-blog' ); ?></a></li>
				<li><a href="<?php echo esc_url( ebba_main_url( '/terms/' ) ); ?>"><?php esc_html_e( 'Terms', 'ebbatech-blog' ); ?></a></li>
				<li><a href="<?php echo esc_url( ebba_main_url( '/cookies/' ) ); ?>"><?php esc_html_e( 'Cookies', 'ebbatech-blog' ); ?></a></li>
			</ul>
		</div>
	</div>
</footer>
<?php endif; ?>
<?php wp_footer(); ?>
</body>
</html>
