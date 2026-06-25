// =============================================
// PrivateRoute.jsx — Route Guard
// =============================================
// This component protects pages that require login.
// If user is NOT logged in → redirect to /login
// If user IS logged in    → show the page normally
//
// HOW TO USE:
// <Route path="/dashboard" element={
//   <PrivateRoute><Dashboard /></PrivateRoute>
// } />
// =============================================

import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function PrivateRoute({ children }) {
  const { currentUser } = useAuth();

  // If no user is logged in, send them to /login
  if (!currentUser) {
    return <Navigate to="/login" />;
  }

  // Otherwise render the protected page
  return children;
}
