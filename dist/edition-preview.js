"use strict";
(()=>{
 const {$,prose}=EditionView;
 const {uuid,load,save}=EditionStore;
 function bindPreview(){
  const body=$("editionPreview"), gone=$("editionGone");
  if(!body)return;
  const book=body.querySelector(".preview-book");
  book.style.touchAction="pan-y pinch-zoom";
  bindShopTurns(book,()=>{},()=>0);
  const id=new URLSearchParams(window.location.search).get("id");
  const missing=message=>{
   $("editionHeading").textContent="この本は棚にありません";
   $("editionOpening").textContent="";
   $("editionByline").textContent="";
   prose($("editionOpeningText"),[]);
   body.hidden=true;gone.hidden=false;
   gone.textContent=message;
  };
  function render(){
   let entry;
   try {entry=uuid.test(id??"")?load().find(candidate=>candidate.id===id):null}catch{}
   if(!entry){missing("別のタブで開いたか、棚から取り下げられた作品です。");return;}
   gone.hidden=true;body.hidden=false;
   $("editionHeading").textContent=entry.title;
   $("editionOpening").textContent=entry.title;
   $("editionByline").textContent="著者： "+(entry.author||"匿名");
   prose($("editionOpeningText"),entry.excerpt);
  }
  $("editionRemove").addEventListener("click",()=>{
   if(body.hidden||!uuid.test(id??""))return;
   try {save(load().filter(entry=>entry.id!==id));}
   catch{$("editionRemoveStatus").textContent="取り下げられませんでした。";return;}
   missing("このタブの棚から作品を取り下げました。");
   $("editionHeading").textContent="取り下げました";
   $("editionHeading").focus();
  });
  render();
  window.addEventListener("pageshow",event=>{if(event.persisted)render()});
 }
 bindPreview();
})();
