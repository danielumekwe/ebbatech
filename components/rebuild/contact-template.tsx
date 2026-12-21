import Link from "next/link";
import PageShell from "./page-shell";
import Breadcrumb from "./breadcrumb";
import EnquiryForm from "./enquiry-form";
import RelatedLinks from "./related-links";
import JsonLd from "./json-ld";
import { contact } from "@/lib/rebuild/pages";
import { CONTACT, SITE_URL, absoluteUrl } from "@/lib/rebuild/site";
import { organizationNode } from "@/lib/rebuild/jsonld";

export default function ContactTemplate() {
  const c = contact;
  return (
    <PageShell quoteHref="/contact/#enquiry">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      <section className="contact-hero">
        <div className="wrap">
          <h1>{c.h1}</h1>
          <p className="lead">{c.intro}</p>
          <div className="hero-actions">
            <Link href="#enquiry" className="btn btn-orange">
              {c.cta}
            </Link>
            <a href={CONTACT.boqMailto} className="btn btn-ghost">
              {c.boqLabel}
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap contact-grid" data-track="contact_page">
          <article className="contact-card contact-card-peach">
            <h2>{c.phoneTitle}</h2>
            <p>{c.phoneText}</p>
            <p className="contact-big">
              <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
            </p>
            <a href={CONTACT.whatsappHref} className="btn btn-orange" target="_blank" rel="noopener noreferrer">
              Message us on WhatsApp
            </a>
          </article>
          <article className="contact-card">
            <h2>{c.generalTitle}</h2>
            <p>{c.generalText}</p>
            <p className="contact-big">
              <a href={`mailto:${CONTACT.emailHello}`}>{CONTACT.emailHello}</a>
            </p>
          </article>
          <article className="contact-card">
            <h2>{c.salesTitle}</h2>
            <p>{c.salesText}</p>
            <p className="contact-big">
              <a href={`mailto:${CONTACT.emailSales}`}>{CONTACT.emailSales}</a>
            </p>
            <a href={CONTACT.boqMailto} className="btn btn-outline">
              {c.boqLabel}
            </a>
          </article>
          <article className="contact-card">
            <h2>{c.showroomTitle}</h2>
            <p>{c.showroomText}</p>
            <address className="contact-address">{CONTACT.fullAddress}</address>
            <a href={CONTACT.mapsUrl} className="btn btn-outline" target="_blank" rel="noopener noreferrer">
              {c.directionsLabel}
            </a>
            {c.hoursText && (
              <>
                <h3>{c.hoursTitle}</h3>
                <p>{c.hoursText}</p>
              </>
            )}
          </article>
        </div>
      </section>

      <section id="enquiry" className="section section-dark">
        <div className="wrap enquiry-grid">
          <div>
            <p className="eyebrow">{c.formEyebrow}</p>
            <h2>{c.formTitle}</h2>
            <p>{c.formText}</p>
          </div>
          <EnquiryForm />
        </div>
      </section>

      <section className="section contact-links">
        <div className="wrap">
          <RelatedLinks title={c.relatedTitle} links={c.related} />
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "ContactPage", "@id": `${absoluteUrl(c.path)}#page`, url: absoluteUrl(c.path), name: c.title, isPartOf: { "@id": `${SITE_URL}/#website` }, about: { "@id": `${SITE_URL}/#organization` } },
            organizationNode(),
          ],
        }}
      />
    </PageShell>
  );
}
