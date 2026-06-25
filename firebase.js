// =============================================
// firebase.js — Firebase Setup
// =============================================
// STEP 1: Go to https://console.firebase.google.com
// STEP 2: Create a new project
// STEP 3: Click "Add App" → choose Web (</>)
// STEP 4: Copy your config object and paste below
// STEP 5: In Firebase Console → Authentication
//         → Sign-in method → Enable "Email/Password"
// =============================================

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// 🔴 REPLACE THIS with your own Firebase config
const firebaseConfig = {
 apiKey: "AIzaSyDHOUFbU3L--0zkqL9vjdfhsF1Bw3ZJ9AA",
  authDomain: "auth-app-44ea9.firebaseapp.com",
  projectId: "auth-app-44ea9",
  storageBucket: "auth-app-44ea9.firebasestorage.app",
  messagingSenderId: "267835960394",
  appId: "1:267835960394:web:19b2910ddf8dfead170ab3",
  measurementId: "G-GRPSJW3K1H"
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);

// Get the Auth instance — we use this everywhere
export const auth = getAuth(app);
