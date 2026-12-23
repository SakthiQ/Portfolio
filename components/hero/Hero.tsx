"use client";

import { useState, type CSSProperties, type KeyboardEvent } from "react";
import { FileText, Mail, MessageSquareText } from "lucide-react";
import { OpenChatButton } from "../chat/OpenChatButton";
import { site } from "@/lib/site";

type Claim = {
  text: string;
  quote?: string; // word for word from the source
  source?: string;
  href?: string;
  note?: string;
};

// Every sentence here must have a source. If a number changes in a repo, change it here too.
const CLAIMS: Claim[] = [
  {
    text: "I’m Sakthi Narayan V, a computer science student at VIT Vellore, graduating in 2027.",
    quote: "Vellore Institute of Technology, Vellore, 2023 – 2027",
    source: "My resume, under Education",
    href: site.resume,
  },
  {
    text: "At Hexaware I built 4+ AI agents for inventory management and procurement.",
    quote: "developing 4+ AI agents across 2 SCM domain Inventory Management and Procurement",
    source: "My resume, under Experience",
    href: site.resume,
  },
  {
    text: "My document assistant flags 98.8% of made-up answers on a public benchmark.",
    quote: "It flags 98.8% of them (932 of 943), with no training on RAGTruth.",
    source: "ATTS-RAG, docs/Public_Benchmarks.md",
    href: "https://github.com/SakthiQ/ATTS-RAG/blob/main/docs/Public_Benchmarks.md",
    note: "The same page gives the cost: the default model also drops more than half of the correct sentences.",
  },
  {
    text: "When 100 patients raced for one appointment in my booking system, exactly one got it.",
    quote: "When 100 patients raced for the same slot, exactly one got it.",
    source: "Healthcare Manager, README, under Capacity",
    href: "https://github.com/SakthiQ/Healthcare-Appointment-Follow-up-Manager#capacity",
  },
  { text: "I\u00a0have ten years of experience." },
];

export function Hero() {
  const [active, setActive] = useState(2);
  const claim = CLAIMS[active];

  const onKey = (e: KeyboardEvent, i: number) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setActive(i);
    }
  };

  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
      <h1 className="display text-[clamp(2.75rem,6.6vw,4.85rem)]">
        <span className="block">AI that shows its sources.</span> <span className="block">Backends that don’t double-book.</span>
      </h1>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
        <div>
          <p className="text-xl leading-[1.75] sm:text-2xl sm:leading-[1.7]">
            {CLAIMS.map((c, i) => {
              const Tag = c.quote ? "span" : "del";
              return (
                <span key={c.text}>
                  <Tag
                    role="button"
                    tabIndex={0}
                    aria-pressed={active === i}
                    aria-controls="source"
                    onClick={() => setActive(i)}
                    onKeyDown={(e) => onKey(e, i)}
                    className={`claim ${c.quote ? "" : "claim-cut"}`}
                    style={{ "--d": `${0.25 + i * 0.35}s` } as CSSProperties}
                  >
                    {c.text}
                  </Tag>{" "}
                </span>
              );
            })}
          </p>
          <p className="mt-5 text-muted">Select a sentence to see where it comes from.</p>
        </div>

        <div id="source" aria-live="polite" className="self-start border-l-4 border-fg bg-surface p-6 lg:min-h-64">
          {claim.quote ? (
            <>
              <p className="font-semibold">Source found</p>
              <blockquote className="mt-3 font-source text-lg leading-relaxed">“{claim.quote}”</blockquote>
              <p className="mt-4">
                <a href={claim.href} target="_blank" rel="noreferrer" className="link">
                  {claim.source}
                </a>
              </p>
              {claim.note && <p className="mt-4 text-sm leading-relaxed text-muted">{claim.note}</p>}
            </>
          ) : (
            <>
              <p className="font-semibold text-rose">No source found, so it’s crossed out</p>
              <p className="mt-3 leading-relaxed">
                I made that sentence up. ATTS-RAG, my capstone project, does this to an AI’s answers: a sentence the documents
                don’t support never reaches the reader.
              </p>
              <p className="mt-4">
                <a href="#featured" className="link">
                  Try it on your own sentences
                </a>
              </p>
            </>
          )}
        </div>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <a href={site.resume} target="_blank" rel="noreferrer" className="btn btn-main">
          <FileText size={17} aria-hidden /> Open resume
        </a>
        <a href={`mailto:${site.email}`} className="btn">
          <Mail size={17} aria-hidden /> Email me
        </a>
        <OpenChatButton className="btn">
          <MessageSquareText size={17} aria-hidden /> Ask the AI
        </OpenChatButton>
        <p className="w-full pt-1 text-muted sm:w-auto sm:pl-3 sm:pt-0">Open to AI and backend roles and internships.</p>
      </div>
    </section>
  );
}
