import { Model, Optional } from 'sequelize';
interface AuditLogAttributes {
    id: number;
    actor_id?: number | null;
    actor_role?: 'admin' | 'teacher' | 'student' | 'parent' | null;
    action: string;
    target_table?: string | null;
    target_id?: number | null;
    details?: object | null;
    created_at?: Date;
}
interface AuditLogCreationAttributes extends Optional<AuditLogAttributes, 'id' | 'created_at' | 'actor_id' | 'actor_role' | 'target_table' | 'target_id' | 'details'> {
}
declare class AuditLog extends Model<AuditLogAttributes, AuditLogCreationAttributes> implements AuditLogAttributes {
    id: number;
    actor_id: number | null;
    actor_role: 'admin' | 'teacher' | 'student' | 'parent' | null;
    action: string;
    target_table: string | null;
    target_id: number | null;
    details: object | null;
    readonly created_at: Date;
}
export default AuditLog;
//# sourceMappingURL=AuditLog.d.ts.map