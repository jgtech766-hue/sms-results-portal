import { Model, Optional } from 'sequelize';
interface ReportVerificationAttributes {
    id: number;
    student_id: number;
    term_id: number;
    verification_code: string;
    generated_at?: Date;
}
interface ReportVerificationCreationAttributes extends Optional<ReportVerificationAttributes, 'id' | 'generated_at'> {
}
declare class ReportVerification extends Model<ReportVerificationAttributes, ReportVerificationCreationAttributes> implements ReportVerificationAttributes {
    id: number;
    student_id: number;
    term_id: number;
    verification_code: string;
    readonly generated_at: Date;
}
export default ReportVerification;
//# sourceMappingURL=ReportVerification.d.ts.map