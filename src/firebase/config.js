import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD2qPjb9yPWjKjKVKUW04yPAqjWl9OY4ss",
  authDomain: "resume-builder-e3d2b.firebaseapp.com",
  projectId: "resume-builder-e3d2b",
  storageBucket: "resume-builder-e3d2b.firebasestorage.app",
  messagingSenderId: "708797198383",
  appId: "1:708797198383:web:ebe994651d7147760d56da",
  measurementId: "G-BY801511X7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Get services
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);

export default app;
