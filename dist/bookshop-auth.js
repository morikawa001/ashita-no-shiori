import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { auth } from "./firebase-auth-client.js";

const links = [...document.querySelectorAll("[data-member-link]")];
window.bookshopAuthState = { ready: false, user: null };

onAuthStateChanged(auth, (user) => {
  window.bookshopAuthState = { ready: true, user };
  window.dispatchEvent(new CustomEvent("bookshop-auth-state", { detail: { ready: true, user } }));
  for (const link of links) {
    const label = link.querySelector("[data-member-label]");
    const badge = link.querySelector("[data-member-badge]");
    link.dataset.memberState = user ? "active" : "guest";
    if (label) label.textContent = user ? "会員メニュー" : "会員ログイン";
    if (badge) {
      badge.textContent = user ? "ログイン中" : "";
      badge.hidden = !user;
    }
    if (user?.email) link.setAttribute("aria-label", `会員メニュー（${user.email}）`);
    else link.removeAttribute("aria-label");
  }
});
