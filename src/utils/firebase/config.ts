import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCkyLwZIgoHA4AIyJZf4SjSVGcN3Tt1RV8",
  authDomain: "broketobuild-btb.firebaseapp.com",
  projectId: "broketobuild-btb",
  storageBucket: "broketobuild-btb.firebasestorage.app",
  messagingSenderId: "400055388693",
  appId: "1:400055388693:web:90ef4382299fe0b0505c1c",
  measurementId: "G-3PLV0EQ95G"
};

// Initialize Firebase carefully to prevent duplicate app errors in Next.js fast refresh
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
