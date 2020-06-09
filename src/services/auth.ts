import { IUserInputDTO, UserStatic } from '../interfaces/IUser';
import { Service, Inject } from 'typedi';
import { Pool } from 'mysql2';
import { Logger } from 'winston';
import jsonwebtoken from 'jsonwebtoken';
import config from '../config';
import moment from 'moment';
import bcrypt from 'bcrypt';

@Service()
export default class AuthService {
  constructor(@Inject('userModel') private userModel: UserStatic, @Inject('logger') private logger: Logger) {}

  // public async SignUp(userInputDTO: IUserInputDTO): Promise<{ user: IUser & ILoger; token: string; expires: string }> {
  public async SignUp(userInputDTO: IUserInputDTO): Promise<{ user: any; token: string; expires: string }> {
    // eslint-disable-next-line no-useless-catch
    try {
      const data = await this.userModel.findAll();

      return {
        user: data,
        token: 'token',
        expires: '1d',
      };
      /* const salt = await bcrypt.genSalt();
      const hashedPassword = await bcrypt.hash(userInputDTO.password, salt);

      await this.pool.query(`
        INSERT INTO User (
          role_id,
          first_name,
          last_name,
          email,
          username,
          password,
          is_active,
          department,
          job_title,
          city,
          region,
          hiring_date,
          employee_code,
          photo,
          folder_path
          )
          VALUES (
            ${userInputDTO.role_id},
            '${userInputDTO.first_name}',
            '${userInputDTO.last_name}',
            '${userInputDTO.email}',
            '${userInputDTO.username}',
            '${hashedPassword}',
            ${userInputDTO.is_active},
            ${userInputDTO.department ? `'${userInputDTO.department}'` : null},
            ${userInputDTO.job_title ? `'${userInputDTO.job_title}'` : null},
            ${userInputDTO.city ? `'${userInputDTO.city}'` : null},
            ${userInputDTO.region ? `'${userInputDTO.region}'` : null},
            ${userInputDTO.hiring_date ? `'${moment(userInputDTO.hiring_date).format('YYYY-MM-DD')}'` : null},
            ${userInputDTO.employee_code ? `'${userInputDTO.employee_code}'` : null},
            ${userInputDTO.photo ? `'${userInputDTO.photo}'` : null},
            ${userInputDTO.folder_path ? `'${userInputDTO.folder_path}'` : null}
          )
      `);
      const newUserId: any = await this.pool.query(`
            SELECT * FROM User WHERE email = '${userInputDTO.email}' AND username = '${userInputDTO.username}'
      `);
      const tokenData = this.generateToken({
        id: newUserId[0][0].id,
        name: `${newUserId[0][0].first_name} ${newUserId[0][0].last_name}`,
        role: newUserId[0][0].role_id,
      });
      return { user: newUserId[0][0], ...tokenData }; */
    } catch (e) {
      this.logger.error(e);
      throw e;
    }
  }
  public async SignIn(username: string, password: string): Promise<{ token: string; expires: string }> {
    const isEmail = username.match(/^([a-zA-Z0-9_\-.]+)@([a-zA-Z0-9_\-.]+)\.([a-zA-Z]{2,5})$/);
    let user: any;

    try {
      /* if (isEmail) {
        user = await this.pool.query(`
          SELECT id,role_id, email, first_name, last_name, password FROM User WHERE email = '${username}'
        `);
      } else {
        user = await this.pool.query(`
          SELECT id,role_id, email, first_name, last_name, password FROM User WHERE username = '${username}'
        `);
      }
      if (user[0].length === 0) {
        throw new Error('username doesnt exist');
      }

      if (!(await bcrypt.compare(password, user[0][0].password))) {
        throw new Error('password incorrect');
      }
      const token = this.generateToken({
        id: user[0][0].id,
        name: `${user[0][0].first_name} ${user[0][0].last_name}`,
        role: user[0][0].role_id,
      });
      return {
        ...token,
      }; */
      return {
        token: 'token',
        expires: 'expires',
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
  public checkPrivate() {
    return { message: 'access allowed' };
  }
}
