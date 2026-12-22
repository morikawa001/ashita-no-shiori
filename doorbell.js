"use strict";
(()=>{
 const bell=new Audio("./doorbell.wav?v=cow2");
 bell.preload="auto";
 let entering=false;
 window.addEventListener("pageshow",()=>{entering=false});
 document.querySelectorAll('a[href^="./bookstore.html"]').forEach(link=>{
  link.addEventListener("click",event=>{
   if(event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||link.target)return;
   event.preventDefault();
   if(entering)return;
   entering=true;
   // Play during the user gesture. A missing or blocked sound must never block the door.
   const finish=()=>{
    clearTimeout(timeout);
    bell.onended=bell.onerror=null;
    window.removeEventListener("pagehide",cancel);
    if(!entering)return;
    entering=false;
    location.assign(link.href);
   };
   function cancel(){
    entering=false;
    bell.pause();
    finish();
   }
   const timeout=setTimeout(finish,1800);
   window.addEventListener("pagehide",cancel);
   bell.onended=bell.onerror=finish;
   try{
    bell.currentTime=0;
    bell.play().catch(finish);
   }catch{finish()}
  });
 });
})();
