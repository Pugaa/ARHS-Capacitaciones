import { Router } from 'express';
import auth from './routes/auth';
import user from './routes/user';
import folder from './routes/folder';

// guaranteed to get dependencies
export default () => {
  const app = Router();
  auth(app);
  user(app);
  folder(app);

  return app;
};
