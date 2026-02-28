// Firebase configuration for AstroGuide React app
// Migrated from vanilla JS CDN imports to npm package imports
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyBZxM27te7I8zBXPPlUbdSn2CR0DdpCpJQ",
    authDomain: "astrokashi-3845c.firebaseapp.com",
    projectId: "astrokashi-3845c",
    storageBucket: "astrokashi-3845c.firebasestorage.app",
    messagingSenderId: "411328709073",
    appId: "1:411328709073:web:1e1ecef036b23d91ace0f0",
    measurementId: "G-5VC74PNSXL",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

export { app, auth, db, googleProvider };
