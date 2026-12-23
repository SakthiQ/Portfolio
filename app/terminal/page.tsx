import type { Metadata } from "next";
import { Terminal } from "@/components/hero/Terminal";

export const metadata: Metadata = {
  title: "Terminal",
  description: "Browse Sakthi's projects from a small command line.",
  alternates: { canonical: "/terminal" },
};

export default function TerminalPage() {
  return (
    <main className="mx-auto max-w-4xl px-5 pb-20 pt-28 sm:px-8">
      <h1 className="display text-4xl">Terminal</h1>
      <p className="mb-8 mt-3 text-lg text-muted">Type a command, or type a question and the AI will answer it.</p>
      <Terminal />
    </main>
  );
}
