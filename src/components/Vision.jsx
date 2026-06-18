import React from 'react'
import './Vision.css'

const Vision = () => {
  return (

    
    <div className='vision'>
      <h3 className='head'>The Mission is Bigger Than Delivery</h3>
      <div className='vision-container'>
      <div className='content'>
        
        <p className='text'>
          At Local-Shopping Market, we aren’t just racing against a quick
          10-minute timer to drop off your daily essentials; we are
          rewriting how our community thrives. While we bring lightning fast
          convenience from local stores to your doorstep, we are also
          opening doors for a sustainable future. Through our unique local
          reselling feature, your pre-loved goods find a second life right
          in your neighborhood. This is more than an app—it is a
          self-sustaining ecosystem built to empower every vendor and neighbor.
        </p>
        </div>
        <div className='images'>
        <img 
          src="https://picsum.photos/400/250?random=1" 
          alt="Local delivery placeholder" 
          className="dummy-img"
        />
        </div>
      
    </div>
    </div>
  )
}

export default Vision
