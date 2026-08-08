# Claude Code Handoff — Second Opinion

## Context

Build an extension that, on one keystroke, produces the strongest good-faith case
**against** whatever page the user is reading.

Every AI product built in the last three years is an agreement machine — you bring
it a page, it explains the page, and the whole category is optimized to make
whatever you're looking at feel more true. The thing a careful reader actually does
— *what would have to be true for this to be right, and who thinks it isn't* — is
what nobody automated, because friction doesn't demo well.

**Wiseone shut down in June 2025** having built roughly this as one of four features
in a reading assistant. It never found a wedge because cross-check was the feature
nobody led with. Here, the disagreement is the entire product.

**The defining risk is fabrication.** A model asked for "the case against this page"
will produce one — fluent, plausible, attributed to nobody, and believed. The two-
mode design in `docs/TECH-SPEC.md` §2–3 exists entirely to make that impossible.

## Tech Stack

- Chrome Extension MV3, `minimum_chrome_version: 138`
- JavaScript, ESM, JSDoc types, no TypeScript
- `@cbc/core`: `capture/` (extract + anchor), `route/`, `consent/`, `keys/`, `panel/`
- Local inference: Chrome Prompt API — mode A on a typical article runs local and free
- Cloud: long pages and mode B
- Runtime dependencies: none. No backend.

## Project Location

```
/Users/anthonyturner/projects/claude-browser-extensions/37-second-opinion
```

## Requirements

1. Ship the manifest in `docs/TECH-SPEC.md` §1.
2. Mode A produces `assumptions`, `unsupported`, `omissions`, `hinges`, and a
   `strength` verdict — using **only the page's own content**, no fetching.
3. **Anchor every assumption, unsupported claim, and hinge. Drop unanchorable
   items.**
4. Render `omissions` in a visually distinct block with its own reliability warning
   — it's the only output that can't anchor and the most likely to be wrong.
5. Make `strength: 'weak'` a first-class, tested output path.
6. A page that makes no argument produces "nothing to push back on" — **never a
   manufactured critique**.
7. Mode B is opt-in per origin, and **quotes verbatim with a link or reports
   nothing**. No unattributed opposition of any kind.
8. Assert the quote is present in the fetched document before render.
9. Enforce the register table in §4 — in the system prompt and in a copy review gate.
10. No scores, ratings, percentages, or political labels anywhere.
11. Panel is transient and leaves no DOM behind.
12. Handle every row of the §7 failure-mode table.

## Architecture & Design Decisions

Settled. Do not revisit.

- **There is no mode that describes a source it cannot link.** "Some researchers
  dispute this" and "critics argue" are forbidden outputs. Either a quotable
  passage at an openable URL, or silence.
- **"The objections here are weak" is a required output**, not a fallback. A tool
  that always finds something wrong is as useless as one that never does.
- **Steelmanning, not debunking.** State the opposing case as its proponents would
  state it, without distancing language.
- **Unanchorable structural items are dropped**, not shown with a caveat. A
  critique of something the page didn't say is how this product would lose trust.
- **No verdicts about truth.** It surfaces the opposing case; the reader weighs it.
- **No scores, no labels, no political axis.** Not a bias meter.
- Mode A local-first, so the product is genuinely useful with no API key.

## File Structure

```
37-second-opinion/
├── manifest.json
├── icons/{16,32,48,128}.png     # node tools/icons.mjs 37-second-opinion "#c58ed0"
└── src/
    ├── sw/{sw.js,critique.js,sourced.js}
    ├── panel/{panel.html,panel.js,panel.css}
    └── options/{options.html,options.js}
```

## What NOT to Do

- Do NOT describe a disagreement you cannot quote and link.
- Do NOT use the phrases "some argue", "critics say", "many experts", or any
  unattributed opposition.
- Do NOT manufacture objections on a page whose argument is sound.
- Do NOT produce a critique on a page that makes no argument.
- Do NOT show a structural item that can't anchor to a passage.
- Do NOT use "misleading", "debunked", "false", or any adjudicating language.
- Do NOT emit a score, rating, percentage, confidence bar, or political label.
- Do NOT render a persistent overlay. Transient only.
- Do NOT fetch anything in mode A.
- Do NOT fetch in mode B without a per-origin grant.
- Do NOT soften a mode B miss into vague opposition. Say nothing was found.
- Do NOT build fact-checking, truth ratings, or bias meters.
- Do NOT use `setTimeout`/`setInterval` in the service worker.
- Do NOT make the `onMessage` listener `async`.
- Do NOT add runtime npm dependencies.

## Phasing

1. **Mode A** — capture, structural critique with anchoring, strength verdict,
   transient panel. *Verify:* well-argued page returns `weak`; unanchorable items
   dropped; no-argument page refuses.
2. **Register + polish** — copy audit against the §4 table, absence-block warning,
   local routing for typical articles. *Verify:* no forbidden phrasing anywhere;
   works with no API key.
3. **Mode B** — per-origin grants, retrieval, verbatim quote assertion. *Verify:*
   a miss reports nothing rather than softening.

## Deliverable Checklist

- [ ] Loads unpacked with no permission dialog
- [ ] `pnpm verify 37` passes
- [ ] Mode A performs no network fetching
- [ ] Every anchorable item anchors; unanchorable items dropped
- [ ] Absence block visually distinct with reliability warning
- [ ] `strength: 'weak'` produced on a well-argued page
- [ ] No-argument page returns "nothing to push back on"
- [ ] Mode B quotes verbatim with a link, or reports nothing
- [ ] Quote asserted present in the fetched document before render
- [ ] Zero scores, ratings, percentages, or political labels
- [ ] Register audit passes — no adjudicating or distancing language
- [ ] Mode A works with no API key on a typical article
- [ ] Panel transient, leaves no DOM
- [ ] Zero runtime dependencies
