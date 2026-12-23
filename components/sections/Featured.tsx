import type { ReactNode } from "react";
import Link from "next/link";
import { SectionHeading } from "../SectionHeading";
import { AskAboutButton } from "../chat/AskAboutButton";
import { CheckerDemo } from "../work/CheckerDemo";
import { RaceDemo } from "../work/RaceDemo";
import { CadScores, DealResults } from "../work/figures";
import type { ProjectSummary } from "@/lib/types";

const FIGURES: Record<string, { node: ReactNode; wide?: boolean }> = {
  "atts-rag": { node: <CheckerDemo />, wide: true },
  "healthcare-manager": { node: <RaceDemo />, wide: true },
  "deal-review-pipeline": { node: <DealResults /> },
  "cad-assembly-inspection": { node: <CadScores /> },
};

function Intro({ p }: { p: ProjectSummary }) {
  return (
    <div>
      <h3 className="text-2xl font-semibold leading-tight sm:text-3xl">
        <Link href={`/projects/${p.slug}`} className="hover:underline hover:decoration-2 hover:underline-offset-4">
          {p.title}
        </Link>
      </h3>
      <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">{p.tagline}</p>
    </div>
  );
}

function Details({ p }: { p: ProjectSummary }) {
  return (
    <div>
      <ul className="space-y-2">
        {p.highlights.map((h) => (
          <li key={h} className="relative pl-5 leading-relaxed before:absolute before:left-0 before:top-[0.8em] before:h-0.5 before:w-2.5 before:bg-accent">
            {h}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm leading-relaxed text-muted">Built with {p.stack.slice(0, 6).join(", ")}</p>
      <p className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
        <Link href={`/projects/${p.slug}`} className="link font-semibold" aria-label={`Read the case study: ${p.title}`}>
          Read the case study
        </Link>
        {p.github && (
          <a href={p.github} target="_blank" rel="noreferrer" className="link" aria-label={`Source code: ${p.title}`}>
            Source code
          </a>
        )}
        <AskAboutButton title={p.title} />
      </p>
    </div>
  );
}

export function Featured({ projects }: { projects: ProjectSummary[] }) {
  return (
    <section id="featured" className="border-t-4 border-fg">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading title="Work" subtitle="Four projects about the same question: how do you know the answer is right? The first two you can try here." />
        <div className="space-y-24">
          {projects.map((p) => {
            const fig = FIGURES[p.slug];
            if (fig?.wide) {
              return (
                <article key={p.slug}>
                  <Intro p={p} />
                  <div className="mt-8">{fig.node}</div>
                  <div className="mt-8 max-w-3xl">
                    <Details p={p} />
                  </div>
                </article>
              );
            }
            return (
              <article key={p.slug} className="grid gap-8 lg:grid-cols-2 lg:gap-14">
                <div className="space-y-6">
                  <Intro p={p} />
                  <Details p={p} />
                </div>
                <div className="self-start">{fig?.node}</div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
