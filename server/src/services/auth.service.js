import { User } from '../models/user.model.js';
import { ApiError } from '../utils/api-error.js';
import { createAccessToken, createRefreshToken, hashToken, verifyRefreshToken } from '../utils/tokens.js';

const sessionExpiry = (token) => new Date(verifyRefreshToken(token).exp * 1000);
const publicUser = (user) => ({ id: user.id || user._id.toString(), name: user.name, email: user.email, role: user.role });

async function makeSession(user) {
  const refreshToken = createRefreshToken(user);
  const now = new Date();
  const activeSessions = (user.refreshSessions || []).filter((session) => session.expiresAt > now);
  activeSessions.unshift({ tokenHash: hashToken(refreshToken), expiresAt: sessionExpiry(refreshToken) });
  user.refreshSessions = activeSessions.slice(0, 5);
  await user.save();
  return { user: publicUser(user), accessToken: createAccessToken(user), refreshToken };
}

export async function register(data) {
  const existing = await User.exists({ email: data.email });
  if (existing) throw new ApiError(409, 'EMAIL_TAKEN', 'An account with that email already exists.');
  const passwordHash = await User.hashPassword(data.password);
  const user = await User.create({ name: data.name, email: data.email, passwordHash });
  return makeSession(user);
}

export async function login(data) {
  const user = await User.findOne({ email: data.email }).select('+passwordHash +refreshSessions');
  if (!user || !(await user.comparePassword(data.password))) throw new ApiError(401, 'INVALID_CREDENTIALS', 'Email or password is incorrect.');
  return makeSession(user);
}

export async function refresh(refreshToken) {
  if (!refreshToken) throw new ApiError(401, 'REFRESH_REQUIRED', 'A refresh token is required.');
  let payload;
  try { payload = verifyRefreshToken(refreshToken); } catch { throw new ApiError(401, 'INVALID_REFRESH_TOKEN', 'Your session has expired. Please sign in again.'); }
  const user = await User.findById(payload.sub).select('+refreshSessions');
  const incomingHash = hashToken(refreshToken);
  if (!user || !user.refreshSessions.some((session) => session.tokenHash === incomingHash && session.expiresAt > new Date())) {
    throw new ApiError(401, 'INVALID_REFRESH_TOKEN', 'Your session is no longer valid.');
  }
  user.refreshSessions = user.refreshSessions.filter((session) => session.tokenHash !== incomingHash);
  return makeSession(user);
}

export async function logout(refreshToken) {
  if (!refreshToken) return;
  try {
    const payload = verifyRefreshToken(refreshToken);
    await User.updateOne({ _id: payload.sub }, { $pull: { refreshSessions: { tokenHash: hashToken(refreshToken) } } });
  } catch { /* Expired cookies are safely cleared by the controller. */ }
}

export { publicUser };
