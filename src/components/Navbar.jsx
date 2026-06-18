import React, { useState, useEffect } from 'react';
import './Navbar.css'; 

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        
        <div className="nav-logo">
          <div className="logo-icon"></div>
          <span className="logo-text">
            Local<span className="logo-accent">SM</span>
          </span>
        </div>

        <ul className="nav-links">
          <li><a href="/" className="nav-item">Home</a></li>
         <li><a href="/careers" className="nav-item">Careers</a></li>
          <li><a href="/contact" className="nav-item">Contact</a></li>
        </ul>

        <div className="nav-actions">
          <button 
          className="btn-launch" 
          onClick={() => window.open("https://play.google.com/store/apps/details?id=com.localsm.app", "_blank")}
          >
          <svg className="btn-icon" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm0 14.25a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm1.125-5.303a.75.75 0 11-1.5 0v-3a.75.75 0 011.5 0v3z"/>
          </svg>
          Launch App
          </button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;