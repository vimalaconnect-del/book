import React from "react";
import "./BookCard.css";

const BookCard = ({ book }) => {
  return (
    <div className="book-card">
      <img src={book.image || "https://via.placeholder.com/150"} alt={book.title} />
      <h3>{book.title}</h3>
      <p className="author">by {book.author}</p>
      <p className="price">${book.price}</p>
      <button className="add-cart-btn">Add to Cart</button>
    </div>
  );
};

export default BookCard;