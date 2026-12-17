import React, { useEffect, useMemo, useState } from 'react';
import { intro } from '../utils/intro';
import cloud1 from '../assets/cloud1.svg';
import cloud2 from '../assets/cloud2.svg';
import cloud3 from '../assets/cloud3.svg';
import cloud4 from '../assets/cloud4.svg';
import teardrop1 from '../assets/teardrop1.svg';
import teardrop2 from '../assets/teardrop2.svg';
import lightning1 from '../assets/lightning1.svg';
import lightning2 from '../assets/lightning2.svg';
import rainbow from '../assets/rainbow.svg';

// The opening rainstorm: dark, see-through backdrop; a bank of clouds with rain and lightning;
// the clouds slide off to either side, a rainbow sweeps from the top right to the bottom left and fades, and only
// the rest of the page starts its animations as the rainbow begins, and the name types in as it finishes. Click or press a key to skip.
//
// Timeline (ms after the pictures are ready; the CSS timings below follow the same numbers):
//   0-3000    storm (flashes at ~750, ~1750, ~2700)
//   3000-4300 clouds part, rain stops, backdrop clears
//   3500-5600 rainbow sweeps and fades
//   3600      the rest of the page starts (the text, cards, sun) as the rainbow begins
//   4900      "mary wilder" types in just as the rainbow finishes drawing and its tail rubs out
//   5700      the overlay's last traces fade out
const BARS_MS = 600; // the phone browser's bars start fading back (they take ~0.6s, so they're done as the clouds part)
const RELEASE_MS = 1800;
const TITLE_MS = 3100;
const FINISH_MS = 3900;
const FADE_MS = 450;

// clouds: width and position in vw/vh units (`b` = measured from the bottom instead of the top)
// `rain`: drops falling from under that cloud; `bolts`: lightning bolts hanging from under it
const BACK_LEFT = [
  { src: cloud3, w: 56, l: 8, t: 17, tone: 'deep' },
  { src: cloud3, w: 30, l: 34, t: -3, tone: 'dark' },
  { src: cloud2, w: 30, l: -3, t: 33, tone: 'mid', rain: 2, seed: 3 },
];
const BACK_RIGHT = [
  { src: cloud4, w: 52, l: 46, t: 52, flip: true, tone: 'deep' },
  { src: cloud3, w: 32, l: 45, t: 30, flip: true, tone: 'dark', rain: 2, seed: 5 },
];
// Three tones (light / mid / dark) so the clouds read as separate layers, spread over the whole
// screen. Each cloud's rain and lightning hang from its underside (`from`/`to` = the stretch of the
// cloud's width, in %, the rain falls from).
const FRONT_LEFT = [
  { src: cloud1, w: 34, l: -2, t: 2, tone: 'light', rain: 3, seed: 7, from: 10, to: 50, bolts: [{ which: 'a', src: lightning2, left: 22 }] },
  { src: cloud4, w: 26, l: 24, t: 58, tone: 'light', rain: 2, seed: 4, bolts: [{ which: 'c', src: lightning2, left: 52 }] },
];
const FRONT_RIGHT = [
  { src: cloud4, w: 36, l: 66, t: 0, flip: true, tone: 'light', rain: 3, seed: 9, from: 56, to: 90, bolts: [{ which: 'b', src: lightning1, left: 70 }] },
  { src: cloud1, w: 28, l: 72, t: 52, flip: true, tone: 'mid', rain: 2, seed: 2 },
];

function seeded(seed) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Drops for one cloud: spread across its width in evenly sized slots (taken in a shuffled order and
// each nudged a little), with their start times spread evenly too, so they look scattered, not bunched.
function makeRain(count, seed, from = 16, to = 84) {
  const rand = seeded(seed);
  const order = Array.from({ length: count }, (_, i) => i);
  for (let i = count - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const dur = 1.5 + rand() * 0.4;
  return order.map((slot, i) => ({
    id: i,
    src: (slot + seed) % 3 === 0 ? teardrop2 : teardrop1,
    x: from + ((slot + 0.2 + rand() * 0.6) / count) * (to - from),
    w: 22 + rand() * 14,
    dur: dur + rand() * 0.3,
    delay: -((i + rand() * 0.6) / count) * dur,
    opacity: 0.85 + rand() * 0.15,
  }));
}

function Cloud({ cloud, i, drift }) {
  const drops = useMemo(() => (cloud.rain ? makeRain(cloud.rain, cloud.seed, cloud.from, cloud.to) : []), [cloud]);
  const pos = {
    '--w': cloud.w,
    '--l': cloud.l,
    '--t': cloud.t,
    '--drift-delay': `${-i * 1.3}s`,
    '--drift-dur': `${drift + (i % 3)}s`,
  };
  // the rain and the bolt come first so the cloud's own picture covers where they start:
  // they only show below the cloud's underside
  return (
    <div className={`storm__cloud storm__cloud--${cloud.tone || 'mid'}${cloud.flip ? ' storm__cloud--flip' : ''}`} style={pos}>
      {drops.length > 0 && (
        <div className="storm__rainfall">
          {drops.map(d => (
            <img
              key={d.id}
              className="storm__drop"
              src={d.src}
              alt=""
              draggable="false"
              style={{ left: `${d.x}%`, width: `${d.w}px`, opacity: d.opacity, animationDuration: `${d.dur}s`, animationDelay: `${d.delay}s` }}
            />
          ))}
        </div>
      )}
      {(cloud.bolts || []).map(bolt => (
        <img
          key={bolt.which}
          className={`storm__bolt storm__bolt--${bolt.which}`}
          src={bolt.src}
          alt=""
          draggable="false"
          style={{ left: `${bolt.left}%` }}
        />
      ))}
      <img className="storm__cloud-img" src={cloud.src} alt="" draggable="false" />
      {cloud.tone === 'deep' && (
        <span className="storm__cloud-grain" style={{ '--cloud-shape': `url(${cloud.src})` }} aria-hidden="true" />
      )}
    </div>
  );
}

function preload(sources) {
  const loads = sources.map(src => new Promise(resolve => {
    const img = new Image();
    img.onload = () => (img.decode ? img.decode().catch(() => {}).then(resolve) : resolve());
    img.onerror = resolve;
    img.src = src;
  }));
  // never hold the page hostage to a slow connection
  return Promise.race([Promise.all(loads), new Promise(resolve => setTimeout(resolve, 2500))]);
}

export default function Intro() {
  const [phase, setPhase] = useState(intro.isActive() ? 'loading' : 'gone'); // loading -> storm -> out -> gone

  // stop the page behind from scrolling while the storm plays
  useEffect(() => {
    if (phase === 'gone') return undefined;
    document.documentElement.classList.add('intro-lock');
    return () => document.documentElement.classList.remove('intro-lock');
  }, [phase]);

  // wait for the pictures, then play
  useEffect(() => {
    if (phase !== 'loading') return undefined;
    let cancelled = false;
    preload([cloud1, cloud2, cloud3, cloud4, teardrop1, teardrop2, lightning1, lightning2, rainbow])
      .then(() => { if (!cancelled) setPhase('storm'); });
    return () => { cancelled = true; };
  }, [phase]);

  // schedule the end; the page's animations start in two steps
  useEffect(() => {
    if (phase !== 'storm') return undefined;
    const bars = setTimeout(() => intro.lightenBars(), BARS_MS);
    const release = setTimeout(() => intro.finish(), RELEASE_MS);
    const title = setTimeout(() => intro.releaseTitle(), TITLE_MS);
    const end = setTimeout(() => setPhase('out'), FINISH_MS);
    return () => { clearTimeout(bars); clearTimeout(release); clearTimeout(title); clearTimeout(end); };
  }, [phase]);

  // last fade (a skip lands here too, and releases the page right away)
  useEffect(() => {
    if (phase !== 'out') return undefined;
    intro.releaseTitle();
    const timer = setTimeout(() => setPhase('gone'), FADE_MS);
    return () => clearTimeout(timer);
  }, [phase]);

  // click or any key skips
  useEffect(() => {
    if (phase === 'gone' || phase === 'out') return undefined;
    const skip = () => setPhase('out');
    window.addEventListener('keydown', skip);
    return () => window.removeEventListener('keydown', skip);
  }, [phase]);

  if (phase === 'gone') return null;

  return (
    <div
      className={`storm storm--${phase}`}
      aria-hidden="true"
      onClick={() => phase !== 'out' && setPhase('out')}
    >
      <div className="storm__backdrop" />
      {phase !== 'loading' && (
        <>
          <div className="storm__back storm__back--left">
            {BACK_LEFT.map((c, i) => <Cloud cloud={c} i={i} drift={7} key={`bl${i}`} />)}
          </div>
          <div className="storm__back storm__back--right">
            {BACK_RIGHT.map((c, i) => <Cloud cloud={c} i={i + 1} drift={7} key={`br${i}`} />)}
          </div>

          <div className="storm__front storm__front--left">
            {FRONT_LEFT.map((c, i) => <Cloud cloud={c} i={i} drift={6} key={`l${i}`} />)}
          </div>
          <div className="storm__front storm__front--right">
            {FRONT_RIGHT.map((c, i) => <Cloud cloud={c} i={i + 2} drift={6} key={`r${i}`} />)}
          </div>

          <div className="storm__flash" />

          <img className="storm__rainbow" src={rainbow} alt="" draggable="false" />
        </>
      )}
    </div>
  );
}
