const StorySeries=(()=>{
 "use strict";
 const key="ashita-no-shiori.story-series.v1";
 const local=["localhost","127.0.0.1"].includes(location.hostname);
 function validDate(date){
  if(typeof date!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(date))return false;
  const day=new Date(date);
  return Number.isFinite(day.valueOf())&&day.toISOString().slice(0,10)===date;
 }
 function reserved(date){return date>="2026-12-14"&&date<="2026-12-21"}
 function validDraft(draft){
  return EpisodeEight.valid(draft)&&typeof draft.continuity==="string"&&
   draft.continuity.trim().length>0&&draft.continuity.length<=1000;
 }
 function read(){
  if(!local)return [];
  const entries=JSON.parse(localStorage.getItem(key)??"[]");
  const dates=new Set();
  if(!Array.isArray(entries)||!entries.every(entry=>{
   if(!entry||!validDate(entry.date)||reserved(entry.date)||dates.has(entry.date)||!validDraft(entry))return false;
   dates.add(entry.date);
   return true;
  }))throw Error("追加した話の保存内容を読み込めませんでした。");
  return entries;
 }
 async function add(date,draft){
  if(!local||!validDate(date)||!validDraft(draft))throw Error("記録日または下書きを確認してください。");
  function append(){
   const entries=read();
   if(reserved(date)||entries.some(entry=>entry.date===date))throw Error("この日付の話はすでにあります。別の日付を選んでください。");
   const {title,paragraphs,continuity,provider,event}=draft;
   entries.push({date,title,paragraphs,continuity,provider,event});
   localStorage.setItem(key,JSON.stringify(entries));
   return 8+entries.length;
  }
  return navigator.locks?navigator.locks.request(key,append):append();
 }
 function selectedDate(){
  try {
   const date=JSON.parse(sessionStorage.getItem("ashita-no-shiori.footprint.return.v1")??"null")?.episode?.date;
   if(validDate(date))return date;
  } catch { /* Use today's date if a footprint draft is unavailable. */ }
  return new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
 }
 return Object.freeze({read,add,reserved,selectedDate,validDraft});
})();
