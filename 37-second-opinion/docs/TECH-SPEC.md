# Technical Spec — Second Opinion

Depends on `@cbc/core` for `capture/` (extract + anchor), `route/`, `consent/`,
`keys/`, `panel/`.

---

## 1. Manifest

```json
{
  "manifest_version": 3,
  "name": "Second Opinion — the strongest case against this page",
  "version": "0.1.0",
  "description": "One keystroke: what this page assumes, what it leaves out, and what would have to be true for it to be wrong. No scores, no labels, no verdicts.",
  "minimum_chrome_version": "138",
  "permissions": ["activeTab", "scripting", "storage", "sidePanel"],
  "optional_host_permissions": ["https://*/*", "https://api.anthropic.com/*"],
  "background": { "service_worker": "src/sw/sw.js", "type": "module" },
  "side_panel": { "default_path": "src/panel/panel.html" },
  "options_page": "src/options/options.html",
  "action": { "default_title": "Argue with this page" },
  "commands": {
    "_execute_action": { "suggested_key": { "default": "Alt+O", "mac": "Alt+O" },
                         "description": "Second opinion" }
  },
  "icons": { "16": "icons/16.png", "32": "icons/32.png", "48": "icons/48.png", "128": "icons/128.png" }
}
```

**Install-time warnings: zero.** Mode B's per-origin grants are requested at the
moment the user enables it for a site.

---

## 2. Mode A — structural critique

Four outputs, all derived from the page and nothing else:

```js
Critique = {
  assumptions: [{ text, anchor, why }],      // load-bearing, stated plainly
  unsupported: [{ text, anchor }],           // presented as given, never argued
  omissions:   [{ objection, why }],         // the obvious one it never addresses
  hinges:      [{ fact, anchor, effect }],   // change this and the conclusion breaks
  strength: 'weak' | 'moderate' | 'strong'   // of the OBJECTIONS, not the page
}
```

**`assumptions`, `unsupported` and `hinges` must anchor to a passage.** An item
that can't anchor is dropped — a critique of something the page didn't say is
noise, and it's exactly how this product would lose trust.

`omissions` is the one output that can't anchor by definition, since it's about
absence. It is rendered in a visually distinct block labeled as such, and it is the
item most likely to be wrong. The UI says so.

`strength: 'weak'` is a **required output path**, not an edge case. On a
well-argued page the correct result is *"the obvious objections are addressed;
here's the only real one."* This is a tested release criterion — a tool that always
finds something is as useless as one that never does.

---

## 3. Mode B — sourced disagreement

Opt-in per origin. Two steps, and the second is the hard rule:

1. **Find** — search for substantive disagreement with the page's central claim
2. **Quote** — retrieve, extract the disagreeing passage, and link it

**If step 2 fails, the finding is discarded.** No "some researchers dispute this."
No "critics argue." No unattributed opposition of any kind. Either there is a
quotable passage at a URL the user can open, or the product says nothing.

That rule is what separates this from every AI product that invents plausible
critics, and it must not be relaxed for coverage.

```js
Disagreement = {
  claim,          // what the page asserts, anchored
  quote,          // verbatim from the source
  sourceUrl,
  sourceTitle,
  retrievedAt
}
```

`quote` is asserted present in the fetched document before render, the same
verbatim discipline as project 13.

---

## 4. Register

The single most important copy decision, and it belongs in the spec rather than in
someone's head:

**Steelmanning means stating the opposing case as its proponents would state it.**
Not as a skeptic characterizing it. Not with distancing language.

| Never | Instead |
|---|---|
| "This is misleading because…" | "The strongest objection is…" |
| "Critics would say…" | *(quote a critic, or say nothing)* |
| "This ignores the obvious fact that…" | "This doesn't address X, which matters if Y" |
| "Debunked" | *(not a word this product uses)* |

The system prompt states this. The panel copy is reviewed against it as a release
gate. A tool that argues in bad faith with a page is worse than one that agrees
with everything.

---

## 5. Routing

| Mode | Profile | Tier |
|---|---|---|
| A, page under ~4k tokens | `{ sensitivity:'low', quality:'draft', budget:'free' }` | **local** |
| A, longer pages | `{ sensitivity:'low', quality:'final', budget:'metered' }` | cloud |
| B | `{ sensitivity:'low', quality:'final', budget:'metered' }` | cloud + fetch |

Mode A on a typical article fits inside the local model's window and costs nothing.
That's the default experience, and it means the product is useful with no API key.

---

## 6. Panel

Transient. Opens on invocation, closes on dismissal, leaves nothing behind.

```
┌────────────────────────────────────────────┐
│ Objections here are WEAK                   │
│ The obvious ones are addressed. One isn't. │
├────────────────────────────────────────────┤
│ THIS RESTS ON                              │
│ · that pooling reuses connections across   │
│   transactions          →                  │
├────────────────────────────────────────────┤
│ ASSERTED, NOT ARGUED                       │
│ · "measurably slower at scale"      →      │
├────────────────────────────────────────────┤
│ NEVER ADDRESSED  (absence — most likely to │
│ be wrong)                                  │
│ · what happens with more than 200 roles    │
├────────────────────────────────────────────┤
│ CHANGE THIS AND IT BREAKS                  │
│ · if SET ROLE didn't reset per transaction │
│   the whole argument fails          →      │
└────────────────────────────────────────────┘
```

- Strength verdict is **first**, because on most pages it's the answer
- `→` scroll-highlights the anchored passage
- The absence block carries its own reliability warning
- No scores, no percentages, no colored meters

---

## 7. Failure modes

| Condition | Behavior |
|---|---|
| Page makes no argument (docs, reference, listings) | "There's no argument here to push back on." Stop. Do not manufacture one |
| Page is very short | Structural critique needs material; say so rather than over-reading |
| Every item fails to anchor | Report nothing rather than an unanchored critique |
| Mode B finds nothing quotable | "No substantive published disagreement found." **Never soften into vague opposition** |
| Local model unavailable | Mode A escalates to cloud, or explains what it needs |
| No API key, long page | Mode A on the first N sections, clearly labeled as partial |
| Restricted page | Action disabled with the standard message |

---

## 8. Definition of done

- [ ] Loads unpacked with **no permission dialog**
- [ ] Mode A uses only page content — no fetching, verifiable
- [ ] Every assumption / unsupported / hinge item anchors; unanchorable items dropped
- [ ] The absence block is visually distinct and carries its reliability warning
- [ ] `strength: 'weak'` is produced on a well-argued page — tested
- [ ] A page with no argument produces "nothing to push back on", not a manufactured
      critique
- [ ] Mode B quotes verbatim with a link, or reports nothing
- [ ] No output contains a score, rating, percentage, or political label
- [ ] Register audit: no "misleading", no "debunked", no "critics would say"
- [ ] Mode A works with no API key on a typical article
- [ ] Panel is transient and leaves no DOM behind
- [ ] `pnpm verify 37` passes
