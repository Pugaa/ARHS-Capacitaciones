import expressLoader from './express';
import dependencyInjectorLoader from './dependencyInjector';
import express from 'express';
import passport from 'passport';
import passportLoader from './passport';
import Logger from './logger';

export default async ({ expressApp }: { expressApp: express.Application }) => {
  await expressLoader({ app: expressApp });
  Logger.info('🟢 Express loaded');

  await dependencyInjectorLoader();
  Logger.info('🟢 dependency injector loaded');

  await passportLoader(passport);
  Logger.info('🟢 passport loaded');
};
