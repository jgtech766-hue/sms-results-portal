import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database.js';
interface TeacherAttributes { id: number; fullname: string; email: string; phone?: string | null; password_hash: string; status: 'active' | 'inactive'; created_at?: Date; }
interface TeacherCreationAttributes extends Optional<TeacherAttributes, 'id' | 'created_at' | 'status'> {}
class Teacher extends Model<TeacherAttributes, TeacherCreationAttributes> implements TeacherAttributes { public id!: number; public fullname!: string; public email!: string; public phone!: string | null; public password_hash!: string; public status!: 'active' | 'inactive'; public readonly created_at!: Date; }
Teacher.init({ id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true }, fullname: { type: DataTypes.STRING(150), allowNull: false }, email: { type: DataTypes.STRING(150), allowNull: false, unique: true }, phone: { type: DataTypes.STRING(20), allowNull: true }, password_hash: { type: DataTypes.STRING(255), allowNull: false }, status: { type: DataTypes.ENUM('active', 'inactive'), defaultValue: 'active' }, created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW } }, { sequelize, tableName: 'teachers', timestamps: false });
export default Teacher;
