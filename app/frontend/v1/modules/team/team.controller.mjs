'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { MerchantTeam } from './team.model.mjs';
import { AppConstant } from '../../common/utilities/app.constants.mjs';
import { MerchantTeamUsers } from '../merchantUser/merchantTeamUsers.model.mjs';
import { GoalTeam } from '../goal/goal_team.model.mjs';
import { Goal } from '../goal/goal.model.mjs';
import { MerchantUser } from '../merchantUser/merchantUser.model.mjs';
import { MerchantRole } from '../merchantRole/merchantRole.model.mjs';
import { MerchantPermissions } from '../merchantPermission/merchantPermission.model.mjs';


/**
 * A class that can return the number 10
 */
export default class TeamController extends Common {
  constructor() {
    super(MerchantTeam);
    this.index = this.index.bind(this);
    this.create = this.create.bind(this);
    this.view = this.view.bind(this);
    this.update = this.update.bind(this);
    this.delete = this.delete.bind(this);
    this.teamDeactive = this.teamDeactive.bind(this);
    this.viewPath = '../app/frontend/v1/view/pages/team';
  }

  /**
   * Goal List
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  index(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.body.include = [
        { model: MerchantUser, attributes: ['id', 'fname', 'lname', 'profile_pic'], through: { attributes: [] } },
        { model: Goal, attributes: ['id', 'name'], through: { attributes: [] } },
      ];
      this.request.body.nest = true;
      this.request.body.rawNest = true;
      /*this.request.body.sortField = 'created_at';
      this.request.body.sortOrder = 'desc';*/
      this.request.requestType = 'return';
      if (this.request.body.where) {
        this.request.body.where.merchantId = this.request.merchantId;
      } else {
        this.request.body.where = { merchantId: this.request.merchantId, status: [0, 1] };
      }
      super.index(this.request, this.response).then(async (results) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, null, results);
      }).catch((err) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }

  /**
   * Goal Insert
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  create(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';

      if (req.body && req.body.data && typeof req.body.data === "string") {
        this.request.body = JSON.parse(req.body.data);
      }
      // File Upload Code Start

      const file = this.request.files;
      if (!AppConstant.S3IMAGEUPLOAD) {
        if (file && Object.keys(file).length !== 0) {
          const bucket = {
          };
          const fileUploadResponse = await super.fileUploadS3(
            file,
            bucket,
            process.env.S3BUCKETPROFILE,
            true
          );
          if (fileUploadResponse.length > 0) {
            this.request.body["team_logo"] = fileUploadResponse[0].filename;
          }
        }
      } else {
        if (file && Object.keys(file).length !== 0) {
          const bucket = {
            Bucket: process.env.S3BUCKET + '/' + process.env.S3BUCKETPROFILE,
          };
          const fileUploadResponse = await super.fileUploadS3(file, bucket, process.env.S3PROFILEBUCKETURL, false);
          if (this.request.body.team_logo != null ||
            this.request.body.team_logo != '' || this.request.body.team_logo != undefined) {
            const params = {
              Bucket: process.env.S3BUCKET + '/' + process.env.S3BUCKETPROFILE,
              Key: this.request.body.team_logo,
            };
            super.deleteS3Image(params);
          }
          if (Array.isArray(fileUploadResponse) && fileUploadResponse.length > 0) {
            this.request.body['team_logo'] = fileUploadResponse[0].filename;
          }
        }
      }

      this.request.body.merchantId = this.request.merchantId;
      MerchantTeam.hasMany(MerchantTeamUsers);
      MerchantTeam.hasMany(GoalTeam);
      this.request.body.include = [MerchantTeamUsers, GoalTeam];
      super.create(this.request, this.response).then(async (results) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, null, results);
      }).catch((err) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }

  /**
 * Goal List
 * @param  {object} req
 * @param  {object} res
 * @return  {object} Promise
 */
  view(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      // MerchantUser.belongsToMany(MerchantRole, { through: MerchantTeamUsers });
      this.request.body.where = {
        id: this.request.params ? this.request.params.id : '',
      }
      this.request.body.include = [
        { model: MerchantUser, include: [{ model: MerchantRole, as: 'merRole', include: [MerchantPermissions] }] },
        { model: Goal, through: { attributes: [] } },
      ];
      this.request.body.nest = true;
      this.request.body.rawNest = true;
      this.request.requestType = 'return';
      super.view(this.request, this.response).then(async (results) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, null, results);
      }).catch((err) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }

  /**
* Merchant Team Update
* @param  {object} req
* @param  {object} res
* @return  {object} Promise
*/
  update(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      if (req.body && req.body.data && typeof req.body.data === "string") {
        this.request.body = JSON.parse(req.body.data);
      }
      const file = this.request.files;
      if (!AppConstant.S3IMAGEUPLOAD) {
        if (file && Object.keys(file).length !== 0) {
          const bucket = {
          };
          const fileUploadResponse = await super.fileUploadS3(
            file,
            bucket,
            process.env.S3BUCKETPROFILE,
            true
          );
          if (fileUploadResponse.length > 0) {
            this.request.body["team_logo"] = fileUploadResponse[0].filename;
          }
        }
      } else {
        if (file && Object.keys(file).length !== 0) {
          const bucket = {
            Bucket: process.env.S3BUCKET + '/' + process.env.S3BUCKETPROFILE,
          };
          const fileUploadResponse = await super.fileUploadS3(file, bucket, process.env.S3PROFILEBUCKETURL, false);
          if (this.request.body.team_logo != null ||
            this.request.body.team_logo != '' || this.request.body.team_logo != undefined) {
            const params = {
              Bucket: process.env.S3BUCKET + '/' + process.env.S3BUCKETPROFILE,
              Key: this.request.body.team_logo,
            };
            super.deleteS3Image(params);
          }
          if (Array.isArray(fileUploadResponse) && fileUploadResponse.length > 0) {
            this.request.body['team_logo'] = fileUploadResponse[0].filename;
          }
        }
      }
      let merchantTeamId = this.request.body.id;
      super.update(this.request, this.response)
        .then(async (data) => {
          await MerchantTeamUsers.destroy({ where: { merchantTeamId: merchantTeamId } });
          if (this.request.body.merchant_team_users != undefined && this.request.body.merchant_team_users.length > 0) {
            let merchant_team_users = this.request.body.merchant_team_users;
            merchant_team_users.forEach(element => {
              element.merchantTeamId = merchantTeamId,
                delete element.id
              delete element.created_at
              delete element.updated_at
            });
            await MerchantTeamUsers.bulkCreate(merchant_team_users, { returning: true });
          }
          await GoalTeam.destroy({ where: { merchantTeamId: merchantTeamId } });
          if (this.request.body.goals_teams != undefined && this.request.body.goals_teams.length > 0) {
            let goals_teams = this.request.body.goals_teams;
            goals_teams.forEach(element => {
              element.merchantTeamId = merchantTeamId,
                delete element.id
              delete element.created_at
              delete element.updated_at
            });
            await GoalTeam.bulkCreate(goals_teams, { returning: true });
          }
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, null, data);
        }).catch((err) => {
          this.returnData(req, res, resolve, reject, err, []);
        });
    });
  }


  /**
 * Delete Mechant User And User's Data
 * @param  {object} req
 * @param  {object} res
 * @return  {object} Promise
 */
  delete(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      this.request.body.filter = { id: this.request.params.id };
      let merchantTeamId = this.request.params.id
      super.delete(this.request, this.response)
        .then(async (data) => {
          MerchantTeamUsers.destroy({ where: { merchantTeamId: merchantTeamId } });
          GoalTeam.destroy({ where: { merchantTeamId: merchantTeamId } });
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, null, data);
        }).catch((err) => {
          this.returnData(req, res, resolve, reject, err, []);
        });
    });
  }

  /**
* Merchant Team Deactive
* @param  {object} req
* @param  {object} res
* @return  {object} Promise
*/
  teamDeactive(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      let merchantTeamId = this.request.body.id;
      super.update(this.request, this.response)
        .then(async (data) => {
          // MerchantTeamUsers.destroy({ where: { merchantTeamId: merchantTeamId } });
          // GoalTeam.destroy({ where: { merchantTeamId: merchantTeamId } });
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, null, data);
        }).catch((err) => {
          this.returnData(req, res, resolve, reject, err, []);
        });
    });
  }

}
