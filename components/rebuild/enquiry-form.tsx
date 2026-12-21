"use client";

import { useEffect, useRef, useState } from "react";
import { home } from "@/lib/rebuild/pages";
import { ENQUIRE_EVENT, type EnquireDetail } from "@/lib/rebuild/enquiry-bus";
import { CONTACT } from "@/lib/rebuild/site";
import { MARKET_LOCATION, SOLUTION_SOURCE, makeDraft, whatsappUrl } from "@/lib/rebuild/catalogue";

const e = home.enquiry;
const REQUIRED_MESSAGE = "Please complete this field.";

export default function EnquiryForm() {
  const form = useRef<HTMLFormElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const draftRef = useRef<HTMLTextAreaElement>(null);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [interest, setInterest] = useState("");
  const [details, setDetails] = useState("");
  const [context, setContext] = useState("");
  const [panelOpen, setPanelOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState("");

  const invalidate = () => {
    setPanelOpen(false);
    setDraft("");
    setStatus("");
  };

  // Pre-fill from ?solution=<slug>#enquiry and ?market=<slug>#enquiry (read once after hydration).
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const solution = q.get("solution");
    const market = q.get("market");
    /* eslint-disable react-hooks/set-state-in-effect */
    if (solution && Object.hasOwn(SOLUTION_SOURCE, solution)) {
      setInterest(SOLUTION_SOURCE[solution].interest);
      setContext("Solution page: " + SOLUTION_SOURCE[solution].label);
    }
    if (market && Object.hasOwn(MARKET_LOCATION, market)) setLocation(MARKET_LOCATION[market]);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  // prefillEnquiry(): "Enquire About This Product", "Use in Enquiry" and "Enquire About Installation".
  useEffect(() => {
    const onEnquire = (ev: Event) => {
      const { interest: value, context: ctx = "" } = (ev as CustomEvent<EnquireDetail>).detail;
      setInterest(value);
      setContext(ctx);
      setPanelOpen(false);
      setDraft("");
      setStatus("");
      window.location.hash = "enquiry";
      nameRef.current?.focus({ preventScroll: true });
    };
    window.addEventListener(ENQUIRE_EVENT, onEnquire);
    return () => window.removeEventListener(ENQUIRE_EVENT, onEnquire);
  }, []);

  const onFormInput = (ev: React.FormEvent<HTMLFormElement>) => {
    const target = ev.target as HTMLInputElement;
    if (target.required) target.setCustomValidity("");
    if (target.id === "f-interest") setContext("");
    if (panelOpen) invalidate();
  };

  const preview = (ev: React.FormEvent) => {
    ev.preventDefault();
    for (const id of ["f-name", "f-location", "f-details"]) {
      const input = document.getElementById(id) as HTMLInputElement | HTMLTextAreaElement;
      if (!input.value.trim()) {
        input.setCustomValidity(REQUIRED_MESSAGE);
        input.reportValidity();
        return;
      }
    }
    const text = makeDraft({ name, company, location, interest, details }, e.options, context);
    if (!text) return;
    setDraft(text);
    setStatus("");
    setPanelOpen(true);
    requestAnimationFrame(() => titleRef.current?.focus());
  };

  const copy = async () => {
    const text = draft.trim();
    if (!text) {
      setStatus("Enter a message to copy.");
      draftRef.current?.focus();
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Message copied.");
    } catch {
      draftRef.current?.focus();
      draftRef.current?.select();
      setStatus("Message selected. Use your device’s copy command.");
    }
  };

  const url = whatsappUrl(draft);

  return (
    <div className="enquiry-wrap">
      <form id="enquiry-form" ref={form} className="card form-card" onSubmit={preview} onInput={onFormInput} onChange={onFormInput}>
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
        <div className="form-actions">
          <button type="submit" className="btn btn-dark">
            {e.preview}
          </button>
          <a className="text-link" href={CONTACT.boqMailto}>
            Email your BOQ or drawings
          </a>
        </div>
      </form>

      <section id="message-panel" className="card form-card message-panel" hidden={!panelOpen} aria-labelledby="message-title">
        <h3 id="message-title" ref={titleRef} tabIndex={-1}>
          {e.panelTitle}
        </h3>
        <label htmlFor="message-draft">{e.panelLabel}</label>
        <textarea id="message-draft" ref={draftRef} rows={8} value={draft} onChange={(x) => { setDraft(x.target.value); setStatus(""); }} />
        <p className="form-note">{e.panelNote}</p>
        <div className="form-actions">
          <a
            id="whatsapp-link"
            className="btn btn-orange"
            href={url || undefined}
            aria-disabled={url ? undefined : "true"}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(ev) => !url && ev.preventDefault()}
          >
            {e.continue}
          </a>
          <button type="button" id="copy-message" className="btn btn-outline" onClick={copy}>
            {e.copy}
          </button>
          <a className="text-link" href={CONTACT.boqMailto}>
            Email your BOQ or drawings
          </a>
        </div>
        <p id="message-status" className="status-text" role="status" aria-live="polite">
          {status}
        </p>
      </section>
    </div>
  );
}
