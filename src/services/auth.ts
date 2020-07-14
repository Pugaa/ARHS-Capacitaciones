import { IUserInputDTO, UserStatic, IUser } from '../interfaces/IUser';
import Container, { Service, Inject } from 'typedi';
import { Logger } from 'winston';
import jsonwebtoken from 'jsonwebtoken';
import config from '../config';
import bcrypt from 'bcrypt';
import { ILoger } from '../types/apiRest';
import RolePermissionService from './rolePermission';
import { Op } from 'sequelize';

@Service()
export default class AuthService {
  constructor(
    @Inject('userModel') private userModel: UserStatic,
    @Inject('logger') private logger: Logger,
    private rolePermissionInstance = Container.get(RolePermissionService),
  ) {}

  public async SignUp(userInputDTO: IUserInputDTO): Promise<{ user: IUser & ILoger; token: string; expires: string }> {
    try {
      const salt = await bcrypt.genSalt();
      const hashedPassword = await bcrypt.hash(userInputDTO.password, salt);

      await this.userModel.create({
        ...userInputDTO,
        password: hashedPassword,
      });

      const userCreatedRecord = await this.userModel.findOne({
        attributes: ['id', 'first_name', 'last_name', 'role_id'],
        where: { [Op.and]: [{ email: userInputDTO.email }, { username: userInputDTO.username }] },
      });

      /**
       * @TODO
       * Removing the password of the object to send it
       */

      const newToken = this.generateToken({
        id: userCreatedRecord.id as number,
        name: `${userCreatedRecord.first_name} ${userCreatedRecord.last_name}`,
        role: userCreatedRecord.role_id,
      });

      return { user: userCreatedRecord, ...newToken };
    } catch (e) {
      this.logger.error(`🔴 Sign Up error: ${e}`);
      throw e;
    }
  }
  public async SignIn(
    username: string,
    password: string,
  ): Promise<{ token: string; expires: string; current_user: any }> {
    const isEmail = username.match(/^([a-zA-Z0-9_\-.]+)@([a-zA-Z0-9_\-.]+)\.([a-zA-Z]{2,5})$/);
    let userRecord: any;

    /**
     * Checks if the user in the petition uses the email or the username
     */
    try {
      if (isEmail) {
        userRecord = await this.userModel.findOne({ where: { email: username } });
      } else {
        userRecord = await this.userModel.findOne({ where: { username: username } });
      }
      if (userRecord === null || userRecord === undefined) {
        throw new Error('email or username are not valid');
      }
      /**
       * Getting the data of the serched user
       */
      const { id: userId, first_name, last_name, role_id, password: hash } = userRecord;
      const isPasswordCorrect = await bcrypt.compare(password, hash);
      /**
       * Check if the password is correct.
       * If not will be rejected
       */
      if (!isPasswordCorrect) {
        throw new Error('password incorrect');
      }
      /**
       * Searching the role and permisses information
       */
      // const roleAndPermissionOfUser = await this.rolePermissionInstance.getRoleAndPermissions(role_id);
      const currentUser = await this.getCurrentUser(userId);
      const newToken = this.generateToken({
        id: userId,
        name: `${first_name} ${last_name}`,
        role: role_id,
      });
      return {
        ...newToken,
        current_user: currentUser,
      };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
  private generateToken(user: { id: number; name: string; role: number }): { token: string; expires: string } {
    //One day expiration
    const expiresIn = '10d';

    const payload = {
      sub: user.id,
      role: user.role,
      name: user.name,
    };

    const signedToken = jsonwebtoken.sign(payload, config.jwtCredentials.privateKey, {
      algorithm: 'RS256',
      expiresIn: expiresIn,
    });

    return {
      token: 'Bearer ' + signedToken,
      expires: expiresIn,
    };
  }
  private async getCurrentUser(userId: number) {
    try {
      const userRecord = await this.userModel.findOne({
        where: { id: userId },
        attributes: ['id', 'first_name', 'last_name', 'email', 'username', 'is_active', 'photo'],
        include: [
          {
            association: 'role',
            attributes: ['id', 'name'],
            include: [
              {
                association: 'permissions',
                attributes: ['id', 'name'],
                through: {
                  attributes: [],
                },
              },
            ],
          },
        ],
      });
      return userRecord;
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
  public checkPrivate() {
    return { message: 'access allowed' };
  }
}
