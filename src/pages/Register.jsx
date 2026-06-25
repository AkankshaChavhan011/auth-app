// =============================================
// Register.jsx — Create a new account
// =============================================
// FLOW:
// 1. User fills email + password + confirm password
// 2. We call register() from AuthContext
// 3. Firebase creates the user and returns a token (JWT)
// 4. onAuthStateChanged in AuthContext fires → sets currentUser
// 5. We redirect to /dashboard
// =============================================

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Auth.css";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();   // get register function from context
  const navigate = useNavigate();   // for redirecting after success

  async function handleSubmit(e) {
    e.preventDefault(); // prevent page refresh

    // Client-side validation
    if (password !== confirm) {
      return setError("Passwords do not match");
    }
    if (password.length < 6) {
      return setError("Password must be at least 6 characters");
    }

    try {
      setError("");
      setLoading(true);

      // LESSON: This calls Firebase createUserWithEmailAndPassword()
      // Firebase creates the user, stores a JWT token in localStorage,
      // and fires onAuthStateChanged with the new user object
      await register(email, password);

      navigate("/dashboard"); // redirect on success
    } catch (err) {
      // Firebase error codes we might see:
      // auth/email-already-in-use → email taken
      // auth/invalid-email        → bad email format
      // auth/weak-password        → too short
      if (err.code === "auth/email-already-in-use") {
        setError("This email is already registered.");
      } else if (err.code === "auth/invalid-email") {
        setError("Please enter a valid email address.");
      } else {
        setError("Failed to create account. Try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1>Create Account</h1>
          <p>Sign up with your email and password</p>
        </div>

        {/* Show error if any */}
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
              placeholder="Min. 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              placeholder="Repeat your password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-auth" disabled={loading}>
            {loading ? "Creating account..." : "Register"}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </div>
    </div>
  );
}
