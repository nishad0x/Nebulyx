import { useEffect, useState } from 'react';

const STORAGE_KEY = 'nebulyx-theme';

export function getDocumentTheme() {
  if (typeof document === 'undefined') return 'dark';
  return document.documentElement.classList.contains('light') ? 'light' : 'dark';
}

export function setDocumentTheme(nextTheme) {
  const next = nextTheme === 'light' ? 'light' : 'dark';
  if (typeof window !== 'undefined' && typeof window.__nebulyxApplyTheme === 'function') {
    window.__nebulyxApplyTheme(next, true);
    return next;
  }
  if (typeof document !== 'undefined') {
    const root = document.documentElement;
    root.classList.remove('dark', 'light');
    root.classList.add(next);
    root.style.colorScheme = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore restricted storage contexts
    }
    window.dispatchEvent(new CustomEvent('nebulyx-theme-change', { detail: next }));
  }
  return next;
}

export function useTheme() {
  const [theme, setTheme] = useState(getDocumentTheme);

  useEffect(() => {
    setTheme(getDocumentTheme());
    const onThemeChange = (e) => {
      if (e?.detail === 'light' || e?.detail === 'dark') {
        setTheme(e.detail);
      } else {
        setTheme(getDocumentTheme());
      }
    };
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY) {
        const synced = e.newValue === 'light' ? 'light' : 'dark';
        if (typeof window.__nebulyxApplyTheme === 'function') {
          window.__nebulyxApplyTheme(synced, false);
        }
        setTheme(synced);
      }
    };

    window.addEventListener('nebulyx-theme-change', onThemeChange);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener('nebulyx-theme-change', onThemeChange);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const toggle = () => {
    const next = getDocumentTheme() === 'light' ? 'dark' : 'light';
    setDocumentTheme(next);
    setTheme(next);
    return next;
  };

  return { theme, setTheme: setDocumentTheme, toggle };
}
