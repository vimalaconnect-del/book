import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Checkout.css";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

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

  const total = cartItems.reduce((acc, item) => acc + item.price, 0);

  const handleCheckout = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      await axios.post(`http://localhost:5000/api/checkout/${user._id}`, { items: cartItems, total });
      alert("Checkout successful!");
      navigate("/books");
    } catch (err) {
      setError("Checkout failed");
    }
  };

  if (loading) return <p className="loading">Loading checkout...</p>;
  if (error) return <p className="error-msg">{error}</p>;

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="checkout-grid">
          {cartItems.map(item => (
            <div key={item._id} className="checkout-item">
              <span>{item.title}</span>
              <span>${item.price}</span>
            </div>
          ))}
          <div className="checkout-total">
            <strong>Total:</strong> ${total}
          </div>
          <button className="checkout-btn" onClick={handleCheckout}>Place Order</button>
        </div>
      )}
    </div>
  );
};

export default Checkout;
