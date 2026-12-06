import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NebulyxLogo } from './Brand';
import { CONTACT } from '../../data/contact';

const SECTION_LINKS = [
  { label: 'Overview', href: '#overview', id: 'overview' },
  { label: 'Disciplines', href: '#services', id: 'services' },
  { label: 'Capabilities', href: '#process', id: 'process' },
  { label: 'Stack', href: '#tools', id: 'tools' },
  { label: 'Sprints', href: '#work', id: 'work' },
  { label: 'FAQ', href: '#faq', id: 'faq' },
];

const EXTRA_LINKS = [
  { label: 'Journal', href: '/journal/' },
  { label: 'About', href: '/about/' },
];

const CHAPTER_TO_ID = ['overview', 'showcase', 'services', 'process', 'tools', 'work', 'faq'];

export default function SiteNav({ activeId, chapter, onBook }) {
  const [open, setOpen] = useState(false);
  const currentId = activeId || CHAPTER_TO_ID[chapter] || 'overview';
  const navClick = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-black/80 backdrop-blur-xl">
      <div className="mx-auto max-w-[1200px] h-[68px] px-5 sm:px-8 flex items-center justify-between gap-2 sm:gap-4 min-w-0">
        {/* Left: Authentic Nebulyx Brand Logo */}
        <a
          href="#overview"
          aria-label="Nebulyx home"
          className="focus-ring shrink-0 inline-flex items-center rounded-full py-1"
        >
          <NebulyxLogo />
        </a>

        {/* Center: Floating Google Flow Navigation Strip */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-0.5 rounded-full bg-[#161718] p-1"
        >
          {SECTION_LINKS.map((item) => {
            const isActive = currentId === item.id || (item.id === 'overview' && currentId === 'showcase');
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`focus-ring px-3.5 py-1.5 rounded-full text-[14px] font-medium transition-colors ${
                  isActive
                    ? 'bg-white/[0.14] text-white'
                    : 'text-white/60 hover:text-white hover:bg-white/[0.06]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          {EXTRA_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="focus-ring px-3.5 py-1.5 rounded-full text-[14px] font-medium text-white/60 hover:text-white hover:bg-white/[0.06] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Quick Instagram link + Solid White CTA Pill */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={CONTACT.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Nebulyx on Instagram"
            className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#161718] text-white/75 hover:text-white hover:bg-[#232528] transition-colors focus-ring"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="1.75" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.8" className="fill-current stroke-none" />
            </svg>
          </a>

          <button
            type="button"
            onClick={onBook}
            className="btn-primary h-9 sm:h-10 px-4 sm:px-5 text-[14px] whitespace-nowrap"
          >
            Book a call
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            aria-controls="mobile-flow-nav"
            className="lg:hidden focus-ring w-9 h-9 rounded-full bg-[#161718] grid place-items-center text-white hover:bg-[#232528]"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Panel */}
      {open && (
        <div
          id="mobile-flow-nav"
          className="lg:hidden mx-4 mb-3 rounded-[24px] bg-[#161718] p-4"
        >
          <div className="grid grid-cols-2 gap-1.5">
            {SECTION_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={navClick}
                className={`px-3.5 py-2.5 rounded-xl text-[14px] font-medium transition-colors ${
                  currentId === item.id
                    ? 'bg-white/[0.12] text-white'
                    : 'text-white/75 hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
            {EXTRA_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={navClick}
                className="px-3.5 py-2.5 rounded-xl text-[14px] font-medium text-white/75 hover:bg-white/[0.06] hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-3 pt-3 flex items-center justify-between gap-3 bg-[#1E1F20] rounded-2xl px-4 py-3">
            <a
              href="/ai-visibility-check/"
              onClick={navClick}
              className="text-[14px] text-white/75 hover:text-white underline underline-offset-4"
            >
              Free AI check
            </a>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onBook();
              }}
              className="btn-primary h-10 px-5 text-[14px]"
            >
              Book a scoping call
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
