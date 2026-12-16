import React from 'react';
import { ArrowUpRightIcon, MonitorIcon, SmartphoneIcon } from '../components/Icons.jsx';
import { Reveal } from '../components/Reveal.jsx';
import SectionHeader from '../components/SectionHeader.jsx';

export default function EcosystemSection() {
  return (
    <section id="ecosystem" className="section-pad dark-band">
      <div className="shell">
        <SectionHeader
          eyebrow="04 / THE ECOSYSTEM"
          title="Your studio."
          accent="Your hardware."
          description="An offline-first publishing vision spanning Windows desktop and native Android—without sending manuscripts to external servers."
          dark
        />

        <div className="ecosystem-grid">
          <Reveal className="device-card" spot>
            <div className="device-top mono">
              <span>01 / WINDOWS DESKTOP</span>
              <MonitorIcon size={17} />
            </div>

            <div className="device-stage">
              <div className="desktop-frame" aria-hidden="true">
                <div className="desktop-bar">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="desktop-workspace">
                  <div className="desktop-sidebar">
                    <i />
                    <i />
                    <i />
                  </div>
                  <div className="desktop-canvas">
                    <div className="desktop-sheet" />
                  </div>
                  <div className="desktop-inspector">
                    <i />
                    <i />
                  </div>
                </div>
              </div>
              <div className="desktop-stand" aria-hidden="true" />
            </div>

            <h3>Desktop Studio</h3>
            <p>
              A full-screen publishing workbench for batch conversion, metadata
              editing, reading-order inspection, and local EPUBCheck audits.
            </p>

            <div className="device-tags">
              <span>Windows</span>
              <span>PyMuPDF + OOXML</span>
              <span>EPUBCheck 5.3.0</span>
            </div>
          </Reveal>

          <Reveal className="device-card" delay={90} spot>
            <div className="device-top mono">
              <span>02 / NATIVE ANDROID</span>
              <SmartphoneIcon size={17} />
            </div>

            <div className="device-stage">
              <div className="phone-frame" aria-hidden="true">
                <div className="phone-notch" />
                <div className="phone-screen">
                  <div className="phone-header mono">GENTIZE</div>
                  <div className="phone-card">
                    <strong>G.</strong>
                    <i />
                    <i />
                    <i />
                  </div>
                  <div className="phone-pill mono">OFFLINE</div>
                </div>
              </div>
            </div>

            <h3>Offline Android</h3>
            <p>
              Portable document processing architected around PdfRenderer and
              PDFBox-Android—designed with zero internet permission as a core target.
            </p>

            <div className="device-tags">
              <span>Android</span>
              <span>PdfRenderer</span>
              <span>Zero Internet Permission</span>
            </div>
          </Reveal>
        </div>

        <div className="ecosystem-cta">
          <a className="button primary" href="#workbench">
            <span>Return to format workbench</span>
            <ArrowUpRightIcon size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
