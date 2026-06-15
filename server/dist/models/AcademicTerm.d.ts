import { Model, Optional } from 'sequelize';
interface AcademicTermAttributes {
    id: number;
    term_name: string;
    academic_year: string;
    is_active: boolean;
    created_at?: Date;
}
interface AcademicTermCreationAttributes extends Optional<AcademicTermAttributes, 'id' | 'created_at' | 'is_active'> {
}
declare class AcademicTerm extends Model<AcademicTermAttributes, AcademicTermCreationAttributes> implements AcademicTermAttributes {
    id: number;
    term_name: string;
    academic_year: string;
    is_active: boolean;
    readonly created_at: Date;
}
export default AcademicTerm;
//# sourceMappingURL=AcademicTerm.d.ts.map