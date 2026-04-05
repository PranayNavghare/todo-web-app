// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDi-NdMpzsmT2-me2XHKqL-BjZoPY7wjlc",
  authDomain: "todo-app-b3896.firebaseapp.com",
  projectId: "todo-app-b3896",
  storageBucket: "todo-app-b3896.firebasestorage.app",
  messagingSenderId: "156205838625",
  appId: "1:156205838625:web:0580a414244707ee524e60"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firestore DB
export const db = getFirestore(app);