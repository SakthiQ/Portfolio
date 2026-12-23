// Answers from the site's own text when no AI model is available (quota used up, outage, missing key).
// Pure functions, so they can be tested without a server.

type Doc = { title: string; text: string; answer: string };

const STOP = new Set(
  "a an the is are was were do does did of to in on for with and or what which who how why when where can could would i me my you your it its this that there about tell show explain sakthi sakthi's has have any be s".split(" "),
);
const terms = (s: string) =>
  (s.toLowerCase().match(/[a-z0-9+#]+/g) ?? []).filter((w) => !STOP.has(w)).map((w) => (w.length > 3 ? w.replace(/s$/, "") : w));

// FAQ files are "**Question?**\nAnswer" blocks.
export function parseFaq(md: string): Doc[] {
  return [...md.matchAll(/^\*\*(.+?\?)\*\*\n([\s\S]*?)(?=\n\n\*\*|\s*$)/gm)].map(([, q, a]) => ({ title: q, text: a, answer: a.trim() }));
}

export function projectDocs(projects: { title: string; tagline: string; stack: string[]; tags: string[]; highlights: string[] }[]): Doc[] {
  return projects.map((p) => ({
    title: p.title,
    text: [p.tagline, ...p.stack, ...p.tags].join(" "),
    answer: `**${p.title}**: ${p.tagline}\n\n${p.highlights.map((h) => `- ${h}`).join("\n")}`,
  }));
}

export function fallbackAnswer(question: string, docs: Doc[]): string | null {
  const q = new Set(terms(question));
  if (!q.size || question.length > 600) return null; // a pasted job description needs the real model
  let best: Doc | null = null;
  let top = 0;
  for (const d of docs) {
    const title = new Set(terms(d.title));
    const text = new Set(terms(d.text));
    let score = 0;
    for (const w of q) score += title.has(w) ? 3 : text.has(w) ? 1 : 0;
    if (score > top) {
      top = score;
      best = d;
    }
  }
  return best && top >= 3 ? best.answer : null;
}
