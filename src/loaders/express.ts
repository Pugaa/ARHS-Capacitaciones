import express, { Request, Response, NextFunction } from 'express';
import morgan from 'morgan';
import passport from 'passport';
import cors from 'cors';
import routes from '../api';
import config from '../config';
import Logger from '../loaders/logger';
// import { isCelebrate, CelebrateError, Segments } from 'celebrate';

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
      res.status(status || 500);
      res.json({
        status: status || 500,
        message: message,
        details: details,
      });
    },
  );
};
