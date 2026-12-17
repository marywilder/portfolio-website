
import {Route, Routes, useLocation } from 'react-router-dom'

import './App.css'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import { copyText, EMAIL_ADDRESS } from './utils/copyText'
import About from './components/About'
import Navbar from './components/Navbar'
import Portfolio from './components/Portfolio'
import Intro from './components/Intro'
import { intro } from './utils/intro'
import cloud1 from './assets/cloud1.svg';
import cloud2 from './assets/cloud2.svg';
import cloud3 from './assets/cloud3.svg';
import cloud4 from './assets/cloud4.svg';

function App() {
  const [footerCopied, setFooterCopied] = useState(false);
  const footerTimer = useRef(null);
  const { pathname } = useLocation();
  const [footerEnd, setFooterEnd] = useState(false);
  const introActive = useSyncExternalStore(intro.subscribe, intro.isActive);
  const introRun = useSyncExternalStore(intro.subscribe, intro.getRun);
  const titleHeld = useSyncExternalStore(intro.subscribe, intro.isTitleHeld);
  const barsDark = useSyncExternalStore(intro.subscribe, intro.isBarsDark);

  // On the portfolio page a cropped strip of grass is always pinned to the bottom of the
  // screen (behind the projects); at the very end of the page it grows to the full footer.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24;
      setFooterEnd(atBottom);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    const resizeObserver = new ResizeObserver(schedule);
    resizeObserver.observe(document.body);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      resizeObserver.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [pathname]);
  useEffect(() => () => clearTimeout(footerTimer.current), []);

  // Arriving on any page starts at its top (the router doesn't reset the scroll position itself).
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  const copyFooterEmail = async (e) => {
    e.preventDefault();
    const ok = await copyText(EMAIL_ADDRESS);
    if (!ok) { window.location.href = `mailto:${EMAIL_ADDRESS}`; return; }
    setFooterCopied(true);
    clearTimeout(footerTimer.current);
    footerTimer.current = setTimeout(() => setFooterCopied(false), 1800);
  };

  
  const footerLinks = (
    <div className="footer-row">
      <a className="linkedincontainer" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/in/mary-wilder-ab13b5285/"><div className="linkedin"></div> </a>
      <a
        className="emailcontainer"
        href={`mailto:${EMAIL_ADDRESS}`}
        onClick={copyFooterEmail}
        aria-label={footerCopied ? 'Email copied' : 'Copy email address'}
      >
        <div className="email"></div>
        {footerCopied && <span className="copied-toast copied-toast--above" role="status">copied!</span>}
      </a>
      <span className="footer-text" aria-label="let's connect!">
        {[...`let's connect!`].map((ch, i) => (
          <span key={i} className="footer-letter" style={{ '--i': i }} aria-hidden="true">{ch === ' ' ? '\u00A0' : ch}</span>
        ))}
      </span>
    </div>
  );

  // Portfolio page: the grass is a fixed layer behind the projects, while the links and text
  // live in a separate fixed layer in front of them so they're never covered by a card.
  // while the opening storm plays, <html>'s own background goes dark too (iOS colors its top bar from it)
  useEffect(() => {
    document.documentElement.classList.toggle('tint-storm', barsDark);
    return () => document.documentElement.classList.remove('tint-storm');
  }, [barsDark]);

  const footerContent = (
    <>
      <div className="footer-grass" aria-hidden="true"></div>
      <div className="footer-front" role="contentinfo">{footerLinks}</div>
    </>
  );

  return (
  <div className={`app app--pinned-footer${footerEnd ? ' app--footer-end' : ''}${introActive ? ' app--intro' : ''}${titleHeld ? ' app--hold-title' : ''}`}>
    <Intro key={introRun} />
    <Navbar />
   <div className="pink-gradient"></div>
      <div className="blue-gradient"></div>
      <div className="green-gradient"></div>
      <div className="orange-gradient"></div>
      <div className="yellow-gradient"></div>
      <div className="blue-gradient-2"></div>
    
<div className="cloud-layer" aria-hidden="true">
<img src={cloud1} className="cloud1" alt="" aria-hidden="true" draggable="false"/>
<img src={cloud2} className="cloud2" alt="" aria-hidden="true" draggable="false"/>
<img src={cloud3} className="cloud3" alt="" aria-hidden="true" draggable="false"/>
<img src={cloud4} className="cloud4" alt="" aria-hidden="true" draggable="false"/>
</div>



<Routes key={introRun}>
    <Route path="/portfolio-website/" element={<Portfolio />} />
    <Route path='about' element={<About />} />
    <Route path='projects' element={<Portfolio/>} />
    <Route path='illustration' element={<Portfolio />} />
    <Route path='productdesign' element={<Portfolio />}/>
    <Route path='webdev' element={<Portfolio/>}/>
    <Route path="/" element={<Portfolio />} />

</Routes>

  {footerContent}

  {/* a solid strip on the very bottom edge of the screen, straight under <body>: iOS Safari colors its
      the bottom bar from it (see .bar-tint in App.css) */}
  {createPortal(
    <>
      <div className={`bar-tint${barsDark ? ' tint--storm' : ''}`} aria-hidden="true"></div>
    </>,
    document.body
  )}

  </div>
  )
}

export default App
