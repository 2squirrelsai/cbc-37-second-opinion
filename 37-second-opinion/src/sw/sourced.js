/** MODE B — sourced disagreement. Opt-in per origin. TECH-SPEC §3.
 *
 *  THE HARD RULE: find, then QUOTE. If the quote step fails, the finding is
 *  DISCARDED. No "some researchers dispute this". No "critics argue". No
 *  unattributed opposition of any kind. Either there is a quotable passage at a URL
 *  the user can open, or the product says nothing.
 *
 *  That rule is what separates this from every AI product that invents plausible
 *  critics. It must not be relaxed for coverage.
 *
 *  The quote is asserted present in the fetched document before render — the same
 *  verbatim discipline as project 13. */
export async function findDisagreement(claim, origins) {
  throw new Error('not implemented — TECH-SPEC §3');
}
export function assertQuoted(quote, sourceText) {
  if (!sourceText.includes(quote))
    throw new Error('quote not present in source — discard the finding');
}
