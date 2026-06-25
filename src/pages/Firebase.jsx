
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB3G7YR0IWiL8hkil8RC3XalBk_lqcVVTg",
  authDomain: "auth-18-02-07.firebaseapp.com",
  projectId: "auth-18-02-07",
  storageBucket: "auth-18-02-07.firebasestorage.app",
  messagingSenderId: "425411216692",
  appId: "1:425411216692:web:896dbe432ebaac22ccd161",
  measurementId: "G-2D1QV0LHTB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default app;