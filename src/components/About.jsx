import React, { Fragment, useEffect } from 'react'
import { useLocation } from 'react-router-dom';
import profilePic from '../assets/mary-wilder-profile-pic.jpg';
import blueFlower from '../assets/blue flower.svg';
import pinkFlower from '../assets/pink flower.svg';
import yellowFlower from '../assets/yellow flower.svg';
import { HELLO, IM_MARY } from './badgeLetters';
import HobbyCarousel from './HobbyCarousel';
import belkLogo from '../assets/belk-logo.svg';
import extravaganzaLogo from '../assets/extravaganza-logo.svg';
import brooksLogo from '../assets/brooks-logo.svg';
import paperSkyscraperLogo from '../assets/paper-skyscraper-logo.svg';
import micaLogo from '../assets/mica.svg';
import codecademyLogo from '../assets/codecademy.svg';
import ohioLogo from '../assets/ohio_university.svg';
import pencilIcon from '../assets/pencil.png';
import locationIcon from '../assets/location.svg';
import resume from '../assets/Mary-Wilder-Product-Designer-Resume-Website.pdf';

const JOBS = [
  { logo: belkLogo, width: 5, role: 'Contract Graphic/UX Designer', company: 'Belk', dates: 'Sept 2026 – Nov 2026 (3-Month Contract)' },
  { logo: extravaganzaLogo, width: 5.5, role: 'Contract Web Designer', company: 'Extravaganza Events & Props', dates: 'July 2026 – August 2026 (2-Month Contract)' },
  { logo: brooksLogo, width: 4, role: 'Digital Designer', company: 'Brooks Safety Solutions', dates: 'May 2025 – May 2026' },
  { logo: paperSkyscraperLogo, width: 6.5, role: 'E-commerce and Marketing Manager', company: 'Paper Skyscraper', dates: 'Sep 2023 – Nov 2024' },
  { logo: pencilIcon, width: 5.4, role: 'Graphic Designer + Illustrator', company: 'Freelance', dates: '2020 – 2023' },
]

const SCHOOLS = [
  { logo: micaLogo, width: 5.5, role: "Master of Professional Studies in UX Design", company: 'Maryland Institute College of Art', dates: '2024 – 2025' },
  { logo: ohioLogo, width: 5.5, role: "Bachelor's in Communication Studies", company: 'Ohio University', dates: '2015 – 2019' },
  { logo: codecademyLogo, width: 6.5, heading: 'Certifications', role: 'Front-End Engineering Career Path Certificate', company: 'Codecademy', dates: '2023' },
]

// The intro sentence, split into words so they can arrive one after another; [word] = a highlighted word
const INTRO = [
  'I', 'believe', 'that', 'making', 'digital', 'experiences', ['useful', 'blue'], 'goes', 'hand-in-hand', 'with', 'making', 'them', ['enjoyable', 'pink'], '.',
];

// One word of the badge's lettering ("Hello!" / "I'm Mary"): every letter is its own path so they can pop in one by one
function Lettering({ data, className, start }) {
  return (
    <svg className={`about-badge__lettering ${className}`} viewBox={`0 0 ${data.w} ${data.h}`} aria-hidden="true">
      {data.paths.map((d, i) => (
        <path key={i} d={d} fill="#2D1F16" className="about-badge__letter" style={{ '--d': `${start + i * 75}ms` }} />
      ))}
    </svg>
  );
}

export default function About() {
  const { state } = useLocation();

  // arriving from the "My Experience" link on the portfolio page: jump to that section. The
  // app scrolls to the top on every page change, so this waits a beat to run after it.
  useEffect(() => {
    if (state?.scrollTo !== 'experience') return undefined;
    const timer = setTimeout(() => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      document.getElementById('experience')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }, 120);
    return () => clearTimeout(timer);
  }, [state]);

  return (
    <section className="about-page">
       {/*  <h1 className="title title-span">
         <span className="a-about">a</span>
         <span className="b-about">b</span>
         <span className="o-about">o</span>
         <span className="u-about">u</span>
         <span className="t-about">t</span>
         <span className="space-about">  </span>
         <span className="m-about">m</span>
         <span className="e-about">e</span>
         </h1>
         */}
         <div className="about-hero">
          <div className="about-badge" role="img" aria-label="Mary's headshot, framed by flowers and the words: Hello! I'm Mary">
            <span className="about-badge__pic" style={{ '--photo': `url(${profilePic})` }} />
            <Lettering data={HELLO} className="about-badge__hello" start={350} />
            <img className="about-badge__flower about-badge__flower--blue" src={blueFlower} alt="" draggable="false" style={{ '--d': '900ms' }} />
            <img className="about-badge__flower about-badge__flower--pink" src={pinkFlower} alt="" draggable="false" style={{ '--d': '1100ms' }} />
            <img className="about-badge__flower about-badge__flower--yellow" src={yellowFlower} alt="" draggable="false" style={{ '--d': '1300ms' }} />
            <Lettering data={IM_MARY} className="about-badge__mary" start={1450} />
          </div>
          <p className="about-hero__text">
            {INTRO.map((w, i) => {
              const [word, tone] = Array.isArray(w) ? w : [w, null];
              const cls = `about-hero__word${tone ? ` about-hero__word--${tone}` : ''}`;
              return (
                <Fragment key={i}>
                  {i > 0 && word !== '.' && ' '}
                  <span className={cls} style={{ '--d': `${2300 + i * 55}ms` }}>{word}</span>
                </Fragment>
              );
            })}
          </p>
        </div>

        <h2 className="hobby-heading">Some of my favorite things off the clock:</h2>
        <HobbyCarousel />

        <div className="about-bio">
          <p>
            I'm a <strong>Product Designer</strong> with a background in <span className="bio-blue">graphic design</span>, <span className="bio-blue">illustration</span>, and <span className="bio-blue">front-end development</span>, and I earned my <span className="bio-pink">Master's in UX Design from MICA in 2025</span><span className="bio-blue">.</span>
          </p>
          <p>
            One theme has continued to run through my career:<br />
            <em className="bio-green">staying curious and a love for learning new things.</em>
          </p>
          <p className="bio-location">
            <img src={locationIcon} className="bio-location__pin" alt="" aria-hidden="true" draggable="false" />
            <span>Currently based in Charlotte, NC.</span>
          </p>
          <p>Thanks for stopping by!</p>
        </div>

        <div className="about-columns">
        <div className="about-experience" id="experience">
          <h2 className="experience-heading">Experience</h2>
          <ul className="experience-list">
            {JOBS.map((job) => (
              <li className="experience-item" key={job.company + job.dates}>
                <img className="experience-logo" style={{ '--logo-w': job.width }} src={job.logo} alt={job.company ? `${job.company} logo` : ''} />
                <div className="experience-role">
                  <h3>{job.role}</h3>
                  {job.company && <p>{job.company}</p>}
                </div>
                <span className="experience-dates">{job.dates}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="about-side">
          <div className="about-experience">
            <h2 className="experience-heading">Education</h2>
            <ul className="experience-list">
              {SCHOOLS.map((job) => (
                <Fragment key={job.company + job.dates}>
                {job.heading && <li className="experience-subheading" aria-hidden="false">{job.heading}</li>}
                <li className="experience-item">
                  <img className="experience-logo" style={{ '--logo-w': job.width }} src={job.logo} alt={job.company ? `${job.company} logo` : ''} />
                  <div className="experience-role">
                    <h3>{job.role}</h3>
                    <p>{job.company}</p>
                  </div>
                  <span className="experience-dates">{job.dates}</span>
                </li>
                </Fragment>
              ))}
            </ul>
          </div>

          <div className="resume-row">
            <a
              href={resume}
              target="_blank"
              rel="noopener noreferrer"
              className="resume-link"
            >
              View my full resume <span>➜ </span>
            </a>
          </div>
        </div>
        </div>


    </section>
  )
}
