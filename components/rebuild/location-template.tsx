import Link from "next/link";
import Breadcrumb from "./breadcrumb";
import HeroBand from "./hero-band";
import QuotePanel from "./quote-panel";
import RelatedLinks from "./related-links";
import PageShell from "./page-shell";
import JsonLd from "./json-ld";
import { CONTACT, absoluteUrl } from "@/lib/rebuild/site";
import { organizationNode } from "@/lib/rebuild/jsonld";
import type { Location } from "@/lib/rebuild/pages";

// Breadcrumb city labels as printed on the live pages ("Home / Service areas / <City>").
const CITY_LABEL: Record<string, string> = {
  lagos: "Lagos", ogun: "Ogun", abuja: "Abuja", "port-harcourt": "Port Harcourt", kano: "Kano", ibadan: "Ibadan",
  "onitsha-nnewi": "Onitsha & Nnewi", aba: "Aba", "benin-city": "Benin City", warri: "Warri", uyo: "Uyo",
  enugu: "Enugu", kaduna: "Kaduna", sokoto: "Sokoto", ilorin: "Ilorin",
};

/** Location page template: one component, 15 pages generated from content/rebuild/locations.json. */
export default function LocationTemplate({ l }: { l: Location }) {
  const quoteHref = `/?market=${l.slug}#enquiry`;
  const city = CITY_LABEL[l.slug];
  return (
    <PageShell>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Service areas", href: "/#locations" }, { label: city }]} />
      <HeroBand h1={l.h1} intro={l.intro} cta={l.cta} ctaHref={quoteHref}>
        <aside className="delivery-card">
          <h2>{l.deliveryTitle}</h2>
          <p>{l.deliveryText}</p>
          {l.areas && (
            <div className="areas">
              <h3>{l.areas.title}</h3>
              <p>{l.areas.text}</p>
            </div>
          )}
        </aside>
      </HeroBand>

      <section className="section">
        <div className="wrap split">
          <div>
            <h2>{l.storageTitle}</h2>
            <div className="rule-list">
              {l.storage.map((g) => (
                <div key={g.title}>
                  <h3>{g.title}</h3>
                  <p>{g.text}</p>
                </div>
              ))}
            </div>
          </div>
          <QuotePanel title={l.quoteTitle} items={l.quoteChecklist} cta={l.cta} href={quoteHref} />
        </div>
      </section>

      {l.slug === "lagos" && (
        <section id="showroom" className="section section-peach">
          <div className="wrap split" data-track="lagos_showroom">
            <div>
              <h2>Visit our Ikeja showroom</h2>
              <p>
                Our showroom is in Ikeja, close to the commercial centre of Lagos. Call ahead so we can have the products you want to see ready.
              </p>
              <address className="contact-address">{CONTACT.fullAddress}</address>
              <p className="hero-actions">
                <a href={CONTACT.mapsUrl} className="btn btn-orange" target="_blank" rel="noopener noreferrer">
                  Get directions on Google Maps
                </a>
                <Link href="/contact/" className="btn btn-outline">
                  Contact page
                </Link>
              </p>
            </div>
            <div className="quote-panel">
              <h2>Contact</h2>
              <p className="contact-lines">
                <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
                <a href={`mailto:${CONTACT.emailHello}`}>{CONTACT.emailHello}</a>
                <a href={`mailto:${CONTACT.emailSales}`}>{CONTACT.emailSales}</a>
              </p>
            </div>
          </div>
        </section>
      )}

      <section className="section section-mist">
        <div className="wrap split">
          <div>
            <h2>{l.prepareTitle}</h2>
            {l.prepare.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p>
              <Link href={l.installLink.href} className="text-link">
                {l.installLink.label}
              </Link>
            </p>
          </div>
          <RelatedLinks title={l.relatedTitle} links={l.related} />
        </div>
      </section>

      {l.slug === "lagos" && <JsonLd data={{ "@context": "https://schema.org", ...organizationNode() }} />}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
            { "@type": "ListItem", position: 2, name: "Service areas", item: absoluteUrl("/#locations") },
            { "@type": "ListItem", position: 3, name: city, item: absoluteUrl(l.path) },
          ],
        }}
      />
    </PageShell>
  );
}
