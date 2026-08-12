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
        if (!response.ok || !payload.success || !payload.data?.accessToken) {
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

  // A 401 from a protected endpoint (AUTH_REQUIRED = no/invalid header, or
  // INVALID_TOKEN = expired access token) means the token is missing or stale.
  // Renew the session and retry so page navigation never surfaces the raw
  // "A valid access token is required." message. The refresh endpoint itself
  // must never retry or it would recurse forever. Login/register 401s use other
  // codes (INVALID_CREDENTIALS), so they are not caught here.
  const isAuthError = response.status === 401 && (payload.error?.code === 'AUTH_REQUIRED' || payload.error?.code === 'INVALID_TOKEN');
  if (path !== '/auth/refresh' && isAuthError) {
    let recovered = false;
    // Try twice: a concurrent refresh may have rotated the refresh token
    // between our refresh and the retry, leaving the first retry rejected.
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        await refreshSession();
      } catch (refreshError) {
        // The refresh itself was rejected. A genuine auth rejection already
        // dispatched auth:session-expired (which logs the user out and sends
        // them to the sign-in page); hand back a clear message instead of the
        // raw server error from the original request.
        if (refreshError?.status === 401 || refreshError?.status === 403) setAccessToken(null);
        const error = new Error(refreshError?.message || 'Your session has expired. Please sign in again.');
        error.code = 'SESSION_EXPIRED';
        error.status = refreshError?.status || 401;
        throw error;
      }
      response = await buildRequest(path, options);
      payload = await parsePayload(response);
      if (response.status !== 401) { recovered = true; break; }
    }
    if (!recovered) {
      // The session could not be recovered. End it cleanly instead of showing
      // a cryptic "A valid access token is required." error to the user.
      setAccessToken(null);
      window.dispatchEvent(new CustomEvent('auth:session-expired'));
      const error = new Error('Your session has expired. Please sign in again.');
      error.code = 'SESSION_EXPIRED';
      error.status = 401;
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
