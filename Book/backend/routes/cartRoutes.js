const express = require("express");
const router = express.Router();
const {
    getCart,
    addToCart,
    updateCartItem,
    removeFromCart
} = require("../controllers/cartController");

// Get cart items for a user
router.get("/:userId", getCart);

// Add a book to cart
router.post("/", addToCart);

// Update cart item quantity
router.put("/:id", updateCartItem);

// Remove item from cart
router.delete("/:id", removeFromCart);

module.exports = router;
