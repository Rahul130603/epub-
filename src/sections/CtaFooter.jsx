import React from 'react';
import { ArrowUpIcon, ArrowUpRightIcon } from '../components/Icons.jsx';
import Logo from '../components/Logo.jsx';
import { EDITIONS, NAV_LINKS } from '../data/landingData.js';

export default function CtaFooter() {
  return (
    <>
      <section className="cta-band" aria-label="Explore Gentize EPUB Studio">
        <div className="shell cta-box">
          <div>
            <span className="mono cta-kicker">GENTIZE EPUB STUDIO</span>
            <h2>Ready to inspect every edition side by side?</h2>
            <p>
              Preview reflowable, fixed-layout, accessible, and classic EPUB 2
              structures right inside the interactive workbench.
            </p>
          </div>
          <div className="cta-buttons">
            <a className="button primary" href="#workbench">
              <span>Launch format workbench</span>
              <ArrowUpRightIcon size={16} />
            </a>
            <a className="button cta-ghost" href="#editions">
              <span>Compare editions</span>
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="shell footer-grid">
          <div className="footer-brand">
            <Logo inverted />
            <p>
              Built for the next page. An offline-first EPUB publishing workbench
              designed for layout fidelity and local control.
            </p>
          </div>

          <div className="footer-col">
            <h3 className="mono">SECTIONS</h3>
            <nav aria-label="Footer section links">
              {NAV_LINKS.map((item) => (
                <a key={item.id} href={`#${item.id}`}>
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="footer-col">
            <h3 className="mono">EDITIONS</h3>
            <ul>
              {EDITIONS.map((edition) => (
                <li key={edition.id}>
                  <a href="#editions">
                    {edition.title} ({edition.format})
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="mono">ARCHITECTURE</h3>
            <ul>
              <li>100% Local Processing</li>
              <li>PyMuPDF &amp; Word OOXML AST</li>
              <li>EPUBCheck 5.3.0 Target</li>
              <li>Desktop &amp; Offline Android</li>
            </ul>
          </div>

          <div className="footer-bottom mono">
            <span>© {new Date().getFullYear()} GENTIZE EPUB STUDIO</span>
            <a href="#workbench" className="back-to-top">
              <span>BACK TO TOP</span>
              <ArrowUpIcon size={14} />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
