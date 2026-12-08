import { useState } from 'react';
import { Link, api, navigate, setAuth } from '../lib.jsx';
import { ThemeToggle } from '../theme.jsx';

function Side() {
  return (
    <aside className="auth-side">
      <div className="auth-brand-row">
        <Link to="/" className="brand"><span className="brand-mark">&gt;_</span>prepnotebook</Link>
        <ThemeToggle />
      </div>
      <div className="hide-sm">
        <h2>Interview prep that<br />feels simple.</h2>
        <ul>
          <li>Lessons in simple English with a Hinglish summary</li>
          <li>Hindi videos playing right next to each topic</li>
          <li>DSA roadmap + company-wise LeetCode lists</li>
          <li>Your progress, tags and streak saved to your account</li>
        </ul>
      </div>
    </aside>
  );
}

function PasswordField({ id, value, onChange, autoComplete, hint }) {
  const [show, setShow] = useState(false);
  return (
    <div className="field">
      <label htmlFor={id}>Password</label>
      <div className="pw">
        <input id={id} type={show ? 'text' : 'password'} value={value} onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete} required minLength={autoComplete === 'new-password' ? 8 : undefined} />
        <button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>{show ? 'Hide' : 'Show'}</button>
      </div>
      {hint && <span className="hint">{hint}</span>}
    </div>
  );
}

function useSubmit(action, next) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const { user } = await action();
      setAuth({ user, ready: true });
      navigate(next && next.startsWith('/') && !next.startsWith('//') ? next : '/dashboard', { replace: true });
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };
  return { busy, error, submit };
}

export function Login({ query }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { busy, error, submit } = useSubmit(() => api.login(email, password), query.next);
  return (
    <div className="auth-wrap">
      <Side />
      <main className="auth-main">
        <form className="auth-card" onSubmit={submit} noValidate={false}>
          <div>
            <h1>Log in</h1>
            <p>Continue your interview preparation.</p>
          </div>
          {error && <div className="form-error" role="alert">{error}</div>}
          <div className="field">
            <label htmlFor="login-email">Email</label>
            <input id="login-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required autoFocus />
          </div>
          <PasswordField id="login-password" value={password} onChange={setPassword} autoComplete="current-password" />
          <button type="submit" className="btn lg block" disabled={busy}>{busy ? 'Logging in…' : 'Log in'}</button>
          <p className="small muted" style={{ margin: 0 }}>
            New here? <Link to={`/signup${query.next ? `?next=${encodeURIComponent(query.next)}` : ''}`}>Create a free account</Link>
          </p>
        </form>
      </main>
    </div>
  );
}

export function Signup({ query }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { busy, error, submit } = useSubmit(() => api.signup(name, email, password), query.next);
  return (
    <div className="auth-wrap">
      <Side />
      <main className="auth-main">
        <form className="auth-card" onSubmit={submit}>
          <div>
            <h1>Create your account</h1>
            <p>Save your progress and build a daily practice routine.</p>
          </div>
          {error && <div className="form-error" role="alert">{error}</div>}
          <div className="field">
            <label htmlFor="su-name">Your name</label>
            <input id="su-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required minLength={2} autoFocus />
          </div>
          <div className="field">
            <label htmlFor="su-email">Email</label>
            <input id="su-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
          </div>
          <PasswordField id="su-password" value={password} onChange={setPassword} autoComplete="new-password" hint="At least 8 characters." />
          <button type="submit" className="btn lg block" disabled={busy}>{busy ? 'Creating account…' : 'Create account'}</button>
          <p className="small muted" style={{ margin: 0 }}>
            Already have an account? <Link to={`/login${query.next ? `?next=${encodeURIComponent(query.next)}` : ''}`}>Log in</Link>
          </p>
        </form>
      </main>
    </div>
  );
}
