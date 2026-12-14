// Tiny shared store for the intro sun: it plays in the hero, then flies up behind the nav logo.
// phase: 'idle' (in the hero) -> 'moving' (flying to the logo) -> 'docked' (parked behind the logo)
let state = { phase: 'idle', from: null };
const listeners = new Set();
const emit = () => listeners.forEach((l) => l());

export const sunStore = {
  subscribe(l) { listeners.add(l); return () => listeners.delete(l); },
  getSnapshot: () => state,
  /** put the sun back in the hero, so arriving on the portfolio page replays the trip */
  reset() {
    if (state.phase === 'idle') return;
    state = { phase: 'idle', from: null };
    emit();
  },
  /** start the trip from the hero; `from` is the sun's current on-screen rect */
  startTravel(from) {
    if (state.phase !== 'idle') return;
    state = { phase: 'moving', from };
    emit();
  },
  dock() {
    if (state.phase === 'docked') return;
    state = { phase: 'docked', from: null };
    emit();
  },
};
