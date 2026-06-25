// =============================================
// Dashboard.jsx — Protected Page
// =============================================
// This page is only accessible when logged in.
// PrivateRoute.jsx guards it — if not logged in,
// user gets redirected to /login automatically.
//
// WHAT WE TEACH HERE:
// - How to read the current user from context
// - How JWT persistence works (refresh the page — still logged in!)
// - How to logout
// =============================================

import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

export default function Dashboard() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      await logout();          // Firebase clears the JWT from localStorage
      navigate("/login");      // redirect to login page
    } catch (err) {
      console.error("Logout failed:", err);
    }
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">

        {/* Header */}
        <div className="dashboard-header">
          <div className="avatar">
            {/* Show first letter of email as avatar */}
            {currentUser?.email?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1>You're logged in! 🎉</h1>
            <p className="user-email">{currentUser?.email}</p>
          </div>
        </div>

        {/* Info box — teaches students about the user object */}
        <div className="info-box">
          <h3>🔍 Current User Object (from Firebase)</h3>
          <div className="info-row">
            <span className="info-label">UID</span>
            <span className="info-value">{currentUser?.uid}</span>
          </div>
          <div className="info-row">
            <span className="info-label">Email</span>
            <span className="info-value">{currentUser?.email}</span>
          </div>
          <div className="info-row">
            <span className="info-label">Email Verified</span>
            <span className="info-value">
              {currentUser?.emailVerified ? "✅ Yes" : "❌ No"}
            </span>
          </div>
          <div className="info-row">
            <span className="info-label">Created At</span>
            <span className="info-value">
              {new Date(currentUser?.metadata?.creationTime).toLocaleString()}
            </span>
          </div>
        </div>

        {/* JWT Lesson box */}
        <div className="lesson-box">
          <h3>📚 What just happened?</h3>
          <ol>
            <li>You entered email + password on the Login page</li>
            <li>Firebase verified your credentials on their server</li>
            <li>Firebase returned a <strong>JWT token</strong> (a long encoded string)</li>
            <li>The token was saved in your <strong>browser's localStorage</strong></li>
            <li>On every page refresh, Firebase reads that token and restores your session</li>
            <li>When you logout, the token is <strong>deleted</strong> from localStorage</li>
          </ol>
          <p className="lesson-tip">
            💡 Open DevTools → Application → Local Storage → localhost:5173
            and look for the Firebase key to see the token!
          </p>
        </div>

        {/* Logout */}
        <button onClick={handleLogout} className="btn-logout">
          Logout
        </button>
      </div>
    </div>
  );
}
