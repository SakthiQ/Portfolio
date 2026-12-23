import { SectionHeading } from "../SectionHeading";
import { SkillsList } from "./SkillsList";
import { skills } from "@/lib/site";
import type { Project } from "@/lib/types";

// Other ways a skill is written in the project write-ups.
const ALIASES: Record<string, string[]> = {
  LLMs: ["LLM", "Llama 3", "language model"],
  "AI Agents": ["Agents"],
  Evals: ["benchmark"],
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
  const groups = skills.map((g) => ({
    group: g.group,
    items: g.items.map((name) => ({ name, used: usedIn(name, projects).map(({ slug, title }) => ({ slug, title })) })),
  }));
  return (
    <section id="skills" className="border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          title="Skills"
          subtitle="Highlighted skills are used in a project on this site. Select one to see where. The rest come from coursework, internships or certification."
        />
        <SkillsList groups={groups} />
      </div>
    </section>
  );
}
