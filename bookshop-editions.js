"use strict";
const EditionView=(()=>{
 const $=id=>document.getElementById(id);
 const create=(tag,text,cls)=>{
  const e=document.createElement(tag);
  if(text!==undefined)e.textContent=text;
  if(cls)e.className=cls;
  return e;
 };
 function prose(target,list){
  target.replaceChildren(...list.map(line=>create("p",line)));
 }
 function paint(target,entry){
  target.style.setProperty("--edition-board",entry.cover);
  target.style.setProperty("--edition-spine",entry.spine);
 }
 return Object.freeze({$,create,prose,paint});
})();
