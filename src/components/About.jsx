import React, { Fragment, useEffect } from 'react'
import { useLocation } from 'react-router-dom';
import hello from '../assets/profile_pic.png';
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
         <br></br>

        <div className="about-intro">
        <h2>
</h2>
<div className="about-profile">
        <img src={hello} className="profile-pic1"alt="headshot of Mary cropped in a circle, with the word 'hello!' and illustrated flowers bordering the top of the image."/>
        <div>
          <h2>Hi, I’m Mary!</h2>
          <p>
            <span className="about-location">
              <img src={locationIcon} className="about-location-pin" alt="" aria-hidden="true" draggable="false" />
              <b>Currently based in Charlotte, NC.</b>
            </span><br />
          </p>
          <p>
            At the heart of it, I want to make digital experiences feel a little <b>more human</b>, <b>useful</b>, and <b>enjoyable.</b> 
          </p>
          <p>
            I'm a <b>Product Designer</b> with a background in <b>graphic design, illustration,</b> and <b>front-end development,</b> and I earned my <b>Master's in UX Design</b> from MICA in 2025. One theme has continued to run through my career:<br/> <strong className="about-highlight">staying curious and a love for learning new things!</strong>
          </p>
          <p>
            Thanks for stopping by. Let's connect!
          </p>
          
</div>
        </div>

        </div>

        <h2 className="hobby-heading">Some of my favorite things off the clock:</h2>
        <HobbyCarousel />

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
