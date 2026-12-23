import { SectionHeading } from "../SectionHeading";
import { getGithubStats } from "@/lib/github";
import { site } from "@/lib/site";

function ago(iso: string) {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000);
  if (days < 1) return "today";
  if (days < 30) return days === 1 ? "yesterday" : `${days} days ago`;
  if (days < 365) return days < 60 ? "a month ago" : `${Math.floor(days / 30)} months ago`;
  return "over a year ago";
}

export async function GithubActivity() {
  const stats = await getGithubStats();
  return (
    <section id="github" className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-x-16 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <SectionHeading title="Latest on GitHub" />
          <p className="-mt-4 mb-8 max-w-sm leading-relaxed text-muted">
            {stats
              ? `${stats.publicRepos} public repositories, mostly ${stats.languages.slice(0, 3).map((l) => l.name).join(", ")}. This list updates every hour.`
              : "The list can’t be loaded right now."}{" "}
            <a href={site.github} target="_blank" rel="noreferrer" className="link">
              See everything on GitHub
            </a>
          </p>
        </div>
        {stats && (
          <ul className="border-b border-line">
            {stats.recent.map((r) => (
              <li key={r.name} className="relative border-t border-line py-4 hover:bg-surface-2/50">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                  <a href={r.url} target="_blank" rel="noreferrer" className="break-all font-semibold after:absolute after:inset-0">
                    {r.name}
                  </a>
                  <span className="text-sm text-muted">Updated {ago(r.pushedAt)}</span>
                </div>
                {(r.description || r.language) && <p className="mt-1 text-muted">{r.description || r.language}</p>}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
