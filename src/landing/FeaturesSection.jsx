import React from 'react';
import Icon from './Icon';
import Reveal from './Reveal';

const FEATURES = [
  {
    icon: 'lp-analysis',
    kicker: 'Structure',
    title: 'Read the book, not the bytes',
    body: "Headings, paragraphs, lists, tables, images and multi-column reading order are recovered from editable PDFs and Word styles.",
  },
  {
    icon: 'lp-word',
    kicker: 'Word',
    title: 'Word, taken seriously',
    body: 'Heading hierarchy, numbering, tables, hyperlinks, illustrations and document properties are read straight from the OOXML package.',
  },
  {
    icon: 'lp-editions',
    kicker: 'Editions',
    title: 'Four bindings, one source',
    body: 'Reflowable, Fixed Layout, Accessible and EPUB 2 are each generated to their own specification — never a renamed master file.',
  },
  {
    icon: 'lp-layout',
    kicker: 'Fidelity',
    title: 'Keep the original',
    body: "Fixed Layout preserves pages, typography and breaks. Word pages come from Microsoft Word's own renderer on Windows.",
  },
  {
    icon: 'lp-validation',
    kicker: 'Validation',
    title: 'Proof before publishing',
    body: 'Ten structural checks plus bundled EPUBCheck 5.3.0, with an itemised validation report for every package you generate.',
  },
  {
    icon: 'lp-privacy',
    kicker: 'Privacy',
    title: 'Nothing leaves your desk',
    body: 'Analysis, packaging and validation run locally — no sign-up, no cloud upload, no telemetry. On Windows and Android.',
  },
];

export default function FeaturesSection() {
  return (
    <section className="features" id="pipeline" aria-labelledby="lp-features-title">
      <div className="container">
        <Reveal className="section-head">
          <div>
            <div className="eyebrow">Inside the studio</div>
            <h2 className="section-title" id="lp-features-title">
              A publishing pipeline,<br /><em>not a converter.</em>
            </h2>
          </div>
          <p className="section-copy">
            Most tools turn one file into another. This one reads the book: structure,
            reading order and layout are understood before a single page is written.
          </p>
        </Reveal>

        <div className="features-grid">
          {FEATURES.map((feature, index) => (
            <Reveal key={feature.title} className="feature-cell" delay={index * 70}>
              <article className="feature">
                <div className="feature-top">
                  <div className="feature-icon"><Icon name={feature.icon} /></div>
                  <div className="feature-num">{String(index + 1).padStart(2, '0')}</div>
                </div>
                <div className="feature-kicker">{feature.kicker}</div>
                <h3>{feature.title}</h3>
                <p>{feature.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
