import { Reveal, SectionHeading } from "../Reveal";
import { site, timeline } from "@/lib/site";
import { BrainCircuit, Server, Users, Wrench } from "lucide-react";

// Each card adds something the paragraphs above don't already say.
// Every fact here comes from the resume, the project write-ups or the timeline.
const cards = [
  {
    Icon: Server,
    title: "Backend",
    text: "Concurrency control, Redis distributed locks, the transactional outbox and idempotent payments: the parts that keep data correct when many requests arrive at once.",
  },
  {
    Icon: BrainCircuit,
    title: "AI",
    text: "Retrieval-augmented generation that verifies each sentence against its source, defenses against prompt injection, and enterprise AI agents on Oracle Fusion Cloud.",
  },
  {
    Icon: Wrench,
    title: "How I work",
    text: "Tests ship with the code: 515 in ATTS-RAG, 137 in the Healthcare Manager, 112 in BitbyBit. And I'd rather a tool say “ask your doctor” than guess.",
  },
  {
    Icon: Users,
    title: "Beyond code",
    text: "Marketing Executive at VIT E-Cell, where I ran LinkedIn outreach and grew the club’s Instagram by 1,500+ followers. Off the clock: football, cricket and Red Dead Redemption 2.",
  },
];

export function About() {
  const internships = timeline.filter((t) => /Intern ·/.test(t.title)).length;
  // 515 (ATTS-RAG) + 137 (Healthcare Manager) + 112 (BitbyBit) + 38 (ChainJudge), from the project pages.
  const stats: [string | number, string][] = [
    [internships, "internships"],
    ["4+", "AI agents at Hexaware"],
    ["800+", "automated tests"],
  ];

  return (
    <section id="about" className="relative z-10 mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeading index="01" title="About" />
      <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <div className="space-y-4 text-lg leading-relaxed text-muted">
            <p>
              I&apos;m <span className="text-fg">{site.fullName}</span>, a Computer Science undergraduate at{" "}
              <span className="text-fg">VIT Vellore</span>, graduating in 2027. I like the parts of software that have to
              be right: two patients must never get the same slot, a backup has to restore, and an AI answer needs
              evidence behind every sentence.
            </p>
            <p>
              From May to July 2026 I was an <span className="text-fg">AI Intern at Hexaware Technologies</span>, building
              AI agents in Oracle Fusion Cloud for inventory management and procurement. I&apos;m also an Oracle Cloud
              Infrastructure 2025 Certified Generative AI Professional.
            </p>
            <p>
              I mostly write <span className="text-fg">Python (FastAPI)</span> and{" "}
              <span className="text-fg">Java (Spring Boot)</span>, with React and TypeScript on the front end. The AI
              assistant on this site knows all of my work, so ask it anything.
            </p>
          </div>
          <dl className="mt-8 grid grid-cols-3 gap-4 border-y border-line py-6 font-mono">
            {stats.map(([n, label]) => (
              <div key={label} className="flex flex-col justify-between">
                <dt className="text-xs text-faint">{label}</dt>
                <dd className="mt-1 text-2xl text-accent">{n}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {cards.map(({ Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.06}>
              <div className="h-full rounded-xl border border-line bg-surface p-5 transition hover:border-accent/40">
                <Icon size={18} className="text-accent" aria-hidden />
                <h3 className="mt-3 font-medium text-fg">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
