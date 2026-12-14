import React from 'react';
import { SOCIAL_LINKS } from '../../data/contact';

function SocialIcon({ id, className = 'w-4 h-4' }) {
  switch (id) {
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className={`${className} fill-none stroke-current`} strokeWidth="1.75" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.9" className="fill-current stroke-none" />
        </svg>
      );
    case 'threads':
      return (
        <svg viewBox="0 0 24 24" className={`${className} fill-none stroke-current`} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M19 12a7 7 0 1 0-2.5 5.37" />
          <path d="M15.8 11.4c-.2-2.7-1.7-4.4-4-4.4-2.1 0-3.5 1.4-3.7 3.5" />
          <path d="M9.4 13.7c0 1.7 1.3 2.8 3.2 2.8 2 0 3.3-1.2 3.3-3.1 0-2.2-1.7-3.4-4-3.2-1.4.1-2.5.8-2.5 1.9" />
        </svg>
      );
    case 'x':
      return (
        <svg viewBox="0 0 24 24" className={`${className} fill-current`} aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" className={`${className} fill-current`} aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" className={`${className} fill-current`} aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4z" />
        </svg>
      );
    default:
      return null;
  }
}

export function SocialIconRow({ className = '', itemClass = '' }) {
  return (
    <nav aria-label="Social links" className={`flex items-center gap-2 ${className}`}>
      {SOCIAL_LINKS.map((s) => (
        <a
          key={s.id}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Nebulyx on ${s.label}`}
          title={s.label}
          className={`focus-ring inline-flex items-center justify-center rounded-full bg-[#ebeff5] text-[#111318]/75 hover:text-[#111318] hover:bg-[#dfe5ef] dark:bg-[#161718] dark:text-white/75 dark:hover:text-white dark:hover:bg-[#26282a] hover:-translate-y-0.5 hover:scale-105 transition-all duration-200 ${itemClass || 'w-9 h-9'}`}
        >
          <SocialIcon id={s.id} className="w-4 h-4" />
        </a>
      ))}
    </nav>
  );
}
