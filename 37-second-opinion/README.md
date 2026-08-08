# 37 · Second Opinion

> One keystroke on any page: the strongest good-faith case against what it just
> told you.

**Status:** skeleton. **Low build.**

## The dead competitor is the evidence

**Wiseone shut down in June 2025**, having built roughly this as one of four
features in a reading assistant. It never found a wedge because cross-check was the
feature nobody led with. Here the disagreement is the whole product — the reader is
not the product, the argument is.

## The defining risk is fabrication

A model asked for "the case against this page" will produce one: fluent, plausible,
attributed to nobody, and believed. Two modes exist entirely to make that
impossible.

**Mode A (default)** operates only on the page — what it rests on, what it asserts
without arguing, what it never addresses, what would break it. Every item anchors
to a passage, and unanchorable items are **dropped**, not caveated.

**Mode B (opt-in)** finds people who actually disagree — and **quotes them with a
link, or reports nothing.** "Some researchers dispute this" is a forbidden output.

## Two rules that make it trustworthy

**"The objections here are weak" is a required output**, not a fallback. On a
well-argued page the right answer is *"the obvious objections are addressed; here's
the only real one."* A tool that always finds fault is as useless as one that never
does.

**Steelmanning, not debunking.** The register is specified in the spec and audited
as a release gate. No "misleading", no "debunked", no "critics would say". No
scores, no ratings, no political labels — this is not a bias meter.

## Docs

| | |
|---|---|
| [`docs/PRD.md`](docs/PRD.md) | The agreement-machine problem, Wiseone's lesson, the honesty problem |
| [`docs/TECH-SPEC.md`](docs/TECH-SPEC.md) | Both modes, anchoring rules, the register table, routing |
| [`docs/CC-HANDOFF.md`](docs/CC-HANDOFF.md) | Paste-ready Claude Code build brief |
