// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDdFKMq5HsPNvpYP5_f1EBRSjVmlcL-SvI",
  authDomain: "ev-booking-slot.firebaseapp.com",
  projectId: "ev-booking-slot",
  storageBucket: "ev-booking-slot.firebasestorage.app",
  messagingSenderId: "1037262215324",
  appId: "1:1037262215324:web:29bff920e1e795c5717559",
  measurementId: "G-N7NDZHRTRF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };