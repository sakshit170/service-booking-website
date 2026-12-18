import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDLxocqUghcml0wKpc8pNuRJ1xyRGwsFl0",
  authDomain: "service-booking-website-354de.firebaseapp.com",
  projectId: "service-booking-website-354de",
  storageBucket: "service-booking-website-354de.firebasestorage.app",
  messagingSenderId: "252323084956",
  appId: "2523230884956",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);