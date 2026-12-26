"use strict";
{
 const start=document.getElementById("episodeMicStart");
 const stop=document.getElementById("episodeMicStop");
 const install=document.getElementById("episodeMicInstall");
 const status=document.getElementById("episodeMicStatus");
 const form=start.closest("form");
 const episode=form.elements.episode;
 const leaf=form.closest("[data-footprint]");
 const book=leaf.closest("#book");
 const compact=matchMedia("(max-width:740px)");
 const Speech=window.SpeechRecognition??window.webkitSpeechRecognition;
 const options={langs:["ja-JP"],processLocally:true};
 const fallback="手入力、または端末の設定を確認してキーボードの音声入力をご利用ください。";
 const supported=window.isSecureContext && typeof Speech?.available==="function" &&
  "processLocally" in Speech.prototype;
 let active=null,preparing=false;
 const visible=()=>!document.hidden&&!book.hidden&&!leaf.hidden&&
  !(compact.matches&&leaf.classList.contains("phone-away"));
 function refresh(){
  start.disabled=!supported||!!active||preparing;
  stop.disabled=!active||active.stopping;
  install.disabled=!!active||preparing;
 }
 function finish(session,message,abort=false){
  if(active!==session)return;
  active=null;
  refresh();
  status.textContent=message;
  if(abort&&session.recognition){try {session.recognition.abort()} catch { /* Already ended. */ }}
 }
 function cancel(){
  if(active)finish(active,"音声入力を停止しました。",true);
 }
 function cancelWhenHidden(){if(!visible())cancel()}
 const observer=new MutationObserver(cancelWhenHidden);
 observer.observe(leaf,{attributes:true,attributeFilter:["hidden","class"]});
 observer.observe(book,{attributes:true,attributeFilter:["hidden"]});
 compact.addEventListener("change",cancelWhenHidden);
 document.addEventListener("visibilitychange",cancelWhenHidden);
 window.addEventListener("pagehide",cancel);
 form.querySelector('input[type="date"]').addEventListener("input",cancel);
 form.addEventListener("submit",cancel);

 start.addEventListener("click",async()=>{
  if(!supported||active||preparing||!visible())return;
  const session={recognition:null,stopping:false};
  active=session;
  install.hidden=true;
  refresh();
  status.textContent="日本語の端末内認識を確認しています。";
  try {
   const availability=await Speech.available(options);
   if(active!==session)return;
   if(!visible()){cancel();return}
   if(availability!=="available"){
    const canInstall=typeof Speech.install==="function"&&["downloadable","downloading"].includes(availability);
    install.hidden=!canInstall;
    finish(session,canInstall?"端末内認識に日本語パックが必要です。":"この環境では日本語の端末内認識を利用できません。"+fallback);
    return;
   }
   const recognition=session.recognition=new Speech();
   recognition.lang="ja-JP";
   recognition.processLocally=true;
   recognition.continuous=true;
   recognition.interimResults=false;
   recognition.onstart=()=>{if(active===session&&!session.stopping)status.textContent="聞き取り中です。"};
   recognition.onresult=event=>{
    if(active!==session||!visible())return;
    const lines=[];
    for(let i=event.resultIndex;i<event.results.length;i++){
     const result=event.results[i];
     if(result.isFinal&&result[0].transcript.trim())lines.push(result[0].transcript.trim());
    }
    if(lines.length)episode.value=[episode.value,...lines].filter(Boolean).join("\n");
   };
   recognition.onerror=event=>finish(session,event.error==="not-allowed"
    ?"マイクの使用が許可されませんでした。"+fallback
    :event.error==="no-speech"?"音声を聞き取れませんでした。もう一度お試しください。"
    :"端末内の音声入力を続けられませんでした。"+fallback,true);
   recognition.onend=()=>finish(session,"音声入力が終了しました。内容を確認して保存できます。");
   recognition.start();
  } catch {
   finish(session,"端末内の音声入力を開始できませんでした。"+fallback,true);
  }
 });
 stop.addEventListener("click",()=>{
  const session=active;
  if(!session)return;
  if(!session.recognition){cancel();return}
  session.stopping=true;
  refresh();
  status.textContent="音声入力を停止しています。";
  try {session.recognition.stop()} catch {cancel()}
 });
 install.addEventListener("click",async()=>{
  if(!supported||active||preparing||install.hidden||!visible())return;
  preparing=true;
  refresh();
  status.textContent="日本語パックを準備しています。";
  try {
   const ready=await Speech.install(options);
   install.hidden=ready;
   status.textContent=ready?"準備できました。「マイクで入力」を押してください。":"日本語パックを準備できませんでした。"+fallback;
  } catch {
   status.textContent="日本語パックを準備できませんでした。"+fallback;
  } finally {
   preparing=false;
   refresh();
  }
 });
 if(!supported)status.textContent="この環境では端末内の音声入力を利用できません。"+fallback;
 refresh();
}
