"use strict";
(()=>{
 const creak=new Audio("./doorbell.wav?v=wood2");
 creak.preload="auto";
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
    creak.onended=creak.onerror=null;
    window.removeEventListener("pagehide",cancel);
    if(!entering)return;
    entering=false;
    location.assign(link.href);
   };
   function cancel(){
    entering=false;
    creak.pause();
    finish();
   }
   const timeout=setTimeout(finish,2200);
   window.addEventListener("pagehide",cancel);
   creak.onended=creak.onerror=finish;
   try{
    creak.currentTime=0;
    creak.play().catch(finish);
   }catch{finish()}
  });
 });
})();
