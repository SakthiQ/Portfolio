"use client";

import { useState } from "react";
import Link from "next/link";

type Skill = { name: string; used: { slug: string; title: string }[] };

export function SkillsList({ groups }: { groups: { group: string; items: Skill[] }[] }) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="border-b border-line">
      {groups.map((g) => {
        const current = g.items.find((s) => s.name === open);
        return (
          <div key={g.group} className="grid gap-x-8 gap-y-3 border-t border-line py-6 md:grid-cols-[10rem_1fr]">
            <h3 className="font-semibold">{g.group}</h3>
            <div>
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-lg">
                {g.items.map((s) => (
                  <li key={s.name}>
                    {s.used.length ? (
                      <button
                        type="button"
                        aria-expanded={open === s.name}
                        onClick={() => setOpen(open === s.name ? null : s.name)}
                        className={`bg-mark px-1.5 py-0.5 ${open === s.name ? "underline decoration-2 underline-offset-4" : "hover:underline hover:underline-offset-4"}`}
                      >
                        {s.name}
                      </button>
                    ) : (
                      <span className="inline-block py-0.5">{s.name}</span>
                    )}
                  </li>
                ))}
              </ul>
              {current && (
                <p className="mt-4 leading-relaxed">
                  {current.name} is used in{" "}
                  {current.used.map((p, i) => (
                    <span key={p.slug}>
                      {i > 0 && (i === current.used.length - 1 ? " and " : ", ")}
                      <Link href={`/projects/${p.slug}`} className="link">
                        {p.title}
                      </Link>
                    </span>
                  ))}
                  .
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
