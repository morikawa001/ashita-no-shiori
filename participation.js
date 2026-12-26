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

const penNameForm=document.getElementById("participationNameForm");
const penNameInput=document.getElementById("participationName");
const penNameStatus=document.getElementById("participationStatus");
const penNameKey="ashita-no-shiori.participation.v1.penName";
try {
 penNameInput.value=localStorage.getItem(penNameKey)??"";
} catch {
 penNameStatus.textContent="保存したペンネームを読み込めませんでした。";
}
penNameForm.addEventListener("submit",event=>{
 event.preventDefault();
 const name=penNameInput.value.trim();
 try {
  if(name)localStorage.setItem(penNameKey,name);
  else localStorage.removeItem(penNameKey);
  penNameInput.value=name;
  penNameStatus.textContent=name?"ペンネームを保存しました。":"ペンネームを削除しました。";
 } catch {
  penNameStatus.textContent="ペンネームを保存できませんでした。";
 }
});
