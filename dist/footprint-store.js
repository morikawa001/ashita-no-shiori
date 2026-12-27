const FootprintStore=(()=>{
 "use strict";
 const prefix="ashita-no-shiori.footprint.v1.";
 const key=(date,section)=>prefix+date+"."+section;
 function read(date,section){
  const record=JSON.parse(localStorage.getItem(key(date,section))??"{}");
  if(!record||typeof record!=="object"||Array.isArray(record))throw Error("Invalid footprint record");
  return record;
 }
 function write(date,section,record){
  const storageKey=key(date,section);
  if(Object.keys(record).length)localStorage.setItem(storageKey,JSON.stringify(record));
  else localStorage.removeItem(storageKey);
 }
 function titleFromText(body){
  const text=body.trim();
  const firstLine=text.split(/\r?\n|[。！？!?]/u,1)[0].trim()||text;
  return Array.from(firstLine.replace(/\s+/gu," ")).slice(0,42).join("").trimEnd();
 }
 function stories(){
  return Object.keys(localStorage).filter(key=>key.startsWith(prefix)).flatMap(key=>{
   const date=key.slice(prefix.length).match(/^(\d{4}-\d{2}-\d{2})\.episode$/)?.[1];
   if(!date||!Number.isFinite(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date)return [];
   try{
    const {title,episode,illustration}=read(date,"episode");
    if(typeof episode!=="string"||!episode.trim())return [];
    return [{date,title:typeof title==="string"&&title.trim()?title.trim():titleFromText(episode),
     text:episode.trim().split(/\r?\n/u).filter(line=>line.trim()),illustration,localStory:true,footprintStory:true}];
   }catch{return [];}
  }).sort((a,b)=>a.date.localeCompare(b.date));
 }
 function weightHistory(through){
  const dates=Object.keys(localStorage).filter(key=>key.startsWith(prefix))
   .map(key=>key.slice(prefix.length).match(/^(\d{4}-\d{2}-\d{2})\.daily$/)?.[1])
   .filter(date=>date&&date<=through&&Number.isFinite(Date.parse(date))&&new Date(date).toISOString().slice(0,10)===date)
   .sort().reverse();
  const history=[];
  for(const date of dates){
   try {
    const weight=read(date,"daily").weightKg;
    if(Number.isFinite(weight)&&weight>0)history.push([date,weight]);
   } catch { /* Ignore an unreadable day's measurement. */ }
   if(history.length===7)break;
  }
  return history.reverse();
 }
 return Object.freeze({read,write,titleFromText,stories,weightHistory});
})();
