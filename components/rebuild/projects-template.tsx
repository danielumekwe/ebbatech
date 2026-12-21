import Breadcrumb from "./breadcrumb";
import HeroBand from "./hero-band";
import PhotoGrid from "./photo-grid";
import RelatedLinks from "./related-links";
import PageShell from "./page-shell";
import CaseStudyCards from "./case-study-cards";
import { projects } from "@/lib/rebuild/pages";

export default function ProjectsTemplate() {
  return (
    <PageShell>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Projects" }]} />
      <HeroBand h1={projects.h1} intro={projects.intro} cta={projects.cta} ctaHref="/#enquiry" image={projects.heroImage} />
      <div className="wrap">
        <ul className="jump-links">
          {projects.jumpLinks.map((j) => (
            <li key={j.href}>
              <a href={j.href}>{j.label}</a>
            </li>
          ))}
        </ul>
      </div>
      <section id="case-studies" className="section section-tight-top">
        <div className="wrap">
          <h2>Case studies</h2>
          <CaseStudyCards />
        </div>
      </section>
      {projects.galleries.map((g) => (
        <section key={g.id} id={g.id} className="wrap project-gallery">
          <h2>{g.title}</h2>
          <PhotoGrid images={g.images} columns={4} />
        </section>
      ))}
      <section className="section section-mist">
        <div className="wrap split">
          <div>
            <h2>{projects.planTitle}</h2>
            <p>{projects.planText}</p>
          </div>
          <RelatedLinks title={projects.planTitle} links={projects.related} hideHeading />
        </div>
      </section>
    </PageShell>
  );
}
