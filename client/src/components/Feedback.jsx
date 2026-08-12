export function LoadingSpinner({ label = 'Loading' }) { return <div className="loading" role="status"><span className="spinner" />{label}</div>; }
export function ErrorMessage({ error }) { return <div className="error-message" role="alert">{error?.message || 'Something went wrong.'}</div>; }
