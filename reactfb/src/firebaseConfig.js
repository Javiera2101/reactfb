// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDBC-e9kPQPzXmg7KSXyF5_NIHWaZIbrow",
  authDomain: "reactfb-5340c.firebaseapp.com",
  projectId: "reactfb-5340c",
  storageBucket: "reactfb-5340c.firebasestorage.app",
  messagingSenderId: "129469159081",
  appId: "1:129469159081:web:6d40c0bf1ca8da3a297bb8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);