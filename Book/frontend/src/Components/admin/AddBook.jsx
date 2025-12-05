import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./AddBook.css";

const AddBook = () => {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [error, setError] = useState("");

  const handleAddBook = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await axios.post("http://localhost:5000/api/books", { title, author, price, image });
      navigate("/admin/dashboard");
    } catch (err) {
      setError("Failed to add book");
    }
  };

  return (
    <div className="addbook-container">
      <form className="addbook-box" onSubmit={handleAddBook}>
        <h2>Add New Book</h2>
        {error && <p className="error-msg">{error}</p>}

        <input type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <input type="text" placeholder="Author" value={author} onChange={(e) => setAuthor(e.target.value)} required />
        <input type="number" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} required />
        <input type="text" placeholder="Image URL" value={image} onChange={(e) => setImage(e.target.value)} />

        <button type="submit" className="addbook-btn">Add Book</button>
      </form>
    </div>
  );
};

export default AddBook;