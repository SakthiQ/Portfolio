import Link from "next/link";
import { Reveal, SectionHeading } from "../Reveal";
import { skills } from "@/lib/site";
import type { Project } from "@/lib/types";

// Other ways a skill is written in the project write-ups.
const ALIASES: Record<string, string[]> = {
  LLMs: ["LLM", "Llama 3"],
  "REST APIs": ["REST API"],
  "JWT / RBAC": ["roles"],
  "Prompt-injection defense": ["prompt injection", "prompt-injection"],
};

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Whole-word match, so "Java" doesn't match "JavaScript" and "SQL" doesn't match "NoSQL".
const word = (t: string, flags = "") => new RegExp(`(^|[^A-Za-z0-9])${escape(t)}(?![A-Za-z0-9])`, flags);

// Links each skill to the projects that use it: by stack and tags (any case), then by
// the write-up text (case-sensitive, so "Go" doesn't match the English word "go").
function usedIn(skill: string, projects: Project[]) {
  const inStack = word(skill, "i");
  const inText = [skill, ...(ALIASES[skill] ?? [])].map((t) => word(t));
  return projects.filter(
    (p) =>
      [...p.stack, ...p.tags].some((x) => inStack.test(x)) ||
      inText.some((re) => re.test([p.title, ...p.highlights, p.body].join("\n"))),
  );
}

export function Skills({ projects }: { projects: Project[] }) {
  return (
    <section id="skills" className="relative z-10 mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeading
        index="04"
        title="Skills"
        subtitle="The number on a skill is how many projects on this site use it. Hover or tap to see which."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={i * 0.04}>
            <div className="h-full rounded-xl border border-line bg-surface p-5">
              <h3 className="font-mono text-sm text-accent">{g.group.toLowerCase()}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((item) => {
                  const used = usedIn(item, projects);
                  return (
                    <li key={item} className="group relative">
                      <span
                        tabIndex={used.length ? 0 : undefined}
                        className="inline-block cursor-default rounded-md border border-line bg-bg/60 px-2.5 py-1 text-sm text-[#c9d3de] transition group-hover:border-accent/50 group-focus-within:border-accent/50"
                      >
                        {item}
                        {used.length > 0 && <sup className="ml-1 font-mono text-[10px] text-faint">{used.length}</sup>}
                      </span>
                      {used.length > 0 && (
                        <div className="invisible absolute bottom-full left-0 z-20 mb-2 w-56 rounded-lg border border-line bg-surface-2 p-2 opacity-0 shadow-xl transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                          <p className="mb-1 font-mono text-[10px] text-faint">used in</p>
                          {used.map((p) => (
                            <Link key={p.slug} href={`/projects/${p.slug}`} className="block truncate rounded px-1 py-0.5 text-xs text-cyan hover:bg-surface">
                              {p.title}
                            </Link>
                          ))}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
