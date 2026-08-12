import { Link } from 'react-router-dom';
export function NotFoundPage() { return <section className="not-found"><div className="eyebrow">404</div><h1>That lesson is not on this path.</h1><Link className="primary-button" to="/">Return to dashboard</Link></section>; }
