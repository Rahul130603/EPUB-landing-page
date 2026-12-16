import React from 'react';
import Reveal from './Reveal';
import {
  AccessibleArt,
  Epub2Art,
  FixedLayoutArt,
  ReflowableArt,
} from './EditionCovers';

const EDITIONS = [
  {
    key: 'ed1',
    title: 'EPUB 3 Reflowable',
    description: 'For novels, essays and long-form reading on any device.',
    specs: 'HTML5 · nav.xhtml · Responsive CSS',
    badge: 'Recommended',
    cover: (
      <div className="ebook cover-reflow">
        <div className="cov-frame">
          <div className="cov-kicker">EPUB 3</div>
          <div className="cov-art"><ReflowableArt /></div>
          <div className="cov-name">Reflowable</div>
          <div className="cov-caption">Text fits any screen</div>
        </div>
      </div>
    ),
  },
  {
    key: 'ed2',
    title: 'EPUB 3 Fixed Layout',
    description: 'For picture books, comics and pages designed to be seen.',
    specs: 'Pre-paginated · Exact viewports · Original pages',
    cover: (
      <div className="ebook cover-fixed">
        <div className="cov-frame">
          <div className="cov-kicker">EPUB 3</div>
          <div className="cov-art">
            <div className="cov-plate"><FixedLayoutArt /></div>
          </div>
          <div className="cov-name">Fixed Layout</div>
          <div className="cov-caption">Pages stay exactly as designed</div>
        </div>
      </div>
    ),
  },
  {
    key: 'ed3',
    title: 'EPUB 3 Accessible',
    description: 'For inclusive editions with landmarks, structure and alt text.',
    specs: 'WCAG 2.1 AA-minded · Landmarks · Alt text',
    cover: (
      <div className="ebook cover-a11y">
        <div className="cov-frame">
          <div className="cov-kicker">EPUB 3</div>
          <div className="cov-art"><AccessibleArt /></div>
          <div className="cov-name">Accessible</div>
          <div className="cov-caption">Read or listen, your way</div>
        </div>
      </div>
    ),
  },
  {
    key: 'ed4',
    title: 'EPUB 2',
    description: 'For older readers and vintage hardware e-readers.',
    specs: 'XHTML 1.1 · OPF 2.0 · toc.ncx',
    cover: (
      <div className="ebook cover-epub2">
        <div className="cov-frame">
          <div className="cov-kicker">Legacy Edition</div>
          <div className="cov-art"><Epub2Art /></div>
          <div className="cov-name">EPUB 2</div>
          <div className="cov-caption">Works on older e-readers</div>
        </div>
      </div>
    ),
  },
];

export default function EditionsSection() {
  return (
    <section className="editions" id="editions" aria-labelledby="lp-editions-title">
      <div className="container">
        <Reveal className="editions-head">
          <div>
            <div className="eyebrow">The four editions</div>
            <h2 className="section-title" id="lp-editions-title">
              One manuscript.<br /><em>Four bindings.</em>
            </h2>
          </div>
          <p className="section-copy">
            Every edition has its own reader, its own devices and its own specification.
            Each is built separately — so the right book reaches the right reader.
          </p>
        </Reveal>

        <div className="editions-grid">
          {EDITIONS.map((edition, index) => (
            <Reveal key={edition.key} className="edition-cell" delay={index * 90}>
              <article className={`edition ${edition.key}`}>
                <div className="edition-book-wrap">
                  {edition.badge ? <div className="ed-badge">{edition.badge}</div> : null}
                  <div className="ebook-scale">{edition.cover}</div>
                </div>
                <h3>{edition.title}</h3>
                <p className="ed-for">{edition.description}</p>
                <div className="ed-specs">{edition.specs}</div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="editions-foot" delay={120}>
          <p>
            Each edition is generated independently, to its own specification. A single
            source manuscript can be bound four different ways.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
