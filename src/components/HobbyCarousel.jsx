import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import running from '../assets/running.gif';
import lennyDrawings from '../assets/lennydrawings.gif';
import movies from '../assets/movies.png';
import rollerblading from '../assets/rollerblading.gif';
import nostalgia from '../assets/nostalgia.png';
import fiberArt from '../assets/fiber-art.gif';
import hiking from '../assets/hiking.gif';

const SLIDES = [
  { src: running, text: 'Running!', animated: true },
  { src: lennyDrawings, text: 'Making art that revolves around my cat', animated: true },
  { src: movies, text: 'Going to the movies :)' },
  { src: rollerblading, text: 'Rollerblading <3', animated: true },
  { src: nostalgia, text: 'Chasing my childhood nostalgia' },
  { src: fiberArt, text: 'Rug Tufting! Fiber Art!', animated: true },
  { src: hiking, text: 'Hiking', animated: true },
];

// The picture is a circle centered at (360, 400) in a 720 x 740 box; the caption rides an
// arc just outside the top of it. Every caption uses the same size, picked so the longest one
// ("Making art that revolves around my cat") still fits comfortably on the arc.
const CAPTION_SIZE = 44;

// Every GIF flips frames on the same 3-second beat, so if they all start together they all flip
// together. Each one starts at its own point inside that beat instead: the image isn't given
// its source until its turn, and the turns are spread evenly across the 3 seconds (and ordered
// so neighbors differ the most).
const BEAT_MS = 3000;
const startDelay = (index, copy) =>
  (((index * 3) % SLIDES.length) * (BEAT_MS / SLIDES.length) + copy * 140) % BEAT_MS;

function Slide({ slide, id, index, copy }) {
  const decorative = copy !== 1;
  const [src, setSrc] = useState(slide.animated ? undefined : slide.src);

  useEffect(() => {
    if (!slide.animated) return undefined;
    const timer = setTimeout(() => setSrc(slide.src), startDelay(index, copy));
    return () => clearTimeout(timer);
  }, [slide, index, copy]);

  return (
    <figure className="hobby-slide" aria-hidden={decorative || undefined}>
      <img className="hobby-slide__img" src={src} alt={decorative ? '' : slide.text} draggable="false" />
      <svg className="hobby-slide__text" viewBox="0 0 720 740" aria-hidden="true">
        <defs>
          <path id={id} d="M 38,400 A 322 322 0 0 1 682,400" />
        </defs>
        <text fontSize={CAPTION_SIZE}>
          <textPath href={`#${id}`} startOffset="50%" textAnchor="middle">
            {slide.text}
          </textPath>
        </text>
      </svg>
    </figure>
  );
}

// A looping row you grab and drag. The set is rendered three times and the scroll position is
// kept in the middle copy, so you can keep dragging in either direction forever. Mouse and pen
// drag (with a little momentum when you let go); touch uses the browser's own swipe scrolling,
// and the arrow keys work when the row is focused.
export default function HobbyCarousel() {
  const scroller = useRef(null);
  const firstSet = useRef(null);
  const drag = useRef(null);
  const [dragging, setDragging] = useState(false);

  const setWidth = () => firstSet.current.offsetWidth;

  // keep the scroll position inside the middle copy
  const wrap = () => {
    const el = scroller.current;
    const w = setWidth();
    if (el.scrollLeft < w * 0.5) el.scrollLeft += w;
    else if (el.scrollLeft > w * 1.5) el.scrollLeft -= w;
  };

  useLayoutEffect(() => {
    const el = scroller.current;
    el.scrollLeft = setWidth();
    // images load after the first layout and can change the width, so settle once they're in
    const settle = () => { el.scrollLeft = setWidth(); };
    window.addEventListener('load', settle, { once: true });
    return () => window.removeEventListener('load', settle);
  }, []);

  useEffect(() => () => cancelAnimationFrame(drag.current?.frame), []);

  const onPointerDown = (e) => {
    if (e.pointerType === 'touch' || e.button !== 0) return;
    cancelAnimationFrame(drag.current?.frame);
    drag.current = { x: e.clientX, left: scroller.current.scrollLeft, lastX: e.clientX, lastT: performance.now(), v: 0 };
    scroller.current.setPointerCapture(e.pointerId);
    setDragging(true);
  };

  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d || !dragging) return;
    scroller.current.scrollLeft = d.left - (e.clientX - d.x);
    const now = performance.now();
    d.v = (e.clientX - d.lastX) / Math.max(1, now - d.lastT); // px per ms
    d.lastX = e.clientX;
    d.lastT = now;
  };

  const onPointerUp = () => {
    const d = drag.current;
    if (!d) return;
    setDragging(false);
    let v = performance.now() - d.lastT > 80 ? 0 : d.v; // a held-still release shouldn't fling
    const glide = () => {
      scroller.current.scrollLeft -= v * 16;
      v *= 0.94;
      if (Math.abs(v) > 0.02) d.frame = requestAnimationFrame(glide);
    };
    glide();
  };

  const onKeyDown = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    scroller.current.scrollBy({ left: step * 200, behavior: 'smooth' });
  };

  return (
    <div
      ref={scroller}
      className={`hobby-carousel${dragging ? ' hobby-carousel--dragging' : ''}`}
      role="group"
      aria-roledescription="carousel"
      aria-label="Things I love doing. Drag, swipe, or use the arrow keys to browse."
      tabIndex={0}
      onScroll={wrap}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onKeyDown={onKeyDown}
    >
      <div className="hobby-carousel__track">
        {[0, 1, 2].map((copy) => (
          <div className="hobby-carousel__set" key={copy} ref={copy === 0 ? firstSet : undefined}>
            {SLIDES.map((slide, i) => (
              <Slide key={slide.text} slide={slide} id={`hobby-arc-${copy}-${i}`} index={i} copy={copy} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
