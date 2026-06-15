import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database.js';
interface SubjectAttributes { id: number; subject_name: string; subject_code: string; created_at?: Date; }
interface SubjectCreationAttributes extends Optional<SubjectAttributes, 'id' | 'created_at'> {}
class Subject extends Model<SubjectAttributes, SubjectCreationAttributes> implements SubjectAttributes {
  public id!: number; public subject_name!: string; public subject_code!: string; public readonly created_at!: Date;
}
Subject.init({ id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true }, subject_name: { type: DataTypes.STRING(100), allowNull: false }, subject_code: { type: DataTypes.STRING(20), allowNull: false, unique: true }, created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW } }, { sequelize, tableName: 'subjects', timestamps: false });
export default Subject;
