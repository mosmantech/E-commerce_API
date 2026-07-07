const express = require("express");
const router = express.Router();
const cartController= require('../controllers/cartController.js');

router.route("/")
    .get(cartController.getCart)
    .post(cartController.addToCart)
    .delete(cartController.clearCart);

router.route("/:productId")
    .delete(cartController.removeItem);

module.exports = router;