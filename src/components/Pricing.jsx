import React, { useState } from 'react'
import './Pricing.css'

const Pricing = () => {
  // State to manage whether we show 'store' or 'resell' plans
  const [billingType, setBillingType] = useState('store');

  // Seller Section Plans
  const storePlans = [
    {
      title: "Basic Store",
      price: "₹19",
      period: "month",
      desc: "Perfect for local home bakers, hobbyists, or small structural shops starting out.",
      features: ["Up to 50 active listings", "Standard 15-min delivery routing", "Weekly payout cycles", "Basic shop performance analytics"]
    },
    {
      title: "Pro Store",
      price: "₹49",
      period: "month",
      desc: "Engineered for established neighborhood supermarkets and daily busy retail outlets.",
      features: ["Unlimited product listings", "Priority instant courier routing", "Daily direct payout settlement", "Advanced conversion analytics", "In-app banner spotlight (2x/month)"],
      popular: true
    },
    {
      title: "Premium Enterprise",
      price: "99",
      period: "month",
      desc: "For local multi-outlet chains or wholesale regional distribution networks.",
      features: ["Multi-location sync dashboards", "Dedicated account dispatcher", "Zero commission tiers on local bulk delivery", "Custom API invoice integration", "24/7 dedicated support representative"]
    }
  ];

  
  const resellPlans = [
    {
      title: "Basic Resell",
      price: "Free",
      period: "always",
      desc: "For neighbors looking to clear out an old closet or sell individual garage items.",
      features: ["Up to 3 active listings at once", "Standard peer-to-peer chat safety", "Buyer-pickup or local drop options", "Standard listing lifetime (30 days)"]
    },
    {
      title: "Pro Reseller",
      price: "₹29",
      period: "month",
      desc: "For thrifters or vintage collectors turning old goods into a steady side hustle.",
      features: ["Up to 40 active listings", "Automated Local-SM delivery pickup", "Badged 'Verified Reseller' profile", "Auto-renew listings every 14 days", "Featured location tag on local feed"],
      popular: true
    },
    {
      title: "Premium Trader",
      price: "₹59",
      period: "month",
      desc: "For high-volume refurbished electronics or local commercial second-hand dealers.",
      features: ["Unlimited active listings", "Instant-buy pricing engine integration", "Bulk upload inventory parser", "Top-tier sorting visibility over basic users", "SMS notification blasts to local watchers"]
    }
  ];

  
  const currentPlans = billingType === 'store' ? storePlans : resellPlans;

  
  const handleRedirect = () => {
    window.location.href = "https://localsm.app/billing";
  };

  return (
    <section className="pricing-section">
      <div className="pricing-header">
        <span className="pricing-badge">Simple Pricing</span>
        <h2 className="pricing-title">Monetize your space. Scale your trade.</h2>
        
        {/* Toggle Switch */}
        <div className="toggle-container">
          <button 
            className={`toggle-btn ${billingType === 'store' ? 'active' : ''}`}
            onClick={() => setBillingType('store')}
          >
            Fresh Commercial Stores
          </button>
          <button 
            className={`toggle-btn ${billingType === 'resell' ? 'active' : ''}`}
            onClick={() => setBillingType('resell')}
          >
            Pre-Loved Reselling
          </button>
        </div>
      </div>

      
      <div className="pricing-grid">
        {currentPlans.map((plan, index) => (
          <div key={index} className={`pricing-card ${plan.popular ? 'popular' : ''}`}>
            {plan.popular && <span className="card-badge">Most Selected</span>}
            
            <div className="card-header">
              <h3 className="plan-name">{plan.title}</h3>
              <p className="plan-desc">{plan.desc}</p>
              <div className="price-container">
                <span className="price-amt">{plan.price}</span>
                <span className="price-period">/{plan.period}</span>
              </div>
            </div>

            <ul className="plan-features-list">
              {plan.features.map((feat, idx) => (
                <li key={idx} className="feature-item">
                  <svg className="check-icon" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  {feat}
                </li>
              ))}
            </ul>

            
            <button 
              className={`pricing-action-btn ${plan.popular ? 'btn-filled' : 'btn-outline'}`}
              onClick={handleRedirect}
            >
              Get Started with {plan.title.split(' ')[0]}
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Pricing