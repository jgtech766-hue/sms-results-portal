import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database.js';
class Subject extends Model {
    id;
    subject_name;
    subject_code;
    created_at;
}
Subject.init({ id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true }, subject_name: { type: DataTypes.STRING(100), allowNull: false }, subject_code: { type: DataTypes.STRING(20), allowNull: false, unique: true }, created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW } }, { sequelize, tableName: 'subjects', timestamps: false });
export default Subject;
//# sourceMappingURL=Subject.js.map