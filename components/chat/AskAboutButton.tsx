"use client";

import { useChat } from "./ChatProvider";

export function AskAboutButton({ title, className = "link" }: { title: string; className?: string }) {
  const { ask } = useChat();
  return (
    <button
      type="button"
      onClick={() => ask(`Tell me about ${title}: what problem does it solve, and what was technically interesting?`)}
      className={className}
    >
      Ask the AI about it
    </button>
  );
}
