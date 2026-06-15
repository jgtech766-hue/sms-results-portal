import { Model, Optional } from 'sequelize';
interface FeeAccountAttributes {
    id: number;
    student_id: number;
    total_fees: number;
    amount_paid: number;
    balance?: number;
    updated_at?: Date;
}
interface FeeAccountCreationAttributes extends Optional<FeeAccountAttributes, 'id' | 'updated_at' | 'total_fees' | 'amount_paid' | 'balance'> {
}
declare class FeeAccount extends Model<FeeAccountAttributes, FeeAccountCreationAttributes> implements FeeAccountAttributes {
    id: number;
    student_id: number;
    total_fees: number;
    amount_paid: number;
    balance: number;
    readonly updated_at: Date;
}
export default FeeAccount;
//# sourceMappingURL=FeeAccount.d.ts.map