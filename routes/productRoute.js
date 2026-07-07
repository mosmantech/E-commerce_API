const express = require("express");
const router = express.Router();
const productController = require('../controllers/productController.js');

router.route("/")
    .get(productController.GetAll)
    .post(productController.Create);

router.route("/:id")
    .get(productController.GetSingle)
    .put(productController.Update)
    .delete(productController.Delete);

module.exports = router;