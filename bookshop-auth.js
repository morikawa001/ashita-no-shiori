import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { auth } from "./firebase-auth-client.js";

const links = [...document.querySelectorAll("[data-member-link]")];
const requiresMember = document.body.hasAttribute("data-requires-member");
if (requiresMember) document.body.setAttribute("data-auth-pending", "");
window.bookshopAuthState = { ready: false, user: null };

onAuthStateChanged(auth, (user) => {
  window.bookshopAuthState = { ready: true, user };
  window.dispatchEvent(new CustomEvent("bookshop-auth-state", { detail: { ready: true, user } }));
  if (requiresMember && !user) {
    window.location.replace("./membership.html?from=store&entry=required&v=bookshop-entry1");
    return;
  }
  if (requiresMember) document.body.removeAttribute("data-auth-pending");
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
