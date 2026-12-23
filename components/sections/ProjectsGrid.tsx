"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { SectionHeading } from "../SectionHeading";
import { FILTER_EVENT } from "../chat/ChatProvider";
import type { ProjectSummary } from "@/lib/types";

export function ProjectsGrid({ projects, tags }: { projects: ProjectSummary[]; tags: string[] }) {
  const [tag, setTag] = useState<string>("All");

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("tag");
    if (fromUrl && tags.includes(fromUrl)) setTag(fromUrl);
    const onFilter = (e: Event) => {
      const t = (e as CustomEvent<string>).detail;
      setTag(tags.includes(t) ? t : "All");
    };
    window.addEventListener(FILTER_EVENT, onFilter);
    return () => window.removeEventListener(FILTER_EVENT, onFilter);
  }, [tags]);

  const shown = useMemo(() => (tag === "All" ? projects : projects.filter((p) => p.tags.includes(tag))), [projects, tag]);

  return (
    <section id="projects" className="border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading title="All projects" />
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {["All", ...tags].map((t) => (
            <button
              key={t}
              onClick={() => setTag(t)}
              aria-pressed={tag === t}
              className={`min-h-10 rounded-[3px] border px-3 text-sm ${
                tag === t ? "border-fg bg-fg font-semibold text-bg" : "border-line text-muted hover:border-fg hover:text-fg"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          {shown.length} projects shown
        </p>
        <ul className="border-b border-line">
          {shown.map((p) => (
            <li key={p.slug} className="relative grid gap-x-8 gap-y-1 border-t border-line py-5 hover:bg-surface-2/50 md:grid-cols-[1.1fr_1.7fr_7rem] md:items-baseline">
              <h3 className="text-lg font-semibold leading-snug">
                <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0">
                  {p.title}
                </Link>
              </h3>
              <div>
                <p className="leading-relaxed">{p.tagline}</p>
                <p className="mt-1 text-sm text-muted">{p.stack.slice(0, 5).join(", ")}</p>
              </div>
              <p className="text-sm text-muted md:text-right">
                {p.status}, {p.year}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
