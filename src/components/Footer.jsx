import React from 'react';
import './Footer.css'; 

const Footer = () => {
  return (
    <footer className="localsm-footer">
      <div className="footer-container">
        
        
        <div className="footer-brand-column">
          <div className="footer-logo">
            Local<span className="orange-text">SM</span>
          </div>
          <p className="footer-tagline">
            We Deliver "Phone and Pizza" in Packed Parcel.
          </p>
        </div>

        
        <div className="footer-links-wrapper">
          
          <div className="footer-links-column">
            <h4>Company</h4>
            <a href="/about">About Us</a>
            <a href="/careers">Careers</a>
            <a href="/contact">Contact</a>
          </div>

          <div className="footer-links-column">
            <h4>Marketplace</h4>
            <a href="https://localsm.app/">Buy Goods</a>
            <a href="https://localsm.app/resell">Resell</a>
            
          </div>

          <div className="footer-links-column">
            <h4>Legal</h4>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Service</a>
            <a href="/cookies">Cookie Policy</a>
          </div>

        </div>
      </div>

      
      <div className="footer-bottom-bar">
        <div className="footer-bottom-container">
          <p>&copy; {new Date().getFullYear()} LocalSM. All rights reserved.</p>
          <div className="footer-socials">
            <a href="https://twitter.com" aria-label="Twitter"></a>
            <a href="https://instagram.com" aria-label="Instagram"></a>
            <a href="https://linkedin.com" aria-label="LinkedIn"></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;