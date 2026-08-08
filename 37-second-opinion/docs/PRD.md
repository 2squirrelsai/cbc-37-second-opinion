# PRD — Second Opinion

**Project 37 · Weird · Low build**

> One keystroke on any page: the strongest good-faith case against what it just
> told you.

---

## 1. Problem

Every AI product built in the last three years is an agreement machine. You bring
it a page, it explains the page. You bring it a claim, it elaborates the claim. The
entire category is optimized to make whatever you're looking at feel more true.

Meanwhile the thing a careful reader actually does — *what would have to be true for
this to be right, and who thinks it isn't* — is exactly what nobody has automated,
because it produces friction and friction doesn't demo well.

## 2. The dead competitor is the evidence

**Wiseone shut down in June 2025.** It had built roughly this — cross-checking
claims against other sources — as one of four features inside a reading assistant.
It never found a wedge, because "reading assistant with cross-check" competes with
every reading assistant, and cross-check was the feature nobody led with.

**Make the disagreement the whole product.** Not a feature of a reader. The reader
is not the product; the argument is.

Ground News proves the appetite from the other direction: its *blindspot* feature —
showing who is **not** covering a story — is the thing people talk about, from a
product with only ~40K installs. Absence and disagreement are underserved and
memorable.

## 3. The honesty problem, and the two modes

A model asked for "the case against this page" will produce one. That's the
problem. It will produce a fluent, plausible, entirely invented counterargument
attributed to nobody, and the user will believe it because it sounds like the
things real critics say.

So the product has two modes, and **the honest one is the default**:

### Mode A — Structural (default, no external sources, cannot fabricate a source)

Operates only on what the page itself says:

- **What has to be true.** The load-bearing assumptions the argument rests on,
  stated plainly.
- **What's assumed without support.** Claims presented as given, not argued.
- **What's missing.** The obvious objection the page never addresses.
- **What would change the conclusion.** The specific fact that, if different, breaks
  it.

None of that requires knowing who disagrees. It requires reading carefully, and it
is falsifiable — every item points at a passage on the page.

### Mode B — Sourced (opt-in, requires host permissions)

Finds people who actually disagree, and quotes them. Higher value, higher cost,
and it can only run where the user has granted access.

**Mode B never paraphrases a source into existence.** If it cannot quote and link,
it reports nothing rather than describing a disagreement in the abstract.

## 4. What it is not

- **Not fact-checking.** It does not adjudicate truth. It surfaces the strongest
  opposing case and lets the reader weigh it.
- **Not debunking.** The output is steelmanning: the best version of the other
  side, stated as its proponents would state it.
- **Not a bias meter.** No scores, no political labels, no left/right axis.
- **Not contrarianism.** On a page where the argument is sound and the objections
  are weak, the correct output is *"the obvious objections are addressed; here's
  the only real one."* A product that always finds something wrong is as useless as
  one that never does.

## 5. Why it's a good product despite being small

It's cheap to build, instant to demo, and it makes a point about what these tools
should be for. In a market where every extension makes the page more persuasive,
one that makes it more contestable is memorable.

It also pairs naturally with almost everything else in this portfolio — reading
tools, verification tools, research tools all want an "argue with this" key.

## 6. Scope

### In
- One keystroke on any page → structural critique (mode A)
- Opt-in sourced disagreement with real quotes and links (mode B)
- Output anchored to passages on the page
- "The objections are weak" as a valid, common output
- Works on articles, papers, docs, product pages, and forum threads
- Local-first for mode A where the page is short enough

### Out
- Truth adjudication, ratings, or scores.
- Political or ideological labeling of any kind.
- Debunking, mockery, or any register other than good faith.
- Manufacturing disagreement where none exists.
- Describing a source it cannot quote and link.
- Persistent UI. This is invoked and then it's gone.

## 7. Requirements

1. One keystroke produces mode A output on any page
2. Mode A uses only the page's own content — no external fetching
3. Every mode A item anchors to the passage that produced it
4. Mode B is opt-in, per-origin, and quotes with links or reports nothing
5. "The objections here are weak" is a first-class output
6. No scores, ratings, labels, or axes anywhere
7. Output is transient — no persistent overlay
8. Register is good-faith steelmanning, enforced in the prompt and reviewed in copy

## 8. Success criteria

- **C1** Install shows no permission dialog
- **C2** On a well-argued page, the output says the objections are weak rather than
  inventing strong ones
- **C3** Every mode A item resolves to a passage on the page
- **C4** Mode B never describes a source it cannot link
- **C5** No output contains a score, rating, or political label
- **C6** Mode A works with no API key on pages under the local model's window
- **C7** Output reads as a good-faith critic, not a debunker

## 9. Risks

| Risk | Mitigation |
|---|---|
| **Fabricated counterarguments** — the defining risk | Mode A operates only on the page and anchors every item. Mode B quotes or stays silent. There is no mode that describes an unlinked source |
| Manufactured disagreement on sound pages | "The objections are weak" is a required, tested output. A tool that always finds fault is noise |
| Slides into debunking or mockery | Register is specified and reviewed as a release gate. Steelmanning means stating the opposing case as its proponents would |
| Read as a bias detector | No scores, no labels, no axis. Named and scoped explicitly in the listing |
| Repeats Wiseone's failure | Wiseone made it a feature of a reader. This is the whole product and the only thing it does |
| Users want a verdict | It doesn't give one, and says so. The reader weighs it |
