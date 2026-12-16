import React from 'react';
import LandingDefs from '../landing/LandingDefs';
import LandingNav from '../landing/LandingNav';
import HeroSection from '../landing/HeroSection';
import StatsStrip from '../landing/StatsStrip';
import FeaturesSection from '../landing/FeaturesSection';
import EditionsSection from '../landing/EditionsSection';
import WorkflowSection from '../landing/WorkflowSection';
import PrivacySection from '../landing/PrivacySection';
import FaqSection from '../landing/FaqSection';
import CtaSection from '../landing/CtaSection';
import LandingFooter from '../landing/LandingFooter';
import '../styles/landing.css';

export default function Landing({ onOpenApp, onStartConversion }) {
  return (
    <div className="landing">
      <LandingDefs />
      <LandingNav onOpenApp={onOpenApp} />
      <main>
        <HeroSection onOpenApp={onOpenApp} />
        <StatsStrip />
        <FeaturesSection />
        <EditionsSection />
        <WorkflowSection />
        <PrivacySection />
        <FaqSection />
        <CtaSection onOpenApp={onOpenApp} />
      </main>
      <LandingFooter onOpenApp={onOpenApp} onStartConversion={onStartConversion} />
      <div className="grain" aria-hidden="true" />
    </div>
  );
}
