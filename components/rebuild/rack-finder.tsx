"use client";

import { useRef, useState } from "react";
import { home } from "@/lib/rebuild/pages";
import { FINDER_CLOSING, finderFields, finderSummary, recommend, type FinderKey, type Profile, type Shortlist } from "@/lib/rebuild/catalogue";
import { requestEnquiry } from "@/lib/rebuild/enquiry-bus";

const f = home.finder;
const blank: Profile = { facility: "", space: "", goods: "", access: "" };

export default function RackFinder() {
  const [profile, setProfile] = useState<Profile>(blank);
  const [result, setResult] = useState<Shortlist | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setResult(recommend(profile));
    requestAnimationFrame(() => heading.current?.focus());
  };
  const reset = () => {
    setProfile(blank);
    setResult(null);
  };

  return (
    <div className="finder-grid">
      <form id="rack-form" className="card form-card finder-form" onSubmit={submit} onReset={reset} onChange={() => setResult(null)}>
        <div className="form-grid">
          {f.fields.map((field) => {
            const key = field.name as FinderKey;
            return (
              <div key={field.name} className="field">
                <label htmlFor={`finder-${field.name}`}>{field.label}</label>
                <select
                  id={`finder-${field.name}`}
                  name={field.name}
                  required
                  value={profile[key]}
                  onChange={(e) => setProfile({ ...profile, [key]: e.target.value })}
                >
                  <option value="">{field.placeholder}</option>
                  {Object.entries(finderFields[key].options).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
            );
          })}
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn-dark">
            {f.show}
          </button>
          <button type="reset" className="text-link">
            {f.reset}
          </button>
        </div>
      </form>

      <div className="card finder-result" aria-live="polite">
        {result === null ? (
          <>
            <svg className="finder-icon" width="40" height="28" viewBox="0 0 40 28" fill="none" aria-hidden="true">
              <path d="M2 4h36M2 14h36M2 24h36M6 2v24M20 2v24M34 2v24" stroke="#ee6e4c" strokeWidth="2" />
            </svg>
            <h3>{f.emptyTitle}</h3>
            <p>{f.emptyText}</p>
          </>
        ) : (
          <>
            <h3 className="result-title" tabIndex={-1} ref={heading}>
              {result.items.length ? f.resultTitle : "Start with a layout review"}
            </h3>
            <p className="visually-hidden" role="status">
              {result.items.length ? `${result.items.length} systems suggested.` : "Layout review suggested."}
            </p>
            {result.items.length > 0 && (
              <ul className="result-product-list">
                {result.items.map(({ product, reason }) => (
                  <li key={product.id} className="result-item">
                    <h4>{product.name}</h4>
                    <p>{reason}</p>
                  </li>
                ))}
              </ul>
            )}
            <p>{result.note}</p>
            {result.items.length > 0 && <p>{FINDER_CLOSING}</p>}
            <button
              type="button"
              className="btn btn-orange"
              onClick={() => {
                const recommended = result.items.map(({ product }) => product.name).join(", ") || "Layout review";
                requestEnquiry(result.interest, "Rack Finder selections\n" + finderSummary(profile) + "\nShortlist: " + recommended);
              }}
            >
              {f.useInEnquiry}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
