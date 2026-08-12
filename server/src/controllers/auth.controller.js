import * as authService from '../services/auth.service.js';
import { asyncHandler } from '../utils/async-handler.js';

const refreshCookie = (res, token) => res.cookie('refreshToken', token, {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: '/api/auth',
  maxAge: 7 * 24 * 60 * 60 * 1000,
});
const clearRefreshCookie = (res) => res.clearCookie('refreshToken', { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/api/auth' });
const respondWithSession = (res, session, status = 200) => {
  refreshCookie(res, session.refreshToken);
  res.status(status).json({ success: true, data: { user: session.user, accessToken: session.accessToken } });
};

export const register = asyncHandler(async (req, res) => respondWithSession(res, await authService.register(req.body), 201));
export const login = asyncHandler(async (req, res) => respondWithSession(res, await authService.login(req.body)));
export const refresh = asyncHandler(async (req, res) => respondWithSession(res, await authService.refresh(req.cookies.refreshToken)));
export const logout = asyncHandler(async (req, res) => { await authService.logout(req.cookies.refreshToken); clearRefreshCookie(res); res.json({ success: true, data: { message: 'Signed out.' } }); });
export const me = asyncHandler(async (req, res) => res.json({ success: true, data: { user: authService.publicUser(req.user) } }));
