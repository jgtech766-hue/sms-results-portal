import { Model, Optional } from 'sequelize';
interface RefreshTokenAttributes {
    id: number;
    user_id: number;
    user_role: string;
    token: string;
    expires_at: Date;
    created_at?: Date;
}
interface RefreshTokenCreationAttributes extends Optional<RefreshTokenAttributes, 'id' | 'created_at'> {
}
declare class RefreshToken extends Model<RefreshTokenAttributes, RefreshTokenCreationAttributes> implements RefreshTokenAttributes {
    id: number;
    user_id: number;
    user_role: string;
    token: string;
    expires_at: Date;
    readonly created_at: Date;
}
export default RefreshToken;
//# sourceMappingURL=RefreshToken.d.ts.map