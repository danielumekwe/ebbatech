import Link from "next/link";
import { BLOG_URL } from "@/lib/rebuild/blog";
import { COMPANY_NAME, TAGLINE } from "@/lib/rebuild/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <div>
          <Link href="/#top" className="footer-name">
            {COMPANY_NAME}
          </Link>
          <p>{TAGLINE}</p>
        </div>
        <nav aria-label="Footer">
          <Link href="/#catalogue">Catalogue</Link>
          <Link href="/about/">About Ebbatech</Link>
          <Link href="/projects/">Projects</Link>
          <a href={BLOG_URL}>Blog</a>
          <Link href="/#enquiry">Enquiries</Link>
        </nav>
        <a href="https://ebbatech.com.ng/" className="footer-ext">
          ebbatech.com.ng
        </a>
      </div>
      <nav className="wrap footer-legal" aria-label="Legal">
        <Link href="/privacy/">Privacy Policy</Link>
        <Link href="/terms/">Terms of Service</Link>
        <Link href="/cookies/">Cookie Policy</Link>
      </nav>
    </footer>
  );
}
