import React from 'react';

export default function SectionHeader({
  eyebrow,
  title,
  accent,
  description,
  align = 'left',
  dark = false,
}) {
  return (
    <div
      className={`section-heading ${align === 'center' ? 'section-heading-center' : ''} ${
        dark ? 'section-heading-dark' : ''
      }`.trim()}
    >
      <div className="eyebrow">
        <span className="signal" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2>
        {title} <em>{accent}</em>
      </h2>
      <p>{description}</p>
    </div>
  );
}
