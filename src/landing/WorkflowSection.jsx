import React from 'react';
import Reveal from './Reveal';

const STEPS = [
  {
    title: 'Drop in a document',
    body: 'An editable PDF or Word .docx. File signatures and the OOXML package are checked before any analysis runs.',
  },
  {
    title: 'We read the structure',
    body: 'Headings, lists, tables, images and reading order are recovered — not flattened into plain text.',
  },
  {
    title: 'Choose an edition and set the cover',
    body: 'Four EPUB profiles, plus title, author, language, publisher and cover options.',
  },
  {
    title: 'Generate and validate',
    body: 'A byte-exact package is built, audited and checked again with bundled EPUBCheck 5.3.0.',
  },
  {
    title: 'Preview and download',
    body: 'Read chapters, turn pages, inspect the accessibility tree, then take your finished EPUB.',
  },
];

export default function WorkflowSection() {
  return (
    <section className="workflow" id="workflow" aria-labelledby="lp-workflow-title">
      <div className="container workflow-grid">
        <Reveal className="workflow-left">
          <div className="eyebrow">The workflow</div>
          <h2 className="section-title" id="lp-workflow-title">
            From file to<br />finished book,<br /><em>in five steps.</em>
          </h2>
          <p className="section-copy">
            No settings maze. Drop in a document, review what the studio found, choose an
            edition, and let it build and validate the package.
          </p>

          <div className="studio-window" aria-hidden="true">
            <div className="win-bar">
              <div className="win-dots"><i /><i /><i /></div>
              <div className="win-url">127.0.0.1:4545</div>
              <div className="win-live"><i />Offline</div>
            </div>
            <div className="win-appbar">
              <div className="win-brand">EPUB Studio</div>
              <div className="win-button">+ New Conversion</div>
            </div>
            <div className="win-content">
              <div className="win-kicker">Document Inspector</div>
              <div className="win-doc">the-quiet-orchard.pdf <span>Analyzed</span></div>
              <div className="win-stats">
                <div><b>142</b><small>Pages</small></div>
                <div><b>12</b><small>Headings</small></div>
                <div><b>38</b><small>Images</small></div>
                <div><b>04</b><small>Tables</small></div>
              </div>
              <div className="win-tree">
                <div className="tree-row h1"><span>H1</span>The Quiet Orchard</div>
                <div className="tree-row h2"><span>H2</span>Chapter One — First Frost</div>
                <div className="tree-row p"><span>P</span><i /></div>
                <div className="tree-row p"><span>P</span><i /></div>
                <div className="tree-row p"><span>P</span><i className="short" /></div>
                <div className="tree-row h2"><span>H2</span>Chapter Two — The Long Row</div>
              </div>
            </div>
          </div>
          <div className="win-caption">The studio, running locally at 127.0.0.1</div>
        </Reveal>

        <ol className="steps">
          {STEPS.map((step, index) => (
            <Reveal key={step.title} as="li" className="step" delay={index * 60}>
              <div className="step-num">{String(index + 1).padStart(2, '0')}</div>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
