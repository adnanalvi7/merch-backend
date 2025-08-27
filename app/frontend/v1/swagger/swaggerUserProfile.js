
module.exports.swaggerUserProfile = function() {
/**
    * @swagger
    * /api/v1/user:
    *   put:
    *     tags:
    *       - Profile
    *     name: Update Profile
    *     summary: Update Profile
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
    *               example: "5e6b6d9f826963317c3190df"
    *             firstname:
    *               type: string
    *               example: kalu
    *             lastname:
    *               type: string
    *               example: kanazariya
    *             email:
    *               type: string
    *               example: gautam.superior@gmail.com
    *             contact_no:
    *               type: string
    *               example: 9974155515
    *     responses:
    *       200:
    *         description: Profile has been update successfully.
    *       401:
    *         description: Bad username, not found in db
    *       403:
    *         description: Username and password don't match
    */

  /**
      * @swagger
      * /api/v1/user/{profileById}:
      *   get:
      *     tags:
      *       - Profile
      *     summary: Get specific profile
      *     description: "Return a single Profile"
      *     consumes:
      *       - application/json
      *     parameters:
      *       - name: "profileById"
      *         in: path
      *         description: "ID of Profile to return"
      *         required: true
      *         type: string
      *     responses:
      *       200:
      *         description: Profile has been retrived successfully.
      *       400:
      *         description: Invalid ID supplied.
      *       404:
      *         description: Profile not found.
      */
};

