import { useEffect, useState } from 'react';

const STORAGE_KEY = 'rj-portfolio-theme';

/**
 * Dark mode is the default brand experience, but a light mode is available
 * for accessibility/preference. Persisted to localStorage, respects the
 * class strategy configured in tailwind.config.js.
 */
export function useTheme() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark';
    return localStorage.getItem(STORAGE_KEY) || 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.classList.toggle('light', theme === 'light');
    localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  return { theme, toggleTheme };
}
