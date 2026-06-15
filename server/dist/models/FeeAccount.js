import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database.js';
class FeeAccount extends Model {
    id;
    student_id;
    total_fees;
    amount_paid;
    balance;
    updated_at;
}
FeeAccount.init({ id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true }, student_id: { type: DataTypes.INTEGER, allowNull: false, unique: true, references: { model: 'students', key: 'id' } }, total_fees: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 }, amount_paid: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 }, balance: { type: DataTypes.DECIMAL(10, 2), allowNull: true }, updated_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW } }, { sequelize, tableName: 'fee_accounts', timestamps: false });
export default FeeAccount;
//# sourceMappingURL=FeeAccount.js.map