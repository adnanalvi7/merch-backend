/* eslint-disable max-len */
/**
 *
 * FileName :: Common.mjs
 * Purpose :: All global common use function here that use entire project with all version.
 *
 */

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
