import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.resolve(process.cwd(), '.env') });
export const env = {
    NODE_ENV: process.env.NODE_ENV || 'development',
    PORT: parseInt(process.env.PORT || '5000', 10),
    DB_HOST: process.env.DB_HOST || 'localhost',
    DB_PORT: parseInt(process.env.DB_PORT || '3306', 10),
    DB_NAME: process.env.DB_NAME || 'sms_portal',
    DB_USER: process.env.DB_USER || 'root',
    DB_PASSWORD: process.env.DB_PASSWORD || '',
    JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET || 'change_me_access_secret_min_32_chars',
    JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET || 'change_me_refresh_secret_min_32_chars',
    JWT_ACCESS_EXPIRY: process.env.JWT_ACCESS_EXPIRY || '15m',
    JWT_REFRESH_EXPIRY: process.env.JWT_REFRESH_EXPIRY || '7d',
    SCHOOL_NAME: process.env.SCHOOL_NAME || 'Example High School',
    SCHOOL_ADDRESS: process.env.SCHOOL_ADDRESS || '123 School Road, City',
    SCHOOL_PHONE: process.env.SCHOOL_PHONE || '+233 XX XXX XXXX',
    SCHOOL_EMAIL: process.env.SCHOOL_EMAIL || 'info@school.edu.gh',
    SCHOOL_LOGO_PATH: process.env.SCHOOL_LOGO_PATH || '/uploads/logo.png',
    SMTP_HOST: process.env.SMTP_HOST || 'smtp.gmail.com',
    SMTP_PORT: parseInt(process.env.SMTP_PORT || '587', 10),
    SMTP_USER: process.env.SMTP_USER || '',
    SMTP_PASS: process.env.SMTP_PASS || '',
    BASE_URL: process.env.BASE_URL || 'http://localhost:3000',
    UPLOAD_DIR: process.env.UPLOAD_DIR || './uploads',
    MAX_FILE_SIZE: parseInt(process.env.MAX_FILE_SIZE || '5242880', 10),
};
export default env;
//# sourceMappingURL=env.js.map