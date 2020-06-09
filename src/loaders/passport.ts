import fs from 'fs';
import path from 'path';
import config from '../config';
import { PassportStatic } from 'passport';
import { Strategy, ExtractJwt as ExtractJwt_ } from 'passport-jwt';
import Container from 'typedi';
import { UserStatic } from '../interfaces/IUser';

const JwtStrategy = Strategy;
const ExtractJwt = ExtractJwt_;
const options = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: config.jwtCredentials.publicKey,
  algorithms: ['RS256'],
};

export default async (passport: PassportStatic) => {
  const userModel: UserStatic = Container.get('userModel');
  passport.use(
    new JwtStrategy(options, async (payload, done) => {
      const userRecord = await userModel.findByPk(payload.sub);

      if (userRecord === null || userRecord === undefined) {
        return done(
          {
            status: 401,
            message: 'User not found',
          },
          false,
        );
      }
      if (userRecord.dataValues.id) {
        return done(null, userRecord.dataValues);
      } else {
        return done(null, false);
      }
    }),
  );
};
