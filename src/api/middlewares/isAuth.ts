import { Request, Response, NextFunction } from 'express';
import jsonwebtoken from 'jsonwebtoken';
import config from '../../config';

export default (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (token == null) return res.sendStatus(401);

  jsonwebtoken.verify(token, config.jwtCredentials.privateKey, { algorithms: ['RS256'] }, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};
