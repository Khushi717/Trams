import React from 'react';
import portrait1 from '../assets/portrait_1.png';
import portrait2 from '../assets/portrait_2.png';
import portrait3 from '../assets/portrait_3.png';
import portrait4 from '../assets/portrait_4.png';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      {/* Decorative Blob Glows */}
      <div className="blob-glow blob-pink" style={{ top: '10%', left: '15%' }}></div>
      <div className="blob-glow blob-purple" style={{ bottom: '15%', right: '10%' }}></div>

      {/* Decorative Squiggle on Left Side */}
      <div style={{ position: 'absolute', left: '20px', top: '35%', width: '60px', opacity: 0.35, pointerEvents: 'none' }}>
        <svg viewBox="0 0 100 300" width="100%" height="300" fill="none" stroke="var(--color-highlight-coral)" strokeWidth="3" strokeLinecap="round">
          <path d="M50,10 C10,70 90,70 50,130 C10,190 90,190 50,250 C30,280 20,290 10,295" />
        </svg>
      </div>

      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            The{' '}
            <span className="highlight-underline">
              thinkers
            </span>{' '}
            and doers were{' '}
            <span className="highlight-oval pink">
              changing
            </span>{' '}
            the{' '}
            <span className="highlight-oval green">
              status
            </span>{' '}
            Quo with
          </h1>
          <p className="hero-subtitle">
            We are a creative agency that helps businesses grow and succeed. We believe that program design only begins when we value human response.
          </p>
        </div>

        {/* Floating Avatars Grid */}
        <div className="hero-avatars-container">
          <div className="floating-avatar avatar-float fa-1">
            <img src={portrait1} alt="Team member" />
          </div>
          <div className="floating-avatar avatar-float fa-2 delayed">
            <img src={portrait2} alt="Team member" />
          </div>
          <div className="floating-avatar avatar-float fa-3">
            <img src={portrait3} alt="Team member" />
          </div>
          <div className="floating-avatar avatar-float fa-4 delayed">
            <img src={portrait4} alt="Team member" />
          </div>
          <div className="floating-avatar avatar-float fa-5">
            <img src={portrait1} alt="Team member" style={{ transform: 'scaleX(-1)' }} />
          </div>
          <div className="floating-avatar avatar-float fa-6 delayed">
            <img src={portrait2} alt="Team member" style={{ filter: 'hue-rotate(30deg)' }} />
          </div>
          <div className="floating-avatar avatar-float fa-7">
            <img src={portrait3} alt="Team member" style={{ filter: 'brightness(0.95)' }} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
