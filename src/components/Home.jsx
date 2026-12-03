import React from 'react'
import location from '../assets/location.svg';

function Home() {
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
        <div className="name-details">
          <div className="title-span">Visual Design · UX · Web</div>
          <div className="location-container">
            <img src={location} className="location-icon" alt="location pin"/>
            Charlotte, NC
          </div>
        </div>
      </div>
      <div className="home-intro">
        <section className="intro">
          I enjoy the process of turning creative thinking into something tangible, from visual identities and digital experiences to building and shipping working products.
        </section>
      </div>
    </div>
  )
}

export default Home
