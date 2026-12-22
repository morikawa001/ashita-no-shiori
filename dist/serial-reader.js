"use strict";
(()=>{
 const byId=id=>document.getElementById(id);
 const id=byId("cartAdd").dataset.product;
 const key="ashita-no-shiori.bookmark."+id;
 const nav=byId("serialNav"), select=byId("serialIndex");
 const prev=byId("serialPrev"), next=byId("serialNext");
 const heading=byId("openingTitle"), text=document.querySelector(".preview-story");
 const label=document.querySelector(".preview-heading p");
 const dateOf=entry=>entry.date.slice(5).replace("-","月")+"日";
 let index=0;
 function openAt(n,focus=false){
  const unlocked=window.ShopLibrary?.has(id);
  index=unlocked&&Number.isInteger(n)&&shopSerial[n]?n:0;
  const entry=shopSerial[index];
  document.querySelector(".preview-kicker").textContent=dateOf(entry)+"　·　第"+(index+1)+"話";
  heading.textContent=entry.title;
  text.replaceChildren(...entry.text.map(line=>{
   const p=document.createElement("p");
   p.textContent=line;
   return p;
  }));
  select.value=String(index);
  prev.disabled=index===0;
  next.disabled=index===shopSerial.length-1;
  next.textContent=next.disabled?"完":"次の話 ›";
  nav.hidden=!unlocked;
  byId("serialNotice").hidden=!!unlocked;
  label.textContent=unlocked?"あひる文庫　·　会計済み（デモ）":"無料試し読み　·　第1話";
  if(unlocked){
   byId("previewStory").checked=true;
   try{sessionStorage.setItem(key,String(index))}catch{}
  }
  if(focus){
   heading.focus({preventScroll:true});
   byId("storyLeaf").scrollIntoView({block:"start"});
  }
 }
 function restore(){
  let saved=0;
  try{saved=Number(sessionStorage.getItem(key))}catch{}
  if(window.ShopLibrary?.has(id)&&!select.options.length){
   shopSerial.forEach((entry,i)=>select.add(new Option((i+1)+"話　"+dateOf(entry)+"　"+entry.title,String(i))));
  }
  openAt(saved);
 }
 prev.addEventListener("click",()=>openAt(index-1,true));
 next.addEventListener("click",()=>openAt(index+1,true));
 select.addEventListener("change",()=>openAt(Number(select.value),true));
 restore();
 window.addEventListener("pageshow",event=>{if(event.persisted)restore()});
})();
