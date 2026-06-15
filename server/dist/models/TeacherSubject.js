import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database.js';
class TeacherSubject extends Model {
    id;
    teacher_id;
    subject_id;
    class_id;
}
TeacherSubject.init({ id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true }, teacher_id: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'teachers', key: 'id' } }, subject_id: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'subjects', key: 'id' } }, class_id: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'classes', key: 'id' } } }, { sequelize, tableName: 'teacher_subjects', timestamps: false, indexes: [{ unique: true, fields: ['teacher_id', 'subject_id', 'class_id'], name: 'unique_assignment' }] });
export default TeacherSubject;
//# sourceMappingURL=TeacherSubject.js.map