---
title: Deal Review Pipeline
tagline: Agents that read a credit agreement, check it against policy, and send anything uncertain to a person.
year: 2026
featured: true
order: 3
status: Active
stack: [Python, LangGraph, FastAPI, Gemini, Pydantic, SQLite, React, TypeScript]
tags: [Python, AI/ML, Backend, React]
github: https://github.com/SakthiQ/Deal_agent
highlights:
  - No rule wrongly passed in six benchmark runs
  - Every extracted term needs a quote, and code checks the quote is really in the document
  - 217 Python and 17 frontend tests that run offline
---

## The problem
Reviewing a credit agreement means finding dozens of terms in a long document and checking each against policy. A language model can read it quickly, but it can also misread "90 days" as "30 days" and sound just as sure.

## What I built
A **LangGraph** pipeline that turns an agreement (PDF, Word or Markdown) into a report with a review queue for a person.

1. **Ingestion** splits the document into clauses with stable IDs.
2. **Extraction** finds 34 terms, each with a quote.
3. **Verification** checks that the quote is really in that clause and states that value. Bad terms go back for up to two more tries.
4. **Compliance** applies 12 policy rules. Code decides the ones about numbers; a model judges the wording of clauses.
5. **Risk and summary** builds a risk register and a recommendation.
6. **Escalation** sorts what a person needs to look at.

Agents never call each other. They post typed messages, and the orchestrator routes them.

## The rule behind it
**When something is uncertain, it goes to a person. It never passes quietly.** A clause counts as missing only if the model says so *and* a keyword scan of every clause finds nothing. If two clauses give different values for one term, a person decides.

## Results
Two live runs per document on a free-tier Gemini model:

| Document | Rules matching my labels | Wrongly passed |
|---|---|---|
| Synthetic agreement, normal | 12 of 12, twice | 0 |
| Synthetic agreement, edge cases | 12 of 12, twice | 0 |
| Real SEC filing, 34 pages | 10 of 12, then 9 of 12 | 0 |

These are not held-out scores. I fixed bugs using the same three documents, so a new agreement will likely do worse. On its first run, the SEC filing matched only 4 of 12 rules.

## What I learned
An adversarial review found a case the scores had missed: the verifier noticed a wrong value, the retries ran out, and the rule passed anyway. Those cases are now regression tests that run through the whole pipeline.

It uses only synthetic agreements and one public filing, and it isn't legal or credit advice.
