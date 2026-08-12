import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { authApi, setAccessToken } from '../../services/api.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    authApi.refresh().then(({ user: nextUser, accessToken }) => { setAccessToken(accessToken); setUser(nextUser); }).catch(() => setAccessToken(null)).finally(() => setReady(true));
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
