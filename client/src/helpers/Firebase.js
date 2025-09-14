import {getAuth, GoogleAuthProvider} from 'firebase/auth'
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: `${import.meta.env.VITE_FIREBASE_API}`,
  authDomain: "blog-2625d.firebaseapp.com",
  projectId: "blog-2625d",
  storageBucket: "blog-2625d.firebasestorage.app",
  messagingSenderId: "74614299032",
  appId: "1:74614299032:web:b2f767196564c435e573ed",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app)
const provider = new GoogleAuthProvider()

export {auth , provider}
