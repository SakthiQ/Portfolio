// A small version of the ATTS-RAG answer checker: it runs only the wording, number and negation checks.
// The real system (app/rag/layer3/claim_verify.py) also uses a natural-language-inference model.

export type Verdict = {
  claim: string;
  ok: boolean;
  reason: string;
  source: number | null; // index of the closest source sentence
};

const STOP = new Set(
  "the a an of to in and or is are was were for on that with as by it this be from at their its can has have must will may they all".split(" "),
);
const NEGATION = /\b(?:not|no|never|cannot|without|neither|nor)\b|n't|n’t/i;
const NUMBER_WORDS: Record<string, string> = {
  one: "1", two: "2", three: "3", four: "4", five: "5", six: "6", seven: "7", eight: "8", nine: "9", ten: "10",
  eleven: "11", twelve: "12", fifteen: "15", eighteen: "18", twenty: "20", thirty: "30",
};
const MIN_OVERLAP = 0.6;

export const splitSentences = (text: string) =>
  text
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.trim())
    .filter((s) => /[a-z0-9]/i.test(s));

const tokens = (text: string) =>
  (text.toLowerCase().match(/[a-z]+|\d[\d,]*(?:\.\d+)?/g) ?? []).map((w) => NUMBER_WORDS[w] ?? w.replace(/,/g, ""));

const isNumber = (w: string) => /^\d/.test(w);

// Light stemming so "carries" matches "carry" and "requests" matches "request".
const stem = (w: string) =>
  w.length > 4 ? w.replace(/ies$/, "y").replace(/(?:ing|ed)$/, "").replace(/([^s])s$/, "$1") : w.replace(/([^s])s$/, "$1");

const words = (text: string) => new Set(tokens(text).filter((w) => !isNumber(w) && !STOP.has(w) && !NEGATION.test(w) && w !== "do" && w !== "does").map(stem));
const numbers = (text: string) => new Set(tokens(text).filter(isNumber));

export function checkClaim(claim: string, source: string[]): Verdict {
  const want = words(claim);
  let best = -1;
  let score = 0;
  source.forEach((s, i) => {
    const have = words(s);
    const hit = [...want].filter((w) => have.has(w)).length / Math.max(1, want.size);
    if (hit > score) {
      score = hit;
      best = i;
    }
  });
  if (best < 0 || score < MIN_OVERLAP) {
    return { claim, ok: false, reason: "Nothing in the document says this.", source: null };
  }
  const have = numbers(source[best]);
  const wrong = [...numbers(claim)].filter((n) => !have.has(n));
  if (wrong.length) {
    const said = [...have].join(" and ");
    return {
      claim,
      ok: false,
      reason: said ? `The document says ${said}, not ${wrong.join(" or ")}.` : `The document doesn't give the number ${wrong.join(" or ")}.`,
      source: best,
    };
  }
  if (NEGATION.test(claim) !== NEGATION.test(source[best])) {
    return { claim, ok: false, reason: "The document says the opposite.", source: best };
  }
  return { claim, ok: true, reason: "Supported", source: best };
}

export const checkAnswer = (answer: string, source: string[]) => splitSentences(answer).map((c) => checkClaim(c, source));
