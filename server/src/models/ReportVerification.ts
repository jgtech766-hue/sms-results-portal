import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database.js';
interface ReportVerificationAttributes { id: number; student_id: number; term_id: number; verification_code: string; generated_at?: Date; }
interface ReportVerificationCreationAttributes extends Optional<ReportVerificationAttributes, 'id' | 'generated_at'> {}
class ReportVerification extends Model<ReportVerificationAttributes, ReportVerificationCreationAttributes> implements ReportVerificationAttributes { public id!: number; public student_id!: number; public term_id!: number; public verification_code!: string; public readonly generated_at!: Date; }
ReportVerification.init({ id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true }, student_id: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'students', key: 'id' } }, term_id: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'academic_terms', key: 'id' } }, verification_code: { type: DataTypes.STRING(50), allowNull: false, unique: true }, generated_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW } }, { sequelize, tableName: 'report_verifications', timestamps: false });
export default ReportVerification;
