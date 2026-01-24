// js/firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyB5omZ1FnrxvsnBzd1wXKdmnbp0x9JWPl0",
  authDomain: "smart-hub-faf71.firebaseapp.com",
  projectId: "smart-hub-faf71",
  storageBucket: "smart-hub-faf71.firebasestorage.app",
  messagingSenderId: "90888056823",
  appId: "1:90888056823:web:ab448b49f4039839a708f2"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
