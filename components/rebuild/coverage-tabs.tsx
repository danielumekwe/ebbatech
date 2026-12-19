"use client";

import { useState } from "react";
import { home } from "@/lib/rebuild/pages";

export default function CoverageTabs() {
  const regions = home.coverage.regions;
  const [current, setCurrent] = useState(regions[0].name);
  const region = regions.find((r) => r.name === current)!;

  return (
    <div className="card coverage-card">
      <div className="chip-row" role="group" aria-label="Coverage regions">
        {regions.map((r) => (
          <button key={r.name} type="button" className="chip" aria-pressed={r.name === current} onClick={() => setCurrent(r.name)}>
            {r.name}
          </button>
        ))}
      </div>
      <h3>{region.name}</h3>
      <ul className="state-list">
        {region.states.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <p className="visually-hidden" role="status" aria-live="polite">
        Showing coverage in {region.name}.
      </p>
    </div>
  );
}
