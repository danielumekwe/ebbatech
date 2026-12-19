import Link from "next/link";
import PageShell from "./page-shell";
import SiteImage from "./site-image";
import Catalogue from "./catalogue";
import RackFinder from "./rack-finder";
import CoverageTabs from "./coverage-tabs";
import EnquiryForm from "./enquiry-form";
import JsonLd from "./json-ld";
import { home } from "@/lib/rebuild/pages";
import { CONTACT, COMPANY_NAME, SITE_URL, absoluteUrl, OG_IMAGE } from "@/lib/rebuild/site";

const icons = {
  layout: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <rect x="1.5" y="1.5" width="15" height="15" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 1.5v15M7 9h9.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  racks: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <rect x="1.5" y="2" width="15" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M1.5 7h15M1.5 12h15" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  pin: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M9 16s5-4.6 5-8.5a5 5 0 1 0-10 0C4 11.4 9 16 9 16Z" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="9" cy="7.5" r="1.8" fill="currentColor" />
    </svg>
  ),
};

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

export default function HomeTemplate() {
  const { hero, trust, catalogue, directory, finder, services, industries, coverage, enquiry } = home;
  const [h1Main] = hero.h1.split(hero.h1Accent);

  return (
    <PageShell>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1>
              {h1Main}
              <span className="accent">{hero.h1Accent}</span>
            </h1>
            <p className="lead">{hero.lead}</p>
            <div className="hero-actions">
              <Link href={hero.primary.href} className="btn btn-orange">
                {hero.primary.label}
              </Link>
              <Link href={hero.secondary.href} className="btn btn-ghost">
                {hero.secondary.label}
              </Link>
            </div>
          </div>
          <figure className="hero-figure">
            <SiteImage src={hero.image.src} alt={hero.image.alt} priority sizes="(max-width: 1020px) 100vw, 600px" />
            <figcaption className="caption-chip">{hero.image.caption}</figcaption>
          </figure>
        </div>
      </section>

      <nav className="trust-strip" aria-label="Highlights">
        <ul className="wrap">
          {trust.map((t) => (
            <li key={t.label}>
              <Link href={t.href}>
                {icons[t.icon as keyof typeof icons]}
                <span>{t.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <section id="catalogue" className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <Eyebrow>{catalogue.eyebrow}</Eyebrow>
              <h2>{catalogue.h2}</h2>
            </div>
            <p>
              {catalogue.intro} <Link href="#finder">{catalogue.introLink}</Link>.
            </p>
          </div>
          <Catalogue />

          <section id="solution-pages" className="directory">
            <h3>{directory.h3}</h3>
            <div className="directory-grid">
              {directory.groups.map((g) => (
                <div key={g.h4} className="directory-col">
                  <h4>{g.h4}</h4>
                  <ul>
                    {g.links.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href}>{l.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>

      <section id="finder" className="section section-dark">
        <div className="wrap">
          <div className="section-head">
            <div>
              <Eyebrow>{finder.eyebrow}</Eyebrow>
              <h2>{finder.h2}</h2>
            </div>
            <p>{finder.intro}</p>
          </div>
          <RackFinder />
        </div>
      </section>

      <section id="services" className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <Eyebrow>{services.eyebrow}</Eyebrow>
              <h2>{services.h2}</h2>
            </div>
            <p>
              {services.intro} <Link href={services.introLink.href}>{services.introLink.label}</Link>.
            </p>
          </div>
          <div className="card-grid">
            {services.cards.map((c) => (
              <article key={c.h3} className="service-card">
                <h3>{c.h3}</h3>
                <p>{c.text}</p>
              </article>
            ))}
          </div>
          <article className="service-card service-wide">
            <h3>{services.fabrication.h3}</h3>
            <p>{services.fabrication.text}</p>
            <Link href={services.fabrication.link.href} className="text-link">
              {services.fabrication.link.label}
            </Link>
          </article>
          <article className="feature-card">
            <SiteImage src={services.feature.image.src} alt={services.feature.image.alt} sizes="(max-width: 800px) 100vw, 520px" />
            <div className="feature-body">
              <Eyebrow>{services.feature.eyebrow}</Eyebrow>
              <h3>{services.feature.h3}</h3>
              <p>{services.feature.text}</p>
              <Link href={services.feature.link.href} className="text-link">
                {services.feature.link.label}
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section className="section section-tight">
        <div className="wrap">
          <div className="section-head">
            <h2>{industries.h2}</h2>
            <p>{industries.intro}</p>
          </div>
          <div className="card-grid">
            {industries.cards.map((c) => (
              <article key={c.h3} className="service-card">
                <h3>{c.h3}</h3>
                <p>{c.text}</p>
                <Link href={c.link.href} className="text-link">
                  {c.link.label}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="coverage" className="section section-mist">
        <div className="wrap">
          <div className="coverage-grid">
            <div>
              <Eyebrow>{coverage.eyebrow}</Eyebrow>
              <h2>
                {coverage.h2Lines[0]}
                <br />
                {coverage.h2Lines[1]}
              </h2>
              <p>{coverage.text}</p>
              <Link href={coverage.cta.href} className="btn btn-dark">
                {coverage.cta.label}
              </Link>
            </div>
            <CoverageTabs />
          </div>
          <nav id="locations" className="card locations-card" aria-label={coverage.locationsTitle}>
            <h3>{coverage.locationsTitle}</h3>
            <ul className="location-grid">
              {coverage.locations.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="gallery-note">
            {coverage.galleryNote} <Link href={coverage.galleryLink.href}>{coverage.galleryLink.label}</Link>
          </p>
        </div>
      </section>

      <section id="enquiry" className="section">
        <div className="wrap enquiry-grid">
          <div>
            <Eyebrow>{enquiry.eyebrow}</Eyebrow>
            <h2>{enquiry.h2}</h2>
            <p>{enquiry.text}</p>
            <p className="contact-lines">
              <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
              <a href={`mailto:${CONTACT.emailHello}`}>{CONTACT.emailHello}</a>
              <a href={`mailto:${CONTACT.emailSales}`}>{CONTACT.emailSales}</a>
              <span>{enquiry.address}</span>
            </p>
          </div>
          <EnquiryForm />
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": ["Organization", "LocalBusiness"],
              "@id": `${SITE_URL}/#organization`,
              name: COMPANY_NAME,
              alternateName: "Ebbatech",
              url: `${SITE_URL}/`,
              logo: absoluteUrl("/assets/logo.webp"),
              image: absoluteUrl(OG_IMAGE),
              telephone: "+2348034484931",
              email: CONTACT.emailHello,
              address: { "@type": "PostalAddress", addressLocality: "Ikeja", addressRegion: "Lagos", addressCountry: "NG" },
              areaServed: { "@type": "Country", name: "Nigeria" },
              contactPoint: [
                { "@type": "ContactPoint", contactType: "sales", telephone: "+2348034484931", email: CONTACT.emailSales, areaServed: "NG", availableLanguage: "en" },
              ],
            },
            { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: "Ebbatech Nigeria", publisher: { "@id": `${SITE_URL}/#organization` }, inLanguage: "en-NG" },
          ],
        }}
      />
    </PageShell>
  );
}
