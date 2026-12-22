"use strict";
(() => {
 const key="ashita-no-shiori.local-editions.v1", limit=12;
 const fallbackCover="#3c4940", fallbackSpine="#4a3022";
 const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
 const $=id=>document.getElementById(id);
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
  if(!input||typeof input!=="object"||!uuid.test(input.id)||!Array.isArray(input.excerpt))return null;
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
  try {parsed=JSON.parse(raw)}catch{return []}
  if(!Array.isArray(parsed))return [];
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
 const localShelf="./bookstore.html?v=ahiru-bookshop#local-editions";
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
 function excerptDraft(list){
  const selected=Array.isArray(list)?list.slice(0,2):[];
  let room=360;
  return selected.map(line=>{
   const text=cap(cleanLine(typeof line==="string"?line.slice(0,1800):""),room);
   room-=glyphs(text).length;
   return text;
  }).filter(Boolean).join("\n");
 }
 function bindEditor(source){
  const dialog=$("editionDialog"), form=$("editionForm"), review=$("editionReview"), done=$("editionDone");
  const title=$("editionTitle"), author=$("editionAuthor"), episode=$("editionEpisode"), excerpt=$("editionExcerpt"), approved=$("editionApproved");
  const error=$("editionError"), reviewError=$("editionReviewError"), opener=$("editionOpen");
  const confirm=$("editionConfirm");
  let library=[], selected=null, draft=null;
  opener.hidden=false;
  function clear(){
   form.reset();
   episode.replaceChildren();
   excerpt.value="";title.value="";author.value="";
   prose($("editionReviewExcerpt"),[]);
   $("editionReviewTitle").textContent="";$("editionReviewAuthor").textContent="";
   selected=null;draft=null;
   error.textContent="";reviewError.textContent="";
  }
  function page(stage){
   form.hidden=stage!=="form";
   review.hidden=stage!=="review";
   done.hidden=stage!=="done";
   approved.checked=false;
   confirm.disabled=true;
  }
  opener.addEventListener("click",()=>{
   const snapshot=source();
   if(!snapshot||typeof dialog.showModal!=="function")return;
   clear();page("form");selected=snapshot;
   for(let i=0;i<snapshot.count;i++){
    const option=create("option","第"+(i+1)+"話");option.value=String(i);episode.append(option);
   }
   if(!snapshot.count){
    const option=create("option","話がありません");option.value="";episode.append(option);
   }
   episode.disabled=!snapshot.count;
   $("editionCopy").disabled=!snapshot.count;
   title.value=snapshot.title;author.value=snapshot.author;
   $("editionSource").textContent=snapshot.demo?"架空の連載見本から冒頭を取り込めます。":"開いているファイルからは、指定した話の本文だけを下書きに取り込めます。元のファイルは変更しません。";
   try {library=load()}catch{error.textContent="このタブでは作品を保存できません。";library=null;}
   dialog.showModal();
   title.focus();
  });
  $("editionClose").addEventListener("click",()=>dialog.close());
  dialog.addEventListener("close",()=>{clear();opener.focus({preventScroll:true});});
  $("editionCopy").addEventListener("click",()=>{
   if(!selected||episode.value===""||excerpt.value.trim())return;
   excerpt.value=excerptDraft(selected.readEpisode(Number(episode.value)));
   error.textContent=excerpt.value?"取り込みました。公開にふさわしい脚色に書き直してください。":"この話には取り込める本文がありません。";
   $("editionCopy").disabled=!!excerpt.value;
   excerpt.focus();
  });
  excerpt.addEventListener("input",()=>{$("editionCopy").disabled=!!excerpt.value.trim()||episode.value==="";error.textContent="";});
  for(const field of [title,author])field.addEventListener("input",()=>{error.textContent="";});
  form.addEventListener("submit",event=>{
   event.preventDefault();
   if(!selected||!library){error.textContent="このタブでは作品を保存できません。";return}
   if(!selected.count){error.textContent="元になる話があるデータファイルを開いてください。";return;}
   const proposedTitle=cleanLine(title.value), penName=cleanLine(author.value);
   const lines=paragraphs(excerpt.value);
   if(!proposedTitle||glyphs(proposedTitle).length>42){error.textContent="作品名は1〜42文字で記入してください。";title.focus();return}
   if(glyphs(penName).length>32){error.textContent="著者名は32文字までです。";author.focus();return;}
   if(!lines.length||lines.length>2||glyphs(lines.join("")).length>360){
    error.textContent="冒頭は360文字以内、改行で区切るときは2段落までです。";excerpt.focus();return;
   }
   if(looksPrivate([proposedTitle,penName,...lines].join(" "))){
    error.textContent="連絡先やリンク、生活記録に見える表記を取り除き、架空の表現に直してください。";
    excerpt.focus();return;
   }
   const duplicate=library.find(entry=>titleKey(entry.title)===titleKey(proposedTitle));
   if(!duplicate&&library.length>=limit){error.textContent="このタブの棚は12冊までです。あひるの古書店で作品を取り下げてから追加してください。";return}
   let id;
   try {id=duplicate?.id||window.crypto.randomUUID()}catch{error.textContent="このブラウザーでは出版体験を利用できません。";return}
   draft=canonical({id,title:proposedTitle,author:penName,cover:selected.cover,spine:selected.spine,excerpt:lines});
   if(!draft){error.textContent="作品名と冒頭を見直してください。";return}
   $("editionReviewTitle").textContent=draft.title;
   $("editionReviewAuthor").textContent="著者： "+(draft.author||"匿名");
   paint($("editionReviewCover"),draft);
   prose($("editionReviewExcerpt"),draft.excerpt);
   $("editionUpdate").hidden=!duplicate;
   reviewError.textContent="";
   page("review");
   $("editionReviewHeading").focus();
  });
  $("editionRevise").addEventListener("click",()=>{draft=null;page("form");excerpt.focus();});
  approved.addEventListener("change",()=>{confirm.disabled=!approved.checked;});
  confirm.addEventListener("click",()=>{
   if(!draft||!approved.checked||review.hidden)return;
   try{
    const current=load();
    const match=current.find(entry=>titleKey(entry.title)===titleKey(draft.title));
    if(match&&match.id!==draft.id){reviewError.textContent="同じ作品名が棚に追加されました。編集へ戻り、もう一度ご確認ください。";library=current;return}
    const next=match?current.map(entry=>entry.id===draft.id?draft:entry):[...current,draft];
    save(next);library=next;
   }catch{reviewError.textContent="棚に保存できませんでした。このタブの保存設定をご確認ください。";return}
   page("done");
   $("editionDoneHeading").focus();
  });
 }
 function renderShelf(){
  const shelf=$("localEditionList"), note=$("localEditionEmpty"), badge=$("localEditionCount");
  if(!shelf)return;
  let entries;
  try {entries=load()}catch{entries=[];note.textContent="このタブでは出版見本を保存できません。";}
  shelf.replaceChildren();
  badge.textContent=String(entries.length)+"冊";
  note.hidden=entries.length>0;
  shelf.hidden=entries.length===0;
  for(const entry of entries){
   const link=create("a",undefined,"edition-volume");
   link.href="./edition-preview.html?id="+encodeURIComponent(entry.id);
   link.setAttribute("aria-label",entry.title+"を試し読み");
   const seal=create("span","✧","edition-volume-seal");
   seal.setAttribute("aria-hidden","true");
   link.append(seal,create("span",entry.title,"edition-volume-title"),create("small",entry.author||"匿名","edition-volume-author"));
   paint(link,entry);
   const item=create("li");
   item.append(link);shelf.append(item);
  }
 }
 function bindPreview(){
  const body=$("editionPreview"), gone=$("editionGone");
  if(!body)return;
  const id=new URLSearchParams(window.location.search).get("id");
  const missing=message=>{
   $("editionHeading").textContent="この本は棚にありません";
   $("editionOpening").textContent="";
   $("editionByline").textContent="";
   prose($("editionOpeningText"),[]);
   body.hidden=true;gone.hidden=false;
   gone.textContent=message;
  };
  function render(){
   let entry;
   try {entry=uuid.test(id??"")?load().find(candidate=>candidate.id===id):null}catch{}
   if(!entry){missing("別のタブで開いたか、棚から取り下げられた作品です。");return;}
   gone.hidden=true;body.hidden=false;
   $("editionHeading").textContent=entry.title;
   $("editionOpening").textContent=entry.title;
   $("editionByline").textContent="著者： "+(entry.author||"匿名");
   prose($("editionOpeningText"),entry.excerpt);
  }
  $("editionRemove").addEventListener("click",()=>{
   if(body.hidden||!uuid.test(id??""))return;
   try {save(load().filter(entry=>entry.id!==id));}
   catch{$("editionRemoveStatus").textContent="取り下げられませんでした。";return;}
   missing("このタブの棚から作品を取り下げました。");
   $("editionHeading").textContent="取り下げました";
   $("editionHeading").focus();
  });
  render();
  window.addEventListener("pageshow",render);
 }
 window.BookshopEditions=Object.freeze({bindEditor});
 if($("localEditionList")){
  renderShelf();
  window.addEventListener("pageshow",renderShelf);
 }
 bindPreview();
})();
