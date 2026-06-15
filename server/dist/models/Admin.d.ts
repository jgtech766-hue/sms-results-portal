import { Model, Optional } from 'sequelize';
interface AdminAttributes {
    id: number;
    fullname: string;
    email: string;
    password_hash: string;
    created_at?: Date;
}
interface AdminCreationAttributes extends Optional<AdminAttributes, 'id' | 'created_at'> {
}
declare class Admin extends Model<AdminAttributes, AdminCreationAttributes> implements AdminAttributes {
    id: number;
    fullname: string;
    email: string;
    password_hash: string;
    readonly created_at: Date;
}
export default Admin;
//# sourceMappingURL=Admin.d.ts.map