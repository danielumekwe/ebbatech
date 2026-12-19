import Breadcrumb from "./breadcrumb";
import PageShell from "./page-shell";
import type { Legal } from "@/lib/rebuild/pages";

/** Privacy, Terms and Cookie pages: one template, text from content/rebuild/{privacy,terms,cookies}.json. */
export default function LegalTemplate({ page }: { page: Legal }) {
  return (
    <PageShell>
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: page.h1 }]} />
      <section className="section legal">
        <div className="wrap legal-body">
          <h1>{page.h1}</h1>
          <p className="legal-updated">Last updated: {page.lastUpdated}</p>
          <p>{page.intro}</p>
          {page.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              <p>{s.body}</p>
            </section>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
