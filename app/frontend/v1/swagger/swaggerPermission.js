
module.exports.swaggerPermission = function() {
/**
  * @swagger
  * /api/v1/permission:
  *   post:
  *     tags:
  *       - Permission
  *     name: Create Permission
  *     summary: Create Permission
  *     consumes:
  *       - application/json
  *     parameters:
  *       - name: body
  *         in: body
  *         schema:
  *           type: object
  *           properties:
  *             name:
  *               type: string
  *               example: "View"
  *             slug:
  *               type: boolean
  *               example: true
  *         required:
  *           - name
  *           - slug
  *
  *     responses:
  *       200:
  *         description: Permission has been added successfully.
  */

  /**
 * @swagger
 * /api/v1/permission/list:
 *   post:
 *     tags:
 *       - Permission
 *     name: List Permission
 *     summary: Get list of the Permission
 *     consumes:
 *       - application/json
 *     parameters:
 *       - name: body
 *         in: body
 *         schema:
 *           type: object
 *           properties:
 *             filter:
 *               type: object
 *               properties:
 *                 name:
 *                   type: string,
 *                   example: "View"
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
 *         description: Permission has been retrived successfully.
 */

/**
* @swagger
* /api/v1/permission/5e2819d041216335745459fa:
*   get:
*     tags:
*       - Permission
*     name: View Permission
*     summary: Get specific Permission
*     consumes:
*       - application/json
*     responses:
*       200:
*         description: Permission has been retrived successfully.
*/
};
