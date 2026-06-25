// =============================================
// AuthContext.jsx — Global Auth State
// =============================================
// WHAT IS CONTEXT?
// Normally you pass data parent → child via props.
// Context lets ANY component access data without
// passing props through every level.
//
// WHY DO WE NEED IT FOR AUTH?
// The logged-in user needs to be accessible
// everywhere — Navbar, Dashboard, Profile, etc.
// So we store it in Context and wrap the whole app.
// =============================================

import { createContext, useContext, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import { auth } from "../firebase";

// STEP 1: Create the context object
const AuthContext = createContext();

// STEP 2: Custom hook — any component calls useAuth() to get user + functions
export function useAuth() {
  return useContext(AuthContext);
}

// STEP 3: Provider wraps the whole app and shares auth state
export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  function register(email, password) {
    return createUserWithEmailAndPassword(auth, email, password);
  }

  function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  function logout() {
    return signOut(auth);
  }

  // onAuthStateChanged fires on login, logout, and page refresh
  // Firebase restores the session from localStorage automatically — this is JWT in action!
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });
    return unsubscribe; // cleanup listener on unmount
  }, []);

  const value = { currentUser, register, login, logout };

  // Don't render until Firebase has checked the session
  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
