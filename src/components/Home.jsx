import React from 'react'
import location from '../assets/location.svg';
import useReveal from '../utils/useReveal';
import sunAnimated from '../assets/sun-animated.gif';
import mastersCloud from '../assets/masterscloud.png';
import sunStill from '../assets/sun-still.png';

function Home() {
  const detailsRef = useReveal();
  const introRef = useReveal();
  return (
    <div className="home">
      <div className="home__text">
      <div className="name">
        {/* inside .name so the sun's sticky travel ends where the intro paragraph begins */}
        <div className="home__art">
          {/* animated sun; visitors who've asked for reduced motion get the still one */}
          <picture>
            <source srcSet={sunStill} media="(prefers-reduced-motion: reduce)" />
            <img className="home__sun" src={sunAnimated} alt="" aria-hidden="true" draggable="false" />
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
            <img className="title-cloud__img" src={mastersCloud} alt="Master's in UX Design" draggable="false" />
          </span>
        </div>
        <div className="name-details reveal" ref={detailsRef}>
          <div className="title-span">
            <strong className="title-span__role">Product Designer</strong>
            <span className="title-span__skills">UX · Visual Design · Creative Web</span>
          </div>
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
