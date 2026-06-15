import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database.js';
class Teacher extends Model {
    id;
    fullname;
    email;
    phone;
    password_hash;
    status;
    created_at;
}
Teacher.init({ id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true }, fullname: { type: DataTypes.STRING(150), allowNull: false }, email: { type: DataTypes.STRING(150), allowNull: false, unique: true }, phone: { type: DataTypes.STRING(20), allowNull: true }, password_hash: { type: DataTypes.STRING(255), allowNull: false }, status: { type: DataTypes.ENUM('active', 'inactive'), defaultValue: 'active' }, created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW } }, { sequelize, tableName: 'teachers', timestamps: false });
export default Teacher;
//# sourceMappingURL=Teacher.js.map