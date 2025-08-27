'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { CustomValues } from './customValues.model.mjs';


/**
 * A class that can return the number 10
 */
export default class CustomValuesController extends Common {
  constructor() {
    super(CustomValues);
    this.add = this.add.bind(this);
    this.getCustomValues = this.getCustomValues.bind(this);
    this.removeCustomValues = this.removeCustomValues.bind(this);



  }
  add(req, res){
    if(req.body.id){
      CustomValues.update({
        ...req.body,
        merchant_id: Number(req.body.merchant_id),
         updatedAt: new Date(),
       },
       { 
         where: { 
           id: req.body.id 
         } 
       }).then(async (results) => {
        res.status(200).send(results)
      }).catch((err) => {
        console.log(err)
        res.status(400).send({error:'unable to get data'})
      });
    }else {
      this.request = req;
        this.response = res;
        CustomValues.create({
          ...this.request.body,
          merchant_id: Number(this.request.body.merchant_id),
           createdAt: new Date(),
           updatedAt: new Date(),
         }).then(async (results) => {
          res.status(200).send(results)
        }).catch((err) => {
          console.log(err)
          res.status(400).send({error:'unable to get data'})
        });
    }
  }
  getCustomValues(req, res){
    this.request = req;
    this.response = res;
    CustomValues.findAll({ where:{merchant_id:this.request.body.merchant_id,module_name: this.request.body.module_name,dropdown_name:this.request.body.dropdown_name}}).then(async (results) => {
          res.status(200).send({data:results})
        }).catch((err) => {
          res.status(400).send({error:'unable to get data'})

        });   
  }

  removeCustomValues(req,res){
    this.request = req;
    this.response = res;
    CustomValues.destroy({
      where: {
        merchant_id: this.request.merchantId, id: Number(this.request.params.id)
      }
    }).then((results) => {
      res.status(200).send({isSuccess:true})
    }).catch((err) => {
      res.status(500).send({error:err})

    });
    
  }
}