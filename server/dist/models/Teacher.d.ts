import { Model, Optional } from 'sequelize';
interface TeacherAttributes {
    id: number;
    fullname: string;
    email: string;
    phone?: string | null;
    password_hash: string;
    status: 'active' | 'inactive';
    created_at?: Date;
}
interface TeacherCreationAttributes extends Optional<TeacherAttributes, 'id' | 'created_at' | 'status'> {
}
declare class Teacher extends Model<TeacherAttributes, TeacherCreationAttributes> implements TeacherAttributes {
    id: number;
    fullname: string;
    email: string;
    phone: string | null;
    password_hash: string;
    status: 'active' | 'inactive';
    readonly created_at: Date;
}
export default Teacher;
//# sourceMappingURL=Teacher.d.ts.map