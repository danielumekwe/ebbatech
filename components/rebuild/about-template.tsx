import Link from "next/link";
import Breadcrumb from "./breadcrumb";
import HeroBand from "./hero-band";
import RelatedLinks from "./related-links";
import PageShell from "./page-shell";
import { about } from "@/lib/rebuild/pages";

export default function AboutTemplate() {
  return (
    <PageShell>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "About Ebbatech" }]} />
      <HeroBand h1={about.h1} intro={about.intro} cta={about.cta} ctaHref="/#enquiry" image={about.heroImage} />
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>{about.supportTitle}</h2>
            <p>{about.supportIntro}</p>
          </div>
          <div className="card-grid">
            {about.support.map((c) => (
              <article key={c.title} className="service-card">
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <Link href={c.link.href} className="text-link">
                  {c.link.label}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-mist">
        <div className="wrap split">
          <div>
            <h2>{about.whoTitle}</h2>
            <p>{about.who}</p>
          </div>
          <RelatedLinks title={about.planTitle} links={about.plan} />
        </div>
      </section>
    </PageShell>
  );
}
