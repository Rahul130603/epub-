import React from 'react';
import { ArrowDownIcon, ArrowUpRightIcon, CheckIcon } from '../components/Icons.jsx';
import { TRUST_PILLARS } from '../data/landingData.js';
import WorkbenchSimulator from './WorkbenchSimulator.jsx';

export default function HeroSection() {
  return (
    <section id="workbench" className="hero-section">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <div className="eyebrow hero-eyebrow">
            <span className="signal" aria-hidden="true" />
            <span>THE OFFLINE-FIRST EPUB STUDIO</span>
          </div>

          <h1 className="hero-title">
            Built for the <em>next page.</em>
          </h1>

          <p className="hero-lead">
            Transform PDF and Word manuscripts into four purpose-built EPUB
            editions. One structured, local-first studio engineered for layout
            fidelity, semantic clarity, and standards compliance.
          </p>

          <div className="hero-actions">
            <a className="button primary" href="#editions">
              <span>Explore four editions</span>
              <ArrowUpRightIcon size={16} />
            </a>
            <a className="button secondary" href="#workflow">
              <span>See how the pipeline works</span>
              <ArrowDownIcon size={16} />
            </a>
          </div>

          <ul className="trust-strip" aria-label="Core architectural guarantees">
            {TRUST_PILLARS.map((item) => (
              <li key={item.id}>
                <span className="trust-check" aria-hidden="true">
                  <CheckIcon size={13} />
                </span>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <WorkbenchSimulator />
      </div>
    </section>
  );
}
