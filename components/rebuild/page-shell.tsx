import Header from "./header";
import Footer from "./footer";
import MobileActions from "./mobile-actions";

export default function PageShell({ children, quoteHref }: { children: React.ReactNode; quoteHref?: string }) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header quoteHref={quoteHref} />
      <main id="main">{children}</main>
      <Footer />
      <MobileActions quoteHref={quoteHref} />
    </>
  );
}
