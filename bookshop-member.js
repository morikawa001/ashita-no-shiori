"use strict";
(() => {
 const storageKey="ashita-no-shiori.bookshop-member.v1";
 const flag="demo";
 const store="./bookstore.html?v=ahiru-bookshop";
 const cover="./index.html?v=boundaries";
 const origin=new URLSearchParams(window.location.search).get("from");
 function route(from){
  if(from==="counter")return store+"#checkout-counter";
  return store;
 }
 const next=route(origin);
 const back=origin==="cover"?cover:next;
 const links=[...document.querySelectorAll("[data-member-link]")];
 const page=document.querySelector("[data-member-page]");
 if(page?.hasAttribute("data-firebase-auth")||document.body?.hasAttribute("data-firebase-auth-app"))return;
 function check(){
  try{return {available:true,member:window.sessionStorage.getItem(storageKey)===flag}}
  catch{return {available:false,member:false}}
 }
 function notice(value){
  if(!page)return;
  document.querySelector("#membershipStatus").textContent=value;
 }
 function render(){
  const {available,member}=check();
  for(const link of links){
   link.dataset.memberState=member?"active":"guest";
   link.querySelector("[data-member-label]").textContent=member?"会員メニュー":"会員ログイン";
   link.querySelector("[data-member-badge]").hidden=!member;
  }
  if(!page)return;
  document.querySelector("#memberGuest").hidden=member||!available;
  document.querySelector("#memberActive").hidden=!member;
  if(!available)notice("このタブでは会員体験を保存できません。あひるの古書店にはそのまま入れます。");
 }
 if(page){
  const enter=document.querySelector("#memberEnter");
  const leave=document.querySelector("#memberLeave");
  const login=document.querySelector("#memberLogin");
  const backLink=document.querySelector("#memberBack");
  const guestLink=document.querySelector("#memberGuestLink");
  backLink.href=back;
  if(origin==="cover")backLink.querySelector("span:last-child").textContent="表紙に戻る";
  if(origin==="counter"){
   backLink.querySelector("span:last-child").textContent="レジに戻る";
   enter.textContent="レジに戻る";
   guestLink.textContent="ログインせずレジに戻る";
  }
  enter.href=next;
  guestLink.href=next;
  login.addEventListener("click",()=>{
   try {
    window.sessionStorage.setItem(storageKey,flag);
   } catch {
    notice("このタブでは会員体験を保存できません。あひるの古書店にはそのまま入れます。");
    return;
   }
   notice("");
   window.location.assign(next);
  });
  leave.addEventListener("click",()=>{
   try {
    window.sessionStorage.removeItem(storageKey);
   } catch {
    notice("ログアウトできませんでした。");
    return;
   }
   render();
   notice("ログアウトしました。");
   login.focus();
  });
 }
 render();
 window.addEventListener("pageshow",render);
})();
