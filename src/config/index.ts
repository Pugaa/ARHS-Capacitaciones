import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

// Set the NODE_ENV to 'development' by default
process.env.NODE_ENV = process.env.NODE_ENV || 'development';

const envFound = dotenv.config();
if (envFound.error) {
  // This error should crash whole process
  throw new Error("🔴 Couldn't find .env file");
}

export default {
  port: parseInt(process.env.PORT || '3000'),
  hostName: process.env.HOST_NAME || 'http://localhost',
  /**
   * Logs configs
   */
  logs: {
    level: process.env.LOG_LEVEL || 'silly',
    morganLogType:
      process.env.MORGAN_LOG_TYPE || 'dev' /* Morgan module log type, such as: dev, convined, common, short, tiny */,
  },
  /**
   * API configs
   */
  api: {
    prefix: '/api',
  },
  /**
   * JWT Configs
   */
  jwtCredentials: {
    privateKey: fs.readFileSync(path.join(__dirname, '..', '..', 'id_rsa_priv.pem'), 'utf8'),
    publicKey: fs.readFileSync(path.join(__dirname, '..', '..', 'id_rsa_pub.pem'), 'utf8'),
  },
  /**
   * MySQL Config
   */
  database: {
    connectionLimit: 10 as number,
    host: process.env.DB_HOST as string,
    user: process.env.DB_USER as string,
    password: process.env.DB_PASSWORD as string,
    database: process.env.DB_NAME as string,
    port: parseInt(process.env.DB_PORT as string) as number,
  },
};
