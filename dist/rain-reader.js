"use strict";
(()=>{
 const find=id=>document.getElementById(id);
 const menu=find("chapter"),prev=find("previousPage"),next=find("nextPage");
 const heading=find("openingTitle"),story=document.querySelector(".preview-story");
 const key="ashita-no-shiori.white-cat.june.v1";
 let current=0;
 shopSerial.forEach((entry,i)=>menu.add(new Option((i+1)+"頁　"+entry.title,String(i))));
 function turn(i,focus=true){
  if(!Number.isInteger(i)||i<0||i>=shopSerial.length)return;
  current=i;
  const entry=shopSerial[i];
  const [,month,day]=entry.date.split("-");
  document.querySelector(".preview-kicker").textContent=Number(month)+"月"+Number(day)+"日　·　"+(i+1)+" / "+shopSerial.length;
  heading.textContent=entry.title;
  story.replaceChildren(...entry.text.map(line=>{
   const p=document.createElement("p");
   p.textContent=line;
   return p;
  }));
  menu.value=String(i);
  prev.disabled=i===0;
  next.disabled=i===shopSerial.length-1;
  document.querySelector(".rain-end").hidden=!next.disabled;
  find("previewStory").checked=true;
  try{sessionStorage.setItem(key,String(i))}catch{}
  if(focus){
   heading.focus({preventScroll:true});
   if(find("storyLeaf").getBoundingClientRect().top<0)find("storyLeaf").scrollIntoView();
  }
 }
 prev.onclick=()=>turn(current-1);
 next.onclick=()=>turn(current+1);
 menu.onchange=()=>turn(Number(menu.value));
 document.addEventListener("keydown",event=>{
  if(event.target===menu||event.target.matches("input")||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return;
  if(event.key==="ArrowRight")turn(current+1);
  if(event.key==="ArrowLeft")turn(current-1);
 });
 let saved=0;
 try{saved=Number(sessionStorage.getItem(key))}catch{}
 turn(Number.isInteger(saved)&&shopSerial[saved]?saved:0,false);
 document.querySelector(".rain-nav").hidden=false;
})();
