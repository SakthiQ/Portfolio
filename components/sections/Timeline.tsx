import { SectionHeading } from "../SectionHeading";
import { timeline } from "@/lib/site";

export function Timeline() {
  // Entries still marked TODO are hidden until filled in (see lib/site.ts).
  const items = timeline.filter((t) => !/TODO/.test(t.when + t.title + t.detail));
  return (
    <section id="timeline" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading title="Experience" />
        <ol className="border-b border-line">
          {items.map((t) => {
            const [role, org] = t.title.split(" · ");
            return (
              <li key={t.title} className="grid gap-x-8 gap-y-2 border-t border-line py-7 md:grid-cols-[10rem_1fr_1.6fr]">
                <p className="text-muted">{t.when}</p>
                <h3 className="text-lg font-semibold leading-snug">
                  {role}
                  {org && <span className="block font-normal text-muted">{org}</span>}
                </h3>
                <p className="max-w-2xl leading-relaxed">{t.detail}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
