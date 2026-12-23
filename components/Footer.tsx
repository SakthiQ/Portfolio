import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-3 px-5 pb-24 pt-8 text-sm text-muted sm:flex-row sm:px-8 sm:pb-8">
        <p>
          © {new Date().getFullYear()} {site.fullName}
        </p>
        <p className="flex flex-wrap gap-x-6 gap-y-2 sm:pr-36">
          <Link href="/terminal" className="link">
            Prefer a terminal?
          </Link>
          <a href={`${site.github}/Portfolio`} target="_blank" rel="noreferrer" className="link">
            Source of this site
          </a>
        </p>
      </div>
    </footer>
  );
}
