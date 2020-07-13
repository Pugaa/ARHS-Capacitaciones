import express, { Request, Response, NextFunction } from 'express';
import morgan from 'morgan';
import passport from 'passport';
import cors from 'cors';
import routes from '../api';
import config from '../config';
import Logger from '../loaders/logger';
import { isCelebrate } from 'celebrate';
import path from 'path';

export default ({ app }: { app: express.Application }) => {
  /**
   * Morgan logger
   */
  app.use(morgan(config.logs.morganLogType));
  /**
   * This will initialize the passport object on every request
   */
  app.use(passport.initialize());
  /**
   * Health Check endpoints
   * @TODO Explain why they are here
   */
  app.get('/status', (req, res) => {
    Logger.debug('🔵 Calling /api/status endpoint');
    res.sendStatus(200);
  });
  /**
   * Allows external clients to make HTTP requests to Express application.
   */
  app.use(cors());
  /**
   * Instead of using body-parser middleware, use the new Express implementation of the same thing
   */
  app.use(express.json());

  /**
   * API Router
   */
  app.use(config.api.prefix, routes());

  /**
   * Celebrete error handler
   */
  app.use((err: any, req: Request, res: Response, next: NextFunction) => {
    //If this is not a celebrate error pass forward to the next error handler
    if (!isCelebrate(err)) return next(err);
    //Otherwise handle the celebrate error
    Logger.error(`🔴 Error In the ${err.meta.source} segment, ${err.joi.message}`);
    res.status(400);
    res.json({
      status: 400,
      message: `In the ${err.meta.source} segment, ${err.joi.message}`,
      details: err.joi,
    });
  });

  //Static files
  app.use('/public', express.static(path.join(__dirname, '..', '..', 'public')));

  // catch 404 and forward to error handler
  app.use((req, res, next) => {
    const errDTO = {
      status: 404,
      message: 'Not Found',
      details: {},
    };
    Logger.error(`🔴 404 | Not fund`);
    next(errDTO);
  });

  // error handlers
  app.use(
    (
      { status, message, details = {} }: { status: number; message: string; details: any },
      req: Request,
      res: Response,
      next: NextFunction,
    ) => {
      res.status(status || 400);
      res.json({
        status: status || 400,
        message: message,
        details: details,
      });
    },
  );
};
