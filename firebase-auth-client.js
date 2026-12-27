import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCfsgWZYKK3ip5oaG0pgO4pfoXjvGK3KNY",
  authDomain: "ashita-no-shiori.firebaseapp.com",
  projectId: "ashita-no-shiori",
  storageBucket: "ashita-no-shiori.firebasestorage.app",
  messagingSenderId: "95569916187",
  appId: "1:95569916187:web:2c1b036d281eff3b7823be",
  measurementId: "G-ZJZMLPCLEB",
};

const app = getApps()[0] || initializeApp(firebaseConfig);
export const auth = getAuth(app);
