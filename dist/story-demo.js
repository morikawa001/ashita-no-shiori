(()=>{
 "use strict";
 const el=id=>document.getElementById(id);
 const keys=["mystery","romCom","lyrical","historical"];
 for(const key of keys)el(key).addEventListener("input",()=>{el(key+"Value").value=el(key).value});
 const form=el("storyForm"),date=el("storyDate"),status=el("status"), generate=el("generate");
 const add=el("addStory"), read=el("readInBook"), mode=el("mode"), connection=el("connection");
 const local=["localhost","127.0.0.1"].includes(location.hostname);
 let draft=null,episodeNumber=0;
 date.value=StorySeries.selectedDate();

 function show(story,label){
  el("title").textContent=story.title;
  el("prose").replaceChildren(...story.paragraphs.map(text=>{
   const p=document.createElement("p");
   p.textContent=text;
   return p;
  }));
  el("continuity").textContent=story.continuity;
  el("continuityBox").hidden=false;
  el("provider").textContent=label;
 }
 function resetActions(){
  draft=null;
  episodeNumber=0;
  add.hidden=true;
  read.hidden=true;
 }
 function duplicate(day){return StorySeries.reserved(day)||StorySeries.read().some(entry=>entry.date===day)}
 if(local){
  generate.disabled=true;
  fetch("/api/story/status",{cache:"no-store"}).then(response=>{
   if(!response.ok)throw Error();
   return response.json();
  }).then(data=>{
   const maintenance=data.geminiUnderMaintenance!==false;
   const available=!maintenance&&data.geminiAvailable;
   mode.options[1].disabled=!available;
   mode.options[1].textContent=maintenance?"Gemini API（工事中）":"Gemini API";
   mode.value=available?"gemini":"mock";
   connection.textContent=maintenance?"Geminiでの物語生成は工事中です。見本モードは利用できます。":available?"Gemini接続準備済み（架空素材のみ）":"Gemini未設定。見本モードは利用できます。";
   generate.disabled=false;
  }).catch(()=>{connection.textContent="生成サーバーを起動してください。"});
 }else{
  form.hidden=true;
  el("publicEntry").hidden=false;
  show(EpisodeEight.sample,"Gemini生成見本・編集済み");
  episodeNumber=8;
  read.hidden=false;
 }
 date.addEventListener("change",()=>{
  if(draft){
   resetActions();
   status.textContent="記録日を変更しました。この日付で生成してください。";
  }
 });
 read.addEventListener("click",()=>{
  if(episodeNumber)location.href="index.html?episode="+episodeNumber+"&v=series1";
 });
 form.addEventListener("submit",async event=>{
  event.preventDefault();
  if(!local||generate.disabled)return;
  resetActions();
  const day=date.value;
  const input={
   event:el("event").value,
   moods:Object.fromEntries(keys.map(key=>[key,Number(el(key).value)])),
   mode:mode.value
  };
  date.disabled=generate.disabled=true;
  status.textContent="物語を準備中…";
  try {
   if(duplicate(day))throw Error("この日付の話はすでにあります。別の日付を選んでください。");
   const response=await fetch("/api/story/generate",{
    method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(input)
   });
   const data=await response.json();
   if(!response.ok){
    if(input.mode==="gemini"&&/HTTP 503\b/.test(data.error??"")){
     show(EpisodeEight.sample,"固定見本・試読用");
     episodeNumber=8;
     read.hidden=false;
     status.textContent="Geminiが一時的に応答できないため、第8話の見本を表示しています。";
     return;
    }
    throw Error(data.error||"生成に失敗しました。");
   }
   const story={...data,event:input.event};
   if(!StorySeries.validDraft(story))throw Error("生成された下書きの形式を確認できませんでした。");
   draft={day,story};
   show(story,story.provider==="gemini"?"Gemini生成・下書き":"固定見本・下書き");
   add.hidden=false;
   status.textContent="下書きができました。内容を確認してから追加できます。";
  }catch(error){status.textContent=error.message}
  finally{date.disabled=generate.disabled=false}
 });
 add.addEventListener("click",async()=>{
  if(!draft||draft.day!==date.value||add.disabled)return;
  add.disabled=generate.disabled=date.disabled=true;
  try {
   episodeNumber=await StorySeries.add(draft.day,draft.story);
   draft=null;
   add.hidden=true;
   read.textContent="第"+episodeNumber+"話を本で読む";
   read.hidden=false;
   el("provider").textContent="保存済み・第"+episodeNumber+"話";
   status.textContent="第"+episodeNumber+"話をこのブラウザーに追加しました。";
  }catch(error){status.textContent=error.message}
  finally{add.disabled=generate.disabled=date.disabled=false}
 });
})();
