import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database.js';
class Class extends Model {
    id;
    class_name;
    created_at;
}
Class.init({ id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true }, class_name: { type: DataTypes.STRING(50), allowNull: false, unique: true }, created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW } }, { sequelize, tableName: 'classes', timestamps: false });
export default Class;
//# sourceMappingURL=Class.js.map