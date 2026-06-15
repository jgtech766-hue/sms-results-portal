import { Model, Optional } from 'sequelize';
interface SubjectAttributes {
    id: number;
    subject_name: string;
    subject_code: string;
    created_at?: Date;
}
interface SubjectCreationAttributes extends Optional<SubjectAttributes, 'id' | 'created_at'> {
}
declare class Subject extends Model<SubjectAttributes, SubjectCreationAttributes> implements SubjectAttributes {
    id: number;
    subject_name: string;
    subject_code: string;
    readonly created_at: Date;
}
export default Subject;
//# sourceMappingURL=Subject.d.ts.map