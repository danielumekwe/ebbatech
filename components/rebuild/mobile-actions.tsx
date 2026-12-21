import Link from "next/link";
import { CONTACT } from "@/lib/rebuild/site";

/** Sticky quote / WhatsApp / call bar, shown on phones only (see .mobile-actions in globals.css). */
export default function MobileActions({ quoteHref = "/#enquiry" }: { quoteHref?: string }) {
  return (
    <div className="mobile-actions" data-track="mobile_bar" role="region" aria-label="Quick actions">
      <Link href={quoteHref} className="btn btn-orange">
        Request a Quote
      </Link>
      <a href={CONTACT.whatsappHref} className="btn btn-outline" target="_blank" rel="noopener noreferrer">
        WhatsApp
      </a>
      <a href={CONTACT.phoneHref} className="btn btn-outline">
        Call
      </a>
    </div>
  );
}
