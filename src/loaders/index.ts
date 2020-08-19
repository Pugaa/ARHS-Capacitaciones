import expressLoader from './express';
import dependencyInjectorLoader from './dependencyInjector';
import passportLoader from './passport';
import databaseLoader from './database';
import modelDeclarations from './modelDeclarations';
import dbRelationshipsLoader from './dbRelationships';
import express from 'express';
import passport from 'passport';
import Logger from './logger';

export default async ({ expressApp }: { expressApp: express.Application }) => {
  const DBconnection = await databaseLoader.initConnection();
  Logger.info('🟢 database loaded', DBconnection);

  await expressLoader({ app: expressApp });
  Logger.info('🟢 Express loaded');

  await dependencyInjectorLoader({
    dbConnection: DBconnection,
    models: [...modelDeclarations],
  });
  Logger.info('🟢 dependency injector loaded');

  await dbRelationshipsLoader();
  Logger.info('🟢 DB Relationships loaded');

  await passportLoader(passport);
  Logger.info('🟢 passport loaded');
};
