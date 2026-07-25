import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyB4ULDCjjmYehSpI492dScnU1F5tUbhO6Q",
  authDomain: "osaid-academy.firebaseapp.com",
  projectId: "osaid-academy",
  storageBucket: "osaid-academy.firebasestorage.app",
  messagingSenderId: "250868391369",
  appId: "1:250868391369:web:0d9949779244762beddc18"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);
const auth = getAuth(app);

console.log("Firebase Connected"); 