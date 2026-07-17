import React from 'react';

const SectionOffer = () => {
  const offers = [
    {
      category: 'Office of multiple human services',
      title: 'Collaborative & partnership',
    },
    {
      category: 'The range+ US is a best digital environment',
      title: 'We talk about our weight',
    },
    {
      category: 'Della la curent research studio, digital',
      title: 'Piloting digital confidence',
      hasBadge: true,
    },
  ];

  return (
    <section id="services" className="offer-section">
      <div className="container">
        <div className="tomorrow-grid">
          {/* Left Column: Heading */}
          <div className="offer-header">
            <span className="section-label">Our Expertise</span>
            <h2 className="offer-title">
              What we{' '}
              <span className="highlight-oval green">can</span>{' '}
              <span className="highlight-underline orange">offer</span> you!
            </h2>
          </div>

          {/* Right Column: Interactive List */}
          <div className="offer-list">
            {offers.map((offer, index) => (
              <div key={index} className="offer-item">
                <div className="offer-category">{offer.category}</div>
                <div className="offer-name">{offer.title}</div>
                
                {/* Arrow Icon */}
                <div className="offer-arrow">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </div>

                {/* Spinning circular sticker badge for the last service */}
                {offer.hasBadge && (
                  <div className="badge-sticker-container">
                    <div className="badge-sticker">
                      <svg className="badge-text-svg" viewBox="0 0 100 100">
                        <defs>
                          <path
                            id="badgePath"
                            d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                          />
                        </defs>
                        <text>
                          <textPath href="#badgePath" startOffset="0%">
                            DIGITAL CONFIDENCE • PILOTING DIGITAL •
                          </textPath>
                        </text>
                      </svg>
                      <div className="badge-sticker-inner">
                        🚀
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative Wavy Connector Line to next section */}
      <div style={{ position: 'absolute', bottom: '-40px', left: 0, width: '100%', height: '80px', overflow: 'hidden', zIndex: 3 }}>
        <svg viewBox="0 0 1440 100" width="100%" height="100%" preserveAspectRatio="none" fill="none">
          <path
            d="M -50,10 C 250,90 550,-10 950,60 C 1150,95 1300,40 1500,20"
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

export default SectionOffer;
