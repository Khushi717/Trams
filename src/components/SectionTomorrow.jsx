import React from 'react';
import meetingImg from '../assets/meeting.png';

const SectionTomorrow = () => {
  return (
    <section id="about" className="tomorrow-section">
      {/* Background Soft Glow */}
      <div className="blob-glow blob-pink" style={{ top: '20%', right: '10%' }}></div>

      <div className="container">
        <div className="tomorrow-grid">
          {/* Left Column: Text Content */}
          <div className="tomorrow-content">
            <span className="section-label">Our Philosophy</span>
            <h2 className="tomorrow-title">
              <span className="highlight-underline orange">Tomorrow</span> should be better than{' '}
              <span className="highlight-oval green">today</span>
            </h2>
            <p className="tomorrow-desc">
              We are a creative agency that helps businesses grow and succeed. We believe that program design only begins when we value human response. We think deeply about user interactions to build designs that make an impact.
            </p>
            <a href="#services" className="read-more-btn">
              Read more
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
          </div>

          {/* Right Column: Visual Frame */}
          <div className="tomorrow-image-wrapper">
            {/* Background Glow */}
            <div className="blob-glow blob-purple" style={{ width: '300px', height: '300px' }}></div>
            
            {/* Floating Triangle badge */}
            <div className="decor-triangle" style={{ top: '10px', left: '10px' }}></div>
            <div className="decor-triangle pink" style={{ bottom: '20px', right: '30px' }}></div>
            
            <div className="circle-image-container">
              <img src={meetingImg} alt="Collaborative business meeting" />
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Wavy Connector Line to next section */}
      <div style={{ position: 'absolute', bottom: '-40px', left: 0, width: '100%', height: '80px', overflow: 'hidden', zIndex: 3 }}>
        <svg viewBox="0 0 1440 100" width="100%" height="100%" preserveAspectRatio="none" fill="none">
          <path
            d="M -50,10 C 300,90 600,-20 1000,70 C 1200,110 1350,60 1500,20"
            stroke="var(--color-highlight-coral)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="10 5"
          />
        </svg>
      </div>
    </section>
  );
};

export default SectionTomorrow;
