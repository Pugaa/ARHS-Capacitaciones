import { createPool } from 'mysql2/promise';
import config from '../config';

const poolConf = {
  connectionLimit: 10,
  host: config.database.host,
  user: config.database.user,
  password: config.database.password,
  database: config.database.database,
  port: config.database.port,
};

export default async () => {
  return await createPool(poolConf);
};
