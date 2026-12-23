// Static figures for the Work section. Numbers come from each repository's README.

export function DealResults() {
  const rows = [
    ["Synthetic agreement, normal", "12 and 12 of 12", "0"],
    ["Synthetic agreement, edge cases", "12 and 12 of 12", "0"],
    ["Real SEC filing, 34 pages", "10 and 9 of 12", "0"],
  ];
  return (
    <div className="border border-line bg-surface p-5 sm:p-6">
      <table className="w-full text-left">
        <caption className="mb-4 text-left font-semibold">Two live runs on each document</caption>
        <thead className="text-sm text-muted">
          <tr>
            <th className="pb-2 pr-4 font-normal">Document</th>
            <th className="pb-2 pr-4 font-normal">Rules judged correctly</th>
            <th className="pb-2 font-normal">Wrongly passed</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([doc, rules, wrong]) => (
            <tr key={doc} className="border-t border-line align-top">
              <td className="py-3 pr-4">{doc}</td>
              <td className="py-3 pr-4 tabular-nums">{rules}</td>
              <td className="py-3 tabular-nums">
                <span className="bg-mark px-1.5 font-semibold">{wrong}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-4 text-sm leading-relaxed text-muted">
        I fixed bugs using these same documents, so expect a new agreement to score lower. “Wrongly passed” is the error that
        matters most: a rule that should have failed or gone to a person.
      </p>
    </div>
  );
}

export function CadScores() {
  const max = 0.16;
  const x = (v: number) => (v / max) * 100;
  return (
    <figure className="border border-line bg-surface p-5 sm:p-6">
      <figcaption className="font-semibold">How sure it is that a part is there</figcaption>
      <div className="relative mt-14 h-10" role="img" aria-label="Missing parts scored 0.027 or lower. Present parts scored 0.107 or higher. The cut-off is 0.06.">
        <div className="absolute inset-y-0 left-0 bg-rose" style={{ width: `${x(0.027)}%` }} />
        <div className="absolute inset-y-0 bg-surface-2" style={{ left: `${x(0.027)}%`, width: `${x(0.107 - 0.027)}%` }} />
        <div className="absolute inset-y-0 right-0 bg-ok" style={{ left: `${x(0.107)}%` }} />
        <div className="absolute -top-3 bottom-[-0.75rem] w-0.5 bg-fg" style={{ left: `${x(0.06)}%` }} />
        <span className="absolute -top-10 -translate-x-1/2 whitespace-nowrap text-sm" style={{ left: `${x(0.06)}%` }}>
          Cut-off 0.06
        </span>
      </div>
      <div className="mt-5 flex justify-between gap-6 text-sm">
        <p>
          <span className="font-semibold text-rose">Missing parts</span>
          <br />
          0.027 or lower
        </p>
        <p className="text-right">
          <span className="font-semibold text-ok">Present parts</span>
          <br />
          0.107 or higher
        </p>
      </div>
      <p className="mt-5 text-sm leading-relaxed text-muted">
        No part scored inside the gap. That’s five photos, so it shows the method works here, not how it would do in a factory.
      </p>
    </figure>
  );
}
