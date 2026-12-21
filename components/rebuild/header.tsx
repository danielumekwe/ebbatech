"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import SiteImage from "./site-image";
import { BLOG_URL } from "@/lib/rebuild/blog";

const NAV = [
  { label: "Catalogue", href: "/#catalogue" },
  { label: "Rack Finder", href: "/#finder" },
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/projects/" },
  { label: "Coverage", href: "/#coverage" },
];

export default function Header({ quoteHref = "/#enquiry" }: { quoteHref?: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header" id="top">
      <div className="wrap header-row">
        <Link href="/" className="logo-link" onClick={() => setOpen(false)}>
          <SiteImage src="/assets/logo.webp" alt="Ebbatech Nigeria" className="logo" priority />
        </Link>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          Menu <span aria-hidden="true">☰</span>
        </button>
        <nav id="site-nav" className={`site-nav${open ? " is-open" : ""}`} aria-label="Main">
          {NAV.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <a href={BLOG_URL} onClick={() => setOpen(false)}>
            Blog
          </a>
          <Link href="/contact/" onClick={() => setOpen(false)}>
            Contact
          </Link>
          <Link href={quoteHref} className="btn btn-dark" onClick={() => setOpen(false)}>
            Request a Quote
          </Link>
        </nav>
      </div>
    </header>
  );
}
