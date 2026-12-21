import Breadcrumb from "./breadcrumb";
import HeroBand from "./hero-band";
import QuotePanel from "./quote-panel";
import PhotoGrid from "./photo-grid";
import FaqList from "./faq-list";
import RelatedLinks from "./related-links";
import PageShell from "./page-shell";
import JsonLd from "./json-ld";
import BuyerGuide from "./buyer-guide";
import SiteImage from "./site-image";
import Link from "next/link";
import { absoluteUrl } from "@/lib/rebuild/site";
import { GUIDES, GUIDES_BY_SOLUTION } from "@/lib/rebuild/blog";
import { buyerGuideFor, caseStudyForSolution, type Solution } from "@/lib/rebuild/pages";

const BREADCRUMB_LABEL: Record<string, string> = {
  "shelving-in-nigeria": "Shelving in Nigeria",
  "medium-duty-shelving": "Medium Duty Shelving",
  "slotted-angle-racks": "Slotted Angle Racks",
  "supermarket-shelving": "Supermarket Shelving",
  "gondola-shelving": "Gondola Shelving",
  "mobile-archive-shelving": "Mobile Archive Shelving",
  "warehouse-racking": "Warehouse Racking",
  "heavy-duty-pallet-racking": "Heavy Duty Pallet Racking",
  "cantilever-racking": "Cantilever Racking",
  "warehouse-mezzanine": "Warehouse Mezzanine Floors",
  "industrial-cabinets": "Industrial Steel Cabinets",
  "plastic-storage-bins": "Plastic Storage Bins",
  "warehouse-layout-design": "Warehouse CAD Layout Design",
  "custom-steel-fabrication": "Custom Steel Fabrication",
  "rack-installation": "Warehouse Rack Installation",
};

/** Solution / service page template: one component, 15 pages generated from content/rebuild/solutions.json. */
export default function SolutionTemplate({ s }: { s: Solution }) {
  const quoteHref = `/?solution=${s.slug}#enquiry`;
  const crumb = BREADCRUMB_LABEL[s.slug];
  const guide = buyerGuideFor(s.slug);
  const study = caseStudyForSolution(s.slug);
  const reads = (GUIDES_BY_SOLUTION[s.slug] ?? []).map((k) => GUIDES[k]);
  return (
    <PageShell quoteHref={quoteHref}>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Solutions", href: "/#solution-pages" }, { label: crumb }]} />
      <HeroBand h1={s.h1} intro={s.intro} cta={s.cta} ctaHref={quoteHref} image={s.heroImage} />

      <section className="section">
        <div className="wrap split">
          <div>
            <h2>{s.guidanceTitle}</h2>
            <div className="rule-list">
              {s.guidance.map((g) => (
                <div key={g.title}>
                  <h3>{g.title}</h3>
                  <p>{g.text}</p>
                </div>
              ))}
            </div>
          </div>
          <QuotePanel title={s.quoteTitle} items={s.quoteChecklist} cta={s.cta} href={quoteHref} />
        </div>
      </section>

      {s.gallery.length > 0 && (
        <section id="product-gallery" className="section gallery-section">
          <div className="wrap">
            <h2>{s.galleryTitle}</h2>
            <PhotoGrid images={s.gallery} />
          </div>
        </section>
      )}

      {guide && <BuyerGuide g={guide} />}

      {study && (
        <section id="case-study" className="section">
          <div className="wrap case-feature">
            <Link href={study.path} className="case-feature-media" tabIndex={-1} aria-hidden="true">
              <SiteImage src={study.heroImage.src} alt="" sizes="(max-width: 800px) 100vw, 480px" />
            </Link>
            <div>
              <p className="eyebrow">Installed project</p>
              <h2>{study.label}</h2>
              <p>{study.summary}</p>
              <Link href={study.path} className="btn btn-outline">
                Read the case study
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="section section-mist">
        <div className="wrap split">
          <div>
            <h2>{s.faqTitle}</h2>
            <FaqList faqs={s.faqs} />
          </div>
          <RelatedLinks
            title={s.relatedTitle}
            links={[
              ...s.related,
              ...(study ? [{ label: study.label + " (case study)", href: study.path }] : []),
              ...reads,
            ]}
          />
        </div>
      </section>

      {s.faqs.length > 0 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "@id": `${absoluteUrl(s.path)}#faq`,
            mainEntity: s.faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }}
        />
      )}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
            { "@type": "ListItem", position: 2, name: "Solutions", item: absoluteUrl("/#solution-pages") },
            { "@type": "ListItem", position: 3, name: crumb, item: absoluteUrl(s.path) },
          ],
        }}
      />
    </PageShell>
  );
}
