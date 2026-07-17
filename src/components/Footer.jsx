import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e, sectionId) => {
    e.preventDefault();
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer-subscribe-wrapper" style={{ paddingTop: '0', borderTopLeftRadius: '0', borderTopRightRadius: '0' }}>
      <div className="container">
        <div className="footer-grid">
          {/* Column 1: Company */}
          <div>
            <h3 className="footer-col-title">Company</h3>
            <ul className="footer-links">
              <li className="footer-link-item">
                <a href="#home" className="footer-link" onClick={(e) => handleLinkClick(e, 'home')}>Home</a>
              </li>
              <li className="footer-link-item">
                <a href="#about" className="footer-link" onClick={(e) => handleLinkClick(e, 'about')}>About</a>
              </li>
              <li className="footer-link-item">
                <a href="#services" className="footer-link" onClick={(e) => handleLinkClick(e, 'services')}>Services</a>
              </li>
              <li className="footer-link-item">
                <a href="#project" className="footer-link" onClick={(e) => handleLinkClick(e, 'project')}>Project</a>
              </li>
            </ul>
          </div>

          {/* Column 2: Terms & Policies */}
          <div>
            <h3 className="footer-col-title">Terms & Policies</h3>
            <ul className="footer-links">
              <li className="footer-link-item">
                <a href="#" className="footer-link">Privacy Policy</a>
              </li>
              <li className="footer-link-item">
                <a href="#" className="footer-link">Terms & Conditions</a>
              </li>
              <li className="footer-link-item">
                <a href="#" className="footer-link">License</a>
              </li>
              <li className="footer-link-item">
                <a href="#" className="footer-link">Cookies Policy</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Follow Us */}
          <div>
            <h3 className="footer-col-title">Follow Us</h3>
            <ul className="footer-links">
              <li className="footer-link-item">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="footer-link">Instagram</a>
              </li>
              <li className="footer-link-item">
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="footer-link">LinkedIn</a>
              </li>
              <li className="footer-link-item">
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="footer-link">Youtube</a>
              </li>
              <li className="footer-link-item">
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="footer-link">Twitter</a>
              </li>
            </ul>
          </div>

          {/* Column 4: Offices & Addresses */}
          <div>
            <h3 className="footer-col-title">Offices</h3>
            <address className="footer-address">
              <p><strong>Office:</strong> London UK</p>
              <p>123 Main Street, Suite 500</p>
              <p><strong>Phone:</strong> +01 234 567 890</p>
              <p><strong>Email:</strong> info@elementum.com</p>
            </address>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div>
            © Elementum {currentYear}. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: '20px' }}>
            <a href="#" className="footer-link">Terms of Service</a>
            <a href="#" className="footer-link">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
