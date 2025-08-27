'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { SubCategory } from '../subCategory/subcategory.model.mjs';
import { Category } from './category.model.mjs';
import { Item } from '../item/item.model.mjs';
import { ItemImage } from '../item/item_image.model.mjs';

/**
 * A class that can return the number 10
 */
export default class CategoryController extends Common {
  constructor() {
    super(Category);
    this.index = this.index.bind(this);
    this.view = this.view.bind(this);
    this.delete = this.delete.bind(this);
    this.viewPath = '../app/frontend/v1/view/pages/category';
  }

/**
 * Category List
 * @param  {object} req
 * @param  {object} res
 * @return  {object} Promise
 */
index(req, res) {
  return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      Category.hasMany(SubCategory);
      this.request.body.include = [
          { model: SubCategory, attributes: ['id', 'name','category_id'] }
      ];
      this.request.body.nest = true;
      this.request.body.rawNest = true;
      this.request.requestType = 'return';
      this.request.body.filter = {
          merchantId: this.request.headers.merchantid
      };
      super.index(this.request, this.response).then(async (results) => {
          if (results.length <= 0) {
              const payload = {
                  name: 'Test Category',
                  status: 1,
                  merchantId: this.request.headers.merchantid
              };
              await this.Modal.create(payload);
              this.index(req,res)
          }
          const promises = results.map(async (result) => {
              const itemData = result.toJSON();
              const categoryItems = await Item.findAll({
                  where: { categoryId: result.id, merchantId: this.request.headers.merchantid },
                  include: [{ model: ItemImage, attributes: ['id', 'image'] }]
              });
              const categoryImage = [];
              const itemImagePromises = categoryItems.map(async (imageResult) => {
                  if (imageResult.item_images) {
                      const itemImagesPromises = imageResult.item_images.map(async (itemImageResult) => {
                          if (categoryImage.length <= 2) {
                              categoryImage.push(itemImageResult.image);
                          }
                      });
                      await Promise.all(itemImagesPromises);
                  }
              });
              await Promise.all(itemImagePromises);
              itemData.images = categoryImage;
              return itemData;
          });
          const resultData = await Promise.all(promises);
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, null, resultData);
      }).catch((err) => {
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, err, []);
      });
  });
}


  /**
  * Category Data
  * @param  {object} req
  * @param  {object} res
  * @return  {object} Promise
  */
  view(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      Category.hasMany(SubCategory);
      this.request.body.include = [
        { model: SubCategory, attributes: ['id', 'name'] }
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

  /**
  * Datele Category
  * @param {object} req
  * @param {object} res
  * @return {object} Promise
  */
  delete(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      super.delete(this.request, this.response)
        .then(async (data) => {
          let id = this.request.params.id
          SubCategory.destroy({ where: { category_id: id } });
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, null, data);
        }).catch((err) => {
          console.log(err);
          this.returnData(req, res, resolve, reject, err, []);
        });
    });
  }
}