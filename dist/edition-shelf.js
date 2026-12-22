"use strict";
(()=>{
 const {$,create,paint}=EditionView;
 const {load}=EditionStore;
 function renderShelf(){
  const shelf=$("localEditionList"), note=$("localEditionEmpty"), badge=$("localEditionCount");
  if(!shelf)return;
  let entries;
  try {entries=load()}catch{entries=[];note.textContent="このタブでは出版見本を保存できません。";}
  shelf.replaceChildren();
  badge.textContent=String(entries.length)+"冊";
  note.hidden=entries.length>0;
  shelf.hidden=entries.length===0;
  for(const entry of entries){
   const link=create("a",undefined,"edition-volume");
   link.href="./edition-preview.html?id="+encodeURIComponent(entry.id);
   link.setAttribute("aria-label",entry.title+"を試し読み");
   const seal=create("span","✧","edition-volume-seal");
   seal.setAttribute("aria-hidden","true");
   link.append(seal,create("span",entry.title,"edition-volume-title"),create("small",entry.author||"匿名","edition-volume-author"));
   paint(link,entry);
   const item=create("li");
   item.append(link);shelf.append(item);
  }
 }
 renderShelf();
 window.addEventListener("pageshow",event=>{if(event.persisted)renderShelf()});
})();
