const FootprintStore=(()=>{
 "use strict";
 const key=(date,section)=>"ashita-no-shiori.footprint.v1."+date+"."+section;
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
 return Object.freeze({read,write});
})();
