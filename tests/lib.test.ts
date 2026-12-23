import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { fallbackAnswer, parseFaq, projectDocs } from "../lib/fallback.ts";
import { checkAnswer, checkClaim } from "../lib/checker.ts";
import { simulateRace } from "../lib/race.ts";
import { DEMO_DRAFT, DEMO_SOURCE } from "../lib/demo.ts";

test("the demo draft gives one supported claim and three rejected for different reasons", () => {
  const v = checkAnswer(DEMO_DRAFT, DEMO_SOURCE);
  assert.deepEqual(v.map((x) => x.ok), [true, false, false, false]);
  assert.match(v[1].reason, /opposite/);
  assert.match(v[2].reason, /says 5, not 3/);
  assert.match(v[3].reason, /Nothing/);
});

test("number words and plurals count as matches", () => {
  assert.equal(checkClaim("Managers approve a request within two working days.", DEMO_SOURCE).ok, true);
  assert.equal(checkClaim("Unused leave does not carry over to the next year.", DEMO_SOURCE).ok, true);
});

test("with the constraint exactly one request books, without it several can", () => {
  let worst = 0;
  for (let i = 0; i < 300; i++) {
    assert.equal(simulateRace(100, true).filter((r) => r.result === "booked").length, 1);
    worst = Math.max(worst, simulateRace(100, false).filter((r) => r.result === "booked").length);
  }
  assert.ok(worst > 1);
});

test("the fallback finds FAQ entries and projects, and admits when it has nothing", () => {
  const docs = [
    ...parseFaq(readFileSync("content/knowledge/faq.md", "utf8")),
    ...projectDocs([{ title: "ATTS-RAG", tagline: "Private document Q&A", stack: ["Python"], tags: ["AI/ML"], highlights: ["Cites sources"] }]),
  ];
  assert.match(fallbackAnswer("How do I contact Sakthi?", docs) ?? "", /@gmail\.com/);
  assert.match(fallbackAnswer("Explain ATTS-RAG in simple terms", docs) ?? "", /Private document/);
  assert.equal(fallbackAnswer("What's the weather in Paris?", docs), null);
});
