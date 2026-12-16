import React from 'react';

export default function Logo({ inverted = false }) {
  return (
    <span className={`brand ${inverted ? 'brand-inverted' : ''}`}>
      <svg width="34" height="34" viewBox="0 0 36 36" aria-hidden="true">
        <rect width="36" height="36" rx="9" fill="#2563EB" />
        <path
          d="M9 10h18v5H14v11H9V10zm9 9h9v7h-9v-7z"
          fill="#FFFFFF"
        />
      </svg>
      <span className="brand-text">
        gentize
        <span className="brand-sub">EPUB STUDIO</span>
      </span>
    </span>
  );
}
