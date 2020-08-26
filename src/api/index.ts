import { Router } from 'express';
import auth from './routes/auth';
import user from './routes/user';
import folder from './routes/folder';
import group from './routes/group';
import instructor from './routes/instructor';
import course from './routes/course';
import jobPosition from './routes/jobPosition';
import area from './routes/area';

// guaranteed to get dependencies
export default () => {
  const app = Router();
  auth(app);
  user(app);
  folder(app);
  group(app);
  instructor(app);
  course(app);
  jobPosition(app);
  area(app);

  return app;
};
