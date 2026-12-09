import { useEffect, useRef, useState } from 'react';
import { Link, Toasts, api, loadMe, logout, matchPath, navigate, useAuth, useLocation, usePremium, trackPage } from './lib.jsx';
import { Brand, BrandMark, Icon } from './ui.jsx';
import { ThemeToggle } from './theme.jsx';
import Landing from './pages/Landing.jsx';
import { Login, Signup } from './pages/Auth.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Learn from './pages/Learn.jsx';
import TcsPrep, { TcsTrack } from './pages/tcs/TcsPrep.jsx';
import Section from './pages/Section.jsx';
import Lesson from './pages/Lesson.jsx';
import DsaHome from './pages/DsaHome.jsx';
import DsaTopic from './pages/DsaTopic.jsx';
import Companies from './pages/Companies.jsx';
import Company from './pages/Company.jsx';
import Revision from './pages/Revision.jsx';
import Search from './pages/Search.jsx';
import Admin, { AdminUsers } from './pages/Admin.jsx';
import AdminUser from './pages/AdminUser.jsx';
import { AdminContent, AdminSection, AdminLesson } from './pages/admin/Content.jsx';
import PremiumHome from './pages/premium/Home.jsx';
import PremiumInterview from './pages/premium/Interview.jsx';
import PremiumReport from './pages/premium/Report.jsx';
import PremiumRoast from './pages/premium/Roast.jsx';
import PremiumFix from './pages/premium/Fix.jsx';
import PremiumUpgrade from './pages/premium/Upgrade.jsx';
import OaHome, { OaHistory } from './oa/Home.jsx';
import OaInstructions from './oa/Instructions.jsx';
import OaExam from './oa/Exam.jsx';
import OaResult from './oa/Result.jsx';

// [pattern, component, access]  access: 'public' | 'guest' (logged-out only) | 'user' | 'admin'
const ROUTES = [
  ['/', Landing, 'guest'],
  ['/login', Login, 'guest'],
  ['/signup', Signup, 'guest'],
  ['/dashboard', Dashboard, 'user'],
  ['/learn', Learn, 'user'],
  ['/learn/tcs-prep', TcsPrep, 'user'],
  ['/learn/tcs-prep/:track', TcsTrack, 'user'],
  ['/learn/:section', Section, 'user'],
  ['/learn/:section/:topic', Lesson, 'user'],
  ['/dsa', DsaHome, 'user'],
  ['/dsa/:topic', DsaTopic, 'user'],
  ['/companies', Companies, 'user'],
  ['/companies/:company', Company, 'user'],
  ['/revision', Revision, 'user'],
  ['/search', Search, 'user'],
  ['/premium', PremiumHome, 'user'],
  ['/premium/interview/:id', PremiumInterview, 'user'],
  ['/premium/report/:id', PremiumReport, 'user'],
  ['/premium/roast', PremiumRoast, 'user'],
  ['/premium/fix', PremiumFix, 'user'],
  ['/premium/upgrade', PremiumUpgrade, 'user'],
  ['/oa', OaHome, 'user'],
  ['/oa/history', OaHistory, 'user'],
  ['/oa/attempt/:id', OaExam, 'user'],
  ['/oa/result/:id', OaResult, 'user'],
  ['/oa/:subject/:number', OaInstructions, 'user'],
  ['/admin', Admin, 'admin'],
  ['/admin/users', AdminUsers, 'admin'],
  ['/admin/content', AdminContent, 'admin'],
  ['/admin/content/:section', AdminSection, 'admin'],
  ['/admin/content/:section/lessons/new', AdminLesson, 'admin'],
  ['/admin/content/:section/lessons/:topic/edit', AdminLesson, 'admin'],
  ['/admin/users/:id', AdminUser, 'admin'],
];

function useRevisionCount(enabled) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!enabled) return undefined;
    const load = () => api.revision().then((items) => setCount(items.filter((i) => i.revision).length)).catch(() => {});
    load();
    window.addEventListener('app:progress', load);
    return () => window.removeEventListener('app:progress', load);
  }, [enabled]);
  return count;
}

function UserMenu({ user }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const close = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('mousedown', close); document.removeEventListener('keydown', esc); };
  }, [open]);
  return (
    <div className="user-menu" ref={ref}>
      <button type="button" className="avatar-btn" aria-haspopup="menu" aria-expanded={open} aria-label="Account menu" onClick={() => setOpen(!open)}>
        <span className="avatar">{(user.name || '?').trim()[0].toUpperCase()}</span>
      </button>
      {open && (
        <div className="menu" role="menu">
          <div className="who"><b>{user.name}</b><span>{user.email}</span></div>
          <Link to="/dashboard" role="menuitem" onClick={() => setOpen(false)}>Dashboard</Link>
          <Link to="/revision" role="menuitem" onClick={() => setOpen(false)}>My revision list</Link>
          {user.role === 'admin' && <Link to="/admin" role="menuitem" onClick={() => setOpen(false)}>Admin panel</Link>}
          <button type="button" role="menuitem" onClick={logout}>Log out</button>
        </div>
      )}
    </div>
  );
}

function Header({ path, user }) {
  const revisionCount = useRevisionCount(!!user);
  const premium = usePremium();
  // Company-wise practice and OA tests are Premium-only, so their tabs are shown only to Premium users.
  const isPremium = premium.loaded && premium.premium;
  const [q, setQ] = useState('');
  const [navOpen, setNavOpen] = useState(false);
  const navToggle = useRef(null);
  const navRef = useRef(null);
  const inputRef = useRef(null);
  const active = (prefix) => path === prefix || path.startsWith(prefix + '/');
  const navLink = (prefix) => ({
    to: prefix, className: active(prefix) ? 'active' : '',
    'aria-current': active(prefix) ? 'page' : undefined,
  });
  useEffect(() => { setNavOpen(false); }, [path]);
  useEffect(() => {
    if (navOpen) navRef.current?.querySelector('a')?.focus({ preventScroll: true });
  }, [navOpen]);
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && navOpen) {
        setNavOpen(false);
        navToggle.current?.focus();
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); inputRef.current?.focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [navOpen]);
  const submit = (e) => {
    e.preventDefault();
    if (q.trim()) navigate(`/search?q=${encodeURIComponent(q.trim())}`);
  };
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Brand to="/dashboard" />
        <nav ref={navRef} id="primary-navigation" className={`nav ${navOpen ? 'is-open' : ''}`} aria-label="Main">
          <Link {...navLink('/dashboard')}>Dashboard</Link>
          <Link {...navLink('/learn')}>Learn</Link>
          <Link {...navLink('/dsa')}>DSA</Link>
          {isPremium && <Link {...navLink('/companies')}>Companies</Link>}
          {isPremium && <Link {...navLink('/oa')}>OA Tests</Link>}
          <Link {...navLink('/revision')}>
            Revision {revisionCount > 0 && <span className="count-pill">{revisionCount}</span>}
          </Link>
          <Link {...navLink('/premium')} className={`premium-link ${active('/premium') ? 'active' : ''}`}>★ Premium</Link>
          {user.role === 'admin' && <Link {...navLink('/admin')} className={`admin-link ${active('/admin') ? 'active' : ''}`}>Admin</Link>}
        </nav>
        <form className="search-box" role="search" onSubmit={submit}>
          <Icon name="search" />
          <label htmlFor="global-search" className="sr-only">Search</label>
          <input id="global-search" ref={inputRef} type="search" placeholder="Search lessons, questions, problems"
            value={q} onChange={(e) => setQ(e.target.value)} />
          <kbd aria-hidden="true">⌘K</kbd>
        </form>
        <div className="header-actions">
          <ThemeToggle />
          <UserMenu user={user} />
          <button ref={navToggle} type="button" className="nav-toggle" aria-controls="primary-navigation"
            aria-expanded={navOpen} aria-label={navOpen ? 'Close navigation' : 'Open navigation'}
            onClick={() => setNavOpen(!navOpen)}>
            <Icon name={navOpen ? 'close' : 'menu'} size={19} />
          </button>
        </div>
      </div>
    </header>
  );
}

function NotFound({ user }) {
  return (
    <div className="page">
      {!user && <div className="auth-brand-row">
        <Brand />
        <ThemeToggle />
      </div>}
      <div className="card state">
        <div className="eyebrow accent">404</div>
        <h2>Page not found</h2>
        <p>That page doesn’t exist.</p>
        <Link to={user ? '/dashboard' : '/'} className="btn">{user ? 'Go to dashboard' : 'Go home'}</Link>
      </div>
    </div>
  );
}

function Forbidden() {
  return (
    <div className="page">
      <div className="card state">
        <h2>Admins only</h2>
        <p>You need an administrator account to open this page.</p>
        <Link to="/dashboard" className="btn">Back to dashboard</Link>
      </div>
    </div>
  );
}

export default function App() {
  const loc = useLocation();
  const auth = useAuth();
  const user = auth.user;
  const trackedLocation = useRef(null);

  useEffect(() => { loadMe(); }, []);

  let Page = NotFound;
  let params = {};
  let access = 'public';
  for (const [pattern, Component, a] of ROUTES) {
    const m = matchPath(pattern, loc.path);
    if (m) { Page = Component; params = m; access = a; break; }
  }
  const query = Object.fromEntries(new URLSearchParams(loc.search));

  // Redirects once we know who the user is
  const needLogin = auth.ready && !user && (access === 'user' || access === 'admin');
  const guestOnly = auth.ready && user && access === 'guest';
  useEffect(() => {
    if (!auth.ready || needLogin || guestOnly || trackedLocation.current === loc) return;
    trackedLocation.current = loc;
    trackPage(loc.path);
  }, [auth.ready, needLogin, guestOnly, loc]);

  useEffect(() => {
    if (needLogin) navigate(`/login?next=${encodeURIComponent(loc.path + loc.search + loc.hash)}`, { replace: true, ignoreGuard: true });
    else if (guestOnly) navigate(query.next && query.next.startsWith('/') && !query.next.startsWith('//') ? query.next : '/dashboard', { replace: true });
  }, [needLogin, guestOnly]); // eslint-disable-line react-hooks/exhaustive-deps

  // Lessons handle their own anchors after the article has loaded.
  useEffect(() => {
    if (!loc.hash || Page === Lesson) return undefined;
    let id;
    try { id = decodeURIComponent(loc.hash.slice(1)); } catch { return undefined; }
    let tries = 0;
    const timer = setInterval(() => {
      const el = document.getElementById(id);
      if (el || ++tries > 20) {
        clearInterval(timer);
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
    return () => clearInterval(timer);
  }, [loc.path, loc.hash, Page]);

  useEffect(() => {
    const titles = { '/': 'learn, practise, get hired', '/login': 'Log in', '/signup': 'Create account', '/dashboard': 'Dashboard', '/admin': 'Admin',
      '/premium': 'Premium', '/premium/roast': 'Roast my resume', '/premium/fix': 'Fix my resume', '/premium/upgrade': 'Get Premium',
      '/oa': 'OA tests', '/oa/history': 'OA history' };
    document.title = `PrepNotebook — ${titles[loc.path] || 'Interview prep'}`;
  }, [loc.path]);

  if (!auth.ready || needLogin || guestOnly) {
    return <div className="full-center" aria-busy="true"><BrandMark /><span className="sr-only">Loading PrepNotebook</span></div>;
  }

  // Public / guest pages render without the app chrome
  if (access === 'guest' || (!user && access === 'public')) {
    return (
      <>
        {Page === NotFound ? <NotFound user={null} /> : <Page params={params} query={query} />}
        <Toasts />
      </>
    );
  }

  // The exam is distraction-free: no site header or footer.
  if (Page === OaExam) {
    return (
      <>
        <main className="exam-surface"><Page key={loc.path} params={params} query={query} user={user} /></main>
        <Toasts />
      </>
    );
  }

  return (
    <>
      <Header path={loc.path} user={user} />
      <main className={access === 'admin' ? 'admin-surface' : Page === Lesson ? 'lesson-surface' : undefined}>
        {access === 'admin' && user.role !== 'admin'
          ? <Forbidden />
          : <Page key={loc.path} params={params} query={query} hash={loc.hash} user={user} />}
      </main>
      <footer className="footer">
        prepnotebook · videos belong to their creators · problems link to LeetCode
      </footer>
      <Toasts />
    </>
  );
}
