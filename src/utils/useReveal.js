import { useEffect, useRef } from 'react';
import { intro } from './intro';

// Fades and slides an element in the first time it scrolls into view (or on load, if it
// already is). Pair with the `.reveal` class; this sets `data-revealed` (not a class, so
// React re-renders can't wipe it). Elements that come into view together are staggered.
let queued = 0;
let resetTimer;
function nextDelay() {
  const delay = Math.min(queued, 5) * 120;
  queued += 1;
  clearTimeout(resetTimer);
  resetTimer = setTimeout(() => { queued = 0; }, 200);
  return delay;
}

export default function useReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    // nothing fades in until the opening storm has cleared
    let stop = () => {};
    const off = intro.whenDone(() => { stop = observe(el); });
    return () => { off(); stop(); };
  }, []);

  return ref;
}

function observe(el) {
  const show = () => el.setAttribute('data-revealed', '');
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    show();
    return () => {};
  }

  let timer;
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    timer = setTimeout(show, nextDelay());
  }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
  observer.observe(el);

  return () => { observer.disconnect(); clearTimeout(timer); };
}
