import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from './AuthContext';
import './LoginPage.css';

export default function LoginPage() {
  const { login, loginWithUserid, user } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  // ?from= is set by AuthGate (this SPA) and by the tools' 401 redirect.
  // Default to the platform console.
  const redirectTo = searchParams.get('from') || '/console';

  const [mode, setMode] = useState('password'); // 'password' | 'userid'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userid, setUserid] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Tools (novastudy, …) are separate SPAs, so returning to them needs a full
  // page load. Console + marketing routes live in this SPA → client nav.
  const goTo = (dest) => {
    if (dest.startsWith('/console')) {
      navigate(dest, { replace: true });
    } else {
      window.location.assign(dest);
    }
  };

  if (user) {
    goTo(redirectTo);
    return null;
  }

  const switchMode = (next) => {
    setMode(next);
    setError('');
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    const res =
      mode === 'password'
        ? await login(email.trim().toLowerCase(), password)
        : await loginWithUserid(userid.trim());
    setSubmitting(false);
    if (res.ok) {
      goTo(redirectTo);
    } else {
      setError(res.message);
    }
  };

  return (
    <div className="np-login-page">
      <form className="np-login-card" onSubmit={onSubmit}>
        <div className="np-login-eyebrow">Novacept AI</div>
        <h1>Sign in</h1>

        <div className="np-login-banner" role="note">
          <strong>Testing phase.</strong> Closed access — accounts are provisioned by
          administrators.
        </div>

        <div className="np-login-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'password'}
            className={`np-login-tab ${mode === 'password' ? 'is-active' : ''}`}
            onClick={() => switchMode('password')}
          >
            Email &amp; password
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'userid'}
            className={`np-login-tab ${mode === 'userid' ? 'is-active' : ''}`}
            onClick={() => switchMode('userid')}
          >
            User ID
          </button>
        </div>

        {mode === 'password' ? (
          <>
            <label>
              <span>Email</span>
              <input
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>

            <label>
              <span>Password</span>
              <input
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>
          </>
        ) : (
          <label>
            <span>User ID</span>
            <input
              type="text"
              autoComplete="username"
              required
              placeholder="e.g. admin@novaceptai"
              value={userid}
              onChange={(e) => setUserid(e.target.value)}
            />
            <small className="np-login-hint">
              Only pre-approved testing IDs are accepted during this phase.
            </small>
          </label>
        )}

        {error && <div className="np-login-error">{error}</div>}

        <button type="submit" disabled={submitting}>
          {submitting ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </div>
  );
}
