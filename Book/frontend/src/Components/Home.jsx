import React from "react";
import "./Home.css";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home-container">
      <header className="home-header">
        <h1>📚 Welcome to Book Store</h1>
        <p>Your one‑stop place to buy and manage books</p>
        <Link to="/books" className="home-btn">Browse Books</Link>
      </header>
    </div>
  );
};

export default Home;
