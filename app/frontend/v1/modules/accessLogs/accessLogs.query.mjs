/* eslint-disable camelcase */
/* eslint-disable max-len */
import {QueryBuilder} from '../../common/utilities/querybuilder.mjs';
export const Query = {
  RegionwiseQuery: (bodyObj, headerObj, modelObj) => {
    const language_id = '5d43de669e156d1334c064ff'; // default language_id
    if (headerObj && headerObj.language && typeof headerObj.language === 'string') {
      const parseObj = JSON.parse(headerObj.language);
      language_id = parseObj._id;
    }
    const region_id = bodyObj.filter.region_id;
    let reqArr = [];
    reqArr = reqArr.concat(QueryBuilder.lookup(modelObj.obj));
    reqArr = reqArr.concat(QueryBuilder.unwind('', ['translations', 'regions', 'regions.translations']));
    reqArr.push(QueryBuilder.match({
      'status': {'$in': [0, 1]},
      'region_id': QueryBuilder.objectId(region_id),
      'translations.language_id': QueryBuilder.objectId(language_id),
      'regions.translations.language_id': QueryBuilder.objectId(language_id),
    }));
    reqArr.push(QueryBuilder.skip(bodyObj.skip));
    reqArr.push(QueryBuilder.limit(bodyObj.limit));
    reqArr.push(QueryBuilder.sort(bodyObj.sortField, bodyObj.sortOrder));
    return reqArr;
  },
};
