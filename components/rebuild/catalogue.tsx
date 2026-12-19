"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import SiteImage from "./site-image";
import { filters, productsFor, type FilterId, type Product } from "@/lib/rebuild/catalogue";
import { FILTER_EVENT, requestEnquiry } from "@/lib/rebuild/enquiry-bus";

// Photographs fill the card frame; cut-outs and illustrations sit on white (as in the approved design).
const COVER = new Set(["selective-pallet-racking", "gondola-shelving", "cantilever-racking"]);

export default function Catalogue() {
  const [filter, setFilter] = useState<FilterId>("featured");
  const [active, setActive] = useState<Product | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const list = productsFor(filter);
  const chips = useRef<HTMLDivElement>(null);

  // "Browse Fabrication & Storage Bins" applies the Fabrication filter and focuses its button.
  useEffect(() => {
    const onFilter = (ev: Event) => {
      const id = (ev as CustomEvent<string>).detail as FilterId;
      setFilter(id);
      requestAnimationFrame(() =>
        chips.current?.querySelector<HTMLButtonElement>(`[data-filter="${id}"]`)?.focus({ preventScroll: true }),
      );
    };
    window.addEventListener(FILTER_EVENT, onFilter);
    return () => window.removeEventListener(FILTER_EVENT, onFilter);
  }, []);

  const open = (p: Product) => {
    setActive(p);
    // Wait for the dialog content to render before showing it.
    requestAnimationFrame(() => dialog.current?.showModal());
  };
  const close = () => dialog.current?.close();

  return (
    <>
      <div className="chip-row" role="group" aria-label="Filter products" ref={chips}>
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            className="chip"
            data-filter={f.id}
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>
      <p className="visually-hidden" role="status" aria-live="polite">
        {list.length} products shown.
      </p>

      <div className="card-grid" id="catalogue-grid">
        {list.map((p) => (
          <article key={p.id} className="product-card">
            <div className={`product-media${COVER.has(p.id) ? " fit-cover" : ""}`}>
              <SiteImage src={p.images[0].src} alt={p.images[0].alt} sizes="(max-width: 800px) 100vw, 415px" />
            </div>
            {p.images[0].caption && <p className="product-caption">{p.images[0].caption}</p>}
            <div className="product-body">
              <p className="card-label">{p.category}</p>
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <div className="card-links">
                <button type="button" className="text-link" onClick={() => open(p)} aria-haspopup="dialog" aria-label={`View details for ${p.name}`}>
                  View Details
                </button>
                {p.page && (
                  <Link href={p.page} className="text-link" aria-label={`${p.name} product page`}>
                    Product Page
                  </Link>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <dialog
        ref={dialog}
        id="product-dialog"
        className="product-dialog"
        aria-labelledby="product-dialog-title"
        onClick={(e) => e.target === dialog.current && close()}
        onClose={() => setActive(null)}
      >
        {active && (
          <div className="dialog-inner">
            <button type="button" className="dialog-close" onClick={close} aria-label="Close">
              ×
            </button>
            <p className="eyebrow">{active.category}</p>
            <h2 id="product-dialog-title">{active.name}</h2>
            <p>{active.details ?? active.description}</p>
            {!active.page && (
              <ul className="dialog-thumbs">
                {active.images.map((im) => (
                  <li key={im.src}>
                    <figure>
                      <a href={im.src} target="_blank" rel="noopener noreferrer" aria-label={`Open larger image: ${im.caption}`}>
                        <SiteImage src={im.src} alt={im.alt} sizes="200px" />
                      </a>
                      <figcaption>{im.caption}</figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            )}
            <h3>What to share with Ebbatech</h3>
            <p>{active.check}</p>
            <div className="dialog-actions">
              <button
                type="button"
                className="btn btn-dark"
                onClick={() => {
                  close();
                  requestEnquiry(active.name);
                }}
              >
                Enquire About This Product
              </button>
              {active.page && (
                <Link href={`${active.page}#product-gallery`} className="text-link">
                  See Product Gallery
                </Link>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
