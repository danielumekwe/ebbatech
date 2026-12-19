"use client";

import { useEffect, useRef, useState } from "react";
import { home } from "@/lib/rebuild/pages";
import { CONTACT } from "@/lib/rebuild/site";
import { ENQUIRE_EVENT } from "@/lib/rebuild/enquiry-bus";
import { MARKET_LOCATION, SOLUTION_INTEREST } from "@/lib/rebuild/catalogue";

const e = home.enquiry;

export default function EnquiryForm() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [interest, setInterest] = useState("");
  const [details, setDetails] = useState("");
  const [draft, setDraft] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Pre-fill from ?solution=<slug>#enquiry and ?market=<slug>#enquiry.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const solution = q.get("solution");
    const market = q.get("market");
    /* eslint-disable react-hooks/set-state-in-effect -- one-time read of the URL after hydration */
    if (solution && SOLUTION_INTEREST[solution]) setInterest(SOLUTION_INTEREST[solution]);
    if (market && MARKET_LOCATION[market]) setLocation(MARKET_LOCATION[market]);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  // "Enquire About This Product" and "Use in Enquiry".
  useEffect(() => {
    const onEnquire = (ev: Event) => {
      const value = (ev as CustomEvent<{ interest: string }>).detail.interest;
      if (e.options.includes(value)) setInterest(value);
      document.getElementById("enquiry")?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
      nameRef.current?.focus({ preventScroll: true });
    };
    window.addEventListener(ENQUIRE_EVENT, onEnquire);
    return () => window.removeEventListener(ENQUIRE_EVENT, onEnquire);
  }, []);

  const buildDraft = () =>
    [
      "Hello Ebbatech Nigeria, I'd like to discuss a storage project.",
      `Name: ${name.trim()}`,
      ...(company.trim() ? [`Company: ${company.trim()}`] : []),
      `Project location: ${location.trim()}`,
      `Service or product: ${interest}`,
      `Project details: ${details.trim()}`,
    ].join("\n");

  const preview = (ev: React.FormEvent) => {
    ev.preventDefault();
    setDraft(buildDraft());
    setCopied(false);
    requestAnimationFrame(() => panelRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }));
  };

  const copy = async () => {
    if (draft === null) return;
    try {
      await navigator.clipboard.writeText(draft);
    } catch {
      const ta = document.getElementById("message-draft") as HTMLTextAreaElement | null;
      ta?.select();
      document.execCommand("copy");
    }
    setCopied(true);
  };

  return (
    <div className="enquiry-wrap">
      <form id="enquiry-form" className="card form-card" onSubmit={preview}>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="f-name">Your name</label>
            <input ref={nameRef} id="f-name" name="name" type="text" placeholder="Full name" required autoComplete="name" value={name} onChange={(x) => setName(x.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="f-company">Company <span className="optional">(optional)</span></label>
            <input id="f-company" name="company" type="text" placeholder="Company name" autoComplete="organization" value={company} onChange={(x) => setCompany(x.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="f-location">Project location</label>
            <input id="f-location" name="location" type="text" placeholder="City and state" required value={location} onChange={(x) => setLocation(x.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="f-interest">Service or product</label>
            <select id="f-interest" name="interest" required value={interest} onChange={(x) => setInterest(x.target.value)}>
              <option value="">{e.options[0]}</option>
              {e.options.slice(1).map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="field">
          <label htmlFor="f-details">Project details</label>
          <textarea id="f-details" name="details" rows={4} placeholder="What are you storing? How much space is available?" required value={details} onChange={(x) => setDetails(x.target.value)} />
        </div>
        <p className="form-note">{e.note}</p>
        <button type="submit" className="btn btn-dark">
          {e.preview}
        </button>
      </form>

      {draft !== null && (
        <section id="message-panel" className="card form-card message-panel" ref={panelRef} aria-labelledby="message-panel-title">
          <h3 id="message-panel-title">{e.panelTitle}</h3>
          <label htmlFor="message-draft">{e.panelLabel}</label>
          <textarea id="message-draft" rows={8} value={draft} onChange={(x) => { setDraft(x.target.value); setCopied(false); }} />
          <p className="form-note">{e.panelNote}</p>
          <div className="form-actions">
            <a
              className="btn btn-orange"
              href={`https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(draft)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {e.continue}
            </a>
            <button type="button" className="btn btn-outline" onClick={copy}>
              {e.copy}
            </button>
          </div>
          <p className="visually-hidden" role="status" aria-live="polite">
            {copied ? "Message copied." : ""}
          </p>
        </section>
      )}
    </div>
  );
}
