import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database.js';
class Attendance extends Model {
    id;
    student_id;
    term_id;
    days_present;
    days_absent;
}
Attendance.init({ id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true }, student_id: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'students', key: 'id' } }, term_id: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'academic_terms', key: 'id' } }, days_present: { type: DataTypes.INTEGER, defaultValue: 0 }, days_absent: { type: DataTypes.INTEGER, defaultValue: 0 } }, { sequelize, tableName: 'attendance', timestamps: false, indexes: [{ unique: true, fields: ['student_id', 'term_id'], name: 'unique_attendance' }] });
export default Attendance;
//# sourceMappingURL=Attendance.js.map