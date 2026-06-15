import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken, generateAccessToken, verifyRefreshToken } from '../utils/jwt.util.js';
import { RefreshToken } from '../models/index.js';
declare global { namespace Express { interface Request { user?: { id: number; role: string; email?: string; admissionNo?: string }; } } }
export const authenticate = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;
    const accessToken = authHeader?.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;
    if (accessToken) { const payload = verifyAccessToken(accessToken); if (payload) { req.user = payload; return next(); } }
    const refreshToken = req.cookies?.refreshToken;
    if (!refreshToken) return res.status(401).json({ message: 'Session expired' });
    const storedToken = await RefreshToken.findOne({ where: { token: refreshToken } });
    if (!storedToken || storedToken.expires_at < new Date()) return res.status(401).json({ message: 'Refresh token expired' });
    const refreshPayload = verifyRefreshToken(refreshToken);
    if (!refreshPayload) return res.status(401).json({ message: 'Invalid refresh token' });
    const newAccessToken = generateAccessToken({ id: refreshPayload.id, role: refreshPayload.role, email: refreshPayload.email, admissionNo: refreshPayload.admissionNo });
    res.setHeader('X-New-Access-Token', newAccessToken);
    req.user = refreshPayload;
    next();
  } catch { return res.status(401).json({ message: 'Authentication failed' }); }
};
