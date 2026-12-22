"use strict";
function bindShopTurns(book,turnStory,getPage){
const map=document.getElementById("previewMap"),story=document.getElementById("previewStory");
const tapPageKey=()=>compactBook.matches&&map.checked?"map":getPage();
function stepBy(direction){
 if(compactBook.matches){
  if(map.checked){
   if(direction>0)story.checked=true;
   else return;
  }else if(direction<0&&getPage()===0)map.checked=true;
  else return turnStory(direction);
  if(book.getBoundingClientRect().top<0)book.scrollIntoView();
 }else turnStory(direction);
}
const isPageControl=target=>target.closest("button,a,input,select,textarea,label,summary,[contenteditable]");
function tapSide(x,target){
 if(!compactBook.matches){
   const leaf=target.closest(".preview-leaf");
   return leaf?(leaf.classList.contains("preview-leaf--story")?1:-1):0;
 }
 const r=book.getBoundingClientRect();
 return x<r.left+r.width/2?-1:1;
}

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

}
