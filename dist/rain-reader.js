"use strict";
(()=>{
 const find=id=>document.getElementById(id);
 const menu=find("chapter"),prev=find("previousPage"),next=find("nextPage");
 const heading=find("openingTitle"),story=document.querySelector(".preview-story");
 const sample=find("secondPage");
 const key=sample?"ashita-no-shiori."+sample.dataset.book+".sample.v1":"ashita-no-shiori.white-cat.june.v1";
 // Keep bookmarks in the original daily entry numbering.
 const daysPerPage=sample?1:5;
 const pages=[];
 if(sample){
  pages.push({title:heading.textContent,text:Array.from(story.children,p=>p.textContent)},
             {title:sample.dataset.title,text:Array.from(sample.content.children,p=>p.textContent)});
 }else for(let i=0;i<shopSerial.length;i+=daysPerPage){
  const days=shopSerial.slice(i,i+daysPerPage);
  pages.push({...days[0],endDay:Number(days.at(-1).date.split("-")[2]),text:days.flatMap(day=>day.text)});
 }
 let current=0;
 const book=document.querySelector(".preview-book");
 function stepBy(direction){turn(current+direction)}
 bindShopTurns(book,stepBy,()=>current);
 pages.forEach((entry,i)=>menu.add(new Option((i+1)+"頁　"+entry.title,String(i))));
 function turn(i,focus=true){
  if(!Number.isInteger(i)||i<0||i>=pages.length)return;
  if(focus&&i!==current)animateShopPage(book,i>current);
  current=i;
  const entry=pages[i];
  let label="試し読み";
  if(entry.date){
   const [,month,day]=entry.date.split("-");
   label=Number(month)+"月"+Number(day)+"日〜"+entry.endDay+"日";
  }
  document.querySelector(".preview-kicker").textContent=label+"　·　"+(i+1)+" / "+pages.length;
  heading.textContent=entry.title;
  story.replaceChildren(...entry.text.map(line=>{
   const p=document.createElement("p");
   p.textContent=line;
   return p;
  }));
  menu.value=String(i);
  prev.disabled=i===0;
  next.disabled=i===pages.length-1;
  if(sample)document.querySelector(".preview-actions").hidden=!next.disabled;
  else document.querySelector(".rain-end").hidden=!next.disabled;
  find("previewStory").checked=true;
  find("storyLeaf").scrollTop=0;
  try{sessionStorage.setItem(key,String(i*daysPerPage))}catch{}
  if(focus){
   heading.focus({preventScroll:true});
   if(find("storyLeaf").getBoundingClientRect().top<0||heading.getBoundingClientRect().bottom>innerHeight)find("storyLeaf").scrollIntoView();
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
