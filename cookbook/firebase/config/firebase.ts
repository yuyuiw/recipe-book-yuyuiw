// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDCn8axRLdYEHEdagiT0-Gipp0vJqC7FcE",
  authDomain: "h4i-bootcamp-cookbook.firebaseapp.com",
  projectId: "h4i-bootcamp-cookbook",
  storageBucket: "h4i-bootcamp-cookbook.firebasestorage.app",
  messagingSenderId: "816107065910",
  appId: "1:816107065910:web:1719198223dab508c2fe97",
  measurementId: "G-8CHN7GXLBL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);