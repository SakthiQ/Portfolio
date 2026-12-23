"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { MessageSquareText } from "lucide-react";
import { useChat } from "./ChatProvider";

// The chat (and its Markdown renderer) loads the first time it is opened.
const ChatPanel = dynamic(() => import("./ChatPanel").then((m) => m.ChatPanel), {
  ssr: false,
  loading: () => <p className="p-4 text-sm text-muted">Opening chat…</p>,
});

export function ChatWidget() {
  const { open, setOpen } = useChat();
  const pathname = usePathname();
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname === "/chat") return null;

  if (open) {
    return (
      <div
        role="dialog"
        aria-label="Chat about Sakthi's work"
        className="fixed inset-x-2 bottom-2 top-16 z-50 overflow-hidden rounded-[4px] border border-line bg-surface shadow-[0_18px_50px_rgb(10_20_50/0.28)] sm:inset-auto sm:bottom-5 sm:right-5 sm:h-[min(640px,calc(100vh-6rem))] sm:w-[420px]"
      >
        <ChatPanel />
      </div>
    );
  }

  // The hero already has an "ask" button, so the floating one waits until that has scrolled away.
  if (pathname === "/" && !pastHero) return null;
  return (
    <button
      onClick={() => setOpen(true)}
      className="no-print fixed bottom-5 right-5 z-40 inline-flex min-h-11 items-center gap-2 rounded-[3px] bg-fg px-4 text-sm font-semibold text-bg hover:bg-accent"
    >
      <MessageSquareText size={16} aria-hidden /> Ask the AI
    </button>
  );
}
