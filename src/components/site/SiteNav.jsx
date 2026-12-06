import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NebulyxLogo } from './Brand';
import { SocialIconRow } from './SocialLinks';

// Strictly ordered top-to-bottom matching vertical page downflow + high-priority AI Check instead of Journal
const NAV_LINKS = [
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Process', href: '#process', id: 'process' },
  { label: 'Work', href: '#work', id: 'work' },
  { label: 'FAQ', href: '#faq', id: 'faq' },
  { label: 'AI Check', href: '/ai-visibility-check/' },
];

export default function SiteNav({ activeId, onBook }) {
  const [open, setOpen] = useState(false);
  const currentId = activeId || 'overview';
  const navClick = () => setOpen(false);

  // Map secondary intermediate sections cleanly to their parent downflow pill
  const resolvedActiveId =
    currentId === 'tools' ? 'process' : currentId === 'showcase' ? 'services' : currentId;

  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-black/80 backdrop-blur-xl">
      <div className="mx-auto max-w-[1200px] h-[68px] px-5 sm:px-8 flex items-center justify-between gap-3 min-w-0">
        <a
          href="#overview"
          aria-label="Nebulyx home"
          className="focus-ring shrink-0 inline-flex items-center rounded-full py-1"
        >
          <NebulyxLogo />
        </a>

        {/* Concise Downflow Pill Nav */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-0.5 rounded-full bg-[#161718] p-1"
        >
          {NAV_LINKS.map((item) => {
            const isActive = Boolean(item.id && resolvedActiveId === item.id);
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`focus-ring px-4 py-1.5 rounded-full text-[14px] font-medium transition-colors ${
                  isActive
                    ? 'bg-white/[0.14] text-white'
                    : 'text-white/65 hover:text-white hover:bg-white/[0.06]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: All Social Channels + White CTA Pill */}
        <div className="flex items-center gap-2.5 shrink-0">
          <SocialIconRow className="hidden md:flex" />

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
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={navClick}
                className={`px-3.5 py-2.5 rounded-xl text-[14px] font-medium transition-colors ${
                  item.id && resolvedActiveId === item.id
                    ? 'bg-white/[0.12] text-white'
                    : 'text-white/75 hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="/about/"
              onClick={navClick}
              className="px-3.5 py-2.5 rounded-xl text-[14px] font-medium text-white/75 hover:bg-white/[0.06] hover:text-white transition-colors"
            >
              About
            </a>
          </div>
          <div className="mt-3 pt-3 flex flex-wrap items-center justify-between gap-3 bg-[#1E1F20] rounded-2xl px-4 py-3">
            <SocialIconRow />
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
