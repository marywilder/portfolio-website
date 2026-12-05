
import {Route, Routes, useLocation } from 'react-router-dom'

import './App.css'
import { useEffect, useRef, useState } from 'react'
import { copyText, EMAIL_ADDRESS } from './utils/copyText'
import About from './components/About'
import Navbar from './components/Navbar'
import Portfolio from './components/Portfolio'
import cloud1 from './assets/cloud1.svg';
import cloud2 from './assets/cloud2.svg';
import cloud3 from './assets/cloud3.svg';
import cloud4 from './assets/cloud4.svg';
import sun from './assets/sun.svg';

function App() {
  const [footerCopied, setFooterCopied] = useState(false);
  const footerTimer = useRef(null);
  const { pathname } = useLocation();
  const onPortfolio = pathname !== '/about';
  const [footerEnd, setFooterEnd] = useState(false);

  // On the portfolio page a cropped strip of grass is always pinned to the bottom of the
  // screen (behind the projects); at the very end of the page it grows to the full footer.
  useEffect(() => {
    if (!onPortfolio) return undefined;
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
  }, [onPortfolio]);
  useEffect(() => () => clearTimeout(footerTimer.current), []);

  const copyFooterEmail = async (e) => {
    e.preventDefault();
    const ok = await copyText(EMAIL_ADDRESS);
    if (!ok) { window.location.href = `mailto:${EMAIL_ADDRESS}`; return; }
    setFooterCopied(true);
    clearTimeout(footerTimer.current);
    footerTimer.current = setTimeout(() => setFooterCopied(false), 1800);
  };

  
  const footerLinks = (
    <>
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
      let's work together!
    </>
  );

  // Portfolio page: the grass is a fixed layer behind the projects, while the links and text
  // live in a separate fixed layer in front of them so they're never covered by a card.
  const footerContent = onPortfolio ? (
    <>
      <div className="footer-grass" aria-hidden="true"></div>
      <div className="footer-front" role="contentinfo">{footerLinks}</div>
    </>
  ) : (
    <footer>{footerLinks}</footer>
  );

  return (
  <div className={`app${onPortfolio ? ' app--pinned-footer' : ''}${onPortfolio && footerEnd ? ' app--footer-end' : ''}`}>
    <Navbar />
   <div className="pink-gradient"></div>
      <div className="blue-gradient"></div>
      <div className="green-gradient"></div>
      <div className="orange-gradient"></div>
      <div className="yellow-gradient"></div>
      <div className="blue-gradient-2"></div>
    
<img src={sun} className="sun-desktop" alt="" aria-hidden="true" />
<img src={cloud1} className="cloud1" alt="" aria-hidden="true" draggable="false"/>
<img src={cloud2} className="cloud2" alt="" aria-hidden="true" draggable="false"/>
<img src={cloud3} className="cloud3" alt="" aria-hidden="true" draggable="false"/>
<img src={cloud4} className="cloud4" alt="" aria-hidden="true" draggable="false"/>



<Routes>
    <Route path="/portfolio-website/" element={<Portfolio />} />
    <Route path='about' element={<About />} />
    <Route path='projects' element={<Portfolio/>} />
    <Route path='illustration' element={<Portfolio />} />
    <Route path='productdesign' element={<Portfolio />}/>
    <Route path='webdev' element={<Portfolio/>}/>
    <Route path="/" element={<Portfolio />} />

</Routes>

  {footerContent}

  </div>
  )
}

export default App
