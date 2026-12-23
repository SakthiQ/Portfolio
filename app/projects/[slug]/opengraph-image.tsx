import { ogImage, ogSize } from "@/lib/ogImage";
import { getProject, getProjects } from "@/lib/content";
import { site } from "@/lib/site";

export const alt = "Project case study";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export default async function OgImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return ogImage(getProject(slug)?.title ?? "Project", `A project by ${site.fullName}`);
}
