import React from 'react'
import './Features.css'

const Features = () => {
  const featuresList = [
    {
      id: 1,
      title: "Simple Showcasing",
      description: "A clean, high-visibility digital storefront designed to put local products front and center, maximizing neighborhood reach."
    },
    {
      id: 2,
      title: "Effortless Product Listing",
      description: "Add inventory in seconds. A stripped-back, intuitive seller dashboard that makes digital onboarding seamless for local shops."
    },
    {
      id: 3,
      title: "Independent Delivery & Returns",
      description: "Take full control of logistics. Flexible infrastructure allowing custom courier routing or hassle-free local return handoffs."
    },
    {
      id: 4,
      title: "Absolute Transparency",
      description: "No hidden platform fees or surprise margins. Transparent payout splits and data tracking to build real community trust."
    }
  ];

  return (
    <section className="features-section">
      <div className="features-header">
        <span className="features-badge">The Toolkit</span>
        <h2 className="features-title">Next-gen features, zero complexity.</h2>
      </div>

      <div className="features-grid">
        {featuresList.map((feature) => (
          <div key={feature.id} className="feature-card">
            <div className="card-accent-line"></div>
            <h3 className="card-title">{feature.title}</h3>
            <p className="card-description">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Features