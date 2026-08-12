import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { authApi, setAccessToken } from '../../services/api.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    authApi.refresh().then(({ user: nextUser, accessToken }) => { setAccessToken(accessToken); setUser(nextUser); }).catch(() => setAccessToken(null)).finally(() => setReady(true));
  }, []);

  // Keep auth state in sync when the api layer silently renews an expired
  // access token, or when a renewal fails and the session is truly over.
  useEffect(() => {
    const onRefreshed = (event) => setUser(event.detail.user);
    const onExpired = () => { setAccessToken(null); setUser(null); };
    window.addEventListener('auth:refreshed', onRefreshed);
    window.addEventListener('auth:session-expired', onExpired);
    return () => {
      window.removeEventListener('auth:refreshed', onRefreshed);
      window.removeEventListener('auth:session-expired', onExpired);
    };
  }, []);

  const value = useMemo(() => ({
    user, ready,
    async login(credentials) { const data = await authApi.login(credentials); setAccessToken(data.accessToken); setUser(data.user); return data.user; },
    async register(details) { const data = await authApi.register(details); setAccessToken(data.accessToken); setUser(data.user); return data.user; },
    async logout() { await authApi.logout(); setAccessToken(null); setUser(null); },
  }), [user, ready]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
