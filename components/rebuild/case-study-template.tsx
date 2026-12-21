import Link from "next/link";
import PageShell from "./page-shell";
import Breadcrumb from "./breadcrumb";
import HeroBand from "./hero-band";
import PhotoGrid from "./photo-grid";
import JsonLd from "./json-ld";
import { caseStudies, type CaseStudy } from "@/lib/rebuild/pages";
import { absoluteUrl } from "@/lib/rebuild/site";

export default function CaseStudyTemplate({ c }: { c: CaseStudy }) {
  const quoteHref = `/?solution=${c.solution.href.replaceAll("/", "")}#enquiry`;
  const others = caseStudies.filter((o) => o.slug !== c.slug);
  return (
    <PageShell quoteHref={quoteHref}>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Projects", href: "/projects/" }, { label: c.label }]} />
      <HeroBand h1={c.h1} intro={c.intro} cta={c.cta} ctaHref={quoteHref} image={c.heroImage} />

      <section className="section">
        <div className="wrap split">
          <div>
            <h2>{c.requirementTitle}</h2>
            <p>{c.requirement}</p>
            <h2 className="h2-spaced">{c.showsTitle}</h2>
            <ul className="bullets">
              {c.shows.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <aside className="quote-panel">
            <h2>Related pages</h2>
            <ul className="related-list">
              <li>
                <Link href={c.solution.href}>{c.solution.label}</Link>
              </li>
              {c.alsoLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
              {c.guide && (
                <li>
                  <a href={c.guide.href}>{c.guide.label}</a>
                </li>
              )}
            </ul>
            <Link href={quoteHref} className="btn btn-orange">
              {c.cta}
            </Link>
          </aside>
        </div>
      </section>

      <section className="section gallery-section section-mist">
        <div className="wrap">
          <h2>{c.galleryTitle}</h2>
          <PhotoGrid images={c.gallery} />
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <h2>{c.outcomeTitle}</h2>
            <p>{c.outcome}</p>
          </div>
          <aside className="quote-panel quote-panel-peach">
            <h2>More projects</h2>
            <ul className="related-list">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={o.path}>{o.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/projects/">All projects and photo galleries</Link>
              </li>
            </ul>
          </aside>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
            { "@type": "ListItem", position: 2, name: "Projects", item: absoluteUrl("/projects/") },
            { "@type": "ListItem", position: 3, name: c.label, item: absoluteUrl(c.path) },
          ],
        }}
      />
    </PageShell>
  );
}
