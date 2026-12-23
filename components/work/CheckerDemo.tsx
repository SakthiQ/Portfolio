"use client";

import { useMemo, useState } from "react";
import { checkAnswer } from "@/lib/checker";
import { DEMO_DRAFT, DEMO_SOURCE } from "@/lib/demo";

export function CheckerDemo() {
  const [draft, setDraft] = useState(DEMO_DRAFT);
  const [focus, setFocus] = useState<number | null>(null);
  const verdicts = useMemo(() => checkAnswer(draft, DEMO_SOURCE), [draft]);
  const used = new Set(focus === null ? verdicts.filter((v) => v.ok).map((v) => v.source) : [verdicts[focus]?.source]);

  return (
    <div className="border border-line bg-surface">
      <div className="grid md:grid-cols-2">
        <div className="border-b border-line p-5 sm:p-6 md:border-b-0 md:border-r">
          <h4 className="font-semibold">The document</h4>
          <p className="mt-3 font-source text-lg leading-loose">
            {DEMO_SOURCE.map((s, i) => (
              <span key={s} className={used.has(i) ? "bg-mark" : ""}>
                {s}{" "}
              </span>
            ))}
          </p>
        </div>
        <div className="p-5 sm:p-6">
          <div className="flex items-baseline justify-between gap-4">
            <label htmlFor="draft" className="font-semibold">
              The AI’s answer (edit it)
            </label>
            {draft !== DEMO_DRAFT && (
              <button type="button" className="link text-sm" onClick={() => setDraft(DEMO_DRAFT)}>
                Reset
              </button>
            )}
          </div>
          <textarea
            id="draft"
            value={draft}
            maxLength={600}
            rows={5}
            onChange={(e) => {
              setDraft(e.target.value);
              setFocus(null);
            }}
            className="mt-3 w-full resize-y rounded-[3px] border border-line bg-bg p-3 leading-relaxed"
          />
        </div>
      </div>
      <div className="border-t border-line p-5 sm:p-6">
        <h4 className="font-semibold">After checking</h4>
        {verdicts.length === 0 ? (
          <p className="mt-3 text-muted">Type a sentence above to check it against the document.</p>
        ) : (
          <ul className="mt-3 space-y-3" aria-live="polite">
            {verdicts.map((v, i) => (
              <li
                key={i}
                onMouseEnter={() => setFocus(i)}
                onMouseLeave={() => setFocus(null)}
                className="grid gap-x-6 gap-y-0.5 sm:grid-cols-[1.5fr_1fr]"
              >
                {v.ok ? <span>{v.claim}</span> : <del className="text-muted decoration-rose decoration-2">{v.claim}</del>}
                <span className={v.ok ? "text-ok" : "text-rose"}>{v.reason}</span>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted">
          This demo runs only the wording, number and negation checks, in your browser. The real system adds a language model
          trained to judge whether one text supports another, so it understands rephrasing that this version rejects.
        </p>
      </div>
    </div>
  );
}
