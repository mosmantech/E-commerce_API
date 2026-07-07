const express = require("express");
const router = express.Router();
const categoryController = require('../controllers/categoryController.js');

router.route("/")
    .get(categoryController.GetAll)
    .post(categoryController.Create);

router.route("/:id")
    .get(categoryController.GetSingle)
    .put(categoryController.Update)
    .delete(categoryController.Delete);

module.exports = router;