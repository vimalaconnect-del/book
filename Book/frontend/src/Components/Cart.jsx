import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Cart.css";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user"));
        if (!user) {
          setError("Please login first");
          setLoading(false);
          return;
        }

        const res = await axios.get(`http://localhost:5000/api/cart/${user._id}`);
        setCartItems(res.data);
      } catch (err) {
        setError("Failed to fetch cart items");
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, []);

  const handleRemove = async (bookId) => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      await axios.delete(`http://localhost:5000/api/cart/${user._id}/${bookId}`);
      setCartItems(cartItems.filter(item => item._id !== bookId));
    } catch (err) {
      setError("Failed to remove item");
    }
  };

  const total = cartItems.reduce((acc, item) => acc + item.price, 0);

  if (loading) return <p className="loading">Loading cart...</p>;
  if (error) return <p className="error-msg">{error}</p>;

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="cart-grid">
          {cartItems.map((item) => (
            <div key={item._id} className="cart-item">
              <img src={item.image || "https://via.placeholder.com/120"} alt={item.title} />
              <div className="item-details">
                <h4>{item.title}</h4>
                <p>${item.price}</p>
                <button onClick={() => handleRemove(item._id)} className="remove-btn">Remove</button>
              </div>
            </div>
          ))}
        </div>
      )}
      {cartItems.length > 0 && <h3 className="total">Total: ${total}</h3>}
    </div>
  );
};

export default Cart;