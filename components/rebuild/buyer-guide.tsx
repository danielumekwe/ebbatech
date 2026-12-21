import type { BuyerGuide as Guide } from "@/lib/rebuild/pages";

/** Buyer-ready information on product pages: comparison table and what to send for a quote. */
export default function BuyerGuide({ g }: { g: Guide }) {
  return (
    <section id="buyer-guide" className="section section-peach">
      <div className="wrap">
        <h2>{g.title}</h2>
        <p className="guide-intro">{g.intro}</p>
        {g.rows.length > 0 && (
          <div className="table-wrap" role="region" aria-label={g.title} tabIndex={0}>
            <table className="compare-table">
              <thead>
                <tr>
                  {g.columns.map((c) => (
                    <th key={c} scope="col">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {g.rows.map((r) => (
                  <tr key={r.cells[0]}>
                    {r.cells.map((cell, i) =>
                      i === 0 ? (
                        <th key={i} scope="row">
                          {cell}
                        </th>
                      ) : (
                        <td key={i}>{cell}</td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="guide-lists">
          {g.lists.map((l) => (
            <div key={l.heading}>
              <h3>{l.heading}</h3>
              <ul className="bullets">
                {l.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
