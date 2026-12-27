"use strict";
{
 const today=new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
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
  const saveButton=form.querySelector('button[type="submit"]');
  const episode=form.elements.episode;
  const section=episode?"episode":"daily";
  function showEpisodePhoto(){
   if(episode)showInkPlate(document.getElementById("footprintInkPlate"),episodeInk(form.elements.illustration.value));
  }
  if(episode){
   document.getElementById("footprintTitleFromText").addEventListener("click",()=>{
    const text=episode.value.trim();
    if(!text){
     status.textContent="本文を入力してからタイトルを設定してください。";
     return;
    }
    form.elements.title.value=FootprintStore.titleFromText(text);
    clearSaveFeedback();
   });
  }
  function clearSaveFeedback(){
   delete saveButton.dataset.saveState;
   status.textContent="";
  }
  function load(){
   fields.forEach(field=>{field.value=""});
   clearSaveFeedback();
   if(episode)form.dispatchEvent(new Event("footprint-date-change",{bubbles:true}));
   if(date.value){
    try {
     const record=FootprintStore.read(date.value,section);
     for(const field of fields) field.value=record[field.name]??"";
    } catch {
     status.textContent="記録を読み込めませんでした。";
    }
   }
   showEpisodePhoto();
  }
  date.value=today;
  date.addEventListener("change",load);
  form.addEventListener("input",clearSaveFeedback);
  form.addEventListener("submit",event=>{
   event.preventDefault();
   clearSaveFeedback();
   const record=Object.fromEntries(fields.filter(field=>field.value.trim()).map(field=>[
    field.name,field.type==="number"?field.valueAsNumber:field.value.trim()
   ]));
   if(section==="episode"&&!record.episode){
    status.textContent="エピソードを入力してから保存してください。";
    return;
   }
   try {
    FootprintStore.write(date.value,section,record);
    saveButton.dataset.saveState="accepted";
    status.textContent=episode?"エピソードを保存しました。目次から読めます。":"このブラウザーに反映しました。";
    if(episode)form.dispatchEvent(new Event("footprint-episode-saved"));
   } catch {
    status.textContent="記録を保存できませんでした。";
   }
  });
  saveButton.disabled=false;
  snapshots.push(()=>[section,{date:date.value,values:Object.fromEntries(fields.map(field=>[field.name,field.value]))}]);
  const previous=draft?.[section];
  if(previous)date.value=previous.date;
  load();
  if(previous){
   for(const field of fields)field.value=previous.values?.[field.name]??field.value;
   showEpisodePhoto();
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
