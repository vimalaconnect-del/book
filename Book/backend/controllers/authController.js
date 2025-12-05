// const User = require("../models/User");
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");

// // ---------------------------
// // User Signup Controller
// // ---------------------------
// exports.signup = async (req, res) => {
//     try {
//         const { name, email, password, role } = req.body;

//         // Check if user already exists
//         const existingUser = await User.findOne({ email });
//         if (existingUser) {
//             return res.status(400).json({ message: "User already exists" });
//         }

//         // Hash the password
//         const hashedPassword = await bcrypt.hash(password, 10);

//         // Create new user
//         const newUser = new User({
//             name,
//             email,
//             password: hashedPassword,
//             role: role || "user"
//         });

//         await newUser.save();

//         res.json({ message: "Signup successful! Please login." });
//     } catch (error) {
//         res.status(500).json({ message: "Server error", error });
//     }
// };

// // ---------------------------
// // User Login Controller
// // ---------------------------
// exports.login = async (req, res) => {
//     try {
//         const { email, password } = req.body;

//         // Check user
//         const user = await User.findOne({ email });
//         if (!user) {
//             return res.status(400).json({ message: "User not found" });
//         }

//         // Compare password
//         const passwordMatch = await bcrypt.compare(password, user.password);
//         if (!passwordMatch) {
//             return res.status(400).json({ message: "Incorrect password" });
//         }

//         // Create JWT token
//         const token = jwt.sign(
//             { userId: user._id, role: user.role },
//             process.env.JWT_SECRET,
//             { expiresIn: "7d" }
//         );

//         res.json({
//             message: "Login successful",
//             token,
//             user: {
//                 id: user._id,
//                 name: user.name,
//                 email: user.email,
//                 role: user.role
//             }
//         });
//     } catch (error) {
//         res.status(500).json({ message: "Server error", error });
//     }
// };

const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ---------------------------
// User Signup Controller
// ---------------------------
exports.signup = async (req, res) => {
    try {
        console.log("Signup attempt:", req.body);
        
        const { name, email, password, role } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            console.log("User already exists:", email);
            return res.status(400).json({ 
                success: false,
                message: "User already exists" 
            });
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);
        console.log("Password hashed successfully");

        // Create new user
        const newUser = new User({
            name,
            email,
            password: hashedPassword,
            role: role || "user"
        });

        await newUser.save();
        console.log("User saved to database:", email);

        res.status(201).json({ 
            success: true,
            message: "Signup successful! Please login." 
        });
    } catch (error) {
        console.error("Signup error:", error);
        res.status(500).json({ 
            success: false,
            message: "Server error",
            error: error.message 
        });
    }
};

// ---------------------------
// User Login Controller
// ---------------------------
exports.login = async (req, res) => {
    try {
        console.log("Login attempt:", { email: req.body.email });
        
        const { email, password } = req.body;

        // Validate input
        if (!email || !password) {
            return res.status(400).json({ 
                success: false,
                message: "Email and password are required" 
            });
        }

        // Check user
        const user = await User.findOne({ email });
        if (!user) {
            console.log("User not found:", email);
            return res.status(400).json({ 
                success: false,
                message: "Invalid email or password" 
            });
        }

        console.log("User found, comparing password...");

        // Compare password
        const passwordMatch = await bcrypt.compare(password, user.password);
        if (!passwordMatch) {
            console.log("Password mismatch for:", email);
            return res.status(400).json({ 
                success: false,
                message: "Invalid email or password" 
            });
        }

        console.log("Password matched, generating token...");

        // Create JWT token
        const token = jwt.sign(
            { 
                userId: user._id, 
                email: user.email,
                role: user.role 
            },
            process.env.JWT_SECRET || "fallback_secret_key",
            { expiresIn: "7d" }
        );

        console.log("Login successful for:", email);

        res.json({
            success: true,
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ 
            success: false,
            message: "Server error",
            error: error.message 
        });
    }
};
