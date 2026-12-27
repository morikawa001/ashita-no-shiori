"use strict";
function bindShopTurns(book,turnStory,getPage){
const map=document.getElementById("previewMap"),story=document.getElementById("previewStory");
const tapPageKey=()=>compactBook.matches&&map.checked?"map":getPage();
function switchLeaf(next){
 const previous=next===map?story:map;
 previous.checked=true;
 animateShopPage(book,next===story);
 next.checked=true;
}
for(const input of [map,story])input.addEventListener("change",()=>{
 if(compactBook.matches&&input.checked)switchLeaf(input);
});
function stepBy(direction){
 if(compactBook.matches){
  if(map.checked){
   if(direction>0)switchLeaf(story);
   else return;
  }else if(direction<0&&getPage()===0)switchLeaf(map);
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
bindReadingHands(book,stepBy,direction=>{
 if(compactBook.matches){
  if(map.checked)return direction>0;
  if(direction<0)return true;
 }
 const button=document.getElementById(direction<0?"previousPage":"nextPage");
 return Boolean(button&&!button.disabled);
});

}

// Snapshot the outgoing page before replacing the story.
function animateShopPage(book,forward){
 book.querySelectorAll(":scope > .turn-leaf,:scope > .hold-leaf").forEach(node=>node.remove());
 if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const [left,right]=book.querySelectorAll(":scope > .preview-leaf");
 const single=matchMedia("(max-width:740px)").matches;
 const from=single?(left.offsetWidth?left:right):(forward?right:left);
 if(!from.offsetWidth)return;
 function copy(leaf,role){
  const node=leaf.cloneNode(true);
  node.classList.add(role);
  node.inert=true;
  node.setAttribute("aria-hidden","true");
  node.removeAttribute("id");
  node.querySelectorAll("[id]").forEach(el=>el.removeAttribute("id"));
  return node;
 }
 function place(node,leaf){
  const box=leaf.getBoundingClientRect(),base=book.getBoundingClientRect();
  Object.assign(node.style,{left:box.left-base.left-book.clientLeft+"px",top:box.top-base.top-book.clientTop+"px",
    width:box.width+"px",height:box.height+"px"});
 }
 const sheet=document.createElement("div");
 sheet.className="turn-leaf "+(forward?"forward":"backward");
 sheet.inert=true;
 sheet.setAttribute("aria-hidden","true");
 place(sheet,from);
 const back=document.createElement("div"),edge=document.createElement("span");
 back.className="turn-back";
 edge.className="turn-curl";
 sheet.append(copy(from,"turn-front"),back,edge);
 const still=forward?left:right;
 const mask=single?null:copy(still,"hold-leaf");
 if(mask){place(mask,still);book.append(mask)}
 book.append(sheet);
 const clean=()=>{sheet.remove();mask?.remove()};
 const animation=sheet.getAnimations().find(a=>a.animationName==="turn-sheet");
 if(animation)animation.finished.then(clean,clean);
 else clean();
}
