"use strict";
// Shelf navigation only. Books, previews and the private journal are separate pages.
const viewport=document.getElementById("shelfScroll");
const bays=Array.from(viewport.querySelectorAll("[data-shelf-index]"));
const arrows=document.getElementById("shelfArrows");
const previous=document.getElementById("shelfPrev");
const next=document.getElementById("shelfNext");
const position=document.getElementById("shelfPosition");
const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
let current=0, pending=false;
function offsetTo(i){
 const target=bays[i].getBoundingClientRect(), frame=viewport.getBoundingClientRect();
 return target.left-frame.left+viewport.scrollLeft;
}
function nearestShelfIndex(){
 const left=viewport.getBoundingClientRect().left;
 const offsets=bays.map(bay=>Math.abs(bay.getBoundingClientRect().left-left));
 return offsets.indexOf(Math.min(...offsets));
}
function reflect(i){
 current=i;
 previous.setAttribute("aria-disabled",String(i===0));
 next.setAttribute("aria-disabled",String(i===bays.length-1));
 const label="棚 "+(i+1)+" / "+bays.length;
 if(position.textContent!==label)position.textContent=label;
}
function move(i,smooth=true){
 const target=Math.min(bays.length-1,Math.max(0,i));
 const animate=smooth&&!motion.matches;
 viewport.scrollTo({left:offsetTo(target),behavior:animate?"smooth":"auto"});
 if(!animate)reflect(target);
}
function restoreAnchor(){
 const target=bays.findIndex(bay=>"#"+bay.id===location.hash);
 if(target>=0)move(target,false);
 else if(location.hash==="#shelves")move(0,false);
}
previous.addEventListener("click",()=>{if(previous.getAttribute("aria-disabled")!=="true")move(current-1)});
next.addEventListener("click",()=>{if(next.getAttribute("aria-disabled")!=="true")move(current+1)});
viewport.addEventListener("keydown",event=>{
 if(event.target!==viewport||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return;
 const action={ArrowLeft:current-1,ArrowRight:current+1,Home:0,End:bays.length-1};
 if(!Object.hasOwn(action,event.key))return;
 event.preventDefault();
 move(action[event.key]);
});
viewport.addEventListener("scroll",()=>{
 if(pending)return;
 pending=true;requestAnimationFrame(()=>{pending=false;reflect(nearestShelfIndex())});
},{passive:true});
window.addEventListener("resize",()=>move(current,false));
window.addEventListener("hashchange",restoreAnchor);
window.addEventListener("pageshow",()=>requestAnimationFrame(()=>reflect(nearestShelfIndex())));
arrows.hidden=false;
restoreAnchor();
reflect(nearestShelfIndex());
