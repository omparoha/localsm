// src/pages/Contact.jsx
import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <div className="contact-page-container">
      
      <div className="ambient-glow top-left"></div>
      <div className="ambient-glow bottom-right"></div>

      <div className="contact-max-width">
       
        <header className="contact-page-header">
          <span className="contact-sub-badge">Get in Touch</span>
          <h1 className="contact-main-title">Let’s Start a Conversation</h1>
          <p className="contact-header-desc">
            Have a question about localSM or want to partner with us? Drop us a message or reach out via our official channels.
          </p>
        </header>

        {/* Dynamic Multi-Column Layout */}
        <div className="contact-main-grid">
          
          {/* Left Column: Direct Info Cards */}
          <div className="contact-info-sidebar">
            
            <div className="info-glass-card">
              <div className="info-icon-box">✉️</div>
              <div className="info-text-content">
                <label>Email Us</label>
                <a href="mailto:support@localsm.tech">founder@localsm.com</a>
              </div>
            </div>

            <div className="info-glass-card">
              <div className="info-icon-box">📞</div>
              <div className="info-text-content">
                <label>Call Us</label>
                <a href="tel:+15550000000">+1 (555) 000-0000</a>
              </div>
            </div>

            <div className="info-glass-card">
              <div className="info-icon-box">💼</div>
              <div className="info-text-content">
                <label>LinkedIn</label>
                <a href="https://www.linkedin.com/company/local-shopping-market" target="_blank" rel="noreferrer">
                  localSM Corporate &rarr;
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Premium Contact Form */}
          <div className="contact-form-container">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="premium-contact-form">
                <h3 className="form-box-title">Send a Message</h3>
                
                <div className="form-input-group">
                  <label>Full Name</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="John Doe" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>

                <div className="form-input-group">
                  <label>Email Address</label>
                  <input 
                    type="email" 
                    required 
                    placeholder="john@example.com" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>

                <div className="form-input-group">
                  <label>Your Message</label>
                  <textarea 
                    rows="5" 
                    required 
                    placeholder="Tell us how we can help you..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                </div>

                <button type="submit" className="form-submit-btn">
                  Send Message &rarr;
                </button>
              </form>
            ) : (
              <div className="form-success-state">
                <div className="success-icon-circle">✓</div>
                <h3>Message Sent Successfully!</h3>
                <p>Thank you, {formData.name}. Our executive team will reply to your inbox within 24 hours.</p>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;