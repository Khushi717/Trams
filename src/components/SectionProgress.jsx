import React from 'react';
import workspaceImg from '../assets/workspace.png';

const SectionProgress = () => {
  return (
    <section id="progress" className="progress-section">
      {/* Background Soft Glow */}
      <div className="blob-glow blob-purple" style={{ top: '15%', left: '5%' }}></div>

      <div className="container">
        <div className="progress-grid">
          {/* Left Column: Visual Frame */}
          <div className="progress-image-wrapper">
            {/* Background Glow */}
            <div className="blob-glow blob-pink" style={{ width: '280px', height: '280px' }}></div>
            
            {/* Geometric overlays */}
            <div className="decor-triangle" style={{ top: '20px', right: '40px' }}></div>
            <div className="decor-triangle pink" style={{ bottom: '30px', left: '20px' }}></div>
            
            <div className="progress-image-container">
              <img src={workspaceImg} alt="Modern collaborative workspace" />
            </div>
          </div>

          {/* Right Column: Text Content */}
          <div className="progress-content">
            <span className="section-label">Our Impact</span>
            <h2 className="progress-title">
              <span className="highlight-underline green">See</span> how we can help you{' '}
              <span className="highlight-underline orange">progress</span>
            </h2>
            <p className="progress-desc">
              We link creative insights with technological excellence to drive growth. We believe in designing products that speak to humans and build strong customer trust. Our iterative process ensures that we deliver the best results.
            </p>
            <a href="#services" className="read-more-btn">
              Learn more
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Decorative Wavy Connector Line to next section */}
      <div style={{ position: 'absolute', bottom: '-40px', left: 0, width: '100%', height: '80px', overflow: 'hidden', zIndex: 3 }}>
        <svg viewBox="0 0 1440 100" width="100%" height="100%" preserveAspectRatio="none" fill="none">
          <path
            d="M 1500,20 C 1100,80 800,-10 400,60 C 200,95 50,40 -50,10"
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

export default SectionProgress;
