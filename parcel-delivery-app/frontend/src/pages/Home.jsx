import React from 'react';
import HeroSection from '../components/HeroSection';
import FeaturesSection from '../components/FeaturesSection';
import ValueComparisonSection from '../components/ValueComparisonSection';
import TestimonialsSection from '../components/TestimonialsSection';
import FooterSection from '../components/FooterSection';

const Home = () => {
  return (
    <div className="w-full">
      <HeroSection />
      <FeaturesSection />
      <ValueComparisonSection />
      <TestimonialsSection />
      <FooterSection />
    </div>
  );
};

export default Home;