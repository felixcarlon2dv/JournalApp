// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
//import { getAuth } from "firebase/auth/web-extension";
import { getFirestore } from "firebase/firestore/lite";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCXmlhISTyMiQQC4yQ-8N828TnVYAf5GKs",
  authDomain: "react-journalapp-e0230.firebaseapp.com",
  projectId: "react-journalapp-e0230",
  storageBucket: "react-journalapp-e0230.firebasestorage.app",
  messagingSenderId: "450470283082",
  appId: "1:450470283082:web:90eac20b6cc4be874263b3"
};

// Initialize Firebase
export const FirebaseApp = initializeApp( firebaseConfig );
export const FirebaseAuth = getAuth( FirebaseApp );
export const FirebaseDB = getFirestore( FirebaseApp );