import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../features/auth/AuthContext.jsx';
import { ErrorMessage } from '../components/Feedback.jsx';

export function LoginPage() {
  const { login } = useAuth(); const navigate = useNavigate(); const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' }); const [error, setError] = useState(null); const [busy, setBusy] = useState(false);
  async function submit(event) { event.preventDefault(); setBusy(true); setError(null); try { await login(form); navigate(location.state?.from?.pathname || '/'); } catch (nextError) { setError(nextError); } finally { setBusy(false); } }
  return <div className="auth-page"><section className="auth-panel"><div className="eyebrow">Welcome back</div><h1>Pick up where your curiosity left off.</h1><p>Sign in to resume your full-stack learning path.</p><form onSubmit={submit} className="auth-form"><label>Email<input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required autoComplete="email" /></label><label>Password<input type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} required autoComplete="current-password" /></label>{error && <ErrorMessage error={error} />}<button className="primary-button" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button></form><p className="auth-switch">New here? <Link to="/register">Create an account</Link></p></section></div>;
}
