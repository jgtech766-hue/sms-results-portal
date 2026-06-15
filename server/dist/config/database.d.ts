import { Sequelize } from 'sequelize';
declare const sequelize: Sequelize;
export declare const connectDB: () => Promise<void>;
export declare const syncDB: (force?: boolean) => Promise<void>;
export default sequelize;
//# sourceMappingURL=database.d.ts.map