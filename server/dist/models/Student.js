import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database.js';
class Student extends Model {
    id;
    admission_no;
    firstname;
    lastname;
    othername;
    gender;
    date_of_birth;
    class_id;
    photo;
    parent_phone;
    parent_email;
    parent_password_hash;
    status;
    created_at;
}
Student.init({ id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true }, admission_no: { type: DataTypes.STRING(50), allowNull: false, unique: true }, firstname: { type: DataTypes.STRING(100), allowNull: false }, lastname: { type: DataTypes.STRING(100), allowNull: false }, othername: { type: DataTypes.STRING(100), allowNull: true }, gender: { type: DataTypes.ENUM('male', 'female', 'other'), allowNull: true }, date_of_birth: { type: DataTypes.DATEONLY, allowNull: true }, class_id: { type: DataTypes.INTEGER, allowNull: true, references: { model: 'classes', key: 'id' } }, photo: { type: DataTypes.STRING(255), allowNull: true }, parent_phone: { type: DataTypes.STRING(20), allowNull: true }, parent_email: { type: DataTypes.STRING(150), allowNull: true }, parent_password_hash: { type: DataTypes.STRING(255), allowNull: true }, status: { type: DataTypes.ENUM('active', 'inactive'), defaultValue: 'active' }, created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW } }, { sequelize, tableName: 'students', timestamps: false });
export default Student;
//# sourceMappingURL=Student.js.map