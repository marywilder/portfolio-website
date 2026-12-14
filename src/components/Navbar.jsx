import React, { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import { sunStore } from '../utils/sunStore';
import sunNoFace from '../assets/sun-no-face.gif';
import sunStill from '../assets/sun-no-face-still.png';
import sunFace from '../assets/sun-animated.gif';
import { createPortal } from 'react-dom';
import { NavLink, useLocation } from 'react-router-dom';
import logo from '../assets/mw.svg';
import hamburgerIcon from '../assets/hamburger.svg';
import xIcon from '../assets/x.svg';
import cloudCollapsed from '../assets/cloud-collapsed.svg';
import cloudExpanded from '../assets/cloud-expanded.svg';
import "../App.css";
import linkedinIcon from '../assets/linkedin-icon.svg';
import emailIcon from '../assets/mail.svg';
import copyIcon from '../assets/copy-and-paste.svg';
import { copyText, EMAIL_ADDRESS } from '../utils/copyText';


// Splits a nav label into letters so the mobile menu can type them in one by one.
const Letters = ({ text }) => (
  <>
    {[...text].map((ch, i) => (
      <span key={i} className="nav-letter" style={{ '--i': i }} aria-hidden="true">{ch === ' ' ? '\u00A0' : ch}</span>
    ))}
  </>
);

function Navbar() {
  const { pathname } = useLocation();
  const sun = useSyncExternalStore(sunStore.subscribe, sunStore.getSnapshot);
  const logoRef = useRef(null);
  const sunRef = useRef(null);

  // the faceless sun plays one loop (6.37s), then rests as a still; hovering it plays another loop
  const reduceMotion = useRef(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [sunPlay, setSunPlay] = useState({ on: !reduceMotion.current, n: 0 });
  const sunPlayTimer = useRef(null);
  const playSun = () => {
    if (reduceMotion.current) return;
    clearTimeout(sunPlayTimer.current);
    setSunPlay((p) => ({ on: true, n: p.n + 1 }));
    sunPlayTimer.current = setTimeout(() => setSunPlay((p) => ({ ...p, on: false })), 6400);
  };
  useEffect(() => () => clearTimeout(sunPlayTimer.current), []);
  useEffect(() => { if (sun.phase === 'docked') playSun(); }, [sun.phase]); // eslint-disable-line react-hooks/exhaustive-deps
  const onLogoHover = () => { if (sun.phase === 'docked' && !sunPlay.on) playSun(); };
  // landing on any page other than home: the sun just rests behind the logo
  // on About the sun rests behind the logo (also covers leaving the portfolio before its trip);
  // every other route shows the portfolio page, which runs the trip itself
  useEffect(() => { if (pathname === '/about') sunStore.dock(); }, [pathname]);

  // the sun flies from where it was in the hero to its spot behind the logo (FLIP: start offset, then release)
  useLayoutEffect(() => {
    if (sun.phase !== 'moving' || !sun.from) return;
    const el = sunRef.current;
    const logo = logoRef.current;
    if (!el || !logo) { sunStore.dock(); return; }
    const end = el.getBoundingClientRect();      // docked rect (no transform yet)
    const f = sun.from;
    const dx = (f.left + f.width / 2) - (end.left + end.width / 2);
    const dy = (f.top + f.height / 2) - (end.top + end.height / 2);
    const scale = f.width / end.width;
    el.dataset.fly = 'start';
    el.style.transition = 'none';
    el.style.transform = `translate(-50%, -50%) translate(${dx}px, ${dy}px) scale(${scale})`;
    el.getBoundingClientRect(); // commit the start position
    const raf = requestAnimationFrame(() => {
      el.dataset.fly = 'go';
      el.style.transition = '';
      el.style.transform = '';
    });
    const done = (e) => { if (e.propertyName === 'transform') sunStore.dock(); };
    el.addEventListener('transitionend', done);
    const fallback = setTimeout(() => sunStore.dock(), 4500);
    return () => { cancelAnimationFrame(raf); clearTimeout(fallback); el.removeEventListener('transitionend', done); };
  }, [sun.phase, sun.from]);
  const navRef = useRef();
  const [isOpen, setIsOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactPos, setContactPos] = useState(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const [cloudDismissed, setCloudDismissed] = useState(false);
  const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width: 770px)').matches);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 770px)');
    const onChange = (e) => setIsMobile(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  const copiedTimer = useRef(null);
  const contactLinkRef = useRef(null);
  const contactMenuRef = useRef(null);

  const copyEmail = async (e) => {
    e.preventDefault();
    const ok = await copyText(EMAIL_ADDRESS);
    if (!ok) { window.location.href = `mailto:${EMAIL_ADDRESS}`; return; }
    setEmailCopied(true);
    clearTimeout(copiedTimer.current);
    copiedTimer.current = setTimeout(() => setEmailCopied(false), 1800);
  };

  useEffect(() => () => clearTimeout(copiedTimer.current), []);

  const toggleContact = () => {
    if (contactOpen) { setContactOpen(false); return; }
    const rect = contactLinkRef.current.getBoundingClientRect();
    setContactPos({ top: rect.bottom + 8, right: Math.max(8, window.innerWidth - rect.right) });
    setEmailCopied(false);
    setContactOpen(true);
  };

  useEffect(() => {
    if (!contactOpen) return;
    const close = () => setContactOpen(false);
    const onClick = (e) => {
      if (
        contactMenuRef.current && !contactMenuRef.current.contains(e.target) &&
        contactLinkRef.current && !contactLinkRef.current.contains(e.target)
      ) close();
    };
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    window.addEventListener('scroll', close, true);
    const startWidth = window.innerWidth;
    const onResize = () => { if (window.innerWidth !== startWidth) close(); };
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', close, true);
      window.removeEventListener('resize', onResize);
    };
  }, [contactOpen]);

  const openNavbar = () => {
    navRef.current.classList.add("nav-expanded");
    setIsOpen(true);
  };

  const closeNavbar = () => {
    navRef.current.classList.remove("nav-expanded");
    setIsOpen(false);
    setContactOpen(false);
  };

  // Already on the portfolio page: glide down to "my work" instead of doing nothing.
  const onPortfolioClick = (e) => {
    closeNavbar();
    if (pathname !== '/') return;
    e.preventDefault();
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('work')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  };

  // The logo goes home; if you're already there, it glides back to the top.
  const onLogoClick = (e) => {
    closeNavbar();
    if (pathname !== '/') return;
    e.preventDefault();
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  const contactMenu = (className, style) => (
    <div ref={contactMenuRef} className={className} role="menu" style={style}>
      <a className="contact-dropdown__link" role="menuitem" href="https://www.linkedin.com/in/mary-wilder-ab13b5285/" target="_blank" rel="noopener noreferrer">
        <span className="contact-dropdown__icon contact-dropdown__icon--linkedin" style={{ '--icon': `url(${linkedinIcon})` }} aria-hidden="true" />
        LinkedIn
      </a>
      <a
        className="contact-dropdown__link"
        role="menuitem"
        href={`mailto:${EMAIL_ADDRESS}`}
        onClick={copyEmail}
        aria-label={emailCopied ? 'Email copied' : 'Copy email address'}
      >
        <span className="contact-dropdown__icon contact-dropdown__icon--email" style={{ '--icon': `url(${emailIcon})` }} aria-hidden="true" />
        <span className="contact-dropdown__email">{isMobile ? 'Email' : EMAIL_ADDRESS}</span>
        <span className="contact-dropdown__icon contact-dropdown__icon--email contact-dropdown__icon--copy" style={{ '--icon': `url(${copyIcon})` }} aria-hidden="true" />
        {emailCopied && <span className="copied-toast copied-toast--inline" role="status">copied!</span>}
      </a>
    </div>
  );

  return (
    <div className="nav-component">
      {/* softens the corners of the menu / close icons (blur, then re-sharpen the edge) */}
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
        <filter id="soften-corners" x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation="1.3" />
          <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9.5" />
        </filter>
        {/* same, recolored to a slightly lighter blue (#6ab0ee) for the nav icons */}
        <filter id="soften-corners-light" x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation="1.3" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.416  0 0 0 0 0.690  0 0 0 0 0.933  0 0 0 20 -9.5" />
        </filter>
      </svg>
      {isOpen && <div className="nav-overlay" onClick={closeNavbar} />}

      <NavLink to="/" ref={logoRef} className={`nav-logo${sun.phase === 'docked' ? ' nav-logo--sun' : ''}`} aria-label="Mary Wilder, home" onClick={onLogoClick} onPointerEnter={onLogoHover}>
        {sun.phase !== 'idle' && (
          <span ref={sunRef} className={`nav-sun nav-sun--${sun.phase}`} aria-hidden="true">
            {/* the face sun flies up, then melts into the faceless one as it nears the logo */}
            <img className="nav-sun__face" src={sunFace} alt="" draggable="false" />
            <img key={sunPlay.n} className="nav-sun__plain" src={sunPlay.on ? sunNoFace : sunStill} alt="" draggable="false" />
          </span>
        )}
        <span className="nav-logo__mark" style={{ '--logo': `url(${logo})` }} aria-hidden="true" />
      </NavLink>

      <div className={`nav-cloud${isOpen ? ' nav-cloud--open' : ''}`} aria-hidden="true">
        <img src={cloudCollapsed} className="nav-cloud__collapsed" alt="" draggable="false" />
        <img src={cloudExpanded} className="nav-cloud__expanded" alt="" draggable="false" />
      </div>

      <button
        type="button"
        className={`nav-toggle${isOpen ? ' nav-toggle--open' : ''}`}
        aria-label={isOpen ? 'close navigation' : 'open navigation'}
        aria-expanded={isOpen}
        onClick={isOpen ? closeNavbar : openNavbar}
      >
        <img src={hamburgerIcon} className="nav-toggle__icon nav-toggle__icon--menu" alt="" draggable="false" />
        <img src={xIcon} className="nav-toggle__icon nav-toggle__icon--close" alt="" draggable="false" />
      </button>

      <nav className="mobile-menu" ref={navRef}>
        <div className={`nav-links-mobile nav-bar-desktop${contactOpen ? ' is-contact-open' : ''}`}>
          <NavLink to='/' className="projects-link" aria-label="portfolio" style={{ '--row': 0 }} onClick={onPortfolioClick}><Letters text="portfolio" /></NavLink>
          <NavLink to='/about' className="about-link" aria-label="about me" style={{ '--row': 1 }} onClick={closeNavbar}><Letters text="about me" /></NavLink>
          <div className="contact-item">
            <a
              href="#contact"
              ref={contactLinkRef}
              className={`about-link contact-link${cloudDismissed ? ' contact-link--dismissed' : ''}`}
              role="button"
              aria-label="contact"
              style={{ '--row': 2 }}
              aria-haspopup="menu"
              aria-expanded={contactOpen}
              onClick={(e) => { e.preventDefault(); e.currentTarget.blur(); setCloudDismissed(true); toggleContact(); }}
              onMouseLeave={() => setCloudDismissed(false)}
            >
              <Letters text="contact" />
            </a>
            {contactOpen && isMobile && contactMenu('contact-dropdown contact-dropdown--inline')}
          </div>
        </div>
      </nav>

      {contactOpen && contactPos && !isMobile && createPortal(contactMenu('contact-dropdown', { top: contactPos.top, right: contactPos.right }), document.body)}
    </div>
  )
}

export default Navbar