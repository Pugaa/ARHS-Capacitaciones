import { IUser, IUserInputDTO } from '../interfaces/IUser';
import jsonwebtoken from 'jsonwebtoken';
import config from '../config';

export default class AuthService {
  public async SignUp(userInputDTO: IUserInputDTO): Promise<{ user: IUser; token: string; data: any }> {
    // eslint-disable-next-line no-useless-catch
    try {
      /**
       * @TODO Create the encrypt password with bcrypt lib, and store the new user in the DB
       */
      const data = this.generateToken(userInputDTO);
      return { user: userInputDTO, token: 'TOKEN', data };
    } catch (e) {
      throw e;
    }
  }
  private generateToken(user: IUserInputDTO) {
    const _id = '2342343453';

    //One day expiration
    const expiresIn = '1d';

    const payload = {
      sub: _id,
      iat: Date.now(),
      role: user.role_id,
      name: user.first_name,
    };

    const signedToken = jsonwebtoken.sign(payload, config.jwtCredentials.privateKey, {
      expiresIn: expiresIn,
      algorithm: 'RS256',
    });

    return {
      token: 'Bearer ' + signedToken,
      expires: expiresIn,
    };
  }
}
