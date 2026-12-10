import React, { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom';
import { NavLink, useLocation } from 'react-router-dom';
import logo from '../assets/mw.svg';
import navIcon from '../assets/sun-mobile.svg';
import "../App.css";
import xIcon from '../assets/sun-nav-close.svg';
import linkedinIcon from '../assets/linkedin.png';
import emailIcon from '../assets/copy-and-paste.svg';
import { copyText, EMAIL_ADDRESS } from '../utils/copyText';


function Navbar() {
  const { pathname } = useLocation();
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
        LinkedIn
        <span className="contact-dropdown__icon contact-dropdown__icon--linkedin" style={{ '--icon': `url(${linkedinIcon})` }} aria-hidden="true" />
      </a>
      <a
        className="contact-dropdown__link"
        role="menuitem"
        href={`mailto:${EMAIL_ADDRESS}`}
        onClick={copyEmail}
        aria-label={emailCopied ? 'Email copied' : 'Copy email address'}
      >
        <span className="contact-dropdown__email">{isMobile ? 'Email' : EMAIL_ADDRESS}</span>
        <span className="contact-dropdown__icon contact-dropdown__icon--email" style={{ '--icon': `url(${emailIcon})` }} aria-hidden="true" />
        {emailCopied && <span className="copied-toast copied-toast--inline" role="status">copied!</span>}
      </a>
    </div>
  );

  return (
    <div className="nav-component">
      {isOpen && <div className="nav-overlay" onClick={closeNavbar} />}

      <NavLink to="/" className="nav-logo" aria-label="Mary Wilder, home" onClick={onLogoClick}>
        <span className="nav-logo__mark" style={{ '--logo': `url(${logo})` }} aria-hidden="true" />
      </NavLink>

      <img src={navIcon} alt="open navigation" className="nav-mobile-menu" onClick={openNavbar}/>

      <nav className="mobile-menu" ref={navRef}>
        <div className="x-icon">
          <img src={xIcon} alt="close navigation" className="nav-mobile-menu" onClick={closeNavbar}/>
        </div>

        <div className="nav-links-mobile nav-bar-desktop">
          <NavLink to='/' className="projects-link" onClick={onPortfolioClick}>portfolio</NavLink>
          <NavLink to='/about' className="about-link" onClick={closeNavbar}>about me</NavLink>
          <div className="contact-item">
            <a
              href="#contact"
              ref={contactLinkRef}
              className={`about-link contact-link${cloudDismissed ? ' contact-link--dismissed' : ''}`}
              role="button"
              aria-haspopup="menu"
              aria-expanded={contactOpen}
              onClick={(e) => { e.preventDefault(); e.currentTarget.blur(); setCloudDismissed(true); toggleContact(); }}
              onMouseLeave={() => setCloudDismissed(false)}
            >
              contact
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