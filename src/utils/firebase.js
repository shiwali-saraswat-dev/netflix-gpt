import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyDy2TgiZII5lvjuy7kTZq-r3BkEWmj8MiU",
    authDomain: "netflix-gpt-841f3.firebaseapp.com",
    projectId: "netflix-gpt-841f3",
    storageBucket: "netflix-gpt-841f3.firebasestorage.app",
    messagingSenderId: "1096690806186",
    appId: "1:1096690806186:web:a2cab78bf00601eae68fd3",
    measurementId: "G-Q5ZHGQJDFN"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);