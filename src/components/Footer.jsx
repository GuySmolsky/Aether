import React from 'react';

const Footer = () => {
  return (
    <footer className="footer" id="contact">
      <div className="footer-top">
        <div className="footer-info">
          <span>New York City</span>
          <span>info@aether-arch.com</span>
        </div>
        <div className="footer-social">
          <a href="mailto:info@aether-arch.com" className="underline-hover">Email</a>
          <span style={{ color: "var(--white)" }}>Contact Us</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
