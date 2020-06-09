import { Container } from 'typedi';
import LoggerInstance from './logger';
import { Sequelize } from 'sequelize/types';

export default ({ dbConnection, models }: { dbConnection: Sequelize; models: { name: string; model: any }[] }) => {
  try {
    models.forEach((model) => {
      Container.set(model.name, model.model(dbConnection));
    });
    Container.set('logger', LoggerInstance);
    // Container.set('pool', pool);
  } catch (e) {
    LoggerInstance.error('🔴 Error on dependency injector loader: %o', e);
    throw e;
  }
};
