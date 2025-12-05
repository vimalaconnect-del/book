const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Book title is required"]
    },
    author: {
        type: String,
        required: [true, "Author name is required"]
    },
    price: {
        type: Number,
        required: [true, "Price is required"]
    },
    description: {
        type: String,
        required: [true, "Description is required"]
    },
    image: {
        type: String, // URL of book image
        required: [true, "Book image is required"]
    }
}, { timestamps: true });

module.exports = mongoose.model("Book", bookSchema);
