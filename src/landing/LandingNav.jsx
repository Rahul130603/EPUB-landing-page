import React, { useEffect, useState } from 'react';
import Brand from './Brand';
import Icon from './Icon';
import { scrollToSection } from './scrollToSection';

const LINKS = [
  { id: 'pipeline', label: 'The pipeline' },
  { id: 'editions', label: 'The editions' },
  { id: 'workflow', label: 'How it works' },
  { id: 'privacy', label: 'Privacy' },
  { id: 'faq', label: 'FAQ' },
];

export default function LandingNav({ onOpenApp }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    let frame = 0;

    const update = () => {
      setScrolled(window.scrollY > 24);

      let current = '';
      for (const link of LINKS) {
        const section = document.getElementById(link.id);
        if (section && section.getBoundingClientRect().top <= 150) {
          current = link.id;
        }
      }
      setActive(current);
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleLinkClick = (event, id) => {
    event.preventDefault();
    setMenuOpen(false);
    scrollToSection(id);
  };

  const handleOpenApp = () => {
    setMenuOpen(false);
    onOpenApp();
  };

  const renderLinks = (className) => (
    <nav className={className} aria-label="Landing page sections">
      {LINKS.map((link) => (
        <a
          key={link.id}
          href={`#${link.id}`}
          className={active === link.id ? 'active' : undefined}
          aria-current={active === link.id ? 'location' : undefined}
          onClick={(event) => handleLinkClick(event, link.id)}
        >
          {link.label}
        </a>
      ))}
    </nav>
  );

  return (
    <>
      <div className="topbar">
        <span>The offline publishing workbench</span>
        <i className="dia" aria-hidden="true" />
        <span>Windows &amp; Android</span>
        <i className="dia" aria-hidden="true" />
        <span>EPUB Studio · v1.0</span>
      </div>

      <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="nav-inner">
          <Brand />

          {renderLinks('nav-links')}

          <div className="nav-actions">
            <button type="button" className="btn btn-dark nav-cta" onClick={handleOpenApp}>
              Open the Studio
              <Icon name="lp-arrow" />
            </button>
            <button
              type="button"
              className="nav-toggle"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="landing-mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <Icon name={menuOpen ? 'lp-close' : 'lp-menu'} />
            </button>
          </div>
        </div>

        {menuOpen ? (
          <div className="mobile-menu" id="landing-mobile-menu">
            {renderLinks('mobile-links')}
            <button type="button" className="btn btn-dark" onClick={handleOpenApp}>
              Open the Studio
              <Icon name="lp-arrow" />
            </button>
          </div>
        ) : null}
      </header>
    </>
  );
}
