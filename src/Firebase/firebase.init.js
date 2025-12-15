// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration

// // DANGER ZONE
// const firebaseConfig = {
//   apiKey: "AIzaSyBcFfMt2OYflx861ypWtCi_ZLrCqawPU6A",
//   authDomain: "pandu-lipi.firebaseapp.com",
//   projectId: "pandu-lipi",
//   storageBucket: "pandu-lipi.firebasestorage.app",
//   messagingSenderId: "747107109975",
//   appId: "1:747107109975:web:c8f77c197a491feaa8a712"
// };

// // Initialize Firebase
// export const app = initializeApp(firebaseConfig);
// src/firebase/firebase.config.js
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyBcFfMt2OYflx861ypWtCi_ZLrCqawPU6A",
  authDomain: "pandu-lipi.firebaseapp.com",
  projectId: "pandu-lipi",
  storageBucket: "pandu-lipi.appspot.com",  // এখানে সাবধান!
  messagingSenderId: "747107109975",
  appId: "1:747107109975:web:c8f77c197a491feaa8a712",
};

const app = initializeApp(firebaseConfig);

export default app;
