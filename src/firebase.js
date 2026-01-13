import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBO9K3qKXsV3p5wo7dWRbP-CC53BPMUbQ0",
  authDomain: "login-page-56c43.firebaseapp.com",
  projectId: "login-page-56c43",
  storageBucket: "login-page-56c43.firebasestorage.app",
  messagingSenderId: "79531550086",
  appId: "1:79531550086:web:0d37576830aaa7bf6ab807",
  measurementId: "G-JTPGY6DNXN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
