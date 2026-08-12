import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../features/auth/AuthContext.jsx';
import { ErrorMessage } from '../components/Feedback.jsx';

export function RegisterPage() {
  const { register } = useAuth(); const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' }); const [error, setError] = useState(null); const [busy, setBusy] = useState(false);
  async function submit(event) { event.preventDefault(); setBusy(true); setError(null); try { await register(form); navigate('/'); } catch (nextError) { setError(nextError); } finally { setBusy(false); } }
  return <div className="auth-page"><section className="auth-panel"><div className="eyebrow">Start your path</div><h1>Build your full-stack foundation.</h1><p>One focused lesson at a time, from HTML to deployed Python applications.</p><form onSubmit={submit} className="auth-form"><label>Name<input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required autoComplete="name" /></label><label>Email<input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required autoComplete="email" /></label><label>Password <small>8+ characters</small><input type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} minLength="8" required autoComplete="new-password" /></label>{error && <ErrorMessage error={error} />}<button className="primary-button" disabled={busy}>{busy ? 'Creating your path…' : 'Create account'}</button></form><p className="auth-switch">Already learning? <Link to="/login">Sign in</Link></p></section></div>;
}
