import React from 'react';

const PALETTES = {
  blue: { bg: '#161b26', accent: '#4285f4', tone: '#989aff', halo: '#2b6ad2' },
  iris: { bg: '#191724', accent: '#989aff', tone: '#ba8bfc', halo: '#6d6ff0' },
  mint: { bg: '#141e1b', accent: '#6fd19a', tone: '#4285f4', halo: '#2c8c64' },
  amber: { bg: '#211c14', accent: '#fbbc04', tone: '#989aff', halo: '#b8860b' },
};

/** Minimal geometric vector avatar portrait for founder profiles and demo reviews. */
export default function MinimalAvatar({ variant = 'blue', hair = 'short', glasses = false, size = 56, className = '' }) {
  const p = PALETTES[variant] || PALETTES.blue;

  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      aria-hidden="true"
      className={`shrink-0 rounded-2xl overflow-hidden ${className}`}
      style={{ backgroundColor: p.bg }}
    >
      {/* Subtle orbital ring */}
      <circle cx="32" cy="32" r="26" fill="none" stroke={p.accent} strokeWidth="1.25" strokeOpacity="0.28" />
      <circle cx="51" cy="14" r="3" fill={p.accent} fillOpacity="0.75" />

      {/* Shoulders */}
      <path
        d="M14 58c1.5-10.5 8.5-16 18-16s16.5 5.5 18 16"
        fill={p.halo}
        fillOpacity="0.88"
      />
      <path
        d="M23 42.5c2.4 2.5 5.5 3.8 9 3.8s6.6-1.3 9-3.8"
        fill="none"
        stroke={p.tone}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />

      {/* Minimal head silhouette */}
      <circle cx="32" cy="27" r="10.5" fill="#e8eaed" fillOpacity="0.94" />

      {/* Hair / cap contour */}
      {hair === 'parted' && (
        <path
          d="M21.5 26c.5-6.5 5.2-10.5 10.8-10.5 5.5 0 10.1 4 10.2 10.2-2.8-2.4-6.2-3.4-10.2-3.4-4.2 0-7.7 1.2-10.8 3.7z"
          fill="#1e1f20"
        />
      )}
      {hair === 'swept' && (
        <path
          d="M21.5 27.5c-.2-7.5 4.8-12 10.7-12 6 0 10.4 4.4 10.3 11.4-2.2-3-5.8-4.7-10.3-4.7-4.5 0-8.1 1.8-10.7 5.3z"
          fill="#1e1f20"
        />
      )}
      {hair === 'short' && (
        <path
          d="M21.6 25.5c.8-5.8 5-9.8 10.4-9.8s9.6 4 10.4 9.8c-2.8-2.2-6.3-3.2-10.4-3.2s-7.6 1-10.4 3.2z"
          fill="#1e1f20"
        />
      )}

      {/* Optional subtle eyewear detail */}
      {glasses && (
        <g fill="none" stroke="#161718" strokeWidth="1.4" strokeLinecap="round">
          <rect x="24" y="25.5" width="6.5" height="4.5" rx="2" />
          <rect x="33.5" y="25.5" width="6.5" height="4.5" rx="2" />
          <line x1="30.5" y1="27.5" x2="33.5" y2="27.5" />
        </g>
      )}
    </svg>
  );
}
