import { Request, Response, NextFunction } from 'express';
import { Container } from 'typedi';
import { IUserInputDTO, UserStatic } from '../../interfaces/IUser';
import { Op } from 'sequelize';
import { Logger } from 'winston';

const checkNewUserIsUnique = async (req: Request, res: Response, next: NextFunction) => {
  const userModel: UserStatic = Container.get('userModel');
  const logger: Logger = Container.get('logger');
  const newUser = req.body as IUserInputDTO;
  try {
    const { count } = await userModel.findAndCountAll({
      where: {
        [Op.and]: [{ email: newUser.email }, { username: newUser.username }],
      },
    });
    if (count !== 0) {
      throw {
        status: 400,
        message: `"username" or "email" already in use`,
        details: {
          origin: JSON.stringify(newUser),
        },
      };
    }
    next();
  } catch (error) {
    logger.error('🔴 checkNewUserIsUnique error: %o', error);
    return next(error);
  }
};

export default checkNewUserIsUnique;
