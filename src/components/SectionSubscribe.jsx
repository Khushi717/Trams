import React, { useState } from 'react';

const SectionSubscribe = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <section id="blog" className="footer-subscribe-wrapper">
      {/* Background Glow */}
      <div className="blob-glow blob-purple" style={{ bottom: '-50px', left: '-50px', width: '300px', height: '300px' }}></div>
      
      {/* Floating Accent Purple Pill */}
      <div className="subscribe-floating-pill"></div>

      <div className="container subscribe-container">
        {/* Wavy Doodle above the Title */}
        <div style={{ width: '120px', margin: '0 auto 16px auto', opacity: 0.8 }}>
          <svg viewBox="0 0 100 30" width="100%" height="30" fill="none" stroke="var(--color-highlight-coral)" strokeWidth="3" strokeLinecap="round">
            <path d="M10,15 Q30,5 50,15 T90,15" />
          </svg>
        </div>

        <h2 className="subscribe-title">
          Subscribe to our newsletter
        </h2>
        <p className="subscribe-desc">
          In order to stay updated and receive more representation.
        </p>

        {subscribed ? (
          <div style={{
            padding: '16px 24px',
            backgroundColor: 'var(--color-highlight-green)',
            color: 'var(--color-text-dark)',
            borderRadius: 'var(--border-radius-full)',
            fontWeight: '600',
            display: 'inline-block',
            animation: 'reveal-up 0.5s ease'
          }}>
            🎉 Thank you for subscribing! Stay tuned for updates.
          </div>
        ) : (
          <form className="subscribe-form" onSubmit={handleSubmit}>
            <input
              type="email"
              className="subscribe-input"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              aria-label="Email Address for newsletter"
            />
            <button type="submit" className="subscribe-btn">
              Subscribe Now
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default SectionSubscribe;
