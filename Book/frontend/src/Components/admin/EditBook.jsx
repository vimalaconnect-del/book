import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "./EditBook.css";

const EditBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/books/${id}`);
        const book = res.data;
        setTitle(book.title);
        setAuthor(book.author);
        setPrice(book.price);
        setImage(book.image);
      } catch (err) {
        setError("Failed to fetch book details");
      }
    };

    fetchBook();
  }, [id]);

  const handleEditBook = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await axios.put(`http://localhost:5000/api/books/${id}`, { title, author, price, image });
      navigate("/admin/dashboard");
    } catch (err) {
      setError("Failed to update book");
    }
  };

  return (
    <div className="editbook-container">
      <form className="editbook-box" onSubmit={handleEditBook}>
        <h2>Edit Book</h2>
        {error && <p className="error-msg">{error}</p>}

        <input type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <input type="text" placeholder="Author" value={author} onChange={(e) => setAuthor(e.target.value)} required />
        <input type="number" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} required />
        <input type="text" placeholder="Image URL" value={image} onChange={(e) => setImage(e.target.value)} />

        <button type="submit" className="editbook-btn">Update Book</button>
      </form>
    </div>
  );
};

export default EditBook;