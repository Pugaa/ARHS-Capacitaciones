import 'reflect-metadata'; // We need this in order to use @Decorators

import config from './config';

import Logger from './loaders/logger';

import express from 'express';

const startServer = async () => {
  const app = express();

  // * Loaders
  require('./loaders').default({ expressApp: app });

  app.set('PORT', config.port); /*//? setting the port in express */

  app.listen(app.get('PORT'), () => {
    Logger.info(`✅ Server listening on port ${app.get('PORT')}.`);
  });
};

startServer();
