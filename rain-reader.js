"use strict";
(()=>{
 const find=id=>document.getElementById(id);
 const menu=find("chapter"),prev=find("previousPage"),next=find("nextPage");
 const heading=find("openingTitle"),story=document.querySelector(".preview-story");
 const key="ashita-no-shiori.white-cat.june.v1";
 // Keep bookmarks in the original daily entry numbering.
 const daysPerPage=5;
 const pages=[];
 for(let i=0;i<shopSerial.length;i+=daysPerPage){
  const days=shopSerial.slice(i,i+daysPerPage);
  pages.push({...days[0],endDay:Number(days.at(-1).date.split("-")[2]),text:days.flatMap(day=>day.text)});
 }
 let current=0;
 const book=document.querySelector(".preview-book");
 function stepBy(direction){turn(current+direction)}
const isPageControl=target=>target.closest("button,a,input,select,textarea,label,summary,[contenteditable]");
function tapSide(x,target){
 if(!compactBook.matches){
   const leaf=target.closest(".preview-leaf");
   return leaf?(leaf.classList.contains("preview-leaf--story")?1:-1):0;
 }
 const r=book.getBoundingClientRect();
 return x<r.left+r.width/2?-1:1;
}
function tapPageKey(){return current;}
let touchStart=null,lastTap=null,lastTouchTurn=-Infinity;
book.addEventListener("touchstart",event=>{
 if(event.touches.length!==1||isPageControl(event.target)){touchStart=null;lastTap=null;return;}
 const t=event.changedTouches[0];
 touchStart={id:t.identifier,x:t.clientX,y:t.clientY,at:performance.now(),side:tapSide(t.clientX,event.target),page:tapPageKey()};
},{passive:true});
book.addEventListener("touchend",event=>{
 const start=touchStart;touchStart=null;
 if(!start)return;
 const t=Array.from(event.changedTouches).find(t=>t.identifier===start.id);
 if(!t)return;
 const dx=t.clientX-start.x,dy=t.clientY-start.y;
 if(Math.abs(dx)>68&&Math.abs(dx)>Math.abs(dy)*1.6){
   lastTap=null;stepBy(dx<0?1:-1);return;
 }
 const now=performance.now(),side=tapSide(t.clientX,document.elementFromPoint(t.clientX,t.clientY)||event.target),page=tapPageKey();
 if(!side||now-start.at>380||Math.hypot(dx,dy)>28||side!==start.side||page!==start.page||isPageControl(event.target)){lastTap=null;return;}
 if(lastTap&&lastTap.page===page&&lastTap.side===side&&now-lastTap.at<=550&&
    Math.hypot(t.clientX-lastTap.x,t.clientY-lastTap.y)<=90){
   lastTap=null;lastTouchTurn=now;
   if(event.cancelable)event.preventDefault();
   stepBy(side);
 }else lastTap={x:t.clientX,y:t.clientY,at:now,side,page};
},{passive:false});
book.addEventListener("touchcancel",()=>{touchStart=null;lastTap=null;},{passive:true});
book.addEventListener("dblclick",event=>{
 if(event.button!==0||event.sourceCapabilities?.firesTouchEvents||performance.now()-lastTouchTurn<=650||isPageControl(event.target))return;
 const side=tapSide(event.clientX,event.target);
 if(side){lastTap=null;stepBy(side);}
});
let total=0,last=0,turned=false;
book.addEventListener("wheel",e=>{
 if(e.ctrlKey||Math.abs(e.deltaX)<Math.abs(e.deltaY)*1.5||!e.deltaX)return;
 const now=performance.now();
 if(now-last>230){total=0;turned=false;}
 last=now;
 if(e.cancelable)e.preventDefault();
 if(turned)return;
 total+=e.deltaX*(e.deltaMode===1?16:e.deltaMode===2?book.clientWidth:1);
 if(Math.abs(total)>90){stepBy(total>0?1:-1);turned=true;}
},{passive:false});
const compactBook=window.matchMedia("(max-width:740px)");

 pages.forEach((entry,i)=>menu.add(new Option((i+1)+"頁　"+entry.title,String(i))));
 function turn(i,focus=true){
  if(!Number.isInteger(i)||i<0||i>=pages.length)return;
  current=i;
  const entry=pages[i];
  const [,month,day]=entry.date.split("-");
  document.querySelector(".preview-kicker").textContent=Number(month)+"月"+Number(day)+"日〜"+entry.endDay+"日　·　"+(i+1)+" / "+pages.length;
  heading.textContent=entry.title;
  story.replaceChildren(...entry.text.map(line=>{
   const p=document.createElement("p");
   p.textContent=line;
   return p;
  }));
  menu.value=String(i);
  prev.disabled=i===0;
  next.disabled=i===pages.length-1;
  document.querySelector(".rain-end").hidden=!next.disabled;
  find("previewStory").checked=true;
  try{sessionStorage.setItem(key,String(i*daysPerPage))}catch{}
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
 try{saved=Math.floor(Number(sessionStorage.getItem(key))/daysPerPage)}catch{}
 turn(Number.isInteger(saved)&&pages[saved]?saved:0,false);
 document.querySelector(".rain-nav").hidden=false;
})();
