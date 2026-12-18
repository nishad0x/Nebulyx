import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, useMotionValueEvent, useScroll, useSpring } from 'motion/react';
import { NebulyxLogo } from './Brand';
import OneUiSquircle from './OneUiSquircle';
import ThemeToggle from './ThemeToggle';

// Centered Google Flow pill navigation ordered top-to-bottom + dedicated About Us route
const NAV_LINKS = [
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Process', href: '#process', id: 'process' },
  { label: 'Work', href: '#work', id: 'work' },
  { label: 'FAQ', href: '#faq', id: 'faq' },
  { label: 'About Us', href: '/about/', id: 'about' },
];

export default function SiteNav({ activeId, onBook }) {
  const [open, setOpen] = useState(false);
  const [scrolledDeep, setScrolledDeep] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });
  useMotionValueEvent(scrollY, 'change', (v) => setScrolledDeep(v > 480));
  const currentId = activeId || 'overview';
  const navClick = () => setOpen(false);

  // Map intermediate sections cleanly to their parent pill
  const resolvedActiveId =
    currentId === 'tools'
      ? 'process'
      : currentId === 'showcase'
      ? 'services'
      : currentId === 'reviews'
      ? 'work'
      : currentId;

  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-[#f7f8fb]/85 dark:bg-black/80 backdrop-blur-xl transition-colors duration-200">
      <div className="mx-auto max-w-[1200px] h-[68px] px-4 sm:px-8 flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] gap-2 sm:gap-4 min-w-0">
        <a
          href="#overview"
          aria-label="Nebulyx home"
          className="focus-ring justify-self-start min-w-0 shrink inline-flex items-center rounded-full py-1"
        >
          <NebulyxLogo />
        </a>

        {/* Centered Google Flow Downflow Pill Navigation */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex justify-self-center items-center gap-0.5 rounded-full bg-[#ebeff5] dark:bg-[#161718] p-1 transition-colors duration-200"
        >
          {NAV_LINKS.map((item) => {
            const isActive = Boolean(item.id && resolvedActiveId === item.id);
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`focus-ring px-4 py-1.5 rounded-full text-[14px] font-normal leading-[1.33] whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? 'bg-white text-[#111318] dark:bg-white/[0.14] dark:text-white'
                    : 'text-[#111318]/70 hover:text-[#111318] hover:bg-black/[0.04] dark:text-white/70 dark:hover:text-white dark:hover:bg-white/[0.06]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Minimal One UI Quick-Top Pill + Theme Switcher + Primary Action CTA */}
        <div className="flex justify-self-end items-center gap-1.5 sm:gap-2 shrink-0">
          {scrolledDeep && (
            <a
              href="#overview"
              aria-label="Back to top"
              title="Back to top"
              className="focus-ring hidden sm:inline-grid place-items-center rounded-full hover:scale-105 active:scale-95 transition-transform"
            >
              <OneUiSquircle id="Top" size={34} active={false} />
            </a>
          )}
          <ThemeToggle />

          <button
            type="button"
            onClick={onBook}
            className="btn-primary h-9 sm:h-10 px-3.5 sm:px-5 text-[13px] sm:text-[14px] whitespace-nowrap"
          >
            Book a call
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            aria-controls="mobile-flow-nav"
            className="lg:hidden focus-ring w-9 h-9 rounded-full bg-[#ebeff5] dark:bg-[#161718] grid place-items-center text-[#111318] dark:text-white hover:bg-[#dfe5ef] dark:hover:bg-[#232528] transition-colors"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Panel */}
      {open && (
        <div
          id="mobile-flow-nav"
          className="lg:hidden mx-4 mb-3 rounded-[24px] bg-white dark:bg-[#161718] p-4 shadow-[0_18px_48px_rgba(17,19,24,0.12)] dark:shadow-none"
        >
          <div className="grid grid-cols-2 gap-1.5">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={navClick}
                className={`px-3.5 py-2.5 rounded-xl text-[14px] font-normal leading-[1.33] transition-colors ${
                  item.id && resolvedActiveId === item.id
                    ? 'bg-[#ebeff5] text-[#111318] dark:bg-white/[0.12] dark:text-white'
                    : 'text-[#111318]/75 hover:bg-[#ebeff5]/70 hover:text-[#111318] dark:text-white/75 dark:hover:bg-white/[0.06] dark:hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2">
            <a
              href="#overview"
              onClick={navClick}
              aria-label="Back to top"
              className="focus-ring w-10 h-10 rounded-full bg-[#ebeff5] dark:bg-[#23262d] grid place-items-center shrink-0"
            >
              <OneUiSquircle id="Top" size={30} active={false} />
            </a>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onBook();
              }}
              className="btn-primary h-10 flex-1 px-4 text-[14px]"
            >
              Book a scoping call
            </button>
          </div>
        </div>
      )}

      {/* Subtle architectural scroll progress line */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="pointer-events-none h-[2px] w-full origin-left bg-[#1a73e8] dark:bg-[#989aff] opacity-75"
      />
    </header>
  );
}
