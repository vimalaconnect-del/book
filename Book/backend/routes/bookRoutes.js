const express = require("express");
const router = express.Router();
const {
    addBook,
    getBooks,
    getBookById,
    updateBook,
    deleteBook
} = require("../controllers/bookController");

// Routes for books

// Get all books
router.get("/", getBooks);

// Get single book by ID
router.get("/:id", getBookById);

// Add new book
router.post("/", addBook);

// Update book
router.put("/:id", updateBook);

// Delete book
router.delete("/:id", deleteBook);

module.exports = router;
