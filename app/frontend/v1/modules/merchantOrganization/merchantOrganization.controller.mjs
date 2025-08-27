'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { AppConstant } from '../../common/utilities/app.constants.mjs';
import { MerchantOrganization } from './merchantOrganization.model.mjs';
import { Merchant } from '../merchant/merchant.model.mjs';
import { MerchantOrganizationRelation } from './merchantOrganizationRelation.model.mjs';
import { MerchantOrganizationMainAddress } from './merchantOrganizationMainAddress.model.mjs';
import { MerchantCustomer } from '../merchantCustomer/merchantCustomer.model.mjs';
import { MerchantOrganizationTags } from './merchantOrganizationTags.model.mjs';
import { MerchantOrganizationContacts } from './merchantOrganizationContacts.model.mjs';
import { MerchantOrganizationSocialLinks } from './merchantOrganizationSocialLinks.model.mjs';
import { merchantOrganizationEmails } from './merchantOrganizationEmails.model.mjs';
import { MerchantCustomerRelation } from '../merchantCustomer/merchantCustomerRelation.model.mjs';
import { MerchantRole } from '../merchantRole/merchantRole.model.mjs';
import { Country } from '../country/country.model.mjs';
import { MerchantOrganizationSocialInfos } from './merchantOrganizationSocialInfos.model.mjs';
import { Cities } from '../cities/cities.model.mjs';
import { MerchantOrganizationMembers } from '../merchantOrganization/merchantOrganizationMembers.model.mjs';


/**
 * A class that can return the number 10
 */
export default class MerchantOrganizationController extends Common {
  constructor() {
    super(MerchantOrganization);
    this.index = this.index.bind(this);
    this.view = this.view.bind(this);
    this.create = this.create.bind(this);
    this.update = this.update.bind(this);
    this.organizationList = this.organizationList.bind(this);
    this.viewPath = '../app/frontend/v1/view/pages/merchantorganization';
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
        {
          model: MerchantOrganizationRelation,
          where: {
            merchantId: this.request.headers['merchantid']
          },
          attributes: [],
        },
      ];
      this.request.body.nest = true;
      this.request.body.rawNest = true;
      this.request.requestType = 'return';
      this.request.body.sortOrder = 'desc';
      this.request.body.sortField = 'created_at',

      super.index(this.request, this.response).then(async (results) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, null, results);
      }).catch((err) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }

  view(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      MerchantOrganization.hasMany(MerchantOrganizationRelation);
      MerchantOrganization.hasMany(MerchantCustomerRelation);
      Country.hasMany(Cities);
      this.request.body.include = [
        {
          model: MerchantCustomer,
          include: {
            model: MerchantRole,
            attributes: ['id', 'name'],
            through: { attributes: [] }
          },
        },
        MerchantOrganizationContacts,
        MerchantOrganizationSocialLinks,
        merchantOrganizationEmails,
        MerchantOrganizationTags,
        MerchantOrganizationSocialInfos,
        MerchantCustomerRelation,
        MerchantOrganizationMainAddress
      ];
      this.request.body.nest = true;
      this.request.body.raw = false;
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

  create(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';

      MerchantOrganizationMembers.create({
        "merchantOrganizationId": this.request.body.merchantOrganizationId,
        "merchantCustomerId": this.request.body.merchantCustomerId
      }).then(async (results) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, null, results);
      }).catch((err) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, err, []);
      })
    });
  }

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
            this.request.body["profile_photo"] = fileUploadResponse[0].filename;
          }
        }
      } else {
        if (file && Object.keys(file).length !== 0) {
          const bucket = {
            Bucket: process.env.S3BUCKET + '/' + process.env.S3BUCKETPROFILE,
          };
          const fileUploadResponse = await super.fileUploadS3(file, bucket, process.env.S3PROFILEBUCKETURL, false);
          if (this.request.body.profile_photo != null ||
            this.request.body.profile_photo != '' || this.request.body.profile_photo != undefined) {
            const params = {
              Bucket: process.env.S3BUCKET + '/' + process.env.S3BUCKETPROFILE,
              Key: this.request.body.profile_photo,
            };
            super.deleteS3Image(params);
          }
          if (Array.isArray(fileUploadResponse) && fileUploadResponse.length > 0) {
            this.request.body['profile_photo'] = fileUploadResponse[0].filename;
          }
        }
      }
      MerchantOrganization.hasMany(MerchantOrganizationRelation);
      MerchantOrganization.hasMany(MerchantCustomerRelation);
      super.update(this.request, this.response)
        .then(async (data) => {
          let id = this.request.body.id
          await merchantOrganizationEmails.destroy({ where: { organization_id: id } });
          await MerchantOrganizationContacts.destroy({ where: { organization_id: id } });
          await MerchantOrganizationTags.destroy({ where: { organization_id: id } });
          await MerchantOrganizationSocialLinks.destroy({ where: { organization_id: id } });
          await MerchantOrganizationMainAddress.destroy({ where: { organization_id: id } });
          await MerchantCustomerRelation.destroy({ where: { organization_id: id } });
          await MerchantOrganizationSocialInfos.destroy({ where: { organization_id: id } });

          if (this.request.body.merchant_organization_emails != undefined) {
            let merchant_organization_emails = this.request.body.merchant_organization_emails;
            merchant_organization_emails.forEach(element => {
              element.merchantOrganizationId = id
              delete element.id
            });
            await merchantOrganizationEmails.bulkCreate(merchant_organization_emails, { returning: true });
          }
          if (this.request.body.merchant_organization_contacts != undefined) {
            let merchant_organization_contacts = this.request.body.merchant_organization_contacts;
            merchant_organization_contacts.forEach(element => {
              element.merchantOrganizationId = id
              delete element.id
            });
            await MerchantOrganizationContacts.bulkCreate(merchant_organization_contacts, { returning: true });
          }
          if (this.request.body.merchant_organization_tags != undefined) {
            let merchant_organization_tags = this.request.body.merchant_organization_tags;
            merchant_organization_tags.forEach(element => {
              element.merchantOrganizationId = id
              delete element.id
            });
            await MerchantOrganizationTags.bulkCreate(merchant_organization_tags, { returning: true });
          }
          if (this.request.body.merchant_organization_social_links != undefined) {
            let merchant_organization_social_links = this.request.body.merchant_organization_social_links;
            merchant_organization_social_links.forEach(element => {
              element.merchantOrganizationId = id
              delete element.id
            });
            await MerchantOrganizationSocialLinks.bulkCreate(merchant_organization_social_links, { returning: true });
          }
          if (this.request.body.merchant_organization_main_addresses != undefined) {
            let merchant_organization_main_addresses = this.request.body.merchant_organization_main_addresses;
            merchant_organization_main_addresses.forEach(element => {
              element.merchantOrganizationId = id
              delete element.id
            });
            await MerchantOrganizationMainAddress.bulkCreate(merchant_organization_main_addresses, { returning: true });
          }
          if (this.request.body.merchant_customers_relations != undefined) {
            let merchant_customers_relations = this.request.body.merchant_customers_relations;
            merchant_customers_relations.forEach(element => {
              element.merchantOrganizationId = id
              delete element.id
            });
            await MerchantCustomerRelation.bulkCreate(merchant_customers_relations, { returning: true });
          }
          if (this.request.body.merchant_organization_social_infos != undefined) {
            let merchant_organization_social_infos = this.request.body.merchant_organization_social_infos;
            merchant_organization_social_infos.forEach(element => {
              element.merchantOrganizationId = id
              delete element.id
            });
            await MerchantOrganizationSocialInfos.bulkCreate(merchant_organization_social_infos, { returning: true });
          }
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, null, data);
        }).catch((err) => {
          console.log(err);
          this.returnData(req, res, resolve, reject, err, []);
        });
    });
  }

  organizationList(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.body.nest = true;
      this.request.body.rawNest = true;
      this.request.requestType = 'return';
      //this.Modal = MerchantCustomer;
      this.request.body.include = [MerchantOrganizationRelation];
      this.request.body.where = { '$merchant_organization_relations.merchant_id$': this.request.merchantId };
      super.index(this.request, this.response).then(async (results) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, null, results);
      }).catch((err) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }

}
