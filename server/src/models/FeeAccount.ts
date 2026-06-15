import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database.js';
interface FeeAccountAttributes { id: number; student_id: number; total_fees: number; amount_paid: number; balance?: number; updated_at?: Date; }
interface FeeAccountCreationAttributes extends Optional<FeeAccountAttributes, 'id' | 'updated_at' | 'total_fees' | 'amount_paid' | 'balance'> {}
class FeeAccount extends Model<FeeAccountAttributes, FeeAccountCreationAttributes> implements FeeAccountAttributes { public id!: number; public student_id!: number; public total_fees!: number; public amount_paid!: number; public balance!: number; public readonly updated_at!: Date; }
FeeAccount.init({ id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true }, student_id: { type: DataTypes.INTEGER, allowNull: false, unique: true, references: { model: 'students', key: 'id' } }, total_fees: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 }, amount_paid: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 }, balance: { type: DataTypes.DECIMAL(10, 2), allowNull: true }, updated_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW } }, { sequelize, tableName: 'fee_accounts', timestamps: false });
export default FeeAccount;
