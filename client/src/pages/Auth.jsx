import { useState } from 'react';
import { Link, api, navigate, setAuth } from '../lib.jsx';
import { ThemeToggle } from '../theme.jsx';
import { Brand, Icon } from '../ui.jsx';

function PasswordField({ signingUp }) {
  const [show, setShow] = useState(false);
  const hintId = signingUp ? 'auth-password-hint' : undefined;

  return (
    <div className="field">
      <label htmlFor="auth-password">Password</label>
      <div className="auth-input auth-password">
        <Icon name="lock" size={17} />
        <input id="auth-password" name="password" type={show ? 'text' : 'password'} required
          autoComplete={signingUp ? 'new-password' : 'current-password'} minLength={signingUp ? 8 : undefined}
          aria-describedby={hintId} />
        <button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>
          {show ? 'Hide' : 'Show'}
        </button>
      </div>
      {signingUp && <span id={hintId} className="hint">Use at least 8 characters.</span>}
    </div>
  );
}

function AuthPage({ next, signingUp = false }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const nextQuery = next ? `?next=${encodeURIComponent(next)}` : '';
  const submitLabel = signingUp ? 'Create account' : 'Log in';
  const pendingLabel = signingUp ? 'Creating account…' : 'Logging in…';

  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    const data = new FormData(e.currentTarget);
    const email = data.get('email');
    const password = data.get('password');
    setBusy(true);
    setError('');
    try {
      const { user } = signingUp ? await api.signup(data.get('name'), email, password) : await api.login(email, password);
      setAuth({ user, ready: true });
      navigate(next && next.startsWith('/') && !next.startsWith('//') ? next : '/dashboard', { replace: true });
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <div className="auth-wrap">
      <main className="auth-main">
        <section className="auth-card" aria-labelledby="auth-title">
          <div className="auth-brand-row">
            <Brand />
            <ThemeToggle />
          </div>
          <div className="auth-intro">
            <h1 id="auth-title">{signingUp ? 'Create your account' : 'Welcome back'}</h1>
            <p>{signingUp ? 'Start learning and save your progress as you go.' : 'Log in to continue your interview prep.'}</p>
          </div>
          <form className="auth-form" aria-labelledby="auth-title" onSubmit={submit}>
            {error && <div className="form-error" role="alert">{error}</div>}
            {signingUp && <div className="field">
              <label htmlFor="auth-name">Your name</label>
              <div className="auth-input">
                <Icon name="user" size={17} />
                <input id="auth-name" name="name" autoComplete="name" minLength={2} required />
              </div>
            </div>}
            <div className="field">
              <label htmlFor="auth-email">Email address</label>
              <div className="auth-input">
                <Icon name="mail" size={17} />
                <input id="auth-email" name="email" type="email" autoComplete={signingUp ? 'email' : 'username'} placeholder="you@example.com" required />
              </div>
            </div>
            <PasswordField signingUp={signingUp} />
            <button type="submit" className="btn auth-submit" disabled={busy}>
              {busy ? pendingLabel : submitLabel}
              {!busy && <Icon name="arrow" size={18} />}
            </button>
          </form>
          <p className="auth-alternative">
            {signingUp ? 'Already have an account?' : 'New to PrepNotebook?'}{' '}
            <Link to={`${signingUp ? '/login' : '/signup'}${nextQuery}`}>{signingUp ? 'Log in' : 'Sign up'}</Link>
          </p>
        </section>

        <aside className="auth-cover" aria-labelledby="auth-cover-title">
          <div>
            <h2 id="auth-cover-title">{signingUp ? 'Build your study notebook.' : 'Your prep picks up here.'}</h2>
            <p>{signingUp ? 'Track lessons, coding practice, and topics you want to review.' : 'Return to your lessons, solved problems, and revision list.'}</p>
          </div>
          <div className="auth-cover-art" aria-hidden="true" />
        </aside>
      </main>
    </div>
  );
}

export function Login({ query }) {
  return <AuthPage next={query.next} />;
}

export function Signup({ query }) {
  return <AuthPage next={query.next} signingUp />;
}
