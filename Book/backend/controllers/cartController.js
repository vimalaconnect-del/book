const Cart = require("../models/Cart");

// -----------------------
// Get Cart Items for a User
// -----------------------
exports.getCart = async (req, res) => {
    try {
        const userId = req.params.userId;
        const cartItems = await Cart.find({ userId }).populate("bookId");
        res.json(cartItems);
    } catch (error) {
        res.status(500).json({ message: "Error fetching cart", error });
    }
};

// -----------------------
// Add Book to Cart
// -----------------------
exports.addToCart = async (req, res) => {
    try {
        const { userId, bookId, quantity } = req.body;

        // Check if item already exists in cart
        const existingItem = await Cart.findOne({ userId, bookId });
        if (existingItem) {
            existingItem.quantity += quantity || 1;
            await existingItem.save();
            return res.json({ message: "Cart updated", cart: existingItem });
        }

        const newCartItem = new Cart({ userId, bookId, quantity: quantity || 1 });
        await newCartItem.save();
        res.json({ message: "Book added to cart", cart: newCartItem });
    } catch (error) {
        res.status(500).json({ message: "Error adding to cart", error });
    }
};

// -----------------------
// Update Cart Item Quantity
// -----------------------
exports.updateCartItem = async (req, res) => {
    try {
        const { quantity } = req.body;
        const cartItem = await Cart.findByIdAndUpdate(
            req.params.id,
            { quantity },
            { new: true }
        );

        if (!cartItem) return res.status(404).json({ message: "Cart item not found" });

        res.json({ message: "Cart updated", cart: cartItem });
    } catch (error) {
        res.status(500).json({ message: "Error updating cart", error });
    }
};

// -----------------------
// Remove Item from Cart
// -----------------------
exports.removeFromCart = async (req, res) => {
    try {
        const cartItem = await Cart.findByIdAndDelete(req.params.id);

        if (!cartItem) return res.status(404).json({ message: "Cart item not found" });

        res.json({ message: "Cart item removed" });
    } catch (error) {
        res.status(500).json({ message: "Error removing cart item", error });
    }
};
