import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database.js';
interface ClassAttributes { id: number; class_name: string; created_at?: Date; }
interface ClassCreationAttributes extends Optional<ClassAttributes, 'id' | 'created_at'> {}
class Class extends Model<ClassAttributes, ClassCreationAttributes> implements ClassAttributes {
  public id!: number; public class_name!: string; public readonly created_at!: Date;
}
Class.init({ id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true }, class_name: { type: DataTypes.STRING(50), allowNull: false, unique: true }, created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW } }, { sequelize, tableName: 'classes', timestamps: false });
export default Class;
