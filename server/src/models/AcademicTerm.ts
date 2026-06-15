import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database.js';
interface AcademicTermAttributes { id: number; term_name: string; academic_year: string; is_active: boolean; created_at?: Date; }
interface AcademicTermCreationAttributes extends Optional<AcademicTermAttributes, 'id' | 'created_at' | 'is_active'> {}
class AcademicTerm extends Model<AcademicTermAttributes, AcademicTermCreationAttributes> implements AcademicTermAttributes { public id!: number; public term_name!: string; public academic_year!: string; public is_active!: boolean; public readonly created_at!: Date; }
AcademicTerm.init({ id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true }, term_name: { type: DataTypes.STRING(50), allowNull: false }, academic_year: { type: DataTypes.STRING(20), allowNull: false }, is_active: { type: DataTypes.BOOLEAN, defaultValue: false }, created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW } }, { sequelize, tableName: 'academic_terms', timestamps: false });
export default AcademicTerm;
