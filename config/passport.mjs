/* eslint-disable max-len */
/**
 *
 * FileName :: passport.mjs
 * Purpose :: Passport authentication middleware defined here.
 *
 */
import passport from 'passport';
import passportLocal from 'passport-local';
import passportJWT from 'passport-jwt';
import CryptoJS from 'crypto-js';
// Import Models
import { MerchantUser } from '../app/frontend/v1/modules/merchantUser/merchantUser.model.mjs';
// Import Constants
import { AppConstant } from '../app/frontend/v1/common/utilities/app.constants.mjs';
import Op from 'sequelize';

const LocalStrategy = passportLocal.Strategy;
const JWTStrategy = passportJWT.Strategy;
const ExtractJWT = passportJWT.ExtractJwt;

export const ps = (passport) => {
  passport.use(new JWTStrategy({
    jwtFromRequest: ExtractJWT.fromAuthHeaderAsBearerToken(),
    secretOrKey: process.env.JWTSECRETKEY,
  },
    function (jwtPayload, cb) {
      return MerchantUser.findById(jwtPayload._id)
        .then((user) => {
          return cb(null, user);
        })
        .catch((err) => {
          return cb(err);
        });
    }
  ));
};
/**
 * Passport middleware called when user login check user exist or not
 * @param  {string} email
 * @return {object} user object or false
 */
passport.use(new LocalStrategy({
  usernameField: 'email',
  passwordField: 'password',
},
  async function (email, password, done) {
    try {
      // const encryptUtf = CryptoJS.enc.Utf8.parse(AppConstant.ENCYPTPASSWORD);
      // const encryptIv = CryptoJS.enc.Base64.parse(AppConstant.ENCYPTPASSWORD);
      // email = CryptoJS.AES.encrypt(email, encryptUtf, { iv: encryptIv });   
      // email = email.toString();    
      //const where = { where: { email: email } };
      const valueEntered = email;

      const user = await MerchantUser.findOne({
        where: {
          [Op.Op.or]: {
            email: valueEntered,
            username: valueEntered,
          }
        }
      });
      if (!user) {
        return done(null, false, { message: 'Incorrect email OR Incorrect Password.' });
      } else {
        return done(null, user, { message: 'Success' });
      }
    } catch (err) {
      return done(err);
    }
  }
));
