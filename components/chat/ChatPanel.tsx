"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowUp, Briefcase, Mail, Phone, Maximize2, RotateCcw, Square, X, CornerDownRight } from "lucide-react";
import { Github, Linkedin } from "@/components/icons";
import { useChat } from "./ChatProvider";
import { site } from "@/lib/site";
import type { ChatAction, ChatMessage } from "@/lib/types";

const SUGGESTIONS = [
  "What's Sakthi's strongest AI project?",
  "Explain ATTS-RAG in simple terms",
  "What tech does Sakthi know?",
  "Show me the projects about AI",
  "How do I contact Sakthi?",
];

function actionLabel(a: ChatAction, titles: Map<string, string>) {
  switch (a.name) {
    case "open_project":
      return `opened ${titles.get(String(a.args.slug)) ?? a.args.slug}`;
    case "filter_projects":
      return `filtered projects: ${a.args.tag}`;
    case "scroll_to_section":
      return `jumped to ${a.args.section}`;
    case "show_contact":
      return "contact details";
    default:
      return a.name;
  }
}

function ContactCard() {
  const links = [
    site.email && { href: `mailto:${site.email}`, label: site.email, Icon: Mail },
    site.phone && { href: `tel:${site.phone.replace(/\s/g, "")}`, label: site.phone, Icon: Phone },
    site.linkedin && { href: site.linkedin, label: "LinkedIn", Icon: Linkedin },
    { href: site.github, label: "github.com/" + site.githubUser, Icon: Github },
  ].filter(Boolean) as { href: string; label: string; Icon: React.ComponentType<{ size?: number; className?: string }> }[];
  return (
    <div className="mt-2 rounded-[3px] border border-line bg-bg/60 p-3 text-sm">
      <p className="mb-2 text-xs text-faint">{`Contact ${site.name}`}</p>
      <ul className="space-y-1.5">
        {links.map(({ href, label, Icon }) => (
          <li key={href}>
            <a href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-cyan hover:underline">
              <Icon size={14} aria-hidden /> {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Message({ m, last, streaming, titles }: { m: ChatMessage; last: boolean; streaming: boolean; titles: Map<string, string> }) {
  if (m.role === "user") {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] whitespace-pre-wrap break-words rounded-[3px] bg-surface-2 px-3.5 py-2 text-sm text-fg">
          {m.content.length > 600 ? m.content.slice(0, 600) + "…" : m.content}
        </div>
      </div>
    );
  }
  const thinking = last && streaming && !m.content;
  return (
    <div className="flex gap-2.5">
      <div className="min-w-0 flex-1">
        {m.actions?.map((a, i) => (
          <p key={i} className="mb-1 inline-flex items-center gap-1 text-xs text-faint">
            <CornerDownRight size={12} aria-hidden /> {actionLabel(a, titles)}
          </p>
        ))}
        {thinking ? (
          <p className="text-sm text-muted">
            Thinking<span className="animate-blink">…</span>
          </p>
        ) : (
          <div className={`prose-term prose-chat break-words ${m.error ? "text-rose" : ""}`}>
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{ a: (props) => <a {...props} target="_blank" rel="noreferrer" /> }}
            >
              {m.content}
            </ReactMarkdown>
            {last && streaming && <span className="animate-blink text-accent">▍</span>}
          </div>
        )}
        {m.actions?.some((a) => a.name === "show_contact") && <ContactCard />}
      </div>
    </div>
  );
}

export function ChatPanel({ variant = "widget" }: { variant?: "widget" | "page" }) {
  const { messages, streaming, send, reset, stop, setOpen, projects, recruiter, setRecruiter } = useChat();
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const titles = new Map(projects.map((p) => [p.slug, p.title]));

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages]);

  useEffect(() => {
    inputRef.current?.focus();
  }, [recruiter]);

  const submit = (e?: FormEvent) => {
    e?.preventDefault();
    const text = input.trim();
    if (!text || streaming) return;
    void send(
      recruiter
        ? `Here is a job description. How well does ${site.name} fit this role? Map requirements to evidence and be honest about gaps.\n\n---\n${text}`
        : text,
    );
    setInput("");
    setRecruiter(false);
  };

  const onKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center gap-2 border-b border-line px-4 py-3">
        <h2 className="text-sm">
          <span className="font-semibold">Ask about {site.name}</span>
          <span className="ml-2 text-faint">AI, can make mistakes</span>
        </h2>
        <div className="ml-auto flex items-center gap-1">
          {messages.length > 0 && (
            <button onClick={reset} className="rounded p-1.5 text-muted hover:bg-surface-2 hover:text-fg" aria-label="New conversation" title="New conversation">
              <RotateCcw size={15} />
            </button>
          )}
          {variant === "widget" && (
            <>
              <Link href="/chat" onClick={() => setOpen(false)} className="rounded p-1.5 text-muted hover:bg-surface-2 hover:text-fg" aria-label="Open full screen" title="Full screen">
                <Maximize2 size={15} />
              </Link>
              <button onClick={() => setOpen(false)} className="rounded p-1.5 text-muted hover:bg-surface-2 hover:text-fg" aria-label="Close chat">
                <X size={16} />
              </button>
            </>
          )}
        </div>
      </header>

      <div ref={listRef} className="term-scroll flex-1 space-y-4 overflow-y-auto px-4 py-4" aria-live="polite">
        {messages.length === 0 ? (
          <div className="space-y-4">
            <div className="rounded-[3px] border border-line bg-surface-2/50 p-4">
              <p className="font-semibold">Ask about {site.name}&apos;s work</p>
              <p className="mt-2 text-sm text-muted">
                This assistant answers only from what&apos;s on this site. It can also open projects for you. Hiring? Turn on{" "}
                <span className="text-fg">Recruiter mode</span>, paste a job description, and get a match with the gaps included.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => void send(s)}
                  className="rounded-[3px] border border-line bg-surface px-3 py-2 text-left text-sm text-muted transition hover:border-accent/60 hover:text-fg"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((m, i) => (
            <Message key={m.id} m={m} last={i === messages.length - 1} streaming={streaming} titles={titles} />
          ))
        )}
      </div>

      <form onSubmit={submit} className="border-t border-line p-3">
        {recruiter && (
          <p className="mb-2 flex items-center gap-1.5 text-xs text-amber">
            <Briefcase size={12} aria-hidden /> Paste a job description
          </p>
        )}
        <div className="flex items-end gap-2 rounded-[3px] border border-line bg-surface-2 px-3 py-2 focus-within:border-accent/60">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKey}
            rows={recruiter ? 5 : 1}
            maxLength={recruiter ? 5500 : 1500}
            placeholder={recruiter ? "Paste the job description…" : "Ask anything about Sakthi…"}
            aria-label="Message"
            className="chat-input max-h-40 flex-1 resize-none bg-transparent py-0.5 text-sm text-fg outline-none placeholder:text-faint"
          />
          {streaming ? (
            <button type="button" onClick={stop} className="grid size-8 place-items-center rounded-[3px] bg-surface text-fg hover:bg-line" aria-label="Stop">
              <Square size={13} />
            </button>
          ) : (
            <button
              type="submit"
              disabled={!input.trim()}
              className="grid size-8 place-items-center rounded-[3px] bg-accent text-bg transition disabled:opacity-30"
              aria-label="Send"
            >
              <ArrowUp size={16} />
            </button>
          )}
        </div>
        <div className="mt-2 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setRecruiter(!recruiter)}
            aria-pressed={recruiter}
            className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-2 py-1 text-xs transition ${
              recruiter ? "bg-amber/15 text-amber" : "text-faint hover:text-muted"
            }`}
          >
            <Briefcase size={12} aria-hidden /> Recruiter mode
          </button>
          <span className="truncate text-xs text-faint">Shift+Enter: new line</span>
        </div>
      </form>
    </div>
  );
}
