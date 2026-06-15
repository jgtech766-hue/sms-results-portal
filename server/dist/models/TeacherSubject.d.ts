import { Model, Optional } from 'sequelize';
interface TeacherSubjectAttributes {
    id: number;
    teacher_id: number;
    subject_id: number;
    class_id: number;
}
interface TeacherSubjectCreationAttributes extends Optional<TeacherSubjectAttributes, 'id'> {
}
declare class TeacherSubject extends Model<TeacherSubjectAttributes, TeacherSubjectCreationAttributes> implements TeacherSubjectAttributes {
    id: number;
    teacher_id: number;
    subject_id: number;
    class_id: number;
}
export default TeacherSubject;
//# sourceMappingURL=TeacherSubject.d.ts.map