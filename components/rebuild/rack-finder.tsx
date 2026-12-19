"use client";

import { useState } from "react";
import { home } from "@/lib/rebuild/pages";
import { recommend, type Recommendation, type Selection } from "@/lib/rebuild/catalogue";
import { requestEnquiry } from "@/lib/rebuild/enquiry-bus";

const f = home.finder;
const blank: Selection = { facility: "", space: "", goods: "", access: "" };

export default function RackFinder() {
  const [sel, setSel] = useState<Selection>(blank);
  const [result, setResult] = useState<Recommendation[] | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setResult(recommend(sel, f.fields));
  };
  const reset = () => {
    setSel(blank);
    setResult(null);
  };

  return (
    <div className="finder-grid">
      <form id="rack-form" className="card form-card finder-form" onSubmit={submit} onReset={reset}>
        <div className="form-grid">
          {f.fields.map((field) => {
            const name = field.name as keyof Selection;
            return (
              <div key={field.name} className="field">
                <label htmlFor={`finder-${field.name}`}>{field.label}</label>
                <select
                  id={`finder-${field.name}`}
                  name={field.name}
                  required
                  value={sel[name]}
                  onChange={(e) => setSel({ ...sel, [name]: e.target.value })}
                >
                  <option value="">{field.options[0]}</option>
                  {field.options.slice(1).map((o) => (
                    <option key={o} value={o}>
                      {o}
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
            <h3 className="result-title">{f.resultTitle}</h3>
            <p className="visually-hidden">{result.length} systems suggested.</p>
            {result.length === 0 && <p>{f.emptyText}</p>}
            {result.map(({ product, guidance }) => (
              <div key={product.id} className="result-item">
                <h4>{product.name}</h4>
                {guidance.map((g) => (
                  <p key={g}>{g}</p>
                ))}
                <button type="button" className="btn btn-orange" onClick={() => requestEnquiry(product.name)}>
                  {f.useInEnquiry}
                </button>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
