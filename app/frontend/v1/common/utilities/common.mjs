/* eslint-disable require-jsdoc */
/* eslint-disable max-len */
/* eslint-disable no-tabs */

import fs from 'fs';

/**
 * Create User
 * @param  {string} str
 * @return {string} string in camelcase
 */
export function camelize(str) {
  return str.replace(/(?:^\w|[A-Z]|\b\w|\s+)/g, function(match, index) {
    if (+match === 0) return '';
    return index == 0 ? match.toLowerCase() : match.toUpperCase();
  });
};

// eslint-disable-next-line require-jsdoc
export function checkDirectory(directoryPath, flag) {
  return new Promise(async (resolve, reject) => {
    if (!fs.existsSync(directoryPath)) {
      if (flag) {
        try {
          await fs.mkdirSync(directoryPath, {recursive: true});
          resolve(true);
        } catch (e) {
          console.error('Create Directory Error ::', e);
          resolve(false);
        }
      } else {
		fs.existsSync(directoryPath) ? resolve(true) : resolve(false);
      }
    } else {
      resolve(true);
    }
  });
}
/*
 * A 6-character alphanumeric sequence is pretty enough to randomly index a 10k collection (366 = 2.2 billion and 363 = 46656)
 * link : https://stackoverflow.com/questions/6248666/how-to-generate-short-uid-like-ax4j9z-in-js
 */
export function generateUID() {
  // I generate the UID from two parts here
  // to ensure the random number provide enough bits.
  let firstPart = (Math.random() * 46656) | 0;
  let secondPart = (Math.random() * 46656) | 0;
  firstPart = ('000' + firstPart.toString(36)).slice(-3);
  secondPart = ('000' + secondPart.toString(36)).slice(-3);
  return firstPart.toUpperCase() + secondPart.toUpperCase();
}
