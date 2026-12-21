import Link from "next/link";
import { CONTACT } from "@/lib/rebuild/site";

type Props = { title: string; items: string[]; cta: string; href: string };

/** "What to share for a quote" aside used on solution and location pages. */
export default function QuotePanel({ title, items, cta, href }: Props) {
  return (
    <aside className="quote-panel">
      <h2>{title}</h2>
      <ul className="bullets">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
      <Link href={href} className="btn btn-orange">
        {cta}
      </Link>
      <a className="call-link" href={CONTACT.phoneHref}>
        Call {CONTACT.phoneDisplay}
      </a>
      <a className="call-link" href={CONTACT.boqMailto}>
        Email your BOQ or drawings
      </a>
    </aside>
  );
}
