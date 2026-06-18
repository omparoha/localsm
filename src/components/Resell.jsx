import React from 'react';
import './Resell.css';

const Resell = () => {
  return (
    <div className="resell-container">
      <div className="resell-card">
        
       
        <div className="resell-info">
          <span className="resell-tag">Local-Shopping Market</span>
          <h2>
            Clear the Clutter. <br />
            <span className="resell-gradient-text">Resell Your Goods Instantly.</span>
          </h2>
          <p className="resell-description">
            Have unused inventory, extra stock, or gently loved items lying around? Don't let them go to waste. Sell them directly to active buyers in your local community and transform extra goods into quick cash.
          </p>
          
          <ul className="resell-features">
            <li>
              <span className="resell-checkmark">✓</span> 
              <span><strong>List in 60 Seconds:</strong> Snap a quick picture, name your price, and publish directly to local neighbors.</span>
            </li>
            <li>
              <span className="resell-checkmark">✓</span> 
              <span><strong>Trusted Neighborhood Network:</strong> Connect securely with verified shoppers right around your area.</span>
            </li>
            <li>
              <span className="resell-checkmark">✓</span> 
              <span><strong>Keep 100% Earnings:</strong> No hidden marketplace cuts or middleman listing fees on your resold products.</span>
            </li>
          </ul>
        </div>

        
        <div className="resell-action-block">
          <p className="action-text">Join thousands of local sellers today.</p>
          <button 
          className="resell-cta-btn" 
          onClick={() => window.location.href = 'https://localsm.app/resell'}
          >
          Start Selling Your Goods
          </button>
          
        </div>

      </div>
    </div>
  );
};

export default Resell;