"use strict";
const EditionStore=(()=>{
 const key="ashita-no-shiori.local-editions.v1", limit=12;
 const fallbackCover="#3c4940", fallbackSpine="#4a3022";
 const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
 const segment=typeof Intl.Segmenter==="function"?new Intl.Segmenter("ja",{granularity:"grapheme"}):null;
 const glyphs=value=>segment?Array.from(segment.segment(value),entry=>entry.segment):Array.from(value);
 const cleanLine=value=>typeof value==="string"?value.replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/gu," ").replace(/\s+/gu," ").trim():"";
 const cap=(value,max)=>glyphs(value).slice(0,max).join("").trim();
 const color=(value,fallback)=>typeof value==="string"&&/^#[0-9a-f]{6}$/i.test(value)?value.toLowerCase():fallback;
 const titleKey=title=>title.normalize("NFKC").replace(/\s/gu,"").toLocaleLowerCase("ja");
 const paragraphs=value=>typeof value==="string"?value.slice(0,5000).replace(/\r\n?/g,"\n").split(/\n/).map(cleanLine).filter(Boolean):[];
 const looksPrivate=value=>{
  const t=value.normalize("NFKC");
  return /(?:https?:\/\/|www\.|[^\s〈〉「」]+@[a-z0-9.-]+\.[a-z]{2,}|\b0\d{1,4}[-ー‐]\d{1,4}[-ー‐]\d{3,4}\b|\b0[5789]0\d{8}\b|〒\s*\d{3}|\d(?:[\d,. ]*)?(?:kg\b|キロ(?:グラム)?|kcal\b|歩(?![きいく])|円)|歩数\s*[:：]|体重\s*[:：]|摂取カロリー\s*[:：]|出費\s*[:：]|朝食\s*[:：]|昼食\s*[:：]|夕食\s*[:：]|予算\s*[:：])/iu.test(t);
 };
 function canonical(input){
  if(!input||typeof input!=="object"||typeof input.id!=="string"||!uuid.test(input.id)||!Array.isArray(input.excerpt))return null;
  const title=cap(cleanLine(typeof input.title==="string"?input.title.slice(0,420):""),42);
  const author=cap(cleanLine(typeof input.author==="string"?input.author.slice(0,320):""),32);
  if(!title||input.excerpt.length<1||input.excerpt.length>2)return null;
  if(input.excerpt.some(line=>typeof line!=="string"||line.length>1500))return null;
  const excerpt=input.excerpt.map(cleanLine);
  if(excerpt.some(line=>!line)||glyphs(excerpt.join("")).length>360||looksPrivate([title,author,...excerpt].join(" ")))return null;
  return {id:input.id,title,author,cover:color(input.cover,fallbackCover),spine:color(input.spine,fallbackSpine),excerpt};
 }
 function load(){
  const raw=window.sessionStorage.getItem(key);
  let parsed;
  try {parsed=JSON.parse(raw)}catch{throw Error("棚のデータを読み取れません。")}
  if(parsed===null)return [];
  if(!Array.isArray(parsed))throw Error("棚の形式が正しくありません。");
  const ids=new Set(),titles=new Set();
  return parsed.slice(0,limit).flatMap(entry=>{
   const item=canonical(entry);
   if(!item||ids.has(item.id)||titles.has(titleKey(item.title)))return [];
   ids.add(item.id);titles.add(titleKey(item.title));return [item];
  });
 }
 function save(entries){
  const projected=entries.map(canonical);
  if(projected.length>limit||projected.some(item=>!item))throw Error("作品データを保存できませんでした。");
  if(projected.length)window.sessionStorage.setItem(key,JSON.stringify(projected));
  else window.sessionStorage.removeItem(key);
 }
 return Object.freeze({uuid,limit,glyphs,cleanLine,cap,titleKey,paragraphs,looksPrivate,canonical,load,save});
})();
