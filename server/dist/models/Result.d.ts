import { Model, Optional } from 'sequelize';
interface ResultAttributes {
    id: number;
    student_id: number;
    subject_id: number;
    teacher_id: number;
    term_id: number;
    class_score: number;
    exam_score: number;
    total_score?: number;
    grade?: string;
    remark?: string;
    approved: boolean;
    published: boolean;
    teacher_comment?: string | null;
    created_at?: Date;
    updated_at?: Date;
}
interface ResultCreationAttributes extends Optional<ResultAttributes, 'id' | 'created_at' | 'updated_at' | 'total_score' | 'grade' | 'remark' | 'approved' | 'published' | 'teacher_comment'> {
}
declare class Result extends Model<ResultAttributes, ResultCreationAttributes> implements ResultAttributes {
    id: number;
    student_id: number;
    subject_id: number;
    teacher_id: number;
    term_id: number;
    class_score: number;
    exam_score: number;
    total_score: number;
    grade: string;
    remark: string;
    approved: boolean;
    published: boolean;
    teacher_comment: string | null;
    readonly created_at: Date;
    readonly updated_at: Date;
}
export default Result;
//# sourceMappingURL=Result.d.ts.map