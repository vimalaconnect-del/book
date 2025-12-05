// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// const dotenv = require("dotenv");

// dotenv.config();
// const app = express();

// app.use(cors());
// app.use(express.json());

// // Routes import
// const authRoutes = require("./routes/authRoutes");
// const bookRoutes = require("./routes/bookRoutes");
// const cartRoutes = require("./routes/cartRoutes");

// app.use("/api/auth", authRoutes);
// app.use("/api/books", bookRoutes);
// app.use("/api/cart", cartRoutes);

// // Database connection
// const connectDB = require("./config/db");
// connectDB();

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();
const app = express();

// CORS Configuration
app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.json({ 
        message: "Bookstore API is running",
        endpoints: {
            login: "POST /api/auth/login",
            signup: "POST /api/auth/signup",
            books: "GET /api/books",
            cart: "GET /api/cart"
        }
    });
});

// Health check
app.get("/health", (req, res) => {
    res.json({ 
        status: "OK",
        timestamp: new Date().toISOString(),
        mongo: mongoose.connection.readyState === 1 ? "connected" : "disconnected"
    });
});

// Routes import
const authRoutes = require("./routes/authRoutes");
const bookRoutes = require("./routes/bookRoutes");
const cartRoutes = require("./routes/cartRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/cart", cartRoutes);

// Database connection
const connectDB = require("./config/db");
connectDB();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📝 API available at http://localhost:${PORT}`);
    console.log(`🔗 Test: http://localhost:${PORT}/health`);
});
