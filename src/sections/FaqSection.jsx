import React, { useState } from 'react';
import { PlusIcon } from '../components/Icons.jsx';
import { Reveal } from '../components/Reveal.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { FAQS } from '../data/landingData.js';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section-pad">
      <div className="shell faq-grid">
        <div className="faq-intro">
          <SectionHeader
            eyebrow="05 / QUESTIONS"
            title="Clear answers,"
            accent="zero ambiguity."
            description="Practical details about EPUB formats, OCR boundaries, accessibility scope, and Gentize’s offline-first design."
          />
        </div>

        <div className="faq-list">
          {FAQS.map((item, idx) => {
            const expanded = openIndex === idx;
            return (
              <Reveal
                key={item.q}
                className={`faq-item ${expanded ? 'expanded' : ''}`}
                delay={idx * 40}
              >
                <h3>
                  <button
                    type="button"
                    id={`faq-question-${idx}`}
                    aria-expanded={expanded}
                    aria-controls={`faq-answer-${idx}`}
                    onClick={() => setOpenIndex(expanded ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <span className="faq-plus" aria-hidden="true">
                      <PlusIcon size={18} />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-answer-${idx}`}
                  role="region"
                  aria-labelledby={`faq-question-${idx}`}
                  className="faq-answer"
                  aria-hidden={!expanded}
                >
                  <div>
                    <p>{item.a}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
