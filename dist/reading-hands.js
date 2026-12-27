"use strict";

function appendReadingHand(book, direction, label, activate) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "reading-hand hand-" + direction;
  button.hidden = true;
  button.title = label;
  button.setAttribute("aria-label", label);
  button.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" stroke="currentColor" stroke-linejoin="round"
      d="M4 9h2l4-6q1-1.4 2.2-.5 1 .7.5 2L11.5 8H21a1.65 1.65 0 0 1 0 3.3h-6.4 2.1a1.6 1.6 0 0 1 0 3.2h-1a1.6 1.6 0 0 1 0 3.2h-1a1.6 1.6 0 0 1 0 3.2H10q-2 0-4-2H4Z"/>
    <path stroke="currentColor" stroke-width="2.5" stroke-linecap="round" d="M1.6 9.5v9"/>
  </svg>`;
  button.addEventListener("click", activate);
  book.append(button);
  return button;
}

function appendScrollHand(container, leaf) {
  return appendReadingHand(container, "down", "下の続きを見る", () => {
    leaf.scrollBy({top: leaf.clientHeight * .75,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"});
  });
}

// Keep the controls outside the scrolling paper and the animated page copies.
function bindReadingHands(book, turn, canTurn) {
  const leaves = [...book.querySelectorAll(":scope > .leaf, :scope > .preview-leaf")];
  const back = appendReadingHand(book, "left", "前のページへ", () => turn(-1));
  const forward = appendReadingHand(book, "right", "次のページへ", () => turn(1));
  const hints = leaves.map(leaf => {
    const down = appendScrollHand(book, leaf);
    leaf.addEventListener("scroll", schedule, {passive:true});
    return {leaf, down};
  });
  let pending = false;
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(update);
  }
  function update() {
    pending = false;
    back.hidden = !canTurn(-1);
    forward.hidden = !canTurn(1);
    for (const {leaf, down} of hints) {
      down.hidden = !leaf.clientHeight || leaf.scrollHeight - leaf.clientHeight - leaf.scrollTop <= 2;
      if (!down.hidden) down.style.left = (leaf.offsetLeft + leaf.offsetWidth / 2) + "px";
    }
  }
  const resize = new ResizeObserver(schedule);
  const changes = new MutationObserver(schedule);
  for (const leaf of leaves) {
    resize.observe(leaf);
    for (const child of leaf.children) resize.observe(child);
    changes.observe(leaf, {subtree:true, childList:true, attributes:true, characterData:true});
  }
  for (const id of ["prev", "next", "previousPage", "nextPage"]) {
    const button = document.getElementById(id);
    if (button) changes.observe(button, {attributes:true, attributeFilter:["disabled"]});
  }
  schedule();
}
