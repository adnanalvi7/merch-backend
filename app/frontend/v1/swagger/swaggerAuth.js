
module.exports.swaggerAuth = function() {

  /**
   * @swagger
   * /api/v1/auth/login:
   *   post:
   *     tags:
   *       - Auth
   *     name: Login
   *     summary: Logs in a user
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
   *               example: admin@gmail.com
   *             password:
   *               type: string
   *               format: password
   *               example: "Admin@12345"
   *         required:
   *           - email
   *           - password
   *     responses:
   *       200:
   *         description: User found and logged in successfully
   *       401:
   *         description: Bad username, not found in db
   *       403:
   *         description: Username and password don't match
   */
};
