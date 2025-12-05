import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./AdminDashboard.css";

const AdminDashboard = () => {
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

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/books/${id}`);
      setBooks(books.filter(book => book._id !== id));
    } catch (err) {
      setError("Failed to delete book");
    }
  };

  if (loading) return <p className="loading">Loading books...</p>;
  if (error) return <p className="error-msg">{error}</p>;

  return (
    <div className="admin-container">
      <h2>Admin Dashboard</h2>
      <Link to="/admin/add-book" className="add-btn">Add New Book</Link>
      <div className="admin-grid">
        {books.map(book => (
          <div key={book._id} className="admin-card">
            <img src={book.image || "https://via.placeholder.com/150"} alt={book.title} />
            <h4>{book.title}</h4>
            <p>by {book.author}</p>
            <p>${book.price}</p>
            <div className="card-actions">
              <Link to={`/admin/edit-book/${book._id}`} className="edit-btn">Edit</Link>
              <button onClick={() => handleDelete(book._id)} className="delete-btn">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
