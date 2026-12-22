"use strict";
function createSettings({el,cover,currentDb,locked,markDirty}){
const {monthKey}=BookCsv;
let refreshingGoals=()=>{};
function commit(settings,status){
 if(locked()){status.textContent="処理中です。終了後にもう一度保存してください。";return;}
 const db=currentDb();
 if(db){
   db.settings=settings;
   markDirty();
   status.textContent="設定を反映しました。CSVは未保存です。";
 }else{
   localStorage.setItem(settingsKey,JSON.stringify(settings));
   status.textContent="このブラウザーに設定を保存しました。";
 }
}
const settingsKey="ashita-no-shiori.goals.v1";
function readGoals(){
 return currentDb()?currentDb().settings:JSON.parse(localStorage.getItem(settingsKey)||"{}")||{};
}
function bindGoals(){
 const form=el("goalForm"), weight=el("goalWeight"), steps=el("goalSteps"), status=el("goalStatus");
 const month=el("goalMonth"), budget=el("goalBudget"), date=new Date();
 month.value=date.getFullYear()+"-"+String(date.getMonth()+1).padStart(2,"0");
 const showBudget=()=>{
   month.setCustomValidity("");
   try {budget.value=readGoals().budgets?.[month.value]??"";} catch {budget.value="";}
 };
 refreshingGoals=()=>{
   const stored=readGoalsSafe();
   weight.value=stored.weight??"";
   steps.value=stored.steps??"";
   el("goalNote").textContent=currentDb()?"設定を入力したあと、左のデータファイルの保存ボタンでファイルに書き込みます。":"ファイルを開いていないときは、このブラウザーに保存します。";
   status.textContent="";
   showBudget();
 };
 refreshingGoals();
 month.addEventListener("input",showBudget);
 form.addEventListener("input",()=>{status.textContent="";});
 form.addEventListener("submit",event=>{
   event.preventDefault();
   month.setCustomValidity(monthKey.test(month.value)?"":"対象月を YYYY-MM の形式で入力してください。");
   if(!form.reportValidity())return;
   try {
     const budgets={...readGoals().budgets};
     if(budget.value==="")delete budgets[month.value];
     else budgets[month.value]=budget.value;
     const settings={...readGoalsSafe(),weight:weight.value,steps:steps.value,budgets};
     commit(settings,status);
   } catch {status.textContent="設定を保存できませんでした。";}
 });
}
function readGoalsSafe(){try{return readGoals();}catch{return {};}}
// Optional personalization stored in the existing settings object, never in a story.
const originalCoverTitle="Tomorrow’s Bookmark";
const baseCoverColor="#3c4940", baseSpineColor="#4a3022";
const bookMoodControls={mystery:"Mystery",romCom:"RomCom",lyrical:"Lyrical",historical:"Historical"};
const titleGraphemes=typeof Intl.Segmenter==="function"?new Intl.Segmenter(undefined,{granularity:"grapheme"}):null;
function bookTitle(value,maximum=42){
 if(typeof value!=="string")return "";
 const clean=value.slice(0,420).replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/gu," ").replace(/\s+/gu," ").trim();
 return (titleGraphemes?Array.from(titleGraphemes.segment(clean),s=>s.segment):Array.from(clean)).slice(0,maximum).join("").trimEnd();
}
function normalizeBookDesign(value){
 const v=value&&typeof value==="object"&&!Array.isArray(value)?value:{};
 const color=(v,fallback)=>typeof v==="string"&&/^#[\da-f]{6}$/i.test(v)?v.toLowerCase():fallback;
 const genre=v.moods&&typeof v.moods==="object"?v.moods:{};
 const moods=Object.fromEntries(Object.keys(bookMoodControls).map(key=>{
   const raw=genre[key], n=typeof raw==="number"||typeof raw==="string"&&raw.trim()!==""?Number(raw):NaN;
   return [key,Number.isFinite(n)?Math.min(100,Math.max(0,Math.round(n))):50];
 }));
 return {title:bookTitle(v.title),author:bookTitle(v.author,32),cover:color(v.cover,baseCoverColor),spine:color(v.spine,baseSpineColor),moods};
}
function applyBookDesign(value){
 const d=normalizeBookDesign(value), title=el("coverTitle"), author=el("coverAuthor");
 author.textContent=d.author;author.hidden=!d.author;
 title.textContent=d.title||originalCoverTitle;
 if(d.title)title.removeAttribute("lang");else title.setAttribute("lang","en");
 title.setAttribute("dir","auto");
 cover.toggleAttribute("data-personal-title",Boolean(d.title));
 cover.toggleAttribute("data-cover-custom",d.cover!==baseCoverColor);
 cover.toggleAttribute("data-spine-custom",d.spine!==baseSpineColor);
 cover.style.setProperty("--personal-cover",d.cover);
 cover.style.setProperty("--personal-spine",d.spine);
}
function bindBookDesign(){
 const modal=el("bookDesignDialog"),form=el("bookDesignForm"), swatch=el("bookDesignSwatch");
 const name=el("bookDesignName"), author=el("bookDesignAuthor"), board=el("bookDesignCover"), spine=el("bookDesignSpine"), status=el("bookDesignStatus");
 const controls=Object.entries(bookMoodControls).map(([key,suffix])=>[key,el("bookDesign"+suffix),el("bookDesign"+suffix+"Value")]);
 const read=()=>normalizeBookDesign({title:name.value,author:author.value,cover:board.value,spine:spine.value,moods:Object.fromEntries(controls.map(([key,node])=>[key,node.value]))});
 const preview=()=>{
   const d=read();
   el("bookDesignPreviewName").textContent=d.title||originalCoverTitle;
   el("bookDesignPreviewAuthor").textContent=d.author;el("bookDesignPreviewAuthor").hidden=!d.author;
   swatch.style.setProperty("--personal-cover",d.cover);
   swatch.style.setProperty("--personal-spine",d.spine);
   controls.forEach(([key,node,out])=>{out.value=String(d.moods[key]);});
 };
 const populate=d=>{
   name.value=d.title;author.value=d.author;board.value=d.cover;spine.value=d.spine;
   controls.forEach(([key,node])=>{node.value=String(d.moods[key]);});
   preview();
 };
 el("bookDesignOpen").addEventListener("click",()=>{
   if(locked())return;
   populate(normalizeBookDesign(readGoalsSafe().bookDesign));
   el("bookDesignScope").textContent=currentDb()?"CSVに残すには、反映したあとデータファイルの「保存場所を指定」または「上書き保存」をお使いください。Driveへの自動保存はしません。":"このブラウザー内に保存します。CSVに含めるには、あとで「保存場所を指定」をお使いください。";
   status.textContent="";
   modal.showModal();
 });
 el("bookDesignClose").addEventListener("click",()=>modal.close());
 el("bookDesignReset").addEventListener("click",()=>{
   populate(normalizeBookDesign());
   status.textContent="初期値を表示しました。「設定を保存」で確定します。";
 });
 form.addEventListener("input",()=>{status.textContent="";preview();});
 form.addEventListener("submit",e=>{
   e.preventDefault();
   const d=read(), settings={...readGoalsSafe()};
   if(!d.title&&!d.author&&d.cover===baseCoverColor&&d.spine===baseSpineColor&&Object.values(d.moods).every(v=>v===50))delete settings.bookDesign;
   else settings.bookDesign=d;
   try{
     if(locked()){status.textContent="処理中です。終了後にもう一度保存してください。";return;}
     commit(settings,status);
     applyBookDesign(d);
     populate(d);
   }catch{
     status.textContent="設定を保存できませんでした。";
   }
 });
}
return {bindGoals,bindBookDesign,applyBookDesign,normalizeBookDesign,readGoalsSafe,refreshingGoals:()=>refreshingGoals()};
}
