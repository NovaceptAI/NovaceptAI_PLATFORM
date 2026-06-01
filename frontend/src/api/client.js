// Platform identity API client. Talks to the platform backend at /api/auth/*.
// credentials:'include' so the shared `novacept_session` cookie is sent/stored.
const BASE = import.meta.env.VITE_API_BASE || '/api';

async function request(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  const res = await fetch(`${BASE}${path}`, {
    credentials: 'include',
    // Never read /auth/me etc. from the HTTP cache — a stale cached 200 would
    // make a logged-out user look authenticated after a full page load.
    cache: 'no-store',
    headers,
    ...options,
  });
  let body = null;
  try {
    body = await res.json();
  } catch {
    body = null;
  }
  return { ok: res.ok, status: res.status, body };
}

export const api = {
  login: (email, password) =>
    request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  loginWithUserid: (userid) =>
    request('/auth/login-userid', { method: 'POST', body: JSON.stringify({ userid }) }),
  logout: () => request('/auth/logout', { method: 'POST' }),
  me: () => request('/auth/me'),
};
