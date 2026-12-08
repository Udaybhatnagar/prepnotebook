import { useEffect, useState } from 'react';
import { Icon } from './ui.jsx';

const STORAGE_KEY = 'pn_theme';
const scheme = window.matchMedia('(prefers-color-scheme: dark)');
const root = document.documentElement;
const systemTheme = () => scheme.matches ? 'dark' : 'light';

function readPreference() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'dark' || saved === 'light' ? saved : null;
  } catch {
    return null;
  }
}

let preference = readPreference();

export function ThemeToggle() {
  const [theme, setTheme] = useState(() => preference ?? systemTheme());

  useEffect(() => {
    const followSystem = () => setTheme(preference ?? systemTheme());
    const syncStorage = (event) => {
      if (event.key !== STORAGE_KEY && event.key !== null) return;
      preference = readPreference();
      followSystem();
    };
    scheme.addEventListener('change', followSystem);
    window.addEventListener('storage', syncStorage);
    return () => {
      scheme.removeEventListener('change', followSystem);
      window.removeEventListener('storage', syncStorage);
    };
  }, []);

  useEffect(() => {
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content', getComputedStyle(root).getPropertyValue('--bg').trim(),
    );
  }, [theme]);

  const next = theme === 'dark' ? 'light' : 'dark';
  const label = `Switch to ${next} theme`;
  const toggle = () => {
    preference = next;
    try { localStorage.setItem(STORAGE_KEY, next); } catch { /* keep the in-page preference */ }
    setTheme(next);
  };
  return <button type="button" className="theme-toggle" aria-label={label} title={label} onClick={toggle}>
    <Icon name={next === 'light' ? 'sun' : 'moon'} size={19} />
  </button>;
}
