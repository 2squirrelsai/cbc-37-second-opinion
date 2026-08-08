/**
 * Second Opinion — service worker entry.
 * Static top-level listeners only. No globals. No timers.
 *
 * THE DEFINING RISK IS FABRICATION. A model asked for "the case against this page"
 * will produce one: fluent, plausible, attributed to nobody, and believed.
 * Mode A operates ONLY on the page and anchors every item. Mode B quotes verbatim
 * with a link or reports nothing. There is NO mode that describes a source it
 * cannot link.
 *
 * "The objections here are weak" is a REQUIRED output, not a fallback. A tool that
 * always finds something wrong is as useless as one that never does.
 */
import { onAction, onInstalled, handlers } from './critique.js';
chrome.runtime.onInstalled.addListener(onInstalled);
chrome.action.onClicked.addListener(onAction);
chrome.runtime.onMessage.addListener(handlers);
