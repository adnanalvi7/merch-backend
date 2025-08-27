
module.exports.swaggerUser = function() {

  /**
     * @swagger
     * /api/v1/user/list:
     *   post:
     *     tags:
     *       - User
     *     name: List User
     *     summary: Get list of the User
     *     consumes:
     *       - application/json
     *     parameters:
     *       - name: body
     *         in: body
     *         schema:
     *           type: object
     *           properties:
     *             search:
     *              type: string
     *              example: ""
     *             allrecords:
     *              type: boolean
     *              example: false
     *             limit:
     *               type: number
     *               example: 10
     *             skip:
     *               type: number
     *               example: 0
     *             sortField:
     *               type: string
     *               example: name
     *             sortOrder:
     *               type: string
     *               example: asc
     *     responses:
     *       200:
     *         description: User has been retrived successfully.
     *       400:
     *         description: Invalid Data supplied.
     *       404:
     *         description: Data not found.
     */
/**
  * @swagger
  * /api/v1/user:
  *   post:
  *     tags:
  *       - User
  *     name: Create User
  *     summary: Create User
  *     consumes:
  *       - application/json
  *     parameters:
  *       - name: body
  *         in: body
  *         schema:
  *           type: object
  *           properties:
  *             firstname:
  *               type: string
  *               example: kalu
  *             lastname:
  *               type: string
  *               example: Kanazariya
  *             email:
  *               type: string
  *               example: gautam.superior@gmail.com
  *             password:
  *               type: string
  *               format: password
  *               example: "123123"
  *             contact_no:
  *               type: string
  *               example: "9408549600"
  *             usergroup:
  *               type: string
  *               example: 5e7b21669844162730797c2c
  *             organization:
  *               type: string
  *               example: "Other then government"
  *             state_id:
  *               type: string
  *               example: "5e33feca4a8ace087451905f"
  *             city_id:
  *               type: array
  *               items:
  *                 type: array
  *                 example: "5e33feca4a8ace087451905f"
  *         required:
  *           - firstname
  *           - lastname
  *           - email
  *           - password
  *           - userTypeCode
  *           - contact_no
  *     responses:
  *       200:
  *         description: User has been added successfully.
  */

  /**
    * @swagger
    * /api/v1/user/{userId}:
    *   get:
    *     tags:
    *       - User
    *     name: View User
    *     summary: Get specific User
    *     description: "Return a single User"
    *     consumes:
    *       - application/json
    *     parameters:
    *       - name: "userId"
    *         in: path
    *         description: "ID of User to return"
    *         required: true
    *         type: string
    *     responses:
    *       200:
    *         description: User has been retrived successfully.
    *       400:
    *         description: Invalid ID supplied.
    *       404:
    *         description: User not found.
    */
  /**
    * @swagger
    * /api/v1/User/{userId}:
    *   delete:
    *     tags:
    *       - User
    *     summary: Delete specific User
    *     description: "Return a single User"
    *     consumes:
    *       - application/json
    *     parameters:
    *       - name: "userId"
    *         in: path
    *         description: "ID of User to return"
    *         required: true
    *         type: string
    *     responses:
    *       200:
    *         description: User has been deleted successfully.
    *       400:
    *         description: Invalid ID supplied.
    *       404:
    *         description: User not found.
    */
  /**
* @swagger
* /api/v1/user/changepassword:
*   post:
*     tags:
*       - User
*     name: change Password
*     summary: change Password
*     consumes:
*       - application/json
*     parameters:
*       - name: body
*         in: body
*         schema:
*           type: object
*           properties:
*             oldpassword:
*               type: string
*               example: "123123"
*             password:
*               type: string
*               example: "123123"
*         required:
*           - oldpassword
*           - password
*     responses:
*       200:
*         description: User change password successfully.
*/
  /**
   * @swagger
   * /api/v1/user/forgotPassword:
   *   post:
   *     tags:
   *       - User
   *     name: forgot Password
   *     summary: forgot Password
   *     consumes:
   *       - application/json
   *     parameters:
   *       - name: body
   *         in: body
   *         schema:
   *           type: object
   *           properties:
   *             email:
   *               type: string
   *               example: gautam.superior@gmail.com
   *     responses:
   *       200:
   *         description: Forgot Password link sent to user email successfully.
   *       400:
   *         description: Invalid ID supplied.
   *       404:
   *         description: Email not found.
   */
  /**
  * @swagger
  * /api/v1/user:
  *   put:
  *     tags:
  *       - User
  *     name: Update User
  *     summary: Update User
  *     consumes:
  *       - application/json
  *     parameters:
  *       - name: body
  *         in: body
  *         schema:
  *           type: object
  *           properties:
  *             _id:
  *               type: string
  *               example: "5e340b87eaad61312c64becc"
  *             firstname:
  *               type: string
  *               example: kalu
  *             lastname:
  *               type: string
  *               example: Kanazariya
  *             email:
  *               type: string
  *               example: gautam.superior@gmail.com
  *             password:
  *               type: string
  *               format: password
  *               example: "123123"
  *             contact_no:
  *               type: string
  *               example: "9408549600"
  *             usergroup:
  *               type: string
  *               example: 5e7b21669844162730797c2c
  *             organization:
  *               type: string
  *               example: "Other then government"
  *             state_id:
  *               type: string
  *               example: "5e33feca4a8ace087451905f"
  *             city_id:
  *               type: array
  *               items:
  *                 type: array
  *                 example: "5e33feca4a8ace087451905f"
  *         required:
  *           - firstname
  *           - lastname
  *           - email
  *           - password
  *           - userTypeCode
  *           - contact_no
  *     responses:
  *       200:
  *         description: User has been update successfully.
  */
};
