import React from 'react';
import {
  CheckIcon,
  CodeTreeIcon,
  LayersIcon,
  LayoutGridIcon,
  LockIcon,
  ShieldIcon,
} from '../components/Icons.jsx';
import { Counter, Reveal } from '../components/Reveal.jsx';
import SectionHeader from '../components/SectionHeader.jsx';

export default function EngineSection() {
  return (
    <section id="engine" className="section-pad">
      <div className="shell">
        <SectionHeader
          eyebrow="02 / THE ENGINE"
          title="Beyond conversion."
          accent="Built with structural intent."
          description="An extraction and packaging architecture built around clean AST parsing, reading order accuracy, and offline privacy."
        />

        <div className="bento-grid">
          <Reveal className="bento-tile span-3" spot>
            <div className="tile-head">
              <span className="mono">01 / AST EXTRACTION</span>
              <span className="tile-icon">
                <CodeTreeIcon size={18} />
              </span>
            </div>
            <h3>Content, structurally understood.</h3>
            <p>
              Deep AST parsing from PDF via PyMuPDF and Word OOXML separates
              headings, body blocks, footnotes, and media before a single tag is
              generated.
            </p>
            <pre className="ast-code mono" aria-label="Illustrative document AST snippet">
              <code>
                <span className="ast-file">document.ast</span>
                {'\n'}├─ <span className="ast-key">heading</span>: chapter_01
                {'\n'}├─ <span className="ast-key">paragraph</span>: text_block
                {'\n'}└─ <span className="ast-key">asset</span>: figure_01.png
              </code>
            </pre>
          </Reveal>

          <Reveal className="bento-tile span-3" delay={70} spot>
            <div className="tile-head">
              <span className="mono">02 / READING ORDER</span>
              <span className="tile-icon">
                <LayersIcon size={18} />
              </span>
            </div>
            <h3>Clarity from multi-column layouts.</h3>
            <p>
              Multi-column PDFs and sidebars are sorted into a single natural
              reading flow so chapters never scramble on narrow e-reader
              screens.
            </p>
            <svg
              className="flow-diagram"
              viewBox="0 0 380 144"
              role="img"
              aria-label="Diagram showing column one and column two merging into a unified reading sequence"
            >
              <g fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2">
                <rect x="10" y="12" width="88" height="96" rx="8" />
                <rect x="114" y="12" width="88" height="96" rx="8" />
                <rect x="262" y="34" width="108" height="54" rx="8" fill="#EFF6FF" stroke="#93C5FD" />
              </g>
              <g stroke="#94A3B8" strokeWidth="3.5" strokeLinecap="round">
                {[0, 1, 2, 3].map((i) => (
                  <path
                    key={i}
                    d={`M24 ${32 + i * 16}h60 M128 ${32 + i * 16}h60`}
                  />
                ))}
              </g>
              <path
                className="dash-flow"
                d="M98 60H106V122H158V108 M202 60H262"
                fill="none"
                stroke="#2563EB"
                strokeWidth="2.25"
                strokeDasharray="6 5"
              />
              <g fill="#475569" fontSize="10" fontFamily="'JetBrains Mono', monospace">
                <text x="36" y="136">COL 1</text>
                <text x="140" y="136">COL 2</text>
                <text x="278" y="65" fill="#1D4ED8" fontWeight="600">UNIFIED AST</text>
              </g>
            </svg>
          </Reveal>

          <Reveal className="bento-tile span-2" delay={120} spot>
            <div className="tile-head">
              <span className="mono">03 / VALIDATION</span>
              <span className="tile-icon">
                <ShieldIcon size={18} />
              </span>
            </div>
            <h3>Standards first.</h3>
            <p>
              Built around EPUBCheck 5.3.0 rules, ZIP_STORED mimetype placement,
              and internal link verification.
            </p>
            <ul className="audit-list">
              <li>
                <span>Package structure</span>
                <span className="audit-pass mono">
                  <CheckIcon size={12} /> PASS
                </span>
              </li>
              <li>
                <span>Internal references</span>
                <span className="audit-pass mono">
                  <CheckIcon size={12} /> PASS
                </span>
              </li>
              <li>
                <span>Mimetype byte order</span>
                <span className="audit-pass mono">
                  <CheckIcon size={12} /> PASS
                </span>
              </li>
            </ul>
            <small className="tile-caption">Illustrative audit target</small>
          </Reveal>

          <Reveal className="bento-tile span-2" delay={160} spot>
            <div className="tile-head">
              <span className="mono">04 / FIDELITY</span>
              <span className="tile-icon">
                <LayoutGridIcon size={18} />
              </span>
            </div>
            <h3>Keep original intent.</h3>
            <p>
              Fixed-layout packaging preserves page geometry, spread alignment,
              and high-resolution artwork.
            </p>
            <div className="mini-pages" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          </Reveal>

          <Reveal className="bento-tile span-2 privacy-tile" delay={200} spot>
            <div className="tile-head">
              <span className="mono">05 / PRIVACY BY DESIGN</span>
              <span className="tile-icon">
                <LockIcon size={18} />
              </span>
            </div>
            <h3 className="privacy-metric">
              <Counter value={100} suffix="%" /> local.
            </h3>
            <p>
              Zero cloud queues, zero external uploads. Your manuscripts remain
              exclusively on your device from start to finish.
            </p>
            <div className="privacy-pill mono">OFFLINE-FIRST ARCHITECTURE</div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
