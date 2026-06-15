import { Model, Optional } from 'sequelize';
interface StudentAttributes {
    id: number;
    admission_no: string;
    firstname: string;
    lastname: string;
    othername?: string | null;
    gender?: 'male' | 'female' | 'other' | null;
    date_of_birth?: Date | null;
    class_id?: number | null;
    photo?: string | null;
    parent_phone?: string | null;
    parent_email?: string | null;
    parent_password_hash?: string | null;
    status: 'active' | 'inactive';
    created_at?: Date;
}
interface StudentCreationAttributes extends Optional<StudentAttributes, 'id' | 'created_at' | 'status' | 'othername' | 'gender' | 'date_of_birth' | 'class_id' | 'photo' | 'parent_phone' | 'parent_email' | 'parent_password_hash'> {
}
declare class Student extends Model<StudentAttributes, StudentCreationAttributes> implements StudentAttributes {
    id: number;
    admission_no: string;
    firstname: string;
    lastname: string;
    othername: string | null;
    gender: 'male' | 'female' | 'other' | null;
    date_of_birth: Date | null;
    class_id: number | null;
    photo: string | null;
    parent_phone: string | null;
    parent_email: string | null;
    parent_password_hash: string | null;
    status: 'active' | 'inactive';
    readonly created_at: Date;
}
export default Student;
//# sourceMappingURL=Student.d.ts.map