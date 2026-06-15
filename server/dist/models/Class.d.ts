import { Model, Optional } from 'sequelize';
interface ClassAttributes {
    id: number;
    class_name: string;
    created_at?: Date;
}
interface ClassCreationAttributes extends Optional<ClassAttributes, 'id' | 'created_at'> {
}
declare class Class extends Model<ClassAttributes, ClassCreationAttributes> implements ClassAttributes {
    id: number;
    class_name: string;
    readonly created_at: Date;
}
export default Class;
//# sourceMappingURL=Class.d.ts.map