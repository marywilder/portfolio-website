import React, { Fragment } from 'react'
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
        <div><h2>I’m Mary<span className="body-font">, a designer who loves bringing digital ideas to life, based in Charlotte, NC.</span></h2>
        <p>
  My background spans <b>design</b>, <b>front-end development</b>, <b>marketing</b>, and recently earned a Master's Degree in <b>UX Design</b>. I love solving messy problems, asking a lot of questions, and getting to the heart of what people actually need. I try to bring curiosity, empathy, and a little bit of fun to all the things I make!
</p>
</div>
        </div>

        </div>

        <div className="about-columns">
        <div className="about-experience">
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

        <h2 className="hobby-heading">Some of my favorite things off the clock:</h2>
        <HobbyCarousel />

    </section>
  )
}
