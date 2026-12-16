import React, { useState } from 'react';
import { CheckIcon } from '../components/Icons.jsx';
import { Counter, Reveal } from '../components/Reveal.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { WORKFLOW_STAGES, WORKFLOW_STATS } from '../data/landingData.js';

export default function WorkflowSection() {
  const [activeStage, setActiveStage] = useState(0);
  const current = WORKFLOW_STAGES[activeStage];

  return (
    <section id="workflow" className="section-pad section-surface">
      <div className="shell">
        <SectionHeader
          eyebrow="01 / THE WORKFLOW"
          title="From source manuscript to"
          accent="shelf-ready EPUB."
          description="Five deterministic stages replace guesswork with a transparent, auditable publishing pipeline."
        />

        <Reveal className="blueprint-card">
          <div className="blueprint-header mono">
            <span>SYSTEM BLUEPRINT · CLICK ANY STAGE TO INSPECT</span>
            <span>
              {current.input} → {current.output}
            </span>
          </div>

          <div className="workflow-steps" role="tablist" aria-label="Publishing workflow stages">
            {WORKFLOW_STAGES.map((stage, idx) => {
              const isSelected = activeStage === idx;
              return (
                <button
                  key={stage.step}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`workflow-step ${isSelected ? 'active' : ''}`}
                  onClick={() => setActiveStage(idx)}
                >
                  <span className="step-badge mono">{stage.step}</span>
                  <h3>{stage.title}</h3>
                  <p>{stage.shortDesc}</p>
                </button>
              );
            })}
          </div>

          <div className="stage-detail" role="tabpanel">
            <div className="stage-detail-copy">
              <div className="mono stage-kicker">
                STAGE {current.step} · {current.input} → {current.output}
              </div>
              <h4>{current.title}</h4>
              <p>{current.detail}</p>
            </div>
            <ul className="stage-checks">
              {current.checks.map((check) => (
                <li key={check}>
                  <span className="stage-check-icon" aria-hidden="true">
                    <CheckIcon size={14} />
                  </span>
                  <span>{check}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="stats-grid">
          {WORKFLOW_STATS.map((stat, idx) => (
            <Reveal key={stat.label} className="stat-card" delay={idx * 80}>
              <strong className="stat-value">
                <Counter value={stat.value} suffix={stat.suffix} />
              </strong>
              <span className="stat-label">{stat.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
