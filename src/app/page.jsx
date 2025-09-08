'use client';

import HeroSection from '@/components/home/Hero';
import ProblemSection from '@/components/home/ProblemSection';
import SolutionSection from '@/components/home/SolutionSection';
import FeatureHighlights from '@/components/home/FeatureHighlights';
import PricingPlans from '@/components/home/PricingPlans';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import Banner from '@/components/home/Banner';

// Homepage component
const Homepage = () => {
  return (
    <div className='flex-1 space-y-4'>
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <FeatureHighlights />
      <PricingPlans />
      <TestimonialsSection />
      <Banner />
      {/* Additional sections will be added here */}
    </div>
  );
};

export default Homepage;
