import React, { useState, useEffect } from "react";
import axios from "axios";
import BookCard from "../components/BookCard";
import "./Books.css";

const Books = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/books");
        setBooks(res.data);
      } catch (err) {
        setError("Failed to fetch books");
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  if (loading) return <p className="loading">Loading books...</p>;
  if (error) return <p className="error-msg">{error}</p>;

  return (
    <div className="books-container">
      {books.length === 0 ? (
        <p>No books available.</p>
      ) : (
        <div className="books-grid">
          {books.map((book) => (
            <BookCard key={book._id} book={book} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Books;