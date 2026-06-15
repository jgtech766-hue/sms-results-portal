import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

interface TokenPayload {
  id: number;
  role: string;
  email?: string;
  admissionNo?: string;
}

export const generateAccessToken = (payload: TokenPayload): string => {
  return jwt.sign(payload as any, env.JWT_ACCESS_SECRET as any, {
    expiresIn: env.JWT_ACCESS_EXPIRY as any,
  });
};

export const generateRefreshToken = (payload: TokenPayload): string => {
  return jwt.sign(payload as any, env.JWT_REFRESH_SECRET as any, {
    expiresIn: env.JWT_REFRESH_EXPIRY as any,
  });
};

export const verifyAccessToken = (token: string): TokenPayload | null => {
  try {
    return jwt.verify(token, env.JWT_ACCESS_SECRET as any) as TokenPayload;
  } catch {
    return null;
  }
};

export const verifyRefreshToken = (token: string): TokenPayload | null => {
  try {
    return jwt.verify(token, env.JWT_REFRESH_SECRET as any) as TokenPayload;
  } catch {
    return null;
  }
};
