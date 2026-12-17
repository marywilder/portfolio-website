// The opening rainstorm. It plays every time the home page loads or is refreshed, and when the
// "mw" logo is clicked (`replay()`). Landing on another page plays it only the first time in a
// browser session. It skips itself for people who've asked for reduced motion. Everything else
// on the page that animates waits for `finish()` so it all starts after the storm clears.
const KEY = 'mw-intro-seen';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function onHome() {
  const route = window.location.hash.replace(/^#/, '');
  return route === '' || route === '/';
}

function shouldPlay() {
  try {
    if (reducedMotion()) return false;
    if (onHome()) return true;
    return !window.sessionStorage.getItem(KEY);
  } catch {
    return true;
  }
}

let active = typeof window !== 'undefined' && shouldPlay();
let titleHeld = active; // the name's typing starts a little after the rest of the page
let barsDark = active; // the phone browser's top/bottom bars go dark with the storm, then fade back before it parts
let run = 0; // bumped on every replay so the page can start over
const listeners = new Set();

export const intro = {
  isActive: () => active,
  getRun: () => run,
  isTitleHeld: () => titleHeld,
  isBarsDark: () => barsDark,
  subscribe(cb) {
    listeners.add(cb);
    return () => listeners.delete(cb);
  },
  // lets the browser bars start fading back to the page colors (just before the clouds part)
  lightenBars() {
    if (!barsDark) return;
    barsDark = false;
    listeners.forEach(cb => cb());
  },
  // starts everything on the page except the name (see releaseTitle)
  finish() {
    if (!active) return;
    active = false;
    barsDark = false;
    try { window.sessionStorage.setItem(KEY, '1'); } catch { /* private mode: just replay next time */ }
    listeners.forEach(cb => cb());
  },
  // starts the name's typing (and everything else, if that hasn't started yet)
  releaseTitle() {
    intro.finish();
    if (!titleHeld) return;
    titleHeld = false;
    listeners.forEach(cb => cb());
  },
  // play it again from the start (the logo); returns false when it won't play (reduced motion)
  replay() {
    if (reducedMotion()) return false;
    active = true;
    titleHeld = true;
    barsDark = true;
    run += 1;
    listeners.forEach(cb => cb());
    return true;
  },
  // run something once the intro is over (right away if it already is); returns a cleanup
  whenDone(cb) {
    if (!active) { cb(); return () => {}; }
    const off = intro.subscribe(() => { off(); cb(); });
    return off;
  },
};
