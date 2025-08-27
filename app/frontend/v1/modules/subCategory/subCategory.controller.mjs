'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { SubCategory } from './subcategory.model.mjs';
import { Item } from '../item/item.model.mjs';
import { ItemImage } from '../item/item_image.model.mjs';

/**
 * A class that can return the number 10
 */
export default class SubCategoryController extends Common {
  constructor() {
    super(SubCategory);
    this.index = this.index.bind(this);
    this.viewPath = '../app/frontend/v1/view/pages/subcategory';
  }

  /**
   * Sub Category List
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  index(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.body.nest = true;
      this.request.body.rawNest = true;
      this.request.requestType = 'return';
      this.request.body.sortOrder = 'desc';
      this.request.body.sortField = 'created_at',
      this.request.body.sortField='updated_at'
      if (!req.body.filter || Object.keys(req.body.filter).length === 0) {
        // If the filter is an empty object or not provided, return an empty array.
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, null, []);
        return;
      }
      super.index(this.request, this.response).then(async (results) => {      
        const promises = results.map(async (result) => {
          const itemData = result.toJSON();
          const categoryItems = await Item.findAll({where: {subCategoryId: result.id}, include: [{ model: ItemImage, attributes: ['id', 'image'] }]})
          const categoryImage = [];
          const itemImagePromises = categoryItems.map(async (imageResult) => {
            if(imageResult.item_images) {              
              const itemImagesPromises = imageResult.item_images.map(async (itemImageResult) => {
                if(categoryImage.length <= 2) {
                  categoryImage.push(itemImageResult.image);
                }                
              });
              await Promise.all(itemImagesPromises);
            }
          });
          await Promise.all(itemImagePromises);
          itemData.images = categoryImage;          
          return itemData;
        })
        const resultData = await Promise.all(promises);
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, null, resultData);
      }).catch((err) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }
}