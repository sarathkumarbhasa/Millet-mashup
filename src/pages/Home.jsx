import React from 'react';
import HeroSection from '../sections/HeroSection';
import FeatureStrip from '../sections/FeatureStrip';
import CategoryGrid from '../sections/CategoryGrid';
import BestSellers from '../sections/BestSellers';
import WhyMillets from '../sections/WhyMillets';
import HealthGoals from '../sections/HealthGoals';
import CombosSection from '../sections/CombosSection';
import FlashDeals from '../sections/FlashDeals';
import Testimonials from '../sections/Testimonials';
import OurStory from '../sections/OurStory';
import NewsletterCTA from '../sections/NewsletterCTA';

export default function Home() {
  return (
    <main className="overflow-hidden">
      <HeroSection />
      <FeatureStrip />
      <CategoryGrid />
      <BestSellers />
      <WhyMillets />
      <HealthGoals />
      <CombosSection />
      <FlashDeals />
      <Testimonials />
      <OurStory />
      <NewsletterCTA />
    </main>
  );
}
