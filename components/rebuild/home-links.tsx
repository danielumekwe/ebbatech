"use client";

import Link from "next/link";
import { requestEnquiry, requestFilter } from "@/lib/rebuild/enquiry-bus";

/** "Browse Fabrication & Storage Bins": jumps to the catalogue with the Fabrication filter applied. */
export function FabricationLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="text-link"
      onClick={() => {
        requestFilter("fabrication");
      }}
    >
      {label}
    </Link>
  );
}

/** "Enquire About Installation": pre-selects Installation or Relocation in the enquiry form. */
export function InstallationLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="text-link"
      onClick={(e) => {
        e.preventDefault();
        requestEnquiry("Installation or Relocation");
      }}
    >
      {label}
    </Link>
  );
}
