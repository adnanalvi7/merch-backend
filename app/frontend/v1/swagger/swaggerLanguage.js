module.exports.swaggerLanguage = function() {
  /**
     * @swagger
     * /api/v1/language/list:
     *   post:
     *     tags:
     *       - Language
     *     name: List Language
     *     summary: Get list of the Language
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
     *                   example: "English"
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
     *         description: Language has been retrived successfully.
     */

  /**
      * @swagger
      * /api/v1/language:
      *   post:
      *     tags:
      *       - Language
      *     name: Create Language
      *     summary: Create Language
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
      *               example: "English"
      *             locale:
      *               type: string
      *               example: "en"
      *         required:
      *           - name
      *
      *     responses:
      *       200:
      *         description: Language has been added successfully.
      */

  /**
  * @swagger
  * /api/v1/language:
  *   put:
  *     tags:
  *       - Language
  *     name: Update Language
  *     summary: Update Language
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
  *               example: "5d43de669e156d1334c064ff"
  *             name:
  *               type: string
  *               example: "English"
  *             locale:
  *               type: string
  *               example: "en"
  *         required:
  *           - name
  *     responses:
  *       200:
  *         description: Language has been update successfully.
  */
/**
    * @swagger
    * /api/v1/language/{LangById}:
    *   get:
    *     tags:
    *       - Language
    *     summary: Get specific Language
    *     description: "Return a single Language"
    *     consumes:
    *       - application/json
    *     parameters:
    *       - name: "LangById"
    *         in: path
    *         description: "ID of Language to return"
    *         required: true
    *         type: string
    *     responses:
    *       200:
    *         description: Language has been retrived successfully.
    *       400:
    *         description: Invalid ID supplied.
    *       404:
    *         description: Language not found.
    */

  /**
    * @swagger
    * /api/v1/language/{LangById}:
    *   delete:
    *     tags:
    *       - Language
    *     name: Delete Language
    *     summary: Delete specific Language
    *     description: "Return a single Language"
    *     consumes:
    *       - application/json
    *     parameters:
    *       - name: "LangById"
    *         in: path
    *         description: "ID of Language to return"
    *         required: true
    *         type: string
    *     responses:
    *       200:
    *         description: Language has been deleted successfully.
    *       400:
    *         description: Invalid ID supplied.
    *       404:
    *         description: Language not found.
    */
};
