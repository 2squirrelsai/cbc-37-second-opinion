/** Transient — opens on invocation, closes on dismissal, leaves nothing behind.
 *  The strength verdict renders FIRST, because on most pages it's the answer.
 *  No scores, no percentages, no coloured meters anywhere. TECH-SPEC §6. */
const $ = (s) => document.querySelector(s);
const send = (kind, payload) =>
  chrome.runtime.sendMessage({ v: 1, kind, reqId: crypto.randomUUID(), payload });
send('so.critique').then((r) => {
  $('#verdict').textContent = r?.ok ? '' : `Not implemented yet`;
  $('#gist').textContent = r?.ok ? '' : (r?.error ?? '');
});
