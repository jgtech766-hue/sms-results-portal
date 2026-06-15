import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database.js';
interface TeacherSubjectAttributes { id: number; teacher_id: number; subject_id: number; class_id: number; }
interface TeacherSubjectCreationAttributes extends Optional<TeacherSubjectAttributes, 'id'> {}
class TeacherSubject extends Model<TeacherSubjectAttributes, TeacherSubjectCreationAttributes> implements TeacherSubjectAttributes { public id!: number; public teacher_id!: number; public subject_id!: number; public class_id!: number; }
TeacherSubject.init({ id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true }, teacher_id: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'teachers', key: 'id' } }, subject_id: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'subjects', key: 'id' } }, class_id: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'classes', key: 'id' } } }, { sequelize, tableName: 'teacher_subjects', timestamps: false, indexes: [{ unique: true, fields: ['teacher_id', 'subject_id', 'class_id'], name: 'unique_assignment' }] });
export default TeacherSubject;
