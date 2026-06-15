import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database.js';
interface RefreshTokenAttributes { id: number; user_id: number; user_role: string; token: string; expires_at: Date; created_at?: Date; }
interface RefreshTokenCreationAttributes extends Optional<RefreshTokenAttributes, 'id' | 'created_at'> {}
class RefreshToken extends Model<RefreshTokenAttributes, RefreshTokenCreationAttributes> implements RefreshTokenAttributes { public id!: number; public user_id!: number; public user_role!: string; public token!: string; public expires_at!: Date; public readonly created_at!: Date; }
RefreshToken.init({ id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true }, user_id: { type: DataTypes.INTEGER, allowNull: false }, user_role: { type: DataTypes.STRING(20), allowNull: false }, token: { type: DataTypes.STRING(512), allowNull: false, unique: true }, expires_at: { type: DataTypes.DATE, allowNull: false }, created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW } }, { sequelize, tableName: 'refresh_tokens', timestamps: false });
export default RefreshToken;
