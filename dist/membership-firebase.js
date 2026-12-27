import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { auth } from "./firebase-auth-client.js";
const form = document.querySelector("#memberAuthForm");
const guest = document.querySelector("#memberGuest");
const active = document.querySelector("#memberActive");
const emailInput = document.querySelector("#memberEmail");
const passwordInput = document.querySelector("#memberPassword");
const passwordToggle = document.querySelector("#memberPasswordToggle");
const status = document.querySelector("#membershipStatus");
const buttons = [...document.querySelectorAll("#memberAuthForm button, #memberCreate, #memberReset, #memberLeave")];
const origin = new URLSearchParams(window.location.search).get("from");
const entryRequired = new URLSearchParams(window.location.search).get("entry") === "required";
const store = "./bookstore.html?v=ahiru-bookshop";
const next = origin === "counter" ? store + "#checkout-counter" : store;
const backLink = document.querySelector("#memberBack");
const enterLink = document.querySelector("#memberEnter");
const guestLink = document.querySelector("#memberGuestLink");

backLink.href = origin === "cover" ? "./index.html?v=boundaries" : next;
enterLink.href = next;
guestLink.href = next;
if (origin === "cover") backLink.querySelector("span:last-child").textContent = "表紙に戻る";
if (entryRequired) {
  backLink.href = "./index.html?v=boundaries";
  backLink.querySelector("span:last-child").textContent = "表紙に戻る";
}
guestLink.hidden = true;
passwordToggle.addEventListener("click", () => {
  const showing = passwordInput.type === "password";
  passwordInput.type = showing ? "text" : "password";
  passwordToggle.setAttribute("aria-label", showing ? "パスワードを隠す" : "パスワードを表示");
  passwordToggle.setAttribute("aria-pressed", String(showing));
  passwordToggle.dataset.visible = String(showing);
});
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
