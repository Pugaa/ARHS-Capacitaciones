import { Container } from 'typedi';
import LoggerInstance from './logger';
import { Pool } from 'mysql2/promise.js';

export default ({ pool }: { pool: Pool }) => {
  try {
    Container.set('logger', LoggerInstance);
    Container.set('pool', pool);
  } catch (e) {
    LoggerInstance.error('🔴 Error on dependency injector loader: %o', e);
    throw e;
  }
};
