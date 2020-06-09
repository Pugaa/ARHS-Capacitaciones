import { Request, Response, NextFunction } from 'express';
import { Container } from 'typedi';
// import { Pool } from 'mysql2/promise';
import { IUserInputDTO } from '../../interfaces/IUser';

const checkNewUser = async (req: Request, res: Response, next: NextFunction) => {
  // const pool: Pool = Container.get('pool');
  // const newUser = req.body as IUserInputDTO;
  // try {
  //   const emailUnique: any = await pool.query(`
  //   SELECT id FROM User WHERE email = '${newUser.email}';
  //   `);
  //   const usernameUnique: any = await pool.query(`
  //     SELECT id FROM User WHERE username = '${newUser.username}';
  //   `);
  //   if (emailUnique[0].length === 0 && usernameUnique[0].length === 0) {
  //     next();
  //   } else {
  //     throw {
  //       status: 400,
  //       message: 'username or email already in use',
  //     };
  //   }
  // } catch (error) {
  //   return next(error);
  // }
  next();
};

export default checkNewUser;
