import React, { useEffect, useRef } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../utils/theme';

/**
 * Minimal architectural dark/light theme switcher.
 * Uses CSS class visibility on html.dark / html.light so SSR static pages
 * and hydrated React SPA pages render identically with zero mismatch.
 */
export default function ThemeToggle({ className = '', size = 'md' }) {
  const { toggle } = useTheme();
  const btnRef = useRef(null);
  const dims = size === 'sm' ? 'w-8 h-8' : 'w-9 h-9 sm:w-10 sm:h-10';

  useEffect(() => {
    if (btnRef.current) {
      btnRef.current.dataset.themeReact = '1';
    }
  }, []);

  return (
    <button
      ref={btnRef}
      type="button"
      data-theme-toggle="true"
      onClick={toggle}
      aria-label="Toggle color theme"
      title="Toggle color theme"
      className={`theme-toggle-btn focus-ring relative inline-flex items-center justify-center rounded-full shrink-0 transition-colors duration-200 ${dims} ${className}`}
    >
      <Sun
        aria-hidden="true"
        strokeWidth={1.9}
        className="theme-icon-sun w-[17px] h-[17px] transition-transform duration-300"
      />
      <Moon
        aria-hidden="true"
        strokeWidth={1.9}
        className="theme-icon-moon w-[17px] h-[17px] transition-transform duration-300"
      />
    </button>
  );
}
