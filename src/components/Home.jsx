import React, { useEffect, useLayoutEffect, useRef, useSyncExternalStore } from 'react'
import { sunStore } from '../utils/sunStore';
import { intro } from '../utils/intro';
import location from '../assets/location.svg';
import useReveal from '../utils/useReveal';
import sunAnimated from '../assets/sun-animated.gif';
import mastersCloud from '../assets/masterscloud.png';
import sunStill from '../assets/sun-still.png';

// the face sun waits a moment in the hero, then flies up behind the nav logo
const SUN_LOOP_MS = 800;

function Home() {
  const sun = useSyncExternalStore(sunStore.subscribe, sunStore.getSnapshot);
  const sunRef = useRef(null);
  const timerRef = useRef(null);
  // the sun's GIF and flight wait for the opening storm to clear (then the GIF is re-mounted so it starts from its first frame)
  const introActive = useSyncExternalStore(intro.subscribe, intro.isActive);
  const startTimer = () => {
    if (intro.isActive()) return;
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      const el = sunRef.current;
      if (el) sunStore.startTravel(el.getBoundingClientRect());
      else sunStore.dock();
    }, SUN_LOOP_MS);
  };
  // every visit to this page starts the sun back in the hero (before paint, so it doesn't flash)
  useLayoutEffect(() => { sunStore.reset(); }, []);
  useEffect(() => {
    // reduced motion: no flight, the sun just rests behind the logo
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) sunStore.dock();
    if (introActive) return undefined;
    // a cached GIF can finish loading before React attaches onLoad
    if (sunRef.current?.complete && sunRef.current.naturalWidth) startTimer();
    return () => clearTimeout(timerRef.current);
  }, [introActive]);
  const detailsRef = useReveal();
  const introRef = useReveal();
  return (
    <div className="home">
      <div className="home__text">
      <div className="name">
        {/* inside .name so the sun's sticky travel ends where the intro paragraph begins */}
        <div className={`home__art${sun.phase !== 'idle' ? ' home__art--gone' : ''}`}>
          {/* animated sun; visitors who've asked for reduced motion get the still one */}
          <picture>
            <source srcSet={sunStill} media="(prefers-reduced-motion: reduce)" />
            <img key={introActive ? 'waiting' : 'playing'} ref={sunRef} className="home__sun" src={sunAnimated} alt="" aria-hidden="true" draggable="false" onLoad={startTimer} />
          </picture>
        </div>
        <div className="title">
          {'mary wilder'.split('').map((char, i) => (
            <span
              key={i}
              className="title-letter"
              style={{ animationDelay: `${i * 70}ms` }}
            >
              {char === ' ' ? ' ' : char}
            </span>
          ))}
          <span className="title-cloud">
            <img className="title-cloud__img" src={mastersCloud} alt="" aria-hidden="true" draggable="false" />
          </span>
        </div>
        <div className="name-details reveal" ref={detailsRef}>
          <div className="title-span">
            <strong className="title-span__role">Product Designer</strong>
            <span className="title-span__skills">UX · Visual Design · Creative Web</span>
          </div>
          {/* phones: the "Master's in UX Design" cloud sits under the skills line instead of beside the name */}
          <img className="masters-cloud-mobile" src={mastersCloud} alt="Master's in UX Design" draggable="false" />
          <div className="location-container">
            <img src={location} className="location-icon" alt="location pin"/>
            Charlotte, NC
          </div>
        </div>
      </div>
      <div className="home-intro">
        <section className="intro reveal" ref={introRef}>
          Hi, I'm Mary! I enjoy turning creative thinking into something tangible, whether that's a visual identity, a digital experience, or a working product built from scratch. I believe good design should be thoughtful, solve real problems, and have a little fun along the way.
        </section>
      </div>
      </div>
    </div>
  )
}

export default Home
