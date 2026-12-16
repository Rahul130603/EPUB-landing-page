import React from 'react';
import Brand from './Brand';
import { scrollToSection } from './scrollToSection';

function SectionLink({ id, children }) {
  return (
    <a
      className="f-link"
      href={`#${id}`}
      onClick={(event) => {
        event.preventDefault();
        scrollToSection(id);
      }}
    >
      {children}
    </a>
  );
}

export default function LandingFooter({ onOpenApp, onStartConversion }) {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Brand />
          <p>
            A proper publishing pipeline, entirely on your desk. From editable manuscripts
            to validated EPUBs in four editions.
          </p>
          <div className="footer-editions">
            EPUB 3 Reflowable · Fixed Layout · Accessible · EPUB 2
          </div>
        </div>

        <div>
          <h4>Studio</h4>
          <button type="button" className="f-link" onClick={onOpenApp}>Open the Studio</button>
          <button type="button" className="f-link" onClick={onStartConversion}>Convert a document</button>
          <a className="f-link" href="/api/android-app" download>Android app</a>
        </div>

        <div>
          <h4>Editions</h4>
          <SectionLink id="editions">EPUB 3 Reflowable</SectionLink>
          <SectionLink id="editions">EPUB 3 Fixed Layout</SectionLink>
          <SectionLink id="editions">EPUB 3 Accessible</SectionLink>
          <SectionLink id="editions">EPUB 2</SectionLink>
        </div>

        <div>
          <h4>Explore</h4>
          <SectionLink id="pipeline">The pipeline</SectionLink>
          <SectionLink id="workflow">How it works</SectionLink>
          <SectionLink id="privacy">Privacy</SectionLink>
          <SectionLink id="faq">FAQ</SectionLink>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 Gentize · EPUB Studio — MIT licensed</span>
        <span>Desktop 1.0.0 · Android 1.0.1</span>
      </div>
    </footer>
  );
}
