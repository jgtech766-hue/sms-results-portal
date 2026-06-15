import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database.js';
class ReportVerification extends Model {
    id;
    student_id;
    term_id;
    verification_code;
    generated_at;
}
ReportVerification.init({ id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true }, student_id: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'students', key: 'id' } }, term_id: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'academic_terms', key: 'id' } }, verification_code: { type: DataTypes.STRING(50), allowNull: false, unique: true }, generated_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW } }, { sequelize, tableName: 'report_verifications', timestamps: false });
export default ReportVerification;
//# sourceMappingURL=ReportVerification.js.map