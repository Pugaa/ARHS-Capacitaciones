import fs from 'fs';
import path from 'path';
import config from '../config';
import { PassportStatic } from 'passport';
import { Strategy, ExtractJwt as ExtractJwt_ } from 'passport-jwt';
import Container from 'typedi';
// import { Pool } from 'mysql2/promise';

const JwtStrategy = Strategy;
const ExtractJwt = ExtractJwt_;
const options = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: config.jwtCredentials.publicKey,
  algorithms: ['RS256'],
};

export default async (passport: PassportStatic) => {
  // const pool: Pool = Container.get('pool');
  passport.use(
    new JwtStrategy(options, async (payload, done) => {
      // const user: any = await pool.query(`
      //   SELECT * FROM User WHERE id = ${payload.sub}
      // `);
      const user = [[{ id: 1 }]];

      if (user[0].length === 0) {
        return done(
          {
            status: 401,
            message: 'User not found',
          },
          false,
        );
      }
      if (user[0].length !== 0) {
        return done(null, user[0][0]);
      } else {
        return done(null, false);
      }
    }),
  );
};
