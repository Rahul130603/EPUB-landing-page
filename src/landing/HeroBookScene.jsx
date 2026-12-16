import React from 'react';
import Icon from './Icon';

export default function HeroBookScene() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="hero-art-stage">
      <div className="halo" />
      <Icon name="lp-leafbranch" className="hero-branch" />
      <Icon name="lp-sparkle" className="spark s1" />
      <Icon name="lp-sparkle" className="spark s2" />
      <Icon name="lp-sparkle" className="spark s3" />

      <div className="pdf-sheet">
        <div className="sheet-tag">PDF · Source</div>
        <div className="sheet-title">The Quiet<br />Orchard</div>
        <div className="sheet-lines"><i /><i /><i /><i /><i /><i /></div>
        <div className="sheet-foot">142 pages · manuscript</div>
      </div>

      <div className="book-scene">
        <div className="book-shadow" />
        <div className="book">
          <div className="book-pages" />
          <div className="book-cover">
            <picture>
              <source srcSet="/images/the-quiet-orchard-cover.webp" type="image/webp" />
              <img
                className="hero-book-cover"
                src="/images/the-quiet-orchard-cover.png"
                alt=""
                width={1024}
                height={1536}
                decoding="async"
                fetchPriority="high"
                draggable="false"
              />
            </picture>
          </div>
        </div>
      </div>

      <svg className="convert-arc" viewBox="0 0 100 52" fill="none">
        <path
          d="M4 42C28 46 56 36 86 14"
          stroke="#b5873f"
          strokeWidth="1.4"
          strokeDasharray="3 5"
          strokeLinecap="round"
        />
        <path
          d="M77 12l10 2-4 9"
          stroke="#b5873f"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="seal">
        <svg viewBox="0 0 120 120">
          <defs>
            <path id="lp-seal-arc" d="M60,60 m-45,0 a45,45 0 1,1 90,0" />
          </defs>
          <circle cx="60" cy="60" r="57" fill="#f8f1e3" stroke="#b5873f" strokeWidth="1.6" />
          <circle cx="60" cy="60" r="50" fill="none" stroke="#b5873f" strokeWidth="1" strokeDasharray="1.5 3" />
          <text
            fontFamily="Inter"
            fontSize="6.6"
            fontWeight="600"
            letterSpacing="1.15"
            fill="#8d6226"
            textAnchor="middle"
          >
            <textPath href="#lp-seal-arc" startOffset="50%">GENTIZE PRESS · VALIDATED</textPath>
          </text>
          <circle cx="60" cy="62" r="29" fill="none" stroke="#b5873f" strokeWidth="1" />
          <path
            d="M60 44c1.7 9.6 7.4 15.3 17 17-9.6 1.7-15.3 7.4-17 17-1.7-9.6-7.4-15.3-17-17 9.6-1.7 15.3-7.4 17-17z"
            fill="#b5873f"
            opacity=".9"
          />
          <circle cx="60" cy="62" r="3" fill="#f8f1e3" />
        </svg>
      </div>
      </div>

      <div className="float-card analysis-card">
        <div className="fc-top">
          <span className="fc-label">Document analysis</span>
          <span className="fc-dot" />
        </div>
        <div className="fc-title">The Quiet Orchard</div>
        <div className="fc-meta">142 pages &nbsp;·&nbsp; 12 chapters &nbsp;·&nbsp; 38 images</div>
        <div className="fc-progress"><span /></div>
        <div className="fc-status"><Icon name="lp-check" /> Structure recovered</div>
      </div>

      <div className="float-card editions-card">
        <div className="fc-top"><span className="fc-label">Choose an edition</span></div>
        <ul className="ed-list">
          <li className="active"><i className="radio" /><span>Reflowable</span><em>EPUB 3</em></li>
          <li><i className="radio" /><span>Fixed Layout</span><em>EPUB 3</em></li>
          <li><i className="radio" /><span>Accessible</span><em>EPUB 3</em></li>
          <li><i className="radio" /><span>Legacy</span><em>EPUB 2</em></li>
        </ul>
      </div>

      <div className="float-card validation-card">
        <div className="fc-top"><span className="fc-label">Package validation</span></div>
        <div className="vc-row">
          <div className="vc-badge"><Icon name="lp-check" /></div>
          <div>
            <div className="vc-title">Validated</div>
            <div className="vc-sub">10 of 10 checks passed</div>
          </div>
        </div>
        <div className="vc-foot">EPUBCheck 5.3.0 · EPUB 3.0</div>
      </div>
    </div>
  );
}
