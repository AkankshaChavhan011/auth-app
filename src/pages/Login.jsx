// =============================================
// Login.jsx — Sign in to existing account
// =============================================
// FLOW:
// 1. User enters email + password
// 2. We call login() from AuthContext
// 3. Firebase verifies credentials, returns JWT token
// 4. Token is stored in localStorage by Firebase automatically
// 5. onAuthStateChanged fires → sets currentUser
// 6. We redirect to /dashboard
// =============================================

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Auth.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      setError("");
      setLoading(true);

      // LESSON: Firebase checks email+password against its database
      // If correct → returns a JWT token and user object
      // If wrong   → throws an error with a code we can read
      await login(email, password);

      navigate("/dashboard"); // go to protected page on success
    } catch (err) {
      // Common Firebase auth error codes:
      // auth/user-not-found    → no account with this email
      // auth/wrong-password    → wrong password
      // auth/too-many-requests → too many failed attempts, account temporarily locked
      if (
        err.code === "auth/user-not-found" ||
        err.code === "auth/wrong-password" ||
        err.code === "auth/invalid-credential"
      ) {
        setError("Incorrect email or password.");
      } else if (err.code === "auth/too-many-requests") {
        setError("Too many attempts. Try again later.");
      } else {
        setError("Failed to login. Try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1>Welcome Back</h1>
          <p>Login with your email and password</p>
        </div>

        {error && <div className="auth-error">❌ {error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-auth" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="auth-switch">
          Don't have an account? <Link to="/register">Register here</Link>
        </p>
      </div>
    </div>
  );
}
