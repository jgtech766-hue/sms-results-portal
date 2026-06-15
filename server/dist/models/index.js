import sequelize from '../config/database.js';
import ClassModel from './Class.js';
import SubjectModel from './Subject.js';
import TeacherModel from './Teacher.js';
import StudentModel from './Student.js';
import TeacherSubjectModel from './TeacherSubject.js';
import AcademicTermModel from './AcademicTerm.js';
import ResultModel from './Result.js';
import AttendanceModel from './Attendance.js';
import FeeAccountModel from './FeeAccount.js';
import ReportVerificationModel from './ReportVerification.js';
import AdminModel from './Admin.js';
import AuditLogModel from './AuditLog.js';
import RefreshTokenModel from './RefreshToken.js';
ClassModel.hasMany(StudentModel, { foreignKey: 'class_id', as: 'students' });
StudentModel.belongsTo(ClassModel, { foreignKey: 'class_id', as: 'class' });
// (other associations would be here in full version)
export { sequelize, ClassModel as Class, SubjectModel as Subject, TeacherModel as Teacher, StudentModel as Student, TeacherSubjectModel as TeacherSubject, AcademicTermModel as AcademicTerm, ResultModel as Result, AttendanceModel as Attendance, FeeAccountModel as FeeAccount, ReportVerificationModel as ReportVerification, AdminModel as Admin, AuditLogModel as AuditLog, RefreshTokenModel as RefreshToken, };
//# sourceMappingURL=index.js.map