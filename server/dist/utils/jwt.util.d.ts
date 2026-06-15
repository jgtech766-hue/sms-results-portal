interface TokenPayload {
    id: number;
    role: string;
    email?: string;
    admissionNo?: string;
}
export declare const generateAccessToken: (payload: TokenPayload) => string;
export declare const generateRefreshToken: (payload: TokenPayload) => string;
export declare const verifyAccessToken: (token: string) => TokenPayload | null;
export declare const verifyRefreshToken: (token: string) => TokenPayload | null;
export {};
//# sourceMappingURL=jwt.util.d.ts.map