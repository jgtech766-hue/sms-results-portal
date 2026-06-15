import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database.js';
class RefreshToken extends Model {
    id;
    user_id;
    user_role;
    token;
    expires_at;
    created_at;
}
RefreshToken.init({ id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true }, user_id: { type: DataTypes.INTEGER, allowNull: false }, user_role: { type: DataTypes.STRING(20), allowNull: false }, token: { type: DataTypes.STRING(512), allowNull: false, unique: true }, expires_at: { type: DataTypes.DATE, allowNull: false }, created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW } }, { sequelize, tableName: 'refresh_tokens', timestamps: false });
export default RefreshToken;
//# sourceMappingURL=RefreshToken.js.map