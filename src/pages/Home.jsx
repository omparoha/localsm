// src/pages/Home.jsx
import React from 'react';
import Tagline from '../components/Tagline';
import Vision from '../components/Vision';
import Features from '../components/Features';
import Pricing from '../components/Pricing';
import Resell from '../components/Resell';

const Home = () => {
  return (
    <>
      <Tagline />
      <Vision />
      <Features />
      <Pricing />
      <Resell />
    </>
  );
};

export default Home;