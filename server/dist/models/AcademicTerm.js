import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database.js';
class AcademicTerm extends Model {
    id;
    term_name;
    academic_year;
    is_active;
    created_at;
}
AcademicTerm.init({ id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true }, term_name: { type: DataTypes.STRING(50), allowNull: false }, academic_year: { type: DataTypes.STRING(20), allowNull: false }, is_active: { type: DataTypes.BOOLEAN, defaultValue: false }, created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW } }, { sequelize, tableName: 'academic_terms', timestamps: false });
export default AcademicTerm;
//# sourceMappingURL=AcademicTerm.js.map