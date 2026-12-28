import React from 'react';
import HeroSection from '@/components/HeroSection';
import SacredPledgePreview from '@/components/SacredPledgePreview';
import StakedEconomySection from '@/components/StakedEconomySection';
import RavisJourneySection from '@/components/RavisJourneySection';
import TestimonialsSection from '@/components/TestimonialsSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SacredPledgePreview />
      <StakedEconomySection />
      <RavisJourneySection />
      <TestimonialsSection />
    </>
  );
}
