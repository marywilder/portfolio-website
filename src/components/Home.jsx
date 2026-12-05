import React from 'react'
import location from '../assets/location.svg';
import useReveal from '../utils/useReveal';

function Home() {
  const detailsRef = useReveal();
  const introRef = useReveal();
  return (
    <div className="home">
      <div className="name">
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
        </div>
        <div className="name-details reveal" ref={detailsRef}>
          <div className="title-span"><strong className="title-span__role">Product Designer</strong> · Visual Design · Builder</div>
          <div className="location-container">
            <img src={location} className="location-icon" alt="location pin"/>
            Charlotte, NC
          </div>
        </div>
      </div>
      <div className="home-intro">
        <section className="intro reveal" ref={introRef}>
          Hi, I’m Mary! I enjoy the process of turning creative thinking into something tangible, from visual identities and digital experiences to building and shipping working products.
          <br/> <br/>
           I finished my Master’s in UX Design at MICA in late 2025, and have been having fun putting everything I've learned into practice. Let’s build something together!
        </section>
      </div>
    </div>
  )
}

export default Home
