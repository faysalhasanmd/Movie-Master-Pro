// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBpBspLzwvpljldxP-qLUuItx4HRrUnKY0",
  authDomain: "kids-toy-store-45077.firebaseapp.com",
  projectId: "kids-toy-store-45077",
  storageBucket: "kids-toy-store-45077.firebasestorage.app",
  messagingSenderId: "13831542895",
  appId: "1:13831542895:web:e58bc907972bb2366bd59a",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;
export const auth = getAuth(app);
