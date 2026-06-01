import React, { Suspense } from 'react';
import { Helmet } from 'react-helmet';
import { HeroSection } from '../components/HeroSection';
import { ServicesGrid } from '../components/ServicesGrid';
import { ToursCarousel } from '../components/ToursCarousel';
import { StatsSection } from '../components/StatsSection';
import { TestimonialsSection } from '../components/TestimonialsSection';

const HomePage = () => {
  return (
    <>
      <Helmet>
        <title>Home - AzureRoutes Travel | Luxury Tour Agency</title>
        <meta name="description" content="AzureRoutes Travel - Luxury travel agency connecting Pakistan, India, Gulf & Europe with the beauty of Azerbaijan" />
      </Helmet>

      <Suspense fallback={<div className="h-screen bg-navy animate-pulse" />}>
        <HeroSection />
      </Suspense>

      <Suspense fallback={<div className="py-20 bg-gradient-navy animate-pulse" />}>
        <ServicesGrid />
      </Suspense>

      <Suspense fallback={<div className="py-20 bg-gradient-navy animate-pulse" />}>
        <ToursCarousel />
      </Suspense>

      <Suspense fallback={<div className="py-20 bg-gradient-navy animate-pulse" />}>
        <StatsSection />
      </Suspense>

      <Suspense fallback={<div className="py-20 bg-gradient-navy animate-pulse" />}>
        <TestimonialsSection />
      </Suspense>
    </>
  );
};

export { HomePage };
