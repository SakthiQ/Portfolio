"use client";

import { useEffect, useRef, useState } from "react";
import { simulateRace, type Request } from "@/lib/race";
import { useReducedMotion } from "../useReducedMotion";

const PATIENTS = 100;
const SLOWDOWN = 3; // play 0.7 s of traffic in about 2 s

export function RaceDemo() {
  const [constraint, setConstraint] = useState(false);
  const [reqs, setReqs] = useState<Request[] | null>(null);
  const [clock, setClock] = useState(0);
  const reduce = useReducedMotion();
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const run = (withConstraint: boolean) => {
    cancelAnimationFrame(frame.current);
    setConstraint(withConstraint);
    const next = simulateRace(PATIENTS, withConstraint);
    setReqs(next);
    const end = Math.max(...next.map((r) => r.write));
    if (reduce) {
      setClock(end);
      return;
    }
    const start = performance.now();
    const tick = (now: number) => {
      const t = (now - start) / SLOWDOWN;
      setClock(Math.min(t, end));
      if (t < end) frame.current = requestAnimationFrame(tick);
    };
    setClock(0);
    frame.current = requestAnimationFrame(tick);
  };

  const done = reqs !== null && reqs.every((r) => clock >= r.write);
  const booked = reqs?.filter((r) => r.result === "booked" && clock >= r.write).length ?? 0;

  const message = !reqs
    ? "Each square is a patient trying to book the 10:30 slot."
    : !done
      ? "Booking…"
      : booked === 1
        ? constraint
          ? "1 booked, 99 told the slot is taken. That’s the result every time."
          : "Only 1 booked. This run got lucky, so run it again."
        : `${booked} patients were booked into the same slot. They all checked before the first booking was saved.`;

  return (
    <div className="border border-line bg-surface p-5 sm:p-6">
      <div className="grid gap-6 md:grid-cols-[1fr_1.1fr] md:items-center md:gap-10">
        <div
          className="grid grid-cols-[repeat(20,minmax(0,1fr))] gap-1 md:grid-cols-10 md:gap-1.5"
          role="img"
          aria-label={done ? `${booked} of ${PATIENTS} patients booked` : `${PATIENTS} patients`}
        >
          {Array.from({ length: PATIENTS }, (_, i) => {
            const r = reqs?.[i];
            const state = !r || clock < r.check ? "wait" : clock < r.write ? "busy" : r.result;
            return (
              <span
                key={i}
                className={`aspect-square border ${
                  state === "booked"
                    ? "border-fg bg-[#ffe45c]"
                    : state === "refused"
                      ? "border-line bg-line"
                      : state === "busy"
                        ? "border-accent bg-surface"
                        : "border-line bg-surface"
                }`}
              />
            );
          })}
        </div>
        <div>
          <p className="min-h-20 text-lg leading-relaxed" aria-live="polite">
            {message}
          </p>
          <div className="mt-4 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap">
            <button type="button" className="btn" onClick={() => run(false)}>
              Book without the rule
            </button>
            <button type="button" className="btn btn-main" onClick={() => run(true)}>
              Book with the database rule
            </button>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-muted">
            A simulation in your browser. In the real system, a PostgreSQL exclusion constraint is what refuses the other 99.
          </p>
        </div>
      </div>
    </div>
  );
}
