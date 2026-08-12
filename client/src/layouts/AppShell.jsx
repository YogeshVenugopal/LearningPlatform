import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../features/auth/AuthContext.jsx';
import { SearchBar } from '../components/SearchBar.jsx';

export function AppShell() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  async function signOut() { await logout(); navigate('/'); }
  return <><header className="topbar"><NavLink className="brand" to="/">pathway<span>.</span></NavLink><div className="desktop-search"><SearchBar compact /></div><nav><NavLink to="/case-study">Case Study</NavLink>{user ? <><NavLink to="/library">Library</NavLink>{user.role === 'ADMIN' && <NavLink to="/admin">Admin</NavLink>}<button className="text-button" onClick={signOut}>Sign out</button></> : <><NavLink to="/login">Sign in</NavLink><NavLink className="nav-cta" to="/register">Start learning</NavLink></>}</nav></header><main className="page"><Outlet /></main></>;
}
