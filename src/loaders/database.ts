import { Sequelize } from 'sequelize';
import config from '../config';
import Logger from './logger';

const db = new Sequelize(config.database.database, config.database.user, config.database.password, {
  host: config.database.host,
  port: config.database.port,
  dialect: 'mysql',
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
});

async function initConn(): Promise<Sequelize> {
  try {
    await db.authenticate();
    return db;
  } catch (error) {
    Logger.error(`🔴 ${error}`);
    throw error;
  }
}

export default {
  db,
  initConnection: initConn,
};
