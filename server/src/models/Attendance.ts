import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database.js';
interface AttendanceAttributes { id: number; student_id: number; term_id: number; days_present: number; days_absent: number; }
interface AttendanceCreationAttributes extends Optional<AttendanceAttributes, 'id' | 'days_present' | 'days_absent'> {}
class Attendance extends Model<AttendanceAttributes, AttendanceCreationAttributes> implements AttendanceAttributes { public id!: number; public student_id!: number; public term_id!: number; public days_present!: number; public days_absent!: number; }
Attendance.init({ id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true }, student_id: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'students', key: 'id' } }, term_id: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'academic_terms', key: 'id' } }, days_present: { type: DataTypes.INTEGER, defaultValue: 0 }, days_absent: { type: DataTypes.INTEGER, defaultValue: 0 } }, { sequelize, tableName: 'attendance', timestamps: false, indexes: [{ unique: true, fields: ['student_id', 'term_id'], name: 'unique_attendance' }] });
export default Attendance;
