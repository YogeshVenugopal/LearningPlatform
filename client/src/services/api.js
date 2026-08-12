const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
let accessToken = null;
let refreshPromise = null;

export function setAccessToken(token) { accessToken = token; }

// Single-flight refresh: concurrent 401s share one refresh request instead of
// hammering /auth/refresh. The refresh token lives in an httpOnly cookie, so no
// client-side secret is needed here.
function refreshSession() {
  if (!refreshPromise) {
    refreshPromise = fetch(`${API_URL}/auth/refresh`, { method: 'POST', credentials: 'include' })
      .then(async (response) => {
        const payload = await response.json().catch(() => ({ success: false }));
        if (!response.ok || !payload.success) {
          // Only a genuine auth rejection (401/403) ends the session. Network
          // hiccups must not log the user out — let those surface as errors.
          if (response.status === 401 || response.status === 403) window.dispatchEvent(new CustomEvent('auth:session-expired'));
          throw Object.assign(new Error(payload.error?.message || 'Your session has expired.'), { code: 'SESSION_EXPIRED', status: response.status || 401 });
        }
        accessToken = payload.data.accessToken;
        window.dispatchEvent(new CustomEvent('auth:refreshed', { detail: { user: payload.data.user } }));
        return payload.data;
      })
      .finally(() => { refreshPromise = null; });
  }
  return refreshPromise;
}

async function parsePayload(response) {
  return response.json().catch(() => ({ success: false, error: { message: 'The server returned an invalid response.' } }));
}

function buildRequest(path, options) {
  return fetch(`${API_URL}${path}`, {
    ...options,
    credentials: 'include',
    headers: { ...(options.body ? { 'Content-Type': 'application/json' } : {}), ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}), ...options.headers },
  });
}

export async function api(path, options = {}) {
  let response = await buildRequest(path, options);
  let payload = await parsePayload(response);

  // An expired access token yields 401; renew it once and retry the request so
  // page navigation never surfaces "valid access token required". The refresh
  // endpoint itself must never retry or it would recurse forever.
  const isAuthError = response.status === 401 && (payload.error?.code === 'AUTH_REQUIRED' || payload.error?.code === 'INVALID_TOKEN');
  if (path !== '/auth/refresh' && isAuthError) {
    try {
      await refreshSession();
      response = await buildRequest(path, options);
      payload = await parsePayload(response);
    } catch (refreshError) {
      // The refresh failed, so the session is over: clear the token and hand
      // back a clear message instead of the raw "valid access token required".
      setAccessToken(null);
      const error = new Error(refreshError?.message || 'Your session has expired. Please sign in again.');
      error.code = refreshError?.code || 'SESSION_EXPIRED';
      error.status = refreshError?.status || 401;
      throw error;
    }
  }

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
