"use strict";
let records=[
  ['2026-12-08',66.4],['2026-12-09',66.2],['2026-12-10',66.3],['2026-12-11',65.9],['2026-12-12',66.0],['2026-12-13',65.8],['2026-12-14',65.9],['2026-12-15',65.7],['2026-12-16',65.6]];
let pages=[
  {steps:6120,chapter:"第一話",roman:"I",title:"雨上がりの青い糸",text:["雨が上がると、石畳のすき間に青い糸が一本残っていた。ソルはしゃがみ込み、そこから裏通りの古書店を見上げた。窓の向こうで、白い猫が古い地図の上に座っている。","店主いわく、その猫は昨晩から家に帰っていないらしい。青い糸は首輪からほつれたものだった。「さて、先に知っているのはどっちだろうね。猫のほうか、地図のほうか」"]},
  {steps:8100,chapter:"第二話",roman:"II",title:"古書店の小さな鍵",text:["古書店の裏階段を上ると、三段目で猫が振り返った。踏み板の端には、薄い真鍮の鍵が挟まっていた。猫は鍵ではなく、階段の向こうの扉を見ている。","扉の下には、昨日の日付で止まった配達票が一枚。ソルがそれを拾ったとき、通りの時計が五時を打った。扉の向こうで、待ちくたびれたような足音がした。"]},
  {steps:6940,chapter:"第三話",roman:"III",title:"霧のなかの栞",text:["夕暮れの霧が街灯をぼかすころ、古書店の奥で白い猫が小さく鳴いた。真鍮の鍵で開いたのは扉ではなく、その脇に置かれた郵便受けだった。中には、青い糸を挟んだ栞が一枚。","裏には「帰り道は、明かりのある方へ」とあった。顔を上げると、通りの向こうでパン屋がまだ灯りをつけている。猫は先に石畳へ飛び下りて、そこでこちらを待った。"]}];
const INTRO=-2, CONTENTS=-1;
let index=INTRO;
let activeDb=null;
const el=id=>document.getElementById(id), ns="http://www.w3.org/2000/svg";
const label=iso=>Number(iso.slice(5,7))+"/"+Number(iso.slice(8));
const local=iso=>iso.slice(0,4)+"年"+Number(iso.slice(5,7))+"月"+Number(iso.slice(8))+"日";
function svg(tag,attrs,txt){const s=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>s.setAttribute(k,v));if(txt!==undefined)s.textContent=txt;return s;}
function draw(data){
 const values=data.map(([,v])=>v);
 const base=activeDb?Math.floor(Math.min(...values)-.25):65.4;
 const top=activeDb?Math.max(base+1,Math.ceil(Math.max(...values)+.25)):66.6;
 const y=v=>116-(v-base)/(top-base)*95, x=i=>48+i*(348/6), g=el("plot");
 const shape=data.map(([date,v],i)=>[x(i),y(v)]);
 g.replaceChildren();
 for(const v of [top,(top+base)/2,base]){
   g.append(svg("path",{d:"M48 "+y(v)+" H396",stroke:"#735438",opacity:".45","stroke-width":1,"stroke-dasharray":"3 4"}),svg("text",{x:4,y:y(v)+4,fill:"#65503c","font-size":14},v.toFixed(1)));
 }
 g.append(svg("polygon",{points:[...shape,[396,116],[48,116]].map(p=>p.join(",")).join(" "),fill:"#44634d",opacity:".12"}),svg("polyline",{points:shape.map(p=>p.join(",")).join(" "),fill:"none",stroke:"#385442","stroke-width":3,"stroke-linecap":"round","stroke-linejoin":"round"}));
 const list=el("readings"); list.replaceChildren();
 data.forEach(([date,v],i)=>{
   const [cx,cy]=shape[i],dot=svg("circle",{cx,cy,r:i===6?5:3.5,fill:i===6?"#8b4238":"#385442"});
   dot.append(svg("title",{},label(date)+" "+v.toFixed(1)+" kg"));g.append(dot);
   if(i%2===0)g.append(svg("text",{x:cx,y:140,"text-anchor":"middle",fill:"#65503c","font-size":14},label(date)));
   const item=document.createElement("li");item.textContent=label(date)+"： "+v.toFixed(1)+" kg";list.append(item);
 });
 el("chartDesc").textContent="朝食前の体重。"+data.map(([date,v])=>label(date)+" "+v.toFixed(1)+" kg").join("、")+"。";
}
function render(){
 const atIntro=index===INTRO, atContents=index===CONTENTS;
 storyLeaves.forEach(leaf=>{leaf.hidden=atIntro||atContents;});
 introLeaves.forEach(leaf=>{leaf.hidden=!atIntro;});
 contentsLeaves.forEach(leaf=>{leaf.hidden=!atContents;});
 el("toContents").hidden=atIntro||atContents;
 el("prev").disabled=atIntro;
 el("next").disabled=index===pages.length-1;
 el("next").textContent=atIntro?"目次へ　›":atContents?(pages.length?"第一話を読む　›":"読める章はありません"):"次の頁　›";
 el("prev").textContent=atContents?"‹　はじめに":index===0?"‹　目次":"‹　前の頁";
 el("count").textContent=atIntro?"はじめに":atContents?"目次":(index+1)+" / "+pages.length;
 if(atIntro||atContents)return;
 const page=pages[index], data=records.slice(index,index+7), [date,weight]=data[6];
 el("date").dateTime=date;el("date").textContent=local(date);
 el("steps").textContent=page.steps.toLocaleString("ja-JP");el("bar").style.width=(100*page.steps/10000)+"%";
 el("weight").textContent=weight.toFixed(1);el("chapter").textContent=page.chapter;el("eyebrow").textContent="第 "+page.roman+" 章";el("story").textContent=page.title;
 el("prose").replaceChildren(...page.text.map(t=>{const p=document.createElement("p");p.textContent=t;return p;}));
 el("folioL").textContent=String(2+index*2).padStart(2,"0");el("folioR").textContent=String(3+index*2).padStart(2,"0");
 draw(data);
}
const stage=el("stage"), cover=el("cover"), book=el("book"), nav=el("pageNav"), binding=el("bindingNav");
const storyLeaves=[...book.querySelectorAll("[data-story]")], contentsLeaves=[...book.querySelectorAll("[data-contents]")];
const introLeaves=[...book.querySelectorAll("[data-intro]")];
const currentLeaves=()=>index===INTRO?introLeaves:index===CONTENTS?contentsLeaves:storyLeaves;
const pageHeading=()=>el(index===INTRO?"introTitle":index===CONTENTS?"contentsTitle":"record");
const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
let closed=false, busy=false;
function showCover(show){
 closed=show;
 cover.hidden=!show;
 book.hidden=nav.hidden=binding.hidden=show;
}
function decorativeCopy(node){
 const copy=node.cloneNode(true);
 copy.removeAttribute("id");
 copy.querySelectorAll("[id]").forEach(child=>child.removeAttribute("id"));
 copy.setAttribute("aria-hidden","true");
 copy.inert=true;
 return copy;
}
function geometry(node,base){
 const rect=node.getBoundingClientRect(), origin=base.getBoundingClientRect();
 return {top:rect.top-origin.top,left:rect.left-origin.left,width:rect.width,height:rect.height};
}
function setGeometry(node,rect){
 Object.assign(node.style,Object.fromEntries(Object.entries(rect).map(([k,v])=>[k,v+"px"])));
}
function cleanAfter(node,name,ms,done,remove=true){
 let timer;
 const finish=()=>{
   clearTimeout(timer);
   node.removeEventListener("animationend",end);
   node.removeEventListener("animationcancel",end);
   if(remove)node.remove();
   done();
 };
 function end(e){if(e.target===node&&e.animationName===name)finish();}
 node.addEventListener("animationend",end);
 node.addEventListener("animationcancel",end);
 timer=setTimeout(finish,ms+120);
}
function openBook(){
 if(!closed||busy)return;
 if(motion.matches){
   showCover(false);
   pageHeading().focus({preventScroll:true});
   return;
 }
 const lift=decorativeCopy(cover);
 lift.classList.add("cover-lift");
 setGeometry(lift,geometry(cover,stage));
 busy=true;
 book.inert=true;
 book.classList.add("book-awaiting");
 showCover(false);
 stage.append(lift);
 const ready=()=>{
   book.classList.remove("book-reveal");
   book.inert=false;
   busy=false;
   pageHeading().focus({preventScroll:true});
 };
 cleanAfter(lift,"lift-cover",1080,()=>{
   book.classList.remove("book-awaiting");
   if(motion.matches){ready();return;}
   book.classList.add("book-reveal");
   cleanAfter(book,"reveal-spread",680,ready,false);
 });
}
function closeBook(){
 if(closed||busy)return;
 index=INTRO;
 render();
 showCover(true);
 syncCoverHeight();
 el("openBook").focus({preventScroll:true});
 window.scrollTo(0,0);
}
function turn(n, {quick=false,done=()=>{}}={}){
 if(closed||busy||n<INTRO||n>=pages.length||index===n)return;
 const forward=n>index, leavingFrontMatter=index<0, focus=document.activeElement;
 let built=null;
 if(!motion.matches){
   const [left,right]=currentLeaves();
   const [from,still]=forward?[right,left]:[left,right];
   const mask=decorativeCopy(still);
   mask.classList.add("hold-leaf");
   setGeometry(mask,geometry(still,book));
   const flip=document.createElement("div");
   flip.className="turn-leaf "+(forward?"forward":"backward");
   flip.setAttribute("aria-hidden","true");
   flip.inert=true;
   setGeometry(flip,geometry(from,book));
   const front=decorativeCopy(from);
   front.classList.add("turn-front");
   const back=document.createElement("div");
   back.className="turn-back";
   const edge=document.createElement("span");
   edge.className="turn-curl";
   flip.append(front,back,edge);
   built={mask,flip};
 }
 const finish=()=>{
   busy=false;
   if(!quick && (leavingFrontMatter||index<0))pageHeading().focus({preventScroll:true});
   done();
 };
 index=n;
 render();
 if(focus===el("prev") && focus.disabled)el("next").focus({preventScroll:true});
 if(focus===el("next") && focus.disabled)el("prev").focus({preventScroll:true});
 if(built){
   busy=true;
   book.append(built.mask,built.flip);
   cleanAfter(built.flip,"turn-sheet",quick?240:1120,()=>{built.mask.remove();finish();});
 } else finish();
}
function flipTo(target){
 if(closed||busy||target===index)return;
 const finish=()=>{
   book.classList.remove("is-riffling");
   pageHeading().focus({preventScroll:true});
   if(compactBook.matches)window.scrollTo(0,0);
 };
 if(motion.matches){turn(target,{quick:true,done:finish});return;}
 book.classList.add("is-riffling");
 const step=()=>{
   if(index===target){finish();return;}
   turn(index+Math.sign(target-index),{quick:true,done:step});
 };
 step();
}
function buildContents(){
 el("tocNote").textContent=pages.length?"読みたい章を選ぶと、その頁へ移ります。":"このファイルには、まだ日記がありません。";
 el("contentsList").replaceChildren(...pages.map((page,i)=>{
   const li=document.createElement("li"), button=document.createElement("button");
   button.type="button";
   const entry=document.createElement("span"), chapter=document.createElement("small"), title=document.createElement("strong");
   entry.className="toc-entry";
   chapter.textContent=page.chapter;
   title.textContent=page.title;
   entry.append(chapter,title);
   const folio=document.createElement("span");
   folio.className="toc-folio";
   folio.textContent="p. "+String(3+i*2).padStart(2,"0");
   button.append(entry,folio);
   button.addEventListener("click",()=>flipTo(i));
   li.append(button);
   return li;
 }));
}
el("toContents").addEventListener("click",()=>flipTo(CONTENTS));
el("openBook").addEventListener("click",openBook);
el("closeBook").addEventListener("click",closeBook);
el("prev").addEventListener("click",()=>turn(index-1));
el("next").addEventListener("click",()=>turn(index+1));
document.addEventListener("keydown",e=>{
 if(closed||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.repeat||e.target.closest("input,textarea,select,[contenteditable]"))return;
 if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();turn(index+(e.key==="ArrowRight"?1:-1));}
});
let start;
book.addEventListener("touchstart",e=>{
 start=null;
 if(e.touches.length!==1||e.target.closest("button,summary,input,label"))return;
 const t=e.changedTouches[0];start=[t.clientX,t.clientY];
},{passive:true});
book.addEventListener("touchend",e=>{
 if(!start)return;
 const t=e.changedTouches[0],dx=t.clientX-start[0],dy=t.clientY-start[1];
 start=null;
 if(Math.abs(dx)>68&&Math.abs(dx)>Math.abs(dy)*1.6)turn(index+(dx<0?1:-1));
},{passive:true});
book.addEventListener("touchcancel",()=>{start=null;},{passive:true});
let total=0,last=0,turned=false;
book.addEventListener("wheel",e=>{
 if(e.ctrlKey||Math.abs(e.deltaX)<Math.abs(e.deltaY)*1.5||!e.deltaX)return;
 const now=performance.now();
 if(now-last>230){total=0;turned=false;}
 last=now;
 if(e.cancelable)e.preventDefault();
 if(turned)return;
 total+=e.deltaX*(e.deltaMode===1?16:e.deltaMode===2?book.clientWidth:1);
 if(Math.abs(total)>90){turn(index+(total>0?1:-1));turned=true;}
},{passive:false});
const compactBook=window.matchMedia("(max-width:740px)");
function makeSizeReference(){
 // Before the contents was added, the cover opened on chapter three.
 // Give that spread its original styling and measure it independently.
 index=pages.length-1;
 render();
 const sample=decorativeCopy(book);
 sample.querySelectorAll("[data-contents],[data-intro]").forEach(leaf=>leaf.remove());
 sample.querySelector(".trend svg").classList.add("probe-chart");
 const well=document.createElement("div");
 well.className="book-size-well";
 well.setAttribute("aria-hidden","true");
 well.inert=true;
 well.append(sample);
 stage.append(well);
 index=INTRO;
 return sample;
}
const reference=makeSizeReference();
const refLeft=reference.querySelector(".leaf.left"),refRight=reference.querySelector(".leaf.right");
function syncCoverHeight(){
 const outer=reference.getBoundingClientRect();
 const left=refLeft.getBoundingClientRect(),right=refRight.getBoundingClientRect();
 if(!outer.height)return;
 stage.style.setProperty("--bound-height",outer.height+"px");
 stage.style.setProperty("--left-height",left.height+"px");
 stage.style.setProperty("--right-height",right.height+"px");
 cover.style.setProperty("--cover-page-height",(compactBook.matches?left.bottom-outer.top:outer.height)+"px");
}
let fileHandle=null, fileStamp=null, dbDirty=false, refreshingGoals=()=>{}, dbBusy=false;
const settingsKey="ashita-no-shiori.goals.v1";
const monthKey=/^\d{4}-(0[1-9]|1[0-2])$/;
function readGoals(){
 return activeDb?activeDb.settings:JSON.parse(localStorage.getItem(settingsKey)||"{}")||{};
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
   el("goalNote").textContent=activeDb?"設定を入力したあと、左のデータファイルの保存ボタンでファイルに書き込みます。":"ファイルを開いていないときは、このブラウザーに保存します。";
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
     const settings={weight:weight.value,steps:steps.value,budgets};
     if(activeDb){
       activeDb.settings=settings;
       dbDirty=true;
       status.textContent="設定を反映しました。データファイルを保存してください。";
       updateDbButtons();
     }else{
       localStorage.setItem(settingsKey,JSON.stringify(settings));
       status.textContent="このブラウザーに設定を保存しました。";
     }
   } catch {status.textContent="設定を保存できませんでした。";}
 });
}
function readGoalsSafe(){try{return readGoals();}catch{return {};}}
const dbFormat="ashita-no-shiori";
const fileTypes=[{description:"あしたの栞 データファイル",accept:{"application/json":[".json"]}}];
function validateDb(data){
 const object=x=>x&&typeof x==="object"&&!Array.isArray(x);
 const count=x=>Number.isSafeInteger(x)&&x>=0;
 const word=x=>typeof x==="string"&&x.length>0&&x.length<500;
 const date=x=>typeof x==="string"&&/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(x)&&new Date(x).toISOString().slice(0,10)===x;
 const numeric=(x,integer,allowZero=false)=>(x===""||x===undefined)||((typeof x==="string"||typeof x==="number")&&String(x).trim()!==""&&Number.isFinite(Number(x))&&(allowZero?Number(x)>=0:Number(x)>0)&&(!integer||Number.isSafeInteger(Number(x))));
 if(!object(data)||data.format!==dbFormat||data.version!==1||!Array.isArray(data.records)||!Array.isArray(data.pages)||(data.pages.length&&data.records.length<data.pages.length+6))throw Error("この形式のデータファイルは読み込めません。");
 if(!data.records.every((r,i,all)=>Array.isArray(r)&&r.length===2&&date(r[0])&&typeof r[1]==="number"&&Number.isFinite(r[1])&&r[1]>0&&(!i||all[i-1][0]<r[0])))throw Error("体重記録の日付または数値を確認してください。");
 if(!data.pages.every(p=>object(p)&&count(p.steps)&&word(p.chapter)&&word(p.roman)&&word(p.title)&&Array.isArray(p.text)&&p.text.every(x=>typeof x==="string")))throw Error("日記の形式が正しくありません。");
 const goals=data.settings??{}, budgets=goals.budgets??{};
 if(!object(goals)||!object(budgets)||!numeric(goals.weight,false)||!numeric(goals.steps,true)||!Object.entries(budgets).every(([m,x])=>monthKey.test(m)&&numeric(x,true,true)))throw Error("目標または予算の形式が正しくありません。");
 return {...data,settings:{...goals,budgets:{...budgets}}};
}
function updateDbButtons(){
 el("dbOpen").disabled=el("dbNew").disabled=el("dbSaveAs").disabled=dbBusy;
 el("dbSave").disabled=dbBusy||!fileHandle;
 const name=activeDb?(dbName||"新しいデータファイル"):"見本を表示中";
 el("dbName").textContent=name+(dbDirty?"（未保存）":"");
}
let dbName="";
function activateDb(data,name,handle,stamp){
 activeDb=data;dbName=name;fileHandle=handle;fileStamp=stamp;dbDirty=false;
 records=data.records;pages=data.pages;index=INTRO;
 el("dataOrigin").textContent="データファイルの記録";
 el("dataCaption").textContent="開いたファイルの内容は、公開サイトに送信されません。";
 refreshingGoals();
 buildContents();
 render();
 updateDbButtons();
}
function dbInfo(text){el("dbStatus").textContent=text;}
async function dbWork(action){
 if(dbBusy||busy)return;
 dbBusy=true;updateDbButtons();
 try{await action();}
 catch(error){
   if(error?.name!=="AbortError")dbInfo(error?.name==="NotAllowedError"?"ファイルへのアクセスが許可されませんでした。":(error?.message||"ファイルを処理できませんでした。"));
 } finally {dbBusy=false;updateDbButtons();}
}
function canLeaveDb(){return !dbDirty||window.confirm("現在のファイルに未保存の設定があります。保存せずに切り替えますか？");}
const fingerprint=file=>file.lastModified+":"+file.size;
async function openDb(file,handle=null){
 if(!file||file.size>10*1024*1024)throw Error("10 MB以下のデータファイルを選んでください。");
 let parsed;
 try{parsed=JSON.parse((await file.text()).replace(/^\uFEFF/,""));}catch{throw Error("JSONファイルとして読み込めませんでした。");}
 activateDb(validateDb(parsed),file.name,handle,fingerprint(file));
 dbInfo("ファイルを読み込みました。");
}
function downloadDb(data,name){
 const blob=new Blob([JSON.stringify(data,null,2)+"\n"],{type:"application/json"});
 const url=URL.createObjectURL(blob), link=document.createElement("a");
 link.href=url;link.download=name;document.body.append(link);link.click();link.remove();
 setTimeout(()=>URL.revokeObjectURL(url),30000);
}
async function writeDb(handle,data){
 const writable=await handle.createWritable();
 try{await writable.write(JSON.stringify(data,null,2)+"\n");await writable.close();}
 catch(error){try{await writable.abort();}catch{}throw error;}
 return fingerprint(await handle.getFile());
}
async function writeNewFile(data,suggestedName){
 if(typeof window.showSaveFilePicker==="function"){
   let handle;
   try{handle=await window.showSaveFilePicker({suggestedName,types:fileTypes});}
   catch(error){if(error?.name!=="SecurityError"&&error?.name!=="NotSupportedError")throw error;}
   if(handle)return {handle,stamp:await writeDb(handle,data),name:handle.name};
 }
 downloadDb(data,suggestedName);
 return {handle:null,stamp:null,name:suggestedName};
}
function bindDb(){
 el("dbOpen").addEventListener("click",()=>{
   if(dbBusy||busy||!canLeaveDb())return;
   if(typeof window.showOpenFilePicker!=="function"){el("dbInput").click();return;}
   dbWork(async()=>{
     const [handle]=await window.showOpenFilePicker({multiple:false,types:fileTypes});
     await openDb(await handle.getFile(),handle);
   });
 });
 el("dbInput").addEventListener("change",event=>{
   const file=event.target.files[0];event.target.value="";
   if(file)dbWork(()=>openDb(file));
 });
 el("dbNew").addEventListener("click",()=>{
   if(dbBusy||busy||!canLeaveDb())return;
   dbWork(async()=>{
     const fresh={format:dbFormat,version:1,settings:{},records:[],pages:[]};
     const result=await writeNewFile(fresh,"ashita-no-shiori-new.json");
     activateDb(fresh,result.name,result.handle,result.stamp);
     dbInfo(result.handle?"空のデータファイルを作成して保存しました。":"空のデータファイルのダウンロードを開始しました。");
   });
 });
 el("dbSaveAs").addEventListener("click",()=>dbWork(async()=>{
   const data=activeDb??{format:dbFormat,version:1,settings:readGoalsSafe(),records,pages};
   const result=await writeNewFile(data,dbName||"ashita-no-shiori.json");
   activateDb(data,result.name,result.handle,result.stamp);
   dbInfo(result.handle?"選んだ場所に保存しました。":"ダウンロードを開始しました。保存先はブラウザーの設定に従います。");
 }));
 el("dbSave").addEventListener("click",()=>dbWork(async()=>{
   if(!activeDb||!fileHandle)return;
   if(fingerprint(await fileHandle.getFile())!==fileStamp)throw Error("別の場所で更新されたため、上書きしませんでした。「保存場所を指定」で別ファイルに保存できます。");
   fileStamp=await writeDb(fileHandle,activeDb);
   dbDirty=false;dbInfo("ファイルに上書き保存しました。");
 }));
 window.addEventListener("beforeunload",event=>{if(dbDirty){event.preventDefault();event.returnValue="";}});
 updateDbButtons();
}
buildContents();
bindGoals();
bindDb();
render();
showCover(true);
syncCoverHeight();
const sizeWatch=new ResizeObserver(syncCoverHeight);
[reference,refLeft,refRight].forEach(node=>sizeWatch.observe(node));
compactBook.addEventListener("change",syncCoverHeight);
