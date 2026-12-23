import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getProject, getProjects } from "@/lib/content";
import { CheckerDemo } from "@/components/work/CheckerDemo";
import { RaceDemo } from "@/components/work/RaceDemo";
import { AskAboutButton } from "@/components/chat/AskAboutButton";

const DEMOS: Record<string, React.ReactNode> = { "atts-rag": <CheckerDemo />, "healthcare-manager": <RaceDemo /> };

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.tagline,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: { title: p.title, description: p.tagline, type: "article" },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const all = getProjects();
  const idx = all.findIndex((p) => p.slug === slug);
  const next = all[(idx + 1) % all.length];

  const demo = DEMOS[slug];

  return (
    <main className="mx-auto max-w-6xl px-5 pb-24 pt-28 sm:px-8">
      <Link href="/#projects" className="link">
        All projects
      </Link>

      <header className="mt-8 border-b-4 border-fg pb-12">
        <h1 className="display max-w-[20ch] text-4xl sm:text-6xl">{project.title}</h1>
        <p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted">{project.tagline}</p>
      </header>

      <div className="mt-12 grid gap-12 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-16">
        <aside className="self-start lg:sticky lg:top-24">
          <dl className="space-y-5">
            <div>
              <dt className="font-semibold">Status</dt>
              <dd className="text-muted">
                {project.status}, {project.year}
              </dd>
            </div>
            <div>
              <dt className="font-semibold">Built with</dt>
              <dd className="leading-relaxed text-muted">{project.stack.join(", ")}</dd>
            </div>
          </dl>
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-3 lg:flex-col lg:items-start">
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer" className="link">
                Source code
              </a>
            )}
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noreferrer" className="link">
                Live demo
              </a>
            )}
            <AskAboutButton title={project.title} />
          </p>
        </aside>

        <div>
          {project.highlights.length > 0 && (
            <ul aria-label="Highlights" className="mb-12 max-w-2xl space-y-3 text-xl leading-relaxed">
              {project.highlights.map((h) => (
                <li key={h}>
                  <span className="bg-mark box-decoration-clone px-1.5 py-0.5">{h}</span>
                </li>
              ))}
            </ul>
          )}
          {demo && (
            <section aria-label="Demo" className="mb-12">
              <h2 className="mb-5 text-2xl font-semibold">Try it</h2>
              {demo}
            </section>
          )}
          <article className="prose-term max-w-2xl text-lg">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{project.body}</ReactMarkdown>
          </article>
        </div>
      </div>

      <nav className="mt-20 border-t border-line pt-8" aria-label="Next project">
        <p className="text-muted">Next project</p>
        <Link href={`/projects/${next.slug}`} className="link mt-1 inline-block text-2xl font-semibold">
          {next.title}
        </Link>
      </nav>
    </main>
  );
}
