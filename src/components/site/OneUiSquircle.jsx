import React from 'react';

// Samsung One UI continuous-curvature superellipse path (smooth tangent contour)
const ONE_UI_SQUIRCLE_PATH =
  'M50,0 C82.5,0 100,17.5 100,50 C100,82.5 82.5,100 50,100 C17.5,100 0,82.5 0,50 C0,17.5 17.5,0 50,0 Z';

const GLYPHS = {
  'web-building': (
    <g fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3.5" y="4.5" width="17" height="15" rx="3.5" />
      <path d="M3.5 9.5h17" />
      <path d="M8.5 14l2.5 2-2.5 2" />
      <path d="M13 17h3" />
    </g>
  ),
  'platform-automation': (
    <g fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <circle cx="5.5" cy="6.5" r="2" />
      <circle cx="18.5" cy="6.5" r="2" />
      <circle cx="18.5" cy="17.5" r="2" />
      <path d="M7.2 7.8l2.5 2.2M16.8 7.8l-2.5 2.2M14.3 14l2.5 2.2" />
    </g>
  ),
  'social-enhancement': (
    <g fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="3.5" width="12" height="17" rx="3.5" />
      <path d="M10.5 9.5v5l4-2.5z" fill="currentColor" stroke="none" />
      <path d="M9.5 17.5h5" />
    </g>
  ),
  'aeo-geo-marketing': (
    <g fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="6" />
      <path d="M15.8 15.8L20 20" />
      <path d="M11 8v6M8 11h6" />
    </g>
  ),
  'dropshipping-models': (
    <g fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5.5 9.5h13l-1.1 10a2 2 0 0 1-2 1.8H8.6a2 2 0 0 1-2-1.8L5.5 9.5z" />
      <path d="M8.5 9.5V7.2a3.5 3.5 0 0 1 7 0v2.3" />
    </g>
  ),
  Scope: (
    <g fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="7.5" />
      <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
    </g>
  ),
  Build: (
    <g fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3.5l7.5 4.2v8.6L12 20.5l-7.5-4.2V7.7L12 3.5z" />
      <path d="M12 12l7.5-4.3M12 12v8.5M12 12L4.5 7.7" />
    </g>
  ),
  Test: (
    <g fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3.5l7 3v5.2c0 4.5-3 7.8-7 9.3-4-1.5-7-4.8-7-9.3V6.5l7-3z" />
      <path d="M9 12.2l2.1 2.1 4-4.2" />
    </g>
  ),
  Handover: (
    <g fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="6" width="16" height="12" rx="3.5" />
      <path d="M9 12l2 2 4-4" />
    </g>
  ),
  Top: (
    <g fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 18V6" />
      <path d="M6.5 11.5L12 6l5.5 5.5" />
    </g>
  ),
};

const TONE_MAP = {
  'web-building': '#0064e0',
  'platform-automation': '#4285f4',
  'social-enhancement': '#5b5ce6',
  'aeo-geo-marketing': '#0d9488',
  'dropshipping-models': '#d97706',
  Scope: '#0064e0',
  Build: '#4f46e5',
  Test: '#7c3aed',
  Handover: '#0d9488',
  Top: '#0064e0',
};

/**
 * Samsung One UI signature continuous-curvature squircle icon container.
 * Uses bold tonal fills (flat, gradient-free) that switch cleanly between active focus and rest.
 */
export default function OneUiSquircle({
  id,
  size = 42,
  active = true,
  accent,
  className = '',
}) {
  const fill = accent || TONE_MAP[id] || '#0064e0';
  const glyph = GLYPHS[id] || GLYPHS['web-building'];
  const iconSize = Math.round(size * 0.52);

  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size }}
      className={`relative inline-grid place-items-center shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        active ? 'scale-100' : 'scale-95'
      } ${className}`}
    >
      <svg
        viewBox="0 0 100 100"
        width={size}
        height={size}
        className="block w-full h-full"
        aria-hidden="true"
      >
        <path
          d={ONE_UI_SQUIRCLE_PATH}
          fill={active ? fill : 'currentColor'}
          className={
            active
              ? 'transition-colors duration-200'
              : 'text-[#e5ebf4] dark:text-[#23262d] transition-colors duration-200'
          }
        />
      </svg>
      <svg
        viewBox="0 0 24 24"
        width={iconSize}
        height={iconSize}
        className={`pointer-events-none absolute transition-colors duration-200 ${
          active ? 'text-white' : 'text-[#111318]/80 dark:text-white/85'
        }`}
        aria-hidden="true"
      >
        {glyph}
      </svg>
    </span>
  );
}
