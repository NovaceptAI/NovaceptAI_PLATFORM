import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { api } from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    const { ok, body } = await api.me();
    setUser(ok && body?.user ? body.user : null);
    setLoading(false);
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  const login = useCallback(async (email, password) => {
    const { ok, body } = await api.login(email, password);
    if (ok && body?.user) {
      setUser(body.user);
      return { ok: true };
    }
    return { ok: false, message: body?.message || 'Login failed.' };
  }, []);

  const loginWithUserid = useCallback(async (userid) => {
    const { ok, body } = await api.loginWithUserid(userid);
    if (ok && body?.user) {
      setUser(body.user);
      return { ok: true };
    }
    return { ok: false, message: body?.message || 'Login failed.' };
  }, []);

  const logout = useCallback(async () => {
    await api.logout();
    setUser(null);
    // Full-page redirect so every SPA (platform + tools) re-reads the now-cleared
    // session from scratch — avoids any stale in-memory auth state.
    window.location.assign('/login');
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, loginWithUserid, logout, refresh }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
