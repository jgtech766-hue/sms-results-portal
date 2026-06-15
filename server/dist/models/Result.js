import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database.js';
class Result extends Model {
    id;
    student_id;
    subject_id;
    teacher_id;
    term_id;
    class_score;
    exam_score;
    total_score;
    grade;
    remark;
    approved;
    published;
    teacher_comment;
    created_at;
    updated_at;
}
Result.init({ id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true }, student_id: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'students', key: 'id' } }, subject_id: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'subjects', key: 'id' } }, teacher_id: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'teachers', key: 'id' } }, term_id: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'academic_terms', key: 'id' } }, class_score: { type: DataTypes.DECIMAL(5, 2), defaultValue: 0 }, exam_score: { type: DataTypes.DECIMAL(5, 2), defaultValue: 0 }, total_score: { type: DataTypes.DECIMAL(5, 2), allowNull: true }, grade: { type: DataTypes.STRING(2), allowNull: true }, remark: { type: DataTypes.STRING(50), allowNull: true }, approved: { type: DataTypes.BOOLEAN, defaultValue: false }, published: { type: DataTypes.BOOLEAN, defaultValue: false }, teacher_comment: { type: DataTypes.TEXT, allowNull: true }, created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }, updated_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW } }, { sequelize, tableName: 'results', timestamps: true, createdAt: 'created_at', updatedAt: 'updated_at', indexes: [{ unique: true, fields: ['student_id', 'subject_id', 'term_id'], name: 'unique_result' }] });
export default Result;
//# sourceMappingURL=Result.js.map