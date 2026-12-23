"use client";

import type { ReactNode } from "react";
import { useChat } from "./ChatProvider";

export function OpenChatButton({ children, className = "", recruiter = false }: { children: ReactNode; className?: string; recruiter?: boolean }) {
  const { setOpen, setRecruiter } = useChat();
  return (
    <button
      type="button"
      onClick={() => {
        setRecruiter(recruiter);
        setOpen(true);
      }}
      className={className}
    >
      {children}
    </button>
  );
}
