import React, { useState } from 'react';
import portrait1 from '../assets/portrait_1.png';
import portrait2 from '../assets/portrait_2.png';
import portrait3 from '../assets/portrait_3.png';
import portrait4 from '../assets/portrait_4.png';

const SectionTestimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      name: 'James Carter',
      role: 'Founder, TechStart',
      quote: 'Elementum delivered standard on time timeline as they promised. In fact, the client claims a 50% increase in traffic within days since its launch. They also run and improve ability to use form inputs that the company has missed, which have also proved to be easy to use and reliable.',
      avatar: portrait1,
    },
    {
      name: 'Sarah Jenkins',
      role: 'Director, DesignCo',
      quote: 'The level of creativity and craftsmanship from Elementum is outstanding. They took our vague thoughts and transformed them into a vibrant digital product that has received raving reviews from our partners and users.',
      avatar: portrait2,
    },
    {
      name: 'David Kim',
      role: 'Product Manager, GrowthFlow',
      quote: "Working with the team was an absolute pleasure. Their attention to detail, modern styling, and clean performance have significantly improved our team's workflow and website speed. A++ agency!",
      avatar: portrait3,
    },
    {
      name: 'Elena Rostova',
      role: 'VP of Product, CloudCorp',
      quote: 'Exceptional design thinking! Elementum has a unique ability to capture modern aesthetics and combine them with solid user research. The resulting web application is highly performant and user friendly.',
      avatar: portrait4,
    },
    {
      name: 'Marcus Brody',
      role: 'Lead Developer, CodeSphere',
      quote: 'The code structure provided by their engineering team is robust, clean, and highly reusable. It was extremely easy for our internal developers to inherit the React codebase and build upon it.',
      avatar: portrait1,
    },
    {
      name: 'Chloe Vance',
      role: 'Head of Marketing, Brandify',
      quote: "Elementum's visual style is simply gorgeous. Our conversions increased by 40% after implementing their design recommendations. They are truly the thinkers and doers changing the industry.",
      avatar: portrait2,
    },
  ];

  return (
    <section id="project" className="testimonials-section">
      <div className="container">
        <div className="testimonials-header">
          <span className="section-label">Testimonials</span>
          <h2 className="testimonials-title">
            What our customer{' '}
            <span className="highlight-oval green">says</span>{' '}
            <span className="highlight-underline">About Us</span>
          </h2>
        </div>

        {/* Customer Avatars - Mobile layout (flex row) */}
        <div className="customer-avatars-mobile-row" style={{ display: 'none' }}>
          {testimonials.map((t, idx) => (
            <button
              key={idx}
              className={`customer-avatar ${activeIndex === idx ? 'active' : ''}`}
              onClick={() => setActiveIndex(idx)}
              onMouseEnter={() => setActiveIndex(idx)}
              aria-label={`View review from ${t.name}`}
            >
              <img src={t.avatar} alt={t.name} />
            </button>
          ))}
        </div>

        {/* Testimonials Wrapper for Desktop */}
        <div className="testimonials-content-wrapper">
          {/* Quote Card */}
          <div className="testimonial-card">
            <span className="quote-icon open">“</span>
            <p className="testimonial-quote">
              {testimonials[activeIndex].quote}
            </p>
            <span className="quote-icon close">”</span>

            <div className="testimonial-author-info">
              <div className="testimonial-author-name">{testimonials[activeIndex].name}</div>
              <div className="testimonial-author-role">{testimonials[activeIndex].role}</div>
            </div>
          </div>

          {/* Floating Customer Avatars around the bubble on Desktop */}
          {testimonials.map((t, idx) => {
            const positionClass = `ca-${idx + 1}`;
            return (
              <button
                key={idx}
                className={`customer-avatar ${positionClass} ${activeIndex === idx ? 'active' : ''}`}
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
                aria-label={`View review from ${t.name}`}
              >
                <img src={t.avatar} alt={t.name} />
              </button>
            );
          })}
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

export default SectionTestimonials;
