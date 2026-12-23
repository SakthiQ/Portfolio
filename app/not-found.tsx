import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-6xl flex-col justify-center px-5 pt-20 sm:px-8">
      <h1 className="display text-5xl">No source found for this page</h1>
      <p className="mt-5 text-lg text-muted">The link may be old, or the address may have a typo.</p>
      <p className="mt-8 flex flex-wrap gap-6">
        <Link href="/" className="link">
          Go to the home page
        </Link>
        <Link href="/#projects" className="link">
          See all projects
        </Link>
      </p>
    </main>
  );
}
