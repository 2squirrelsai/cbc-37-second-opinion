/** MODE A — structural critique. Page content only, NO FETCHING. TECH-SPEC §2.
 *
 *  assumptions · unsupported · hinges  → MUST anchor to a passage. Unanchorable
 *    items are DROPPED, not shown with a caveat: a critique of something the page
 *    didn't say is how this product loses trust.
 *  omissions → the only output that can't anchor (it's about absence). Rendered in
 *    a distinct block WITH its own reliability warning, because it's the item most
 *    likely to be wrong.
 *  strength → of the OBJECTIONS, not the page. 'weak' is a required, tested path.
 *
 *  A page that makes no argument returns "nothing to push back on". Never
 *  manufacture a critique. */
export const STRENGTHS = ['weak', 'moderate', 'strong'];
export function onInstalled({ reason }) {
  if (reason === 'install') chrome.storage.local.set({ sourcedOrigins: [] });
}
export async function onAction(tab) {
  await chrome.sidePanel.open({ tabId: tab.id });
}
export async function critique(capture) { throw new Error('not implemented — TECH-SPEC §2'); }
export const handlers = (msg, sender, sendResponse) => {
  if (msg?.v !== 1) return;
  const run = async () => {
    switch (msg.kind) {
      case 'so.critique': throw new Error('not implemented — TECH-SPEC §2');
      case 'so.sourced':  throw new Error('not implemented — TECH-SPEC §3');
      case 'so.reveal':   throw new Error('not implemented — TECH-SPEC §6');
      default: return null;
    }
  };
  run().then((r) => sendResponse({ ok: true, result: r }),
             (e) => sendResponse({ ok: false, error: String(e?.message ?? e) }));
  return true;
};
