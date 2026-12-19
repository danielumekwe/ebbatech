import Link from "next/link";
import PageShell from "@/components/rebuild/page-shell";

export const metadata = { title: "Page not found | Ebbatech", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <PageShell>
      <section className="section">
        <div className="wrap">
          {/* TODO(copy): the original site has no 404 page text; confirm wording. */}
          <h1>Page not found</h1>
          <p>
            <Link href="/" className="text-link">
              Return to the Ebbatech homepage
            </Link>
          </p>
        </div>
      </section>
    </PageShell>
  );
}
