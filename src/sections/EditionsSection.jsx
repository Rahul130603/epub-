import React, { useState } from 'react';
import { ArrowUpRightIcon, CheckIcon } from '../components/Icons.jsx';
import { Reveal } from '../components/Reveal.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { COMPATIBILITY_MATRIX, EDITIONS } from '../data/landingData.js';

export default function EditionsSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedEdition = EDITIONS[selectedIndex];

  return (
    <section id="editions" className="section-pad section-surface">
      <div className="shell">
        <SectionHeader
          eyebrow="03 / THE EDITIONS"
          title="One manuscript."
          accent="Four tailored editions."
          description="Select an edition below to inspect its reading focus, target devices, and source-file compatibility."
        />

        <div className="edition-grid">
          {EDITIONS.map((edition, idx) => {
            const isSelected = selectedIndex === idx;
            return (
              <Reveal
                key={edition.id}
                className={`edition-card ${isSelected ? 'selected' : ''}`}
                delay={idx * 65}
                spot
              >
                <div className="edition-top mono">
                  <span>
                    {edition.num} / {edition.format}
                  </span>
                  {edition.recommended && (
                    <span className="edition-badge">RECOMMENDED</span>
                  )}
                </div>

                <div className={`edition-cover cover-${idx}`} aria-hidden="true">
                  <img
                    className="cover-img"
                    src={edition.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="mono">G / {edition.num}</span>
                  <strong>{edition.title}</strong>
                  <small className="mono">GENTIZE / EDITION</small>
                </div>

                <h3>{edition.title}</h3>
                <p className="edition-summary">{edition.summary}</p>

                <ul className="edition-highlights">
                  {edition.highlights.map((item) => (
                    <li key={item}>
                      <CheckIcon size={13} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="edition-tags">
                  {edition.devices.map((device) => (
                    <span key={device}>{device}</span>
                  ))}
                </div>

                <button
                  type="button"
                  className="edition-btn"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedIndex(idx)}
                >
                  <span>{isSelected ? 'Selected edition' : 'Compare edition'}</span>
                  {isSelected ? <CheckIcon size={15} /> : <ArrowUpRightIcon size={15} />}
                </button>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="edition-spotlight">
          <div className="spotlight-left">
            <span className="mono spotlight-kicker">
              SELECTED SPECIFICATION · {selectedEdition.num} / {selectedEdition.format}
            </span>
            <h3>{selectedEdition.title}</h3>
            <p>
              <strong>Best suited for:</strong> {selectedEdition.bestFor}
            </p>
          </div>
          <div className="spotlight-devices">
            <span className="mono spotlight-label">PRIMARY TARGETS</span>
            <div className="edition-tags">
              {selectedEdition.devices.map((device) => (
                <span key={device}>{device}</span>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal className="matrix-card">
          <div className="matrix-header">
            <div>
              <h3>Source input compatibility</h3>
              <p>How each source manuscript format maps to the four EPUB editions.</p>
            </div>
            <span className="mono matrix-tag">DESIGN TARGETS · ILLUSTRATIVE MATRIX</span>
          </div>

          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th scope="col">Source manuscript</th>
                  {EDITIONS.map((edition, idx) => (
                    <th
                      key={edition.id}
                      scope="col"
                      className={selectedIndex === idx ? 'selected-col' : ''}
                    >
                      {edition.title}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPATIBILITY_MATRIX.map((row) => (
                  <tr key={row.source}>
                    <th scope="row">{row.source}</th>
                    {row.cells.map((value, idx) => (
                      <td
                        key={`${row.source}-${EDITIONS[idx].id}`}
                        className={selectedIndex === idx ? 'selected-col' : ''}
                      >
                        <span className="matrix-cell-pill">{value}</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="matrix-note">
            Actual conversion fidelity and accessibility conformance depend on source document
            structure and converter capabilities. OCR support is not executed in this web showcase.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
