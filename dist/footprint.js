"use strict";
{
 const today=new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
 const prefix="ashita-no-shiori.footprint.v1.";
 const draftKey="ashita-no-shiori.footprint.return.v1";
 const generationLink=document.getElementById("generateFromFootprint");
 const snapshots=[];
 let draft=null;
 if(new URLSearchParams(location.search).get("page")==="footprint"){
  try {
   draft=JSON.parse(sessionStorage.getItem(draftKey)??"null");
   sessionStorage.removeItem(draftKey);
  } catch { /* Saved daily records can still be loaded. */ }
 }
 for(const form of document.querySelectorAll(".footprint-form")){
  const date=form.querySelector('input[type="date"]');
  const fields=[...form.querySelectorAll("[name]")];
  const status=form.querySelector("[role=status]");
  const section=fields[0].name==="episode"?"episode":"daily";
  const key=()=>prefix+date.value+"."+section;
  function load(){
   fields.forEach(field=>{field.value=""});
   status.textContent="";
   if(!date.value)return;
   try {
    const record=JSON.parse(localStorage.getItem(key())??"{}");
    for(const field of fields) field.value=record[field.name]??"";
   } catch {
    status.textContent="記録を読み込めませんでした。";
   }
  }
  date.value=today;
  date.addEventListener("change",load);
  form.addEventListener("input",()=>{status.textContent=""});
  form.addEventListener("submit",event=>{
   event.preventDefault();
   const record=Object.fromEntries(fields.filter(field=>field.value.trim()).map(field=>[
    field.name,field.type==="number"?field.valueAsNumber:field.value.trim()
   ]));
   try {
    if(Object.keys(record).length) localStorage.setItem(key(),JSON.stringify(record));
    else localStorage.removeItem(key());
    status.textContent="このブラウザーに反映しました。";
   } catch {
    status.textContent="記録を保存できませんでした。";
   }
  });
  snapshots.push(()=>[section,{date:date.value,values:Object.fromEntries(fields.map(field=>[field.name,field.value]))}]);
  const previous=draft?.[section];
  if(previous)date.value=previous.date;
  load();
  if(previous){
   for(const field of fields)field.value=previous.values?.[field.name]??field.value;
  }
 }
 generationLink.addEventListener("click",event=>{
  if(event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  try {
   sessionStorage.setItem(draftKey,JSON.stringify(Object.fromEntries(snapshots.map(snapshot=>snapshot()))));
  } catch {
   event.preventDefault();
   generationLink.closest("[data-footprint]").querySelector(".footprint-form [role=status]").textContent=
    "入力を一時保存できませんでした。入力を保持するため移動を中止しました。";
  }
 });
}
