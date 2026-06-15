import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database.js';
class Admin extends Model {
    id;
    fullname;
    email;
    password_hash;
    created_at;
}
Admin.init({ id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true }, fullname: { type: DataTypes.STRING(150), allowNull: false }, email: { type: DataTypes.STRING(150), allowNull: false, unique: true }, password_hash: { type: DataTypes.STRING(255), allowNull: false }, created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW } }, { sequelize, tableName: 'admins', timestamps: false });
export default Admin;
//# sourceMappingURL=Admin.js.map