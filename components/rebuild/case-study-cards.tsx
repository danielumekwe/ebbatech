import Link from "next/link";
import SiteImage from "./site-image";
import { caseStudies } from "@/lib/rebuild/pages";

/** The three case studies as photo cards (homepage and Projects page). */
export default function CaseStudyCards({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const H = `h${headingLevel}` as "h2" | "h3";
  return (
    <ul className="case-grid">
      {caseStudies.map((c) => (
        <li key={c.slug}>
          <article className="case-card">
            <Link href={c.path} className="case-media" tabIndex={-1} aria-hidden="true">
              <SiteImage src={c.heroImage.src} alt="" sizes="(max-width: 800px) 100vw, 400px" />
            </Link>
            <div className="case-body">
              <H>
                <Link href={c.path}>{c.label}</Link>
              </H>
              <p>{c.summary}</p>
              <Link href={c.path} className="text-link">
                Read the case study<span className="sr-only">: {c.label}</span>
              </Link>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
