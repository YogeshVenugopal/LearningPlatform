const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
let accessToken = null;

export function setAccessToken(token) { accessToken = token; }

export async function api(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    credentials: 'include',
    headers: { ...(options.body ? { 'Content-Type': 'application/json' } : {}), ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}), ...options.headers },
  });
  const payload = await response.json().catch(() => ({ success: false, error: { message: 'The server returned an invalid response.' } }));
  if (!response.ok || !payload.success) {
    const error = new Error(payload.error?.message || 'Request failed.');
    error.code = payload.error?.code;
    error.status = response.status;
    throw error;
  }
  return payload.data;
}

export const authApi = {
  login: (data) => api('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
  register: (data) => api('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
  refresh: () => api('/auth/refresh', { method: 'POST' }),
  logout: () => api('/auth/logout', { method: 'POST' }),
  me: () => api('/auth/me'),
};
