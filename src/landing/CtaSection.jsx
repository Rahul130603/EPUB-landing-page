import React from 'react';
import Icon from './Icon';
import Reveal from './Reveal';
import { scrollToSection } from './scrollToSection';

export default function CtaSection({ onOpenApp }) {
  return (
    <section className="cta" aria-labelledby="lp-cta-title">
      <Icon name="lp-leafbranch" className="cta-flourish left" />
      <Icon name="lp-leafbranch" className="cta-flourish right" />
      <div className="cta-watermark" aria-hidden="true">EPUB</div>

      <Reveal className="container cta-inner">
        <div className="eyebrow center">The next page</div>
        <h2 id="lp-cta-title">
          Give your manuscript<br />the <em>edition</em> it deserves.
        </h2>
        <p>
          Open the studio and turn your first PDF or Word document into a validated EPUB.
          No sign-up. No upload. No surprises.
        </p>
        <div className="actions">
          <button type="button" className="btn btn-primary btn-lg" onClick={onOpenApp}>
            Open the Studio
            <Icon name="lp-arrow" />
          </button>
          <a
            className="btn btn-outline btn-lg"
            href="#editions"
            onClick={(event) => {
              event.preventDefault();
              scrollToSection('editions');
            }}
          >
            Explore the four editions
          </a>
        </div>
        <div className="cta-note">Windows · Android 8.0+ · Runs offline</div>
      </Reveal>
    </section>
  );
}
