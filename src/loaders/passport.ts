import fs from 'fs';
import path from 'path';
import config from '../config';
import { PassportStatic } from 'passport';
import { Strategy, ExtractJwt as ExtractJwt_ } from 'passport-jwt';

const JwtStrategy = Strategy;
const ExtractJwt = ExtractJwt_;

const options = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: config.jwtCredentials.publicKey,
  algorithms: ['RS256'],
};

export default async (passport: PassportStatic) => {
  passport.use(
    new JwtStrategy(options, (payload, done) => {
      /**
       * @TODO User validation here
       */
      
      // if (err) {
      //   return done(err, false);
      // }
      // if (user) {
      //   return done(null, user);
      // } else {
      //   return done(null, false);
      // }

      console.log('🌀', payload);
    }),
  );
};
