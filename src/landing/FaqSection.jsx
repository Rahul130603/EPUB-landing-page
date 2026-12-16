import React, { useState } from 'react';
import Icon from './Icon';
import Reveal from './Reveal';
import { scrollToSection } from './scrollToSection';

const FAQS = [
  {
    question: 'Does my manuscript get uploaded anywhere?',
    answer: 'No. The desktop studio runs on 127.0.0.1 and needs no sign-in. The Android app uses a fixed offline sign-in and requests no internet permission. Analysis, generation and EPUBCheck all happen on your own device.',
  },
  {
    question: 'Which files can I convert?',
    answer: 'Editable PDFs and Word .docx documents are supported. Legacy .doc files must first be saved as .docx. Scanned PDFs can be used for Fixed Layout; the text editions need OCR first.',
  },
  {
    question: 'What is the difference between the four editions?',
    answer: "Reflowable adapts to the reader's screen, Fixed Layout keeps every page exactly as designed, Accessible adds stronger semantics and WCAG-minded markup, and EPUB 2 supports older devices.",
  },
  {
    question: 'Do I need Microsoft Word?',
    answer: 'Only for exact Word Fixed Layout on Windows: Word renders the original pages. PDF Fixed Layout requires no Word.',
  },
  {
    question: 'Is the Accessible edition certified?',
    answer: 'It is built to follow EPUB Accessibility 1.0 and WCAG 2.1 AA, with landmarks and alt text, but certification depends on a human accessibility audit.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="faq" id="faq" aria-labelledby="lp-faq-title">
      <div className="container faq-grid">
        <Reveal className="faq-left">
          <div className="eyebrow">Good to know</div>
          <h2 className="section-title" id="lp-faq-title">
            Questions,<br /><em>answered plainly.</em>
          </h2>
          <p className="section-copy">The details that matter before you trust a manuscript to a tool.</p>
          <a
            className="text-link"
            href="#privacy"
            onClick={(event) => {
              event.preventDefault();
              scrollToSection('privacy');
            }}
          >
            Read our privacy promise
            <Icon name="lp-arrow" />
          </a>
        </Reveal>

        <Reveal className="faq-list" delay={80}>
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question} className={`faq-item ${isOpen ? 'open' : ''}`}>
                <button
                  type="button"
                  className="faq-q"
                  id={`lp-faq-question-${index}`}
                  aria-expanded={isOpen}
                  aria-controls={`lp-faq-answer-${index}`}
                  onClick={() => setOpenIndex((current) => (current === index ? null : index))}
                >
                  {faq.question}
                  <span className="faq-icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                </button>
                <div
                  className="faq-a"
                  id={`lp-faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`lp-faq-question-${index}`}
                  aria-hidden={!isOpen}
                >
                  <div className="faq-a-inner"><p>{faq.answer}</p></div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
