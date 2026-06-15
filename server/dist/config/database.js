import { Sequelize } from 'sequelize';
import { env } from './env.js';
const sequelize = new Sequelize(env.DB_NAME, env.DB_USER, env.DB_PASSWORD, { host: env.DB_HOST, port: env.DB_PORT, dialect: 'mysql', logging: env.NODE_ENV === 'development' ? console.log : false });
export const connectDB = async () => { await sequelize.authenticate(); console.log('✅ MySQL connected'); };
export const syncDB = async (force = false) => { await sequelize.sync({ force, alter: env.NODE_ENV === 'development' }); console.log('✅ Models synced'); };
export default sequelize;
//# sourceMappingURL=database.js.map