import { getProjects } from "@/lib/content";
import { site, timeline } from "@/lib/site";

export const dynamic = "force-static";

// Plain-text summary for AI tools that read the site on someone's behalf.
export function GET() {
  const text = [
    `# ${site.fullName}`,
    `> ${site.role}. ${site.tagline}`,
    "",
    `Education: ${site.education}`,
    `Email: ${site.email}`,
    `GitHub: ${site.github}`,
    `LinkedIn: ${site.linkedin}`,
    `Resume: ${site.url}${site.resume}`,
    "",
    "## Experience",
    ...timeline.map((t) => `- ${t.when}: ${t.title}. ${t.detail}`),
    "",
    "## Projects",
    ...getProjects().map((p) => `- [${p.title}](${site.url}/projects/${p.slug}): ${p.tagline}`),
    "",
  ].join("\n");
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
