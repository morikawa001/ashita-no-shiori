"use strict";
(() => {
  const guide = document.getElementById("guide");
  const paper = guide.querySelector(".guide-paper");
  const pages = [...paper.querySelectorAll("section")];
  const index = guide.querySelector("select");
  const prev = guide.querySelector("#guidePrev");
  const next = guide.querySelector("#guideNext");
  const number = guide.querySelector("#guideNumber");
  const down = appendScrollHand(guide.querySelector(".guide-progress"), paper);
  function updateHint() {
    down.hidden = !guide.open || paper.scrollHeight - paper.scrollTop <= paper.clientHeight + 2;
  }
  paper.addEventListener("scroll", updateHint, {passive:true});
  new ResizeObserver(updateHint).observe(paper);
  pages.forEach((page, i) => index.add(new Option(page.querySelector("h3").textContent, i)));

  function show(i) {
    if (!pages[i]) return;
    const focused = document.activeElement;
    pages.forEach((page, n) => page.hidden = n !== i);
    index.selectedIndex = i;
    paper.scrollTop = 0;
    updateHint();
    prev.disabled = i === 0;
    next.disabled = i === pages.length - 1;
    number.textContent = (i + 1) + " / " + pages.length;
    if (focused === prev && prev.disabled || focused === next && next.disabled) paper.focus();
  }
  index.addEventListener("change", () => show(index.selectedIndex));
  prev.addEventListener("click", () => show(index.selectedIndex - 1));
  next.addEventListener("click", () => show(index.selectedIndex + 1));
  guide.addEventListener("keydown", event => {
    if (event.target === index || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "ArrowLeft") prev.click();
    if (event.key === "ArrowRight") next.click();
  });
  for (const button of document.querySelectorAll('[aria-controls="guide"]')) {
    button.addEventListener("click", () => {
      guide.showModal();
      show(0);
    });
  }
})();
