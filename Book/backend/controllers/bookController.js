const Book = require("../models/Book");

// -----------------------
// Add a New Book
// -----------------------
exports.addBook = async (req, res) => {
    try {
        const { title, author, price, description, image } = req.body;

        const newBook = new Book({
            title,
            author,
            price,
            description,
            image
        });

        await newBook.save();
        res.json({ message: "Book added successfully!", book: newBook });
    } catch (error) {
        res.status(500).json({ message: "Error adding book", error });
    }
};

// -----------------------
// Get All Books
// -----------------------
exports.getBooks = async (req, res) => {
    try {
        const books = await Book.find();
        res.json(books);
    } catch (error) {
        res.status(500).json({ message: "Error fetching books", error });
    }
};

// -----------------------
// Get Single Book
// -----------------------
exports.getBookById = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }
        res.json(book);
    } catch (error) {
        res.status(500).json({ message: "Error fetching book", error });
    }
};

// -----------------------
// Update Book
// -----------------------
exports.updateBook = async (req, res) => {
    try {
        const updatedBook = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!updatedBook) {
            return res.status(404).json({ message: "Book not found" });
        }

        res.json({ message: "Book updated successfully!", book: updatedBook });
    } catch (error) {
        res.status(500).json({ message: "Error updating book", error });
    }
};

// -----------------------
// Delete Book
// -----------------------
exports.deleteBook = async (req, res) => {
    try {
        const deletedBook = await Book.findByIdAndDelete(req.params.id);

        if (!deletedBook) {
            return res.status(404).json({ message: "Book not found" });
        }

        res.json({ message: "Book deleted successfully!" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting book", error });
    }
};
