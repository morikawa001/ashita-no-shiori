"use strict";
{
 const today=new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
 const prefix="ashita-no-shiori.footprint.v1.";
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
  load();
 }
}
