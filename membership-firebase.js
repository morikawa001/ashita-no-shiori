import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import {
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCfsgWZYKK3ip5oaG0pgO4pfoXjvGK3KNY",
  authDomain: "ashita-no-shiori.firebaseapp.com",
  projectId: "ashita-no-shiori",
  storageBucket: "ashita-no-shiori.firebasestorage.app",
  messagingSenderId: "95569916187",
  appId: "1:95569916187:web:2c1b036d281eff3b7823be",
  measurementId: "G-ZJZMLPCLEB",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const form = document.querySelector("#memberAuthForm");
const guest = document.querySelector("#memberGuest");
const active = document.querySelector("#memberActive");
const emailInput = document.querySelector("#memberEmail");
const passwordInput = document.querySelector("#memberPassword");
const status = document.querySelector("#membershipStatus");
const buttons = [...document.querySelectorAll("#memberAuthForm button, #memberCreate, #memberReset, #memberLeave")];
const origin = new URLSearchParams(window.location.search).get("from");
const store = "./bookstore.html?v=ahiru-bookshop";
const next = origin === "counter" ? store + "#checkout-counter" : store;
const backLink = document.querySelector("#memberBack");
const enterLink = document.querySelector("#memberEnter");
const guestLink = document.querySelector("#memberGuestLink");

backLink.href = origin === "cover" ? "./index.html?v=boundaries" : next;
enterLink.href = next;
guestLink.href = next;
if (origin === "cover") backLink.querySelector("span:last-child").textContent = "表紙に戻る";
if (origin === "counter") {
  backLink.querySelector("span:last-child").textContent = "レジに戻る";
  enterLink.textContent = "レジに戻る";
  guestLink.textContent = "ログインせずレジに戻る";
}

function say(message) {
  status.textContent = message;
}

function messageFor(error) {
  const messages = {
    "auth/invalid-email": "メールアドレスの形式を確認してください。",
    "auth/missing-password": "パスワードを入力してください。",
    "auth/weak-password": "パスワードは6文字以上で入力してください。",
    "auth/email-already-in-use": "このメールアドレスは登録済みです。ログインしてください。",
    "auth/invalid-credential": "メールアドレスまたはパスワードが正しくありません。",
    "auth/user-disabled": "このアカウントは利用できません。",
    "auth/too-many-requests": "試行回数が多いため、時間をおいてからお試しください。",
    "auth/network-request-failed": "通信に失敗しました。接続を確認してください。",
    "auth/operation-not-allowed": "Firebase Console でメール／パスワード認証を有効にしてください。",
  };
  return messages[error?.code] || "処理に失敗しました。入力内容と Firebase の設定を確認してください。";
}

async function run(action, successMessage) {
  buttons.forEach((button) => { button.disabled = true; });
  say("処理しています…");
  try {
    await action();
    if (successMessage) say(successMessage);
  } catch (error) {
    say(messageFor(error));
  } finally {
    buttons.forEach((button) => { button.disabled = false; });
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  run(() => signInWithEmailAndPassword(auth, emailInput.value.trim(), passwordInput.value), "ログインしました。");
});

document.querySelector("#memberCreate").addEventListener("click", () => {
  if (!form.reportValidity()) return;
  run(() => createUserWithEmailAndPassword(auth, emailInput.value.trim(), passwordInput.value), "アカウントを登録しました。");
});

document.querySelector("#memberReset").addEventListener("click", () => {
  const email = emailInput.value.trim();
  if (!email) {
    emailInput.focus();
    say("パスワード再設定メールを送るメールアドレスを入力してください。");
    return;
  }
  if (!emailInput.checkValidity()) {
    emailInput.reportValidity();
    return;
  }
  run(() => sendPasswordResetEmail(auth, email), "パスワード再設定メールを送信しました。受信箱をご確認ください。");
});

document.querySelector("#memberLeave").addEventListener("click", () => {
  run(() => signOut(auth), "ログアウトしました。");
});

onAuthStateChanged(auth, (user) => {
  guest.hidden = Boolean(user);
  active.hidden = !user;
  document.querySelector("#memberSignedInEmail").textContent = user?.email || "";
  if (user) passwordInput.value = "";
});
