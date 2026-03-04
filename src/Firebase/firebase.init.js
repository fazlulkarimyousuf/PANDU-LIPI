// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCrFJQB2HONfdfE-WonAmR07Y2-yssjsXo",
  authDomain: "pandu-lipi-login.firebaseapp.com",
  projectId: "pandu-lipi-login",
  storageBucket: "pandu-lipi-login.firebasestorage.app",
  messagingSenderId: "869898348876",
  appId: "1:869898348876:web:84be4afd85d236fda807e9",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
