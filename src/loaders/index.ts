import expressLoader from './express';
import dependencyInjectorLoader from './dependencyInjector';
import passportLoader from './passport';
import databaseLoader from './database';
import dbRelationshipsLoader from './dbRelationships';
import express from 'express';
import passport from 'passport';
import Logger from './logger';

export default async ({ expressApp }: { expressApp: express.Application }) => {
  const DBconnection = await databaseLoader.initConnection();
  Logger.info('🟢 database loaded', DBconnection);

  await expressLoader({ app: expressApp });
  Logger.info('🟢 Express loaded');

  const userModel = {
    name: 'userModel',
    model: require('../models/user').default,
  };
  const folderModel = {
    name: 'folderModel',
    model: require('../models/folder').default,
  };
  const groupModel = {
    name: 'groupModel',
    model: require('../models/group').default,
  };
  const userGroupModel = {
    name: 'userGroupModel',
    model: require('../models/userGroup').default,
  };

  await dependencyInjectorLoader({
    dbConnection: DBconnection,
    models: [userModel, folderModel, groupModel, userGroupModel],
  });
  Logger.info('🟢 dependency injector loaded');

  await dbRelationshipsLoader();
  Logger.info('🟢 DB Relationships loaded');

  await passportLoader(passport);
  Logger.info('🟢 passport loaded');
};
