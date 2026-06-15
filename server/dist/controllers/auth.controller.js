import { Admin, Teacher, Student, RefreshToken } from '../models/index.js';
import { comparePassword } from '../utils/hash.util.js';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../utils/jwt.util.js';
import { env } from '../config/env.js';
const findUserByRole = async (identifier, role) => {
    if (role === 'admin')
        return Admin.findOne({ where: { email: identifier } });
    if (role === 'teacher')
        return Teacher.findOne({ where: { email: identifier } });
    if (role === 'student')
        return Student.findOne({ where: { admission_no: identifier } });
    if (role === 'parent')
        return Student.findOne({ where: { parent_email: identifier } });
    return null;
};
export const login = async (req, res) => {
    try {
        const { email, admission_no, password, role } = req.body;
        if (!password || !role)
            return res.status(400).json({ message: 'Password and role required' });
        const identifier = email || admission_no;
        if (!identifier)
            return res.status(400).json({ message: 'Email or admission number required' });
        const user = await findUserByRole(identifier, role);
        if (!user)
            return res.status(401).json({ message: 'Invalid credentials' });
        const passwordHash = user.password_hash || user.parent_password_hash;
        if (!passwordHash)
            return res.status(401).json({ message: 'Account not set up' });
        const isValid = await comparePassword(password, passwordHash);
        if (!isValid)
            return res.status(401).json({ message: 'Invalid credentials' });
        const payload = { id: user.id, role, email: user.email || undefined, admissionNo: user.admission_no || undefined };
        const accessToken = generateAccessToken(payload);
        const refreshToken = generateRefreshToken(payload);
        const expiresAt = new Date();
        expiresAt.setDate(expiresAt.getDate() + 7);
        await RefreshToken.create({ user_id: user.id, user_role: role, token: refreshToken, expires_at: expiresAt });
        res.cookie('refreshToken', refreshToken, { httpOnly: true, secure: env.NODE_ENV === 'production', sameSite: 'strict', maxAge: 7 * 24 * 60 * 60 * 1000 });
        const userResponse = { id: user.id, fullname: user.fullname, email: user.email, admissionNo: user.admission_no, role };
        res.json({ accessToken, user: userResponse, message: 'Login successful' });
    }
    catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Login failed' });
    }
};
export const refresh = async (req, res) => {
    try {
        const refreshToken = req.cookies?.refreshToken;
        if (!refreshToken)
            return res.status(401).json({ message: 'No refresh token' });
        const stored = await RefreshToken.findOne({ where: { token: refreshToken } });
        if (!stored || stored.expires_at < new Date())
            return res.status(401).json({ message: 'Refresh token expired' });
        const payload = verifyRefreshToken(refreshToken);
        if (!payload)
            return res.status(401).json({ message: 'Invalid refresh token' });
        const newAccessToken = generateAccessToken({ id: payload.id, role: payload.role, email: payload.email, admissionNo: payload.admissionNo });
        res.json({ accessToken: newAccessToken });
    }
    catch {
        res.status(401).json({ message: 'Refresh failed' });
    }
};
export const logout = async (req, res) => {
    const refreshToken = req.cookies?.refreshToken;
    if (refreshToken)
        await RefreshToken.destroy({ where: { token: refreshToken } });
    res.clearCookie('refreshToken');
    res.json({ message: 'Logged out' });
};
export const getMe = async (req, res) => {
    if (!req.user)
        return res.status(401).json({ message: 'Not authenticated' });
    let userData = { id: req.user.id, role: req.user.role };
    if (req.user.role === 'admin') {
        const admin = await Admin.findByPk(req.user.id);
        if (admin)
            userData = { ...userData, fullname: admin.fullname, email: admin.email };
    }
    else if (req.user.role === 'teacher') {
        const teacher = await Teacher.findByPk(req.user.id);
        if (teacher)
            userData = { ...userData, fullname: teacher.fullname, email: teacher.email };
    }
    else if (req.user.role === 'student' || req.user.role === 'parent') {
        const student = await Student.findByPk(req.user.id);
        if (student)
            userData = { ...userData, admissionNo: student.admission_no, firstname: student.firstname, lastname: student.lastname };
    }
    res.json(userData);
};
export const changePassword = async (req, res) => { res.json({ message: 'Password change ready later' }); };
//# sourceMappingURL=auth.controller.js.map