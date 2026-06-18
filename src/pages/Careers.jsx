import React from 'react';
import './Careers.css'; 

const Careers = () => {
  const REDIRECT_URL = "https://www.localsm.tech/";

  const handleRedirect = () => {
    window.open(REDIRECT_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="careers-container">
      
      <section className="careers-hero">
        <div className="hero-glow-effect"></div>
        <div className="hero-content">
          <span className="hero-badge">Inside localSM</span>
          <h1 className="hero-title">
            Building the Next Era of E-Commerce. Together.
          </h1>
          <p className="hero-subtitle">
            We don{"'"}t just move products—we shape how communities shop, interact, and grow online. Discover what makes us tick and find your place in our story.
          </p>
          <button onClick={handleRedirect} className="cta-button-large">
            Search Open Roles &rarr;
          </button>
        </div>
      </section>

      <main className="main-content-wrapper">
        <article className="blog-article-card">
          
          <div className="article-header">
            <h2 className="article-main-heading">
              Why We Show Up: The Passion Behind localSM
            </h2>
            <p className="article-meta">
              Published by the <span className="highlight-text">localSM Culture & Talent Team</span> &middot; 4 min read
            </p>
          </div>

          <div className="article-body">
            <p className="intro-paragraph">
              At <span className="highlight-text bold">localSM</span>, we started with a simple belief: e-commerce should be agile, deeply connected, and built for scale without losing its core human touch. 
            </p>
            
            <p>
              The digital retail landscape moves incredibly fast. What worked yesterday won{"'"}t cut it tomorrow. That{"'"}s why we{"'"}ve deliberately structured our team to bypass rigid corporate bureaucracy. We thrive on experimentation, data-backed decisions, and absolute ownership over our code, designs, and growth strategies.
            </p>

            <h3 className="section-subheading">Our Three Non-Negotiable Core Pillars</h3>
            <p>
              Whether you are optimizing dynamic backend architectures, designing beautiful storefront flows, or engineering modern algorithms, every team member at localSM aligns with three values:
            </p>

            {/* Pillar Grid Cards */}
            <div className="pillars-grid">
              <div className="pillar-card">
                <span className="pillar-icon">⚡</span>
                <h4 className="pillar-title">Bias for Action</h4>
                <p className="pillar-desc">We value shipping high-quality code and taking smart risks over endless deliberation.</p>
              </div>
              <div className="pillar-card">
                <span className="pillar-icon">🎯</span>
                <h4 className="pillar-title">Customer First</h4>
                <p className="pillar-desc">Every feature we write, line of text we publish, or asset we build solves a real e-commerce problem.</p>
              </div>
              <div className="pillar-card">
                <span className="pillar-icon">🌱</span>
                <h4 className="pillar-title">Continuous Growth</h4>
                <p className="pillar-desc">We invest heavily in our people. You will be given space to master new stacks and scale your skills.</p>
              </div>
            </div>

            <h3 className="section-subheading">What It{"'"}s Really Like on the Inside</h3>
            <p>
              We are a remote-first workspace that respects your focus hours. We don{"'"}t monitor tracking metrics or demand performative green status bubbles on Slack. We look at output, quality, and how we collaborate to bring value to our e-commerce platform. 
            </p>
            <p>
              You{"'"}ll join engineering standups that focus directly on architecture and clean system design, marketing syncs that push the envelope of creative growth, and product sprints where everyone{"'"}s voice counts.
            </p>

            <blockquote className="article-quote">
              "Working here means you have a direct hand in impacting millions of digital touchpoints. There is no waiting on the sidelines—if you build it well, it goes live."
            </blockquote>

            <h3 className="section-subheading">Ready to Write the Next Chapter?</h3>
            <p>
              We are consistently expanding our engineering, product, operations, and creative teams. If you{"'"}re looking for a culture that challenges you to be a sharper builder and thinker every day, we would love to have you.
            </p>
          </div>

          {/* Bottom Action Footer Box */}
          <div className="inline-cta-banner">
            <h4 className="banner-title">Find Your Perfect Role</h4>
            <p className="banner-subtitle">
              Click below to view our official live tracking board, explore requirements, and submit your portfolio directly to our teams.
            </p>
            <button onClick={handleRedirect} className="cta-button-small">
              Search Roles
            </button>
          </div>

        </article>
      </main>

      {/* Minimalist Footer */}
      <footer className="careers-footer">
        &copy; {new Date().getFullYear()} localSM. All rights reserved. | Portals linked securely to{' '}
        <a href={REDIRECT_URL} target="_blank" rel="noreferrer" className="footer-link">
          localsm.tech
        </a>
      </footer>
    </div>
  );
};

export default Careers;