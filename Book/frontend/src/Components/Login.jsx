// import React, { useState } from "react";
// import "./Login.css";
// import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";

// const Login = () => {
//   const navigate = useNavigate();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setError("");

//     try {
//       const res = await axios.post("http://localhost:5000/api/auth/login", { email, password });

//       if (res.data.success) {
//         localStorage.setItem("user", JSON.stringify(res.data.user));
//         navigate("/books");
//       }
//     } catch (err) {
//       setError("Invalid email or password");
//     }
//   };

//   return (
//     <div className="login-container">
//       <form className="login-box" onSubmit={handleLogin}>
//         <h2>Login</h2>

//         {error && <p className="error-msg">{error}</p>}

//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />

//         <button type="submit" className="login-btn">Login</button>

//         <p className="switch-text">
//           Don't have an account? <Link to="/signup">Signup</Link>
//         </p>
//       </form>
//     </div>
//   );
// };

// export default Login;

// import React, { useState } from "react";
// import "./Login.css";
// import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";

// const Login = () => {
//   const navigate = useNavigate();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setError("");

//     try {
//       // Updated backend URL to correct port 3030
//       const res = await axios.post("http://localhost:3030/api/auth/login", { email, password });

//       if (res.data.success) {
//         localStorage.setItem("user", JSON.stringify(res.data.user));
//         navigate("/books"); // Redirect after successful login
//       }
//     } catch (err) {
//       setError("Invalid email or password");
//     }
//   };

//   return (
//     <div className="login-container">
//       <form className="login-box" onSubmit={handleLogin}>
//         <h2>Login</h2>

//         {error && <p className="error-msg">{error}</p>}

//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />

//         <button type="submit" className="login-btn">Login</button>

//         <p className="switch-text">
//           Don't have an account? <Link to="/signup">Signup</Link>
//         </p>
//       </form>
//     </div>
//   );
// };

// export default Login;

// import React, { useState } from "react";
// import "./Login.css";
// import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";

// const Login = () => {
//   const navigate = useNavigate();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     try {
//       // Debug: Log what's being sent
//       console.log("Sending login request:", { email, password });
      
//       const res = await axios.post(
//         "http://localhost:3030/api/auth/login", 
//         { email, password },
//         {
//           headers: {
//             'Content-Type': 'application/json'
//           },
//           withCredentials: true // Important for cookies/sessions
//         }
//       );

//       console.log("Login response:", res.data); // Debug response

//       if (res.data.success) {
//         // Store user data AND token if provided
//         localStorage.setItem("user", JSON.stringify(res.data.user));
        
//         // If token is returned separately
//         if (res.data.token) {
//           localStorage.setItem("token", res.data.token);
//           axios.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
//         }
        
//         // If token is inside user object
//         if (res.data.user?.token) {
//           localStorage.setItem("token", res.data.user.token);
//           axios.defaults.headers.common['Authorization'] = `Bearer ${res.data.user.token}`;
//         }
        
//         navigate("/books");
//       } else {
//         setError(res.data.message || "Login failed");
//       }
//     } catch (err) {
//       // Better error handling
//       console.error("Login error details:", err);
      
//       if (err.response) {
//         // Server responded with error
//         setError(err.response.data?.message || "Invalid email or password");
//         console.log("Error status:", err.response.status);
//         console.log("Error data:", err.response.data);
//       } else if (err.request) {
//         // Request made but no response
//         setError("No response from server. Check if backend is running.");
//         console.log("No response received");
//       } else {
//         // Other errors
//         setError("An error occurred: " + err.message);
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="login-container">
//       <form className="login-box" onSubmit={handleLogin}>
//         <h2>Login</h2>

//         {error && <p className="error-msg">{error}</p>}

//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//           disabled={loading}
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//           disabled={loading}
//         />

//         <button type="submit" className="login-btn" disabled={loading}>
//           {loading ? "Logging in..." : "Login"}
//         </button>

//         <p className="switch-text">
//           Don't have an account? <Link to="/signup">Signup</Link>
//         </p>
        
//         {/* Debug section - remove in production */}
//         <div style={{marginTop: '20px', fontSize: '12px', color: '#666'}}>
//           <p>Debug: Check console for details</p>
//           <p>Backend URL: http://localhost:3030/api/auth/login</p>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default Login;

import React, { useState } from "react";
import "./Login.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Debug: Log what's being sent
      console.log("Sending login request to PORT 5000:", { email, password });
      
      // ⚠️ CHANGED FROM PORT 3030 TO 5000 ⚠️
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",  // CHANGED THIS LINE
        { email, password },
        {
          headers: {
            'Content-Type': 'application/json'
          }
          // Removed withCredentials unless you're using cookies
        }
      );

      console.log("Login response:", res.data); // Debug response

      if (res.data.success) {
        // Store user data AND token if provided
        localStorage.setItem("user", JSON.stringify(res.data.user));
        
        // If token is returned separately
        if (res.data.token) {
          localStorage.setItem("token", res.data.token);
          axios.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
        }
        
        // If token is inside user object
        if (res.data.user?.token) {
          localStorage.setItem("token", res.data.user.token);
          axios.defaults.headers.common['Authorization'] = `Bearer ${res.data.user.token}`;
        }
        
        navigate("/books");
      } else {
        setError(res.data.message || "Login failed");
      }
    } catch (err) {
      // Better error handling
      console.error("Login error details:", err);
      
      if (err.response) {
        // Server responded with error
        setError(err.response.data?.message || "Invalid email or password");
        console.log("Error status:", err.response.status);
        console.log("Error data:", err.response.data);
      } else if (err.request) {
        // Request made but no response
        setError("No response from server. Check if backend is running on PORT 5000.");
        console.log("No response received - is backend running?");
      } else {
        // Other errors
        setError("An error occurred: " + err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <form className="login-box" onSubmit={handleLogin}>
        <h2>Login</h2>

        {error && (
          <div className="error-msg">
            <strong>Error:</strong> {error}
            <br />
            <small>Make sure backend is running: <code>npm start</code> in backend folder</small>
          </div>
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={loading}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          disabled={loading}
        />

        <button type="submit" className="login-btn" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="switch-text">
          Don't have an account? <Link to="/signup">Signup</Link>
        </p>
        
        {/* Debug section */}
        <div style={{marginTop: '20px', fontSize: '12px', color: '#666', padding: '10px', background: '#f5f5f5', borderRadius: '5px'}}>
          <p><strong>Debug Information:</strong></p>
          <p>✅ Using port: <code>5000</code> (not 3030)</p>
          <p>✅ Test with: <code>test@test.com</code> / <code>test123</code></p>
          <p>✅ Backend URL: http://localhost:5000/api/auth/login</p>
          <p>✅ Open browser console (F12) for more details</p>
        </div>
      </form>
    </div>
  );
};

export default Login;