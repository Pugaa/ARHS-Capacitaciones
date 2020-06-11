import { Router } from 'express';
import auth from './routes/auth';
import users from './routes/users';
import folders from './routes/folders';

// guaranteed to get dependencies
export default () => {
  const app = Router();
  auth(app);
  users(app);
  folders(app);

  return app;
};
