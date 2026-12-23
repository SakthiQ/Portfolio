import { site } from "@/lib/site";
import { OpenChatButton } from "../chat/OpenChatButton";

export function Contact() {
  const links = [
    site.email && { href: `mailto:${site.email}`, label: "Email", value: site.email },
    site.phone && { href: `tel:${site.phone.replace(/\s/g, "")}`, label: "Phone", value: site.phone },
    site.linkedin && { href: site.linkedin, label: "LinkedIn", value: "sakthinarayan-v" },
    { href: site.github, label: "GitHub", value: site.githubUser },
    site.resume && { href: site.resume, label: "Resume", value: "Open the PDF" },
  ].filter(Boolean) as { href: string; label: string; value: string }[];

  return (
    <section id="contact" className="border-t-4 border-fg">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 [&>*]:min-w-0">
        <div>
          <h2 className="display text-4xl sm:text-5xl">Hiring? Check me against the job.</h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
            Paste a job description and the site’s AI will match each requirement to a project, and tell you where I have nothing
            to show. Or write to me directly.
          </p>
          <OpenChatButton recruiter className="btn btn-main mt-8">
            Paste a job description
          </OpenChatButton>
        </div>
        <dl className="self-start border-b border-line">
          {links.map(({ href, label, value }) => (
            <div key={label} className="grid grid-cols-[6rem_minmax(0,1fr)] gap-4 border-t border-line py-4">
              <dt className="text-muted">{label}</dt>
              <dd>
                <a href={href} target={/^(mailto|tel):/.test(href) ? undefined : "_blank"} rel="noreferrer" className="link break-words">
                  {value}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
