// Browser "proctoring" for OA tests, using only standard browser APIs.
//
// Be honest about what this can do: a web page CANNOT block Alt+Tab, the Windows/Cmd key, Esc leaving full
// screen, screenshots from other apps, or a second device/phone. It can only DETECT that the page lost focus,
// left full screen or was hidden, and count that as a violation. The server keeps the real count and
// auto-submits at the limit; this hook only reports events.
import { useEffect, useMemo, useRef } from 'react';

export const DEDUPE_MS = 1500; // Alt+Tab fires blur + visibilitychange + fullscreenchange: count it once.

export const VIOLATION_TEXT = {
  fullscreen_exit: 'you left full screen',
  tab_switch: 'you switched to another tab or minimised the window',
  window_blur: 'you switched to another window or app',
  right_click: 'you right-clicked',
  copy_paste: 'you tried to copy, cut or paste',
  blocked_shortcut: 'you pressed a blocked shortcut',
  devtools_shortcut: 'you tried to open developer tools',
  page_reload: 'you reloaded or reopened the test page',
  navigation: 'you tried to leave the test page',
};

/* ---------------------------------------------------------------- full screen helpers (with the webkit fallback) */
export const fullscreenSupported = () =>
  typeof document !== 'undefined' && !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);

export const isFullscreen = () => !!(document.fullscreenElement || document.webkitFullscreenElement);

/** Must be called from a user click. Resolves true when the page is in full screen. */
export async function enterFullscreen() {
  if (isFullscreen()) return true;
  const el = document.documentElement;
  try {
    if (el.requestFullscreen) await el.requestFullscreen({ navigationUI: 'hide' });
    else if (el.webkitRequestFullscreen) await el.webkitRequestFullscreen();
    else return false;
  } catch {
    return false;
  }
  return isFullscreen();
}

export async function exitFullscreen() {
  try {
    if (document.fullscreenElement && document.exitFullscreen) await document.exitFullscreen();
    else if (document.webkitFullscreenElement && document.webkitExitFullscreen) await document.webkitExitFullscreen();
  } catch { /* already out */ }
}

/** OA tests need a laptop/desktop: a screen at least 1024 px wide and a mouse/trackpad (not touch-only). */
export function deviceCheck() {
  const width = Math.max(window.screen?.width || 0, window.innerWidth || 0);
  const touchOnly = window.matchMedia?.('(pointer: coarse)').matches && !window.matchMedia?.('(any-pointer: fine)').matches;
  return { ok: width >= 1024 && !touchOnly, width, touchOnly: !!touchOnly };
}

/* ---------------------------------------------------------------- the hook */
// e.code is layout-independent (Option on a Mac changes e.key, e.g. Cmd+Opt+I gives 'ˆ').
const letter = (e) => (/^Key[A-Z]$/.test(e.code || '') ? e.code.slice(3) : e.key || '').toLowerCase();

/** Classifies a keydown. Returns a violation type or null. */
function shortcutType(e) {
  const k = letter(e);
  const mod = e.ctrlKey || e.metaKey;
  if (e.key === 'F12') return 'devtools_shortcut';
  if (mod && (e.shiftKey || e.altKey) && ['i', 'j', 'c'].includes(k)) return 'devtools_shortcut'; // Ctrl+Shift+I/J/C, Cmd+Opt+I/J/C
  if (mod && !e.altKey && ['c', 'v', 'x', 'a', 'p', 's', 'u', 'r'].includes(k)) return 'blocked_shortcut';
  if (e.key === 'F5') return 'blocked_shortcut';
  return null;
}

/**
 * Listens for leaving the exam while `active` is true.
 * onViolation(type, details) is called at most once per DEDUPE_MS window.
 * The caller decides what to do (report to the server, show the warning modal).
 */
export function useProctor({ active, onViolation }) {
  const cb = useRef(onViolation);
  cb.current = onViolation;
  const last = useRef(0);
  const unloadingAt = useRef(0);

  useEffect(() => {
    if (!active) return undefined;
    const report = (type, details = {}) => {
      const now = Date.now();
      if (now - last.current < DEDUPE_MS) return;
      // The browser's own "Leave site?" dialog blurs the window; the reload itself is counted as page_reload.
      if ((type === 'window_blur' || type === 'tab_switch') && now - unloadingAt.current < 1000) return;
      last.current = now;
      cb.current(type, { ...details, at: new Date(now).toISOString() });
    };

    const onFullscreen = () => { if (!isFullscreen()) report('fullscreen_exit'); };
    const onVisibility = () => { if (document.visibilityState === 'hidden') report('tab_switch'); };
    const onBlur = () => report('window_blur');
    const onContext = (e) => { e.preventDefault(); report('right_click'); };
    const onClipboard = (e) => { e.preventDefault(); report('copy_paste', { event: e.type }); };
    const onKeyDown = (e) => {
      const type = shortcutType(e);
      if (!type) return;
      e.preventDefault();
      e.stopPropagation();
      report(type, { key: `${e.ctrlKey ? 'Ctrl+' : ''}${e.metaKey ? 'Cmd+' : ''}${e.shiftKey ? 'Shift+' : ''}${e.altKey ? 'Alt+' : ''}${e.key}` });
    };
    // PrintScreen usually only reaches the page on keyup (Windows) and cannot be prevented — only detected.
    const onKeyUp = (e) => { if (e.key === 'PrintScreen') report('blocked_shortcut', { key: 'PrintScreen' }); };
    const noSelect = (e) => e.preventDefault();
    const onBeforeUnload = (e) => {
      unloadingAt.current = Date.now();
      e.preventDefault();
      e.returnValue = '';
    };

    document.addEventListener('fullscreenchange', onFullscreen);
    document.addEventListener('webkitfullscreenchange', onFullscreen);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('blur', onBlur);
    document.addEventListener('contextmenu', onContext);
    document.addEventListener('copy', onClipboard);
    document.addEventListener('cut', onClipboard);
    document.addEventListener('paste', onClipboard);
    window.addEventListener('keydown', onKeyDown, true);
    window.addEventListener('keyup', onKeyUp, true);
    document.addEventListener('selectstart', noSelect);
    document.addEventListener('dragstart', noSelect);
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => {
      document.removeEventListener('fullscreenchange', onFullscreen);
      document.removeEventListener('webkitfullscreenchange', onFullscreen);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('blur', onBlur);
      document.removeEventListener('contextmenu', onContext);
      document.removeEventListener('copy', onClipboard);
      document.removeEventListener('cut', onClipboard);
      document.removeEventListener('paste', onClipboard);
      window.removeEventListener('keydown', onKeyDown, true);
      window.removeEventListener('keyup', onKeyUp, true);
      document.removeEventListener('selectstart', noSelect);
      document.removeEventListener('dragstart', noSelect);
      window.removeEventListener('beforeunload', onBeforeUnload);
    };
  }, [active]);

  /** Lets the caller count an event it detected itself (page reload, blocked navigation) through the same de-dupe. */
  return useMemo(() => ({
    report: (type, details = {}) => {
      const now = Date.now();
      if (now - last.current < DEDUPE_MS) return false;
      last.current = now;
      cb.current(type, { ...details, at: new Date(now).toISOString() });
      return true;
    },
  }), []);
}
