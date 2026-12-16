import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import LandingDefs from '../landing/LandingDefs';
import LandingNav from '../landing/LandingNav';
import HeroSection from '../landing/HeroSection';
import '../styles/landing.css';

const StatsStrip = lazy(() => import('../landing/StatsStrip'));
const FeaturesSection = lazy(() => import('../landing/FeaturesSection'));
const EditionsSection = lazy(() => import('../landing/EditionsSection'));
const WorkflowSection = lazy(() => import('../landing/WorkflowSection'));
const PrivacySection = lazy(() => import('../landing/PrivacySection'));
const FaqSection = lazy(() => import('../landing/FaqSection'));
const CtaSection = lazy(() => import('../landing/CtaSection'));
const LandingFooter = lazy(() => import('../landing/LandingFooter'));

function LazySection({ anchorId, minHeight = 360, children }) {
  const hostRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(() => {
    if (typeof IntersectionObserver === 'undefined') return true;
    if (typeof window !== 'undefined' && anchorId && window.location.hash === `#${anchorId}`) {
      return true;
    }
    return false;
  });

  useEffect(() => {
    if (shouldLoad) return undefined;
    const node = hostRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '500px 0px' },
    );

    observer.observe(node);

    const onHash = () => {
      if (anchorId && window.location.hash === `#${anchorId}`) {
        setShouldLoad(true);
      }
    };
    window.addEventListener('hashchange', onHash);

    return () => {
      observer.disconnect();
      window.removeEventListener('hashchange', onHash);
    };
  }, [shouldLoad, anchorId]);

  if (!shouldLoad) {
    return (
      <div
        ref={hostRef}
        id={anchorId}
        style={{ minHeight }}
        aria-hidden="true"
      />
    );
  }

  return (
    <Suspense fallback={<div id={anchorId} style={{ minHeight }} aria-hidden="true" />}>
      {children}
    </Suspense>
  );
}

export default function Landing({ onOpenApp, onStartConversion, standalone = false }) {
  return (
    <div className="landing">
      <LandingDefs />
      <LandingNav onOpenApp={onOpenApp} />
      <main>
        <HeroSection onOpenApp={onOpenApp} />
        <Suspense fallback={<div style={{ minHeight: 150 }} aria-hidden="true" />}>
          <StatsStrip />
        </Suspense>
        <LazySection anchorId="pipeline" minHeight={640}>
          <FeaturesSection />
        </LazySection>
        <LazySection anchorId="editions" minHeight={720}>
          <EditionsSection />
        </LazySection>
        <LazySection anchorId="workflow" minHeight={760}>
          <WorkflowSection />
        </LazySection>
        <LazySection anchorId="privacy" minHeight={420}>
          <PrivacySection />
        </LazySection>
        <LazySection anchorId="faq" minHeight={560}>
          <FaqSection />
        </LazySection>
        <LazySection minHeight={420}>
          <CtaSection onOpenApp={onOpenApp} standalone={standalone} />
        </LazySection>
      </main>
      <LazySection minHeight={280}>
        <LandingFooter
          onOpenApp={onOpenApp}
          onStartConversion={onStartConversion}
          standalone={standalone}
        />
      </LazySection>
      <div className="grain" aria-hidden="true" />
    </div>
  );
}
