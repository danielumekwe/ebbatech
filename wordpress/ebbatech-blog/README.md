# Ebbatech Blog (WordPress theme)

Blog theme that matches the Ebbatech Nigeria website: white pages and heroes, soft peach panels, charcoal lettering, coral quote buttons, deep-coral accents, rounded cards (matches the client theme stylesheet), Poppins headings and Raleway body text (fonts are bundled, nothing loads from Google).

## Install
1. WordPress admin → Appearance → Themes → Add New → Upload Theme → choose `ebbatech-blog.zip` → Activate.
2. Settings → Reading → "Your homepage displays": choose *Your latest posts* (blog at the root, e.g. `blog.ebbatech.com.ng`) or a static page with a *Posts page* selected (blog at `/blog/`).
3. Appearance → Customize → **Ebbatech site**: set the main website address (default `https://ebbatech.com.ng`), the header button text, and optionally the blog heading and introduction.
4. Appearance → Menus (optional): assign a menu to *Header menu* / *Footer menu*. With no menu assigned, the header shows Catalogue, Rack Finder, Services, Projects, Coverage and Blog, linking back to the main site.

## Launch content
On activation the theme creates the three launch guides (matched by slug, so it never duplicates), removes the untouched WordPress sample post "Hello world!" and its sample comment, and redirects the old `/hello-world/` address to the blog landing page. To run it by hand: `wp eval 'ebba_seed_content();'`. Card images come from the post's featured image, or from the `ebba_card_image` custom field (the guides use original photographs served from the main site). The guide text is in `inc/articles/`; have it checked for technical accuracy before relying on it.

## Elementor
- Works with Elementor and Elementor Pro. Pages built with Elementor drop the theme hero and spacing so they use the full width.
- Page templates *Elementor Full Width* (keeps header and footer) and *Elementor Canvas* (no header or footer) work.
- Elementor Pro Theme Builder templates for **Header, Footer, Single and Archive** replace the theme's versions when their display conditions match.

## Features
Featured first post, category labels, reading time, related articles, tags, author box, previous/next links, comments, search, 404, sidebar widget area, "Request a Quote" band linking to `/#enquiry` on the main site, BlogPosting JSON-LD (skipped when Yoast, Rank Math or AIOSEO is active), skip link, focus styles, mobile menu, `prefers-reduced-motion`, translation-ready.

Contact details in the footer: +234 803 448 4931 · hello@ebbatech.com.ng · sales@ebbatech.com.ng · Ikeja, Lagos, Nigeria. Edit `footer.php` to change them.
