import { Model, Optional } from 'sequelize';
interface AttendanceAttributes {
    id: number;
    student_id: number;
    term_id: number;
    days_present: number;
    days_absent: number;
}
interface AttendanceCreationAttributes extends Optional<AttendanceAttributes, 'id' | 'days_present' | 'days_absent'> {
}
declare class Attendance extends Model<AttendanceAttributes, AttendanceCreationAttributes> implements AttendanceAttributes {
    id: number;
    student_id: number;
    term_id: number;
    days_present: number;
    days_absent: number;
}
export default Attendance;
//# sourceMappingURL=Attendance.d.ts.map