import React from 'react';
import Icon from './Icon';
import Reveal from './Reveal';

export default function PrivacySection() {
  return (
    <section className="privacy" id="privacy" aria-labelledby="lp-privacy-title">
      <Reveal className="privacy-inner">
        <Icon name="lp-fleuron" className="flourish" />
        <div className="eyebrow center">A quiet promise</div>
        <h2 id="lp-privacy-title">Your book never<br /><em>leaves your desk.</em></h2>
        <p>
          No sign-up. No cloud upload. No telemetry. From the first page analysis to the
          final EPUBCheck run, everything happens on your own machine — on a Windows PC
          or on your phone.
        </p>
        <div className="privacy-points">
          <span><Icon name="lp-check" /> Desktop · 127.0.0.1</span>
          <i className="dia" aria-hidden="true" />
          <span><Icon name="lp-check" /> Android · no internet permission</span>
          <i className="dia" aria-hidden="true" />
          <span><Icon name="lp-check" /> Open · MIT licensed</span>
        </div>
      </Reveal>
    </section>
  );
}
