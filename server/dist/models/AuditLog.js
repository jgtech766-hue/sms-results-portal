import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database.js';
class AuditLog extends Model {
    id;
    actor_id;
    actor_role;
    action;
    target_table;
    target_id;
    details;
    created_at;
}
AuditLog.init({ id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true }, actor_id: { type: DataTypes.INTEGER, allowNull: true }, actor_role: { type: DataTypes.ENUM('admin', 'teacher', 'student', 'parent'), allowNull: true }, action: { type: DataTypes.STRING(255), allowNull: false }, target_table: { type: DataTypes.STRING(100), allowNull: true }, target_id: { type: DataTypes.INTEGER, allowNull: true }, details: { type: DataTypes.JSON, allowNull: true }, created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW } }, { sequelize, tableName: 'audit_logs', timestamps: false });
export default AuditLog;
//# sourceMappingURL=AuditLog.js.map