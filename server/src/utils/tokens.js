import crypto from 'node:crypto';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

const tokenPayload = (user) => ({ sub: user.id, role: user.role, email: user.email });

export const createAccessToken = (user) => jwt.sign(tokenPayload(user), env.accessSecret, { expiresIn: env.accessTtl });
export const createRefreshToken = (user) => jwt.sign(tokenPayload(user), env.refreshSecret, { expiresIn: env.refreshTtl });
export const verifyAccessToken = (token) => jwt.verify(token, env.accessSecret);
export const verifyRefreshToken = (token) => jwt.verify(token, env.refreshSecret);
export const hashToken = (token) => crypto.createHash('sha256').update(token).digest('hex');
