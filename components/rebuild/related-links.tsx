import Link from "next/link";
import type { Link as L } from "@/lib/rebuild/pages";

export default function RelatedLinks({ title, links, hideHeading }: { title: string; links: L[]; hideHeading?: boolean }) {
  return (
    <nav className="related-card" aria-label={title}>
      {!hideHeading && <h2>{title}</h2>}
      <ul>
        {links.map((l) => (
          <li key={l.href}>
            {l.href.startsWith("http") || l.href.startsWith("mailto:") ? (
              <a href={l.href}>{l.label}</a>
            ) : (
              <Link href={l.href}>{l.label}</Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
