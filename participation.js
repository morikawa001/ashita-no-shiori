"use strict";
for(const button of document.querySelectorAll("[data-participation]")){
 const key="ashita-no-shiori.participation.v1."+button.dataset.participation;
 const status=document.getElementById("participationStatus");
 try {
  button.setAttribute("aria-pressed",String(localStorage.getItem(key)==="true"));
 } catch {
  status.textContent="このブラウザーの保存領域を利用できません。";
 }
 button.addEventListener("click",()=>{
  const enabled=button.getAttribute("aria-pressed")!=="true";
  try {
   localStorage.setItem(key,String(enabled));
   button.setAttribute("aria-pressed",String(enabled));
   status.textContent="";
  } catch {
   status.textContent="設定を保存できませんでした。";
  }
 });
}
