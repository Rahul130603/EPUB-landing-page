import React from 'react';
import Icon from './Icon';
import HeroBookScene from './HeroBookScene';
import { scrollToSection } from './scrollToSection';

export default function HeroSection({ onOpenApp }) {
  return (
    <section className="hero" aria-labelledby="lp-hero-title">
      <div className="hero-inner">
        <div className="hero-copy">
          <div className="eyebrow">The publishing workbench</div>
          <h1 id="lp-hero-title">
            From manuscript<br />
            to <em>shelf-ready</em><br />
            EPUB<span className="gold-dot">.</span>
          </h1>
          <p className="lede">
            Turn PDFs and Word documents into properly structured, standards-compliant
            EPUBs — in four editions — with every page read, rebuilt and validated on
            your own machine.
          </p>
          <div className="actions">
            <button type="button" className="btn btn-primary btn-lg" onClick={onOpenApp}>
              Open the Studio
              <Icon name="lp-arrow" />
            </button>
            <a
              className="text-link"
              href="#editions"
              onClick={(event) => {
                event.preventDefault();
                scrollToSection('editions');
              }}
            >
              Explore the four editions
              <Icon name="lp-arrow-down" />
            </a>
          </div>
          <div className="trust">
            <span><Icon name="lp-check" /> No sign-up</span>
            <span><Icon name="lp-check" /> Fully offline</span>
            <span><Icon name="lp-check" /> EPUBCheck 5.3.0 bundled</span>
          </div>
        </div>

        <div className="hero-art-shell">
          <HeroBookScene />
        </div>
      </div>
    </section>
  );
}
