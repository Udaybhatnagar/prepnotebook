// Small shared helpers: router, API client, data hook, toasts.
import { useCallback, useEffect, useState } from 'react';

/* ------------------------------------------------------------------ router */
const NAV_EVENT = 'app:navigate';

let leaveGuard;
let historyIndex = Number(window.history.state?.pnIndex) || 0;
window.history.replaceState({ ...window.history.state, pnIndex: historyIndex }, '');

export function useUnsavedChanges(dirty) {
  useEffect(() => {
    if (!dirty) return undefined;
    const confirm = () => window.confirm('Discard your unsaved changes?');
    const warn = (event) => { event.preventDefault(); event.returnValue = ''; };
    leaveGuard = confirm;
    window.addEventListener('beforeunload', warn);
    return () => {
      if (leaveGuard === confirm) leaveGuard = undefined;
      window.removeEventListener('beforeunload', warn);
    };
  }, [dirty]);
}

// A custom leave guard: return false to block router navigation and the browser Back button.
// Used by the OA exam page, which shows its own "Submit and leave?" dialog instead of window.confirm.
export function useLeaveGuard(guard) {
  useEffect(() => {
    if (!guard) return undefined;
    leaveGuard = guard;
    return () => { if (leaveGuard === guard) leaveGuard = undefined; };
  }, [guard]);
}

export function navigate(to, { replace = false, ignoreGuard = false } = {}) {
  const next = new URL(to, window.location.href);
  const changingPage = next.pathname !== window.location.pathname || next.search !== window.location.search;
  if (changingPage && !ignoreGuard && leaveGuard && !leaveGuard()) return false;
  if (replace) window.history.replaceState({ pnIndex: historyIndex }, '', to);
  else window.history.pushState({ pnIndex: ++historyIndex }, '', to);
  window.dispatchEvent(new Event(NAV_EVENT));
  if (!to.includes('#')) window.scrollTo(0, 0);
  return true;
}

export function useLocation() {
  const read = () => ({ path: window.location.pathname, search: window.location.search, hash: window.location.hash });
  const [loc, setLoc] = useState(read);
  useEffect(() => {
    let current = read();
    let restoring = false;
    const update = () => { current = read(); setLoc(current); };
    const pop = (event) => {
      const nextIndex = event.state?.pnIndex;
      if (restoring) { restoring = false; return; }
      const next = read();
      if ((current.path !== next.path || current.search !== next.search) && leaveGuard && !leaveGuard()) {
        if (Number.isInteger(nextIndex) && nextIndex !== historyIndex) {
          restoring = true;
          window.history.go(historyIndex - nextIndex);
        } else {
          window.history.pushState({ pnIndex: historyIndex }, '', current.path + current.search + current.hash);
        }
        return;
      }
      if (Number.isInteger(nextIndex)) historyIndex = nextIndex;
      update();
    };
    window.addEventListener('popstate', pop);
    window.addEventListener(NAV_EVENT, update);
    return () => {
      window.removeEventListener('popstate', pop);
      window.removeEventListener(NAV_EVENT, update);
    };
  }, []);
  return loc;
}

export function matchPath(pattern, path) {
  const p = pattern.split('/').filter(Boolean);
  const a = path.split('/').filter(Boolean);
  if (p.length !== a.length) return null;
  const params = {};
  for (let i = 0; i < p.length; i++) {
    if (p[i].startsWith(':')) params[p[i].slice(1)] = decodeURIComponent(a[i]);
    else if (p[i] !== a[i]) return null;
  }
  return params;
}

export function Link({ to, children, onClick: onFollow, ...rest }) {
  const onClick = (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (navigate(to)) onFollow?.(e);
  };
  return <a href={to} onClick={onClick} {...rest}>{children}</a>;
}

export function ExternalLink({ href, children, ...rest }) {
  return <a href={href} target="_blank" rel="noreferrer" {...rest}>{children}</a>;
}

/* ------------------------------------------------------------------ API */
const BASE = import.meta.env?.VITE_API_URL || '/api';

async function request(path, options = {}) {
  let res;
  try {
    res = await fetch(BASE + path, { headers: { 'Content-Type': 'application/json' }, credentials: 'include', ...options });
  } catch {
    throw new Error('Can’t reach the server. Is the API running (npm run dev in /server)?');
  }
  const isJson = (res.headers.get('content-type') || '').includes('application/json');
  const data = isJson ? await res.json().catch(() => ({})) : {};
  if (res.status === 401 && !path.startsWith('/auth/')) setAuth({ user: null, ready: true });
  // The API always answers errors in JSON; a bare 5xx comes from the dev proxy or a gateway when the API is down or restarting.
  if (!isJson && res.status >= 500) {
    const err = new Error('Can’t reach the server right now (it may be restarting). Try again in a few seconds.');
    err.status = res.status;
    throw err;
  }
  if (!res.ok) {
    const err = new Error(data.error || `Request failed (${res.status})`);
    err.status = res.status;
    err.field = data.field;
    err.code = data.code;
    err.data = data;
    throw err;
  }
  return data;
}

const post = (path, body) => request(path, { method: 'POST', body: JSON.stringify(body || {}) });

export const adminCsvUrl = BASE + '/admin/users/export';
const send = (path, method, body) => request(path, { method, body: JSON.stringify(body || {}) });
const part = encodeURIComponent;
const content = (path, method, body) => method
  ? send('/admin/content' + path, method, body)
  : request('/admin/content' + path);
const sectionPath = (section) => `/sections/${part(section)}`;
const topicPath = (topic) => `/topics/${part(topic)}`;

export const api = {
  publicStats: () => request('/public/stats'),
  me: () => request('/auth/me'),
  login: (email, password) => post('/auth/login', { email, password }),
  signup: (name, email, password) => post('/auth/signup', { name, email, password }),
  logout: () => post('/auth/logout'),
  adminOverview: (days) => request(`/admin/overview?days=${part(days)}`),
  adminUsers: (q, sort, premiumOnly) => request(`/admin/users?q=${encodeURIComponent(q || '')}&sort=${encodeURIComponent(sort || 'active')}${premiumOnly ? '&premium=1' : ''}`),
  adminSetPremium: (id, data) => send(`/admin/users/${part(id)}/premium`, 'PUT', data),
  adminPremiumRequests: (status = 'pending') => request(`/admin/premium-requests?status=${part(status)}`),
  adminDecidePremium: (id, approve, data) => post(`/admin/premium-requests/${part(id)}/${approve ? 'approve' : 'decline'}`, data),
  adminUser: (id) => request(`/admin/users/${encodeURIComponent(id)}`),
  adminActivity: () => request('/admin/activity'),
  adminUserAction: (id, action, data) => action === 'delete'
    ? send(`/admin/users/${part(id)}`, 'DELETE', data)
    : post(`/admin/users/${part(id)}/${part(action)}`, data),
  adminSections: () => content('/sections'),
  adminSection: (section) => content(sectionPath(section)),
  saveSection: (section, data) => content(section ? sectionPath(section) : '/sections', section ? 'PUT' : 'POST', data),
  deleteSection: (section, confirmSlug) => content(sectionPath(section), 'DELETE', { confirmSlug }),
  reorderSection: (section, direction) => content(sectionPath(section) + '/reorder', 'POST', { direction }),
  adminTracks: (section, track, suffix, method, data) =>
    content(sectionPath(section) + '/tracks' + (track ? '/' + part(track) : '') + suffix, method, data),
  adminTopics: (section) => content(sectionPath(section) + '/topics'),
  adminTopic: (topic) => content(topicPath(topic)),
  saveTopic: (section, topic, data) => content(topic ? topicPath(topic) : sectionPath(section) + '/topics', topic ? 'PUT' : 'POST', data),
  deleteTopic: (topic, confirmSlug) => content(topicPath(topic), 'DELETE', { confirmSlug }),
  reorderTopic: (topic, direction) => content(topicPath(topic) + '/reorder', 'POST', { direction }),
  duplicateTopic: (topic, slug) => content(topicPath(topic) + '/duplicate', 'POST', { slug }),
  previewVideos: (videos) => content('/preview-videos', 'POST', { videos }),
  dashboard: () => request('/dashboard'),
  sections: () => request('/sections'),
  section: (slug) => request(`/sections/${encodeURIComponent(slug)}`),
  topic: (slug) => request(`/topics/${encodeURIComponent(slug)}`),
  dsa: () => request('/dsa'),
  dsaTopic: (slug) => request(`/dsa/${encodeURIComponent(slug)}`),
  companies: () => request('/companies'),
  company: (slug) => request(`/companies/${encodeURIComponent(slug)}`),
  revision: () => request('/revision'),
  search: (q) => request(`/search?q=${encodeURIComponent(q)}`),
  // Premium
  premiumStatus: () => request('/premium/status'),
  premiumRequest: (message) => post('/premium/request', { message }),
  resume: (withText) => request('/premium/resume' + (withText ? '?withText=1' : '')),
  uploadResume: (fileName, dataBase64) => post('/premium/resume', { fileName, dataBase64 }),
  deleteResume: () => send('/premium/resume', 'DELETE'),
  interviews: () => request('/premium/interviews'),
  interview: (id) => request(`/premium/interviews/${part(id)}`),
  startInterview: (data) => post('/premium/interviews', data),
  answerInterview: (id, data) => post(`/premium/interviews/${part(id)}/answer`, data),
  skipQuestion: (id) => post(`/premium/interviews/${part(id)}/skip`),
  finishInterview: (id) => post(`/premium/interviews/${part(id)}/finish`),
  roast: (data) => post('/premium/roast', data),
  roasts: () => request('/premium/roasts'),
  roastById: (id = 'latest') => request(`/premium/roasts/${part(id)}`),
  fix: (data) => post('/premium/fix', data),
  fixes: () => request('/premium/fixes'),
  fixById: (id = 'latest') => request(`/premium/fixes/${part(id)}`),
  setFixItem: (id, itemId, accepted) => send(`/premium/fix/${part(id)}/items/${part(itemId)}`, 'PATCH', { accepted }),
  regenerateFixItem: (id, itemId) => post(`/premium/fix/${part(id)}/items/${part(itemId)}/regenerate`),
  // OA tests
  oaSubjects: () => request('/oa/subjects'),
  oaTest: (testId) => request(`/oa/tests/${part(testId)}`),
  oaStart: (testId) => post(`/oa/tests/${part(testId)}/start`),
  oaAttempt: (id) => request(`/oa/attempts/${part(id)}`),
  oaAnswer: (id, data) => send(`/oa/attempts/${part(id)}/answer`, 'PUT', data),
  oaViolation: (id, type, details) => post(`/oa/attempts/${part(id)}/violation`, { type, details }),
  oaSubmit: (id, reason) => post(`/oa/attempts/${part(id)}/submit`, { reason }),
  oaResult: (id) => request(`/oa/attempts/${part(id)}/result`),
  oaHistory: () => request('/oa/history'),
  adminOaOverview: () => request('/admin/oa/overview'),
  adminOaAttempts: (userId) => request(`/admin/oa/users/${part(userId)}/attempts`),
  adminOaReset: (id) => post(`/admin/oa/attempts/${part(id)}/reset`, { confirm: true }),
  setProgress: (type, key, patch) =>
    request(`/progress/${type}/${encodeURIComponent(key)}`, { method: 'PUT', body: JSON.stringify(patch) }),
};

/* ------------------------------------------------------------------ auth store */
// One tiny global store: { ready, user }. ready=false until /auth/me answers.
let authState = { ready: false, user: null };
const authListeners = new Set();
export function setAuth(next) {
  authState = { ...authState, ...next };
  authListeners.forEach((fn) => fn(authState));
}
export function useAuth() {
  const [state, setState] = useState(authState);
  useEffect(() => {
    authListeners.add(setState);
    setState(authState);
    return () => authListeners.delete(setState);
  }, []);
  return state;
}
/* ------------------------------------------------------------------ premium status (for nav chips) */
// Pages trust the server's `locked` flags; this cached copy only drives small hints like the ★ nav chip.
let premiumState = { userId: null, loaded: false, premium: false, at: 0 };
const premiumListeners = new Set();
let premiumInflight = null;
export function refreshPremium(force = false) {
  const uid = authState.user?.id || null;
  if (!uid) return Promise.resolve(premiumState);
  if (!force && premiumState.userId === uid && Date.now() - premiumState.at < 30_000) return Promise.resolve(premiumState);
  if (premiumInflight) return premiumInflight;
  premiumInflight = api.premiumStatus()
    .then((s) => { premiumState = { userId: uid, loaded: true, premium: !!s.premium, at: Date.now() }; })
    .catch(() => {})
    .finally(() => { premiumInflight = null; premiumListeners.forEach((fn) => fn(premiumState)); });
  return premiumInflight;
}
export function usePremium() {
  const [state, setState] = useState(premiumState);
  const { user } = useAuth();
  const path = typeof window === 'undefined' ? '' : window.location.pathname;
  useEffect(() => {
    premiumListeners.add(setState);
    return () => premiumListeners.delete(setState);
  }, []);
  useEffect(() => { if (user) refreshPremium(); }, [user, path]);
  const fresh = state.userId === (user?.id || null);
  return { loaded: fresh && state.loaded, premium: fresh && state.premium };
}

export function loadMe() {
  return api.me().then(({ user }) => setAuth({ user, ready: true })).catch(() => setAuth({ user: null, ready: true }));
}
export async function logout() {
  if (leaveGuard && !leaveGuard()) return;
  try { await api.logout(); } catch { /* ignore */ }
  setAuth({ user: null, ready: true });
  navigate('/', { replace: true, ignoreGuard: true });
}

/* ------------------------------------------------------------------ data hook */
export function useApi(fn, deps) {
  const [state, setState] = useState({ loading: true, data: null, error: null });
  const [version, setVersion] = useState(0);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const load = useCallback(fn, deps);
  useEffect(() => {
    let alive = true;
    setState((s) => ({ ...s, loading: true, error: null }));
    load()
      .then((data) => alive && setState({ loading: false, data, error: null }))
      .catch((error) => alive && setState({ loading: false, data: null, error }));
    return () => { alive = false; };
  }, [load, version]);
  const setData = useCallback((updater) => {
    setState((s) => ({ ...s, data: typeof updater === 'function' ? updater(s.data) : updater }));
  }, []);
  const reload = useCallback(() => setVersion((current) => current + 1), []);
  return { ...state, setData, reload };
}

/* ------------------------------------------------------------------ toasts */
export function notify(message, kind = 'info') {
  window.dispatchEvent(new CustomEvent('app:toast', { detail: { message, kind } }));
}

export function Toasts() {
  const [toast, setToast] = useState(null);
  useEffect(() => {
    let timer;
    const on = (e) => {
      setToast(e.detail);
      clearTimeout(timer);
      timer = setTimeout(() => setToast(null), 3200);
    };
    window.addEventListener('app:toast', on);
    return () => { window.removeEventListener('app:toast', on); clearTimeout(timer); };
  }, []);
  if (!toast) return null;
  return <div className={`toast ${toast.kind === 'error' ? 'error' : ''}`} role="status">{toast.message}</div>;
}

/* ------------------------------------------------------------------ progress helper */
// Optimistically apply a patch to local state, save it, and roll back on failure.
export async function saveProgress(type, key, patch, apply, revert) {
  apply();
  try {
    await api.setProgress(type, key, patch);
    window.dispatchEvent(new Event('app:progress'));
  } catch (err) {
    revert();
    notify(err.message, 'error');
  }
}

export const ytSearch = (q) => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q).replace(/%20/g, '+');
export const leetcode = (slug) => `https://leetcode.com/problems/${slug}/`;
export const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);

// Track pathnames only; search terms and anchors stay in the browser.
export function trackPage(path) {
  if (/^\/admin(?:\/|$)/i.test(path)) return;
  try {
    let visitorId = localStorage.getItem('pn_visitor');
    if (!visitorId) {
      visitorId = Array.from(crypto.getRandomValues(new Uint8Array(16)), (value) => value.toString(16).padStart(2, '0')).join('');
      localStorage.setItem('pn_visitor', visitorId);
    }
    fetch(BASE + '/track', {
      method: 'POST', credentials: 'include', keepalive: true,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ path, visitorId, referrer: document.referrer }),
    }).catch(() => {});
  } catch { /* Views never block navigation. */ }
}
