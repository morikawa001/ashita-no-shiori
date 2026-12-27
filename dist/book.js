"use strict";
(()=>{
const {dbFormat,maxDbBytes,encodeBookCsv,decodeBookCsv,validateDb}=BookCsv;
// An authored serial demonstration. No model or other service generates these pages.
const sampleSeason={
  "title": "青い糸と、白紙の手紙",
  "episodes": [
    {
      "date": "2026-12-14",
      "steps": 6120,
      "chapter": "第一話",
      "roman": "I",
      "title": "雨上がりの青い糸",
      "source": "三島駅から源兵衛川の橋を渡り、古書店へ。",
      "text": [
        "雨上がり、あなたは三島駅を出て、源兵衛川の橋を渡った。濡れた欄干に青い糸が一巻き。渡った先の古書店の返却箱にも、同じ色の糸がのぞいていた。つまむと、三つの結び目が指に当たった。",
        "「昨日もそこに？」と聞くと、店主は首を振った。「結び目は、うちでは付けません」。窓の白猫が、糸の伸びていく先を見ていた。店の奥の階段だった。"
      ],
      "walk": [
        "station",
        [
          75,
          49
        ],
        [
          81,
          60
        ],
        [
          83,
          81
        ],
        [
          105,
          78
        ],
        "bridge",
        [
          194,
          82
        ],
        "bookshop"
      ]
    },
    {
      "date": "2026-12-15",
      "steps": 8100,
      "chapter": "第二話",
      "roman": "II",
      "title": "古書店の小さな鍵",
      "source": "楽寿園の脇から古書店へ。裏階段を上った。",
      "text": [
        "楽寿園の脇を抜け、昨日とは違う小道から古書店へ。裏階段を上ると、三段目で青い糸が途切れた。踏み板の隙間から真鍮の鍵が出てきた。鍵にも、昨日と同じ三つの結び目。",
        "店の鍵でも、階段の先の扉の鍵でもない。白猫は、脇の小さな郵便受けを見ていた。差し込み口から、古い配達票の端が出ていた。"
      ],
      "walk": [
        "garden",
        [
          106,
          57
        ],
        [
          105,
          78
        ],
        [
          110,
          95
        ],
        [
          151,
          98
        ],
        "bookshop"
      ]
    },
    {
      "date": "2026-12-16",
      "steps": 6940,
      "chapter": "第三話",
      "roman": "III",
      "title": "霧のなかの栞",
      "source": "霧の三嶋大社を通り、スープを手に古書店へ。",
      "text": [
        "三嶋大社の前の通りは、鳥居の上が見えないほどの霧だった。温かいスープの袋を下げて古書店へ。昨日の鍵を郵便受けに差すと、配達票と青い糸の栞が出てきた。",
        "宛名は空欄で、折り目のそばに『明かりのある方へ』とある。顔を上げると、旧東海道の霧の向こうに、閉店後のパン屋の明かりだけが浮かんでいた。"
      ],
      "walk": [
        "shrine",
        [
          319,
          70
        ],
        [
          281,
          74
        ],
        [
          238,
          79
        ],
        [
          194,
          82
        ],
        "bookshop"
      ]
    },
    {
      "date": "2026-12-17",
      "steps": 8400,
      "chapter": "第四話",
      "roman": "IV",
      "title": "橋を渡らない道",
      "source": "源兵衛川の橋が工事中。下流の小橋からパン屋へ。",
      "text": [
        "源兵衛川の橋に工事の柵が立っていた。あなたは下流の小橋に回り、昨日灯っていたパン屋に着いた。ガラス戸の青い糸には結び目が二つ。店の人は言った。「一つは橋、二つはうち、三つは古書店。昔の道しるべです」",
        "橋で見た糸がようやく腑に落ちた。それでも配達票の宛名は空白のままだ。帰り際、店の人があなたの手元を見た。「その紙、まだ折ったままじゃないですか？」"
      ],
      "walk": [
        [
          105,
          78
        ],
        [
          110,
          95
        ],
        [
          151,
          98
        ],
        "lowerBridge",
        [
          188,
          101
        ],
        [
          235,
          94
        ],
        [
          238,
          79
        ],
        [
          281,
          74
        ],
        "bakery"
      ],
      "closed": "bridge"
    },
    {
      "date": "2026-12-18",
      "steps": 860,
      "chapter": "第五話",
      "roman": "V",
      "title": "出かけなかった日の手がかり",
      "source": "雨の日。外には出ず、家でお茶をいれて休んだ。",
      "text": [
        "雨。今日は橋を渡らず、家でお茶をいれた。湯気が引くのを待ちながら配達票を広げると、折り目の内側に鉛筆の文字が残っていた。『いちばん下の棚。宛名はいりません』。",
        "宛名の空欄は、書き忘れじゃない。名前も知らない次の人へ、誰かが何かを預けたのだ。あなたは配達票を、開いたまま机の上に置いた。"
      ],
      "walk": [
        "home"
      ]
    },
    {
      "date": "2026-12-19",
      "steps": 7300,
      "chapter": "第六話",
      "roman": "VI",
      "title": "いちばん下の棚",
      "source": "源兵衛川の橋を渡って古書店へ戻った。",
      "text": [
        "柵の外れた源兵衛川の橋を渡った。橋の糸はもうなかった。配達票を開いたまま持って、古書店のいちばん下の棚をのぞく。奥の木箱には三つの結び目が彫られ、中には名前のない手紙が並んでいた。",
        "「次にここへ来る人へ、その日のことを一行だけ残すんです」と店主。『帰り道のコロッケがまだ温かかった』と書いた人もいる。箱の手前に、白紙が一枚あった。"
      ],
      "walk": [
        [
          83,
          81
        ],
        [
          105,
          78
        ],
        "bridge",
        [
          194,
          82
        ],
        "bookshop"
      ]
    },
    {
      "date": "2026-12-20",
      "steps": 4100,
      "chapter": "第七話",
      "roman": "VII",
      "title": "四つめの結び目",
      "source": "古書店から旧東海道へ。三嶋大社を経て時計屋へ。",
      "text": [
        "『出かけなかった日が、いちばんの手がかりでした』。机で書いた一行を栞にはさみ、古書店の箱に戻すと、窓辺の白猫がようやく目を閉じた。これで、あなたの手紙にも宛名はいらない。",
        "帰りは旧東海道を東へ。三嶋大社の前を過ぎると、いつも暗い時計屋に明かりがついていた。ガラス戸の取っ手に、結び目が四つ。"
      ],
      "walk": [
        "bookshop",
        [
          194,
          82
        ],
        [
          238,
          79
        ],
        [
          281,
          74
        ],
        [
          319,
          70
        ],
        "shrine",
        [
          354,
          71
        ],
        "clock"
      ]
    }
  ]
};
let records=[["2026-12-08",66.4],["2026-12-09",66.2],["2026-12-10",66.3],["2026-12-11",66.1],["2026-12-12",66],["2026-12-13",66.2],["2026-12-14",65.9],["2026-12-15",65.8],["2026-12-16",66],["2026-12-17",66.1],["2026-12-18",66.2],["2026-12-19",65.9],["2026-12-20",66]];
let pages=sampleSeason.episodes.map(({date,source,walk,closed,...page})=>page);
// This volume is one chapter, with one numbered episode per daily record.
// CSV's legacy chapter and roman fields remain independent of these labels.
const storyChapterLabel="第一章";
const episodeLabel=i=>"第"+(i+1)+"話";
const EPIGRAPH=-4, INTRO=-3, FOOTPRINT=-2, CONTENTS=-1;
let index=EPIGRAPH, mobileSide=0;
let activeDb=null;
// The initial seven authored stories are preserved; the additional AI sample is independent.
const episodeEightDraft=EpisodeEight.readDraft();
const episodeEight=EpisodeEight.make(episodeEightDraft??EpisodeEight.sample,Boolean(episodeEightDraft));
sampleSeason.episodes.push(episodeEight);
records.push([episodeEight.date,66.0]); // explicitly fictional demo measurement only
pages.push(episodeEight);
try{
 pages.push(...StorySeries.read().map(entry=>({...entry,text:entry.paragraphs,localStory:true})));
}catch(error){console.warn("追加した話を読み込めませんでした。");}
const el=id=>document.getElementById(id), ns="http://www.w3.org/2000/svg";
const label=iso=>Number(iso.slice(5,7))+"/"+Number(iso.slice(8));
const local=iso=>iso.slice(0,4)+"年"+Number(iso.slice(5,7))+"月"+Number(iso.slice(8))+"日";
function svg(tag,attrs,txt){const s=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>s.setAttribute(k,v));if(txt!==undefined)s.textContent=txt;return s;}
function draw(data,heading="朝食前の体重",{fit=Boolean(activeDb),detail=false}={}){
 const values=data.map(([,v])=>v);
 const hasData=data.length>0;
 el("chart").toggleAttribute("hidden",!hasData);
 el("weightReadings").hidden=!hasData;
 el("weightEmpty").hidden=hasData;
 if(!hasData){
  el("plot").replaceChildren();
  el("readings").replaceChildren();
  el("chartDesc").textContent="体重は未記録です。";
  return;
 }
 const kg=value=>detail?value.toLocaleString("ja-JP",{maximumSignificantDigits:15}):value.toFixed(1);
 const base=fit?Math.floor(Math.min(...values)-.25):65.4;
 const top=fit?Math.max(base+1,Math.ceil(Math.max(...values)+.25)):66.6;
 const y=v=>116-(v-base)/(top-base)*95, x=i=>48+(i+7-data.length)*(348/6), g=el("plot");
 const shape=data.map(([date,v],i)=>[x(i),y(v)]);
 g.replaceChildren();
 for(const v of [top,(top+base)/2,base]){
   g.append(svg("path",{d:"M48 "+y(v)+" H396",stroke:"#735438",opacity:".45","stroke-width":1,"stroke-dasharray":"3 4"}),svg("text",{x:4,y:y(v)+4,fill:"#65503c","font-size":14},v.toFixed(1)));
 }
 if(data.length>1)g.append(svg("polygon",{points:[...shape,[396,116],[48,116]].map(p=>p.join(",")).join(" "),fill:"#44634d",opacity:".12"}),svg("polyline",{points:shape.map(p=>p.join(",")).join(" "),fill:"none",stroke:"#385442","stroke-width":3,"stroke-linecap":"round","stroke-linejoin":"round"}));
 const list=el("readings"); list.replaceChildren();
 data.forEach(([date,v],i)=>{
   const [cx,cy]=shape[i],dot=svg("circle",{cx,cy,r:i===data.length-1?5:3.5,fill:i===data.length-1?"#8b4238":"#385442"});
   dot.append(svg("title",{},label(date)+" "+kg(v)+" kg"));g.append(dot);
   if(i%2===0||i===data.length-1)g.append(svg("text",{x:cx,y:140,"text-anchor":"middle",fill:"#65503c","font-size":14},label(date)));
   const item=document.createElement("li");item.textContent=label(date)+"： "+kg(v)+" kg";list.append(item);
 });
 el("chartDesc").textContent=heading+"。"+data.map(([date,v])=>label(date)+" "+kg(v)+" kg").join("、")+"。";
}
// Positions are in this illustration's SVG, never real-world coordinates.
const storyPlaces={
 station:{name:"三島駅",xy:[75,33]},
 garden:{name:"楽寿園",xy:[110,43]},
 bridge:{name:"源兵衛川の橋",xy:[153,79]},
 lowerBridge:{name:"下流の小橋",xy:[161,99]},
 bookshop:{name:"古書店",xy:[188,101]},
 shrine:{name:"三嶋大社",xy:[342,71]},
 bakery:{name:"パン屋",xy:[306,71]},
 home:{name:"自宅",xy:[44,102]},
 clock:{name:"時計屋",xy:[382,69]},
};
const routeNumbers=["①","②","③"];
function distanceForPage(page){
 const measured=typeof page.distanceKm==="number"&&Number.isFinite(page.distanceKm)&&page.distanceKm>=0;
 const km=measured?page.distanceKm:page.steps*.70/1000;
 return {label:(measured?"":"約 ")+km.toLocaleString("ja-JP",{minimumFractionDigits:1,maximumFractionDigits:2})+" km",
         note:measured?"記録された距離":"歩数×0.70 mの目安"};
}
function mapPin(place,number){
 const [x,y]=place.xy;
 const pin=svg("g",{"aria-hidden":"true","data-story-stop":place.name});
 pin.append(svg("title",{},place.name),svg("circle",{cx:x,cy:y,r:7.1,fill:"#8c4233",stroke:"#fff1d2","stroke-width":1.7}),
   svg("text",{x,y:y+3.6,"text-anchor":"middle",fill:"#fff7de","font-size":10,"font-family":"Georgia,serif","font-weight":"700"},String(number)));
 return pin;
}
function drawRoute(page){
 // Only the authored sample has a known route; a private page supplies no locations.
 const episode=activeDb?null:sampleSeason.episodes[index];
 if(page.localStory){
  el("routePlot").replaceChildren();
  el("routeScene").hidden=true;
  el("routeScene").textContent="";
  el("routeDistance").textContent="移動経路は未記録";
  el("routeDesc").textContent="三島風の架空地図。移動経路と距離は未記録です。";
  el("routeNote").textContent="三島風の架空地図。移動経路と距離は未記録です。";
  return;
 }
 const walk=episode?.walk??[];
 const stops=walk.filter(place=>typeof place==="string").map(key=>storyPlaces[key]);
 const coords=walk.map(place=>typeof place==="string"?storyPlaces[place].xy:place);
 const distance=distanceForPage(page), plot=el("routePlot"), caption=el("routeScene");
 plot.replaceChildren();
 if(coords.length>1){
   const points=coords.map(p=>p.join(",")).join(" ");
   plot.append(svg("polyline",{points,stroke:"#fff1d2","stroke-width":5.8,"stroke-linejoin":"round","stroke-linecap":"round",fill:"none"}),
     svg("polyline",{points,stroke:"#943f32","stroke-width":3.2,"stroke-linejoin":"round","stroke-linecap":"round","stroke-dasharray":"4 3.5",fill:"none"}));
 }
 if(episode?.closed){
   const place=storyPlaces[episode.closed], [x,y]=place.xy;
   const closed=svg("g",{"data-story-closed":place.name,"aria-hidden":"true"});
   closed.append(svg("title",{},place.name+"（物語内で通行止め）"),svg("circle",{cx:x,cy:y,r:6.4,fill:"#f2e7c8",stroke:"#6d5243","stroke-width":1.5}),
     svg("path",{d:"M"+(x-2.7)+" "+(y-2.7)+"l5.4 5.4m0-5.4l-5.4 5.4",fill:"none",stroke:"#6d5243","stroke-width":1.5,"stroke-linecap":"round"}));
   plot.append(closed);
 }
 stops.forEach((place,i)=>plot.append(mapPin(place,i+1)));
 const routeText=stops.map(({name},i)=>routeNumbers[i]+name).join(" → ")+(coords.length===1?"（外出なし）":"");
 caption.hidden=!routeText;
 caption.textContent=routeText;
 el("routeDistance").textContent=distance.label;
 const mapStatus=episode?"三島風の架空地図・経路":"三島風の架空地図（記録地点との対応なし）";
 el("routeDesc").textContent=mapStatus+"。"+(routeText?routeText+"。":"")+(episode?.closed?storyPlaces[episode.closed].name+"は物語内で通行止め。":"")+"距離 "+distance.label+"（"+distance.note+"）。位置、経路、縮尺は実際のものではありません。";
 el("routeNote").textContent=mapStatus+" ｜ "+distance.note;
}
function drawMoney(){
 if(index<0||el("moneyPanel").hidden)return;
 const page=pages[index],settings=readGoalsSafe();
 if(page.localStory)pocket.showLocal(page.date,settings);
 else pocket.show(BookCsv.episodeDate(page,index,records),activeDb,records,settings);
}
function setRecordView(selected){
 for(const button of document.querySelectorAll("#book .record-tools button[aria-controls]")){
  const active=button===selected;
  el(button.getAttribute("aria-controls")).hidden=!active;
  button.setAttribute("aria-pressed",String(active));
 }
 drawMoney();
}
function renderLocalFootprint(date){
 const text=el("localStoryFootprintStatus");
 text.hidden=true;
 text.textContent="";
 function read(section){
  try {return FootprintStore.read(date,section)}
  catch {
   text.textContent="保存した足あとの一部を読み込めませんでした。";
   text.hidden=false;
   return {};
  }
 }
 const daily=date?read("daily"):{};
 const episode=date?read("episode"):{};
 const values={...daily,...episode};
 for(const field of el("localStoryRecord").querySelectorAll("[data-footprint-field]")){
  const name=field.dataset.footprintField;
  const value=values[name];
  let label=date?"未記録":"";
  if(typeof value==="string"&&value.trim())label=value;
  field.textContent=label;
 }
 return daily;
}
function renderRecord(date,steps,weight){
 const hasSteps=Number.isSafeInteger(steps)&&steps>=0;
 const hasWeight=Number.isFinite(weight)&&weight>0;
 el("date").dateTime=date;
 el("date").textContent=local(date);
 el("steps").textContent=hasSteps?steps.toLocaleString("ja-JP"):"未記録";
 el("stepsUnit").hidden=!hasSteps;
 el("bar").style.width=hasSteps?Math.min(100,steps/100)+"%":"0%";
 el("weight").textContent=hasWeight
  ? (pages[index]?.localStory?weight.toLocaleString("ja-JP",{maximumSignificantDigits:15}):weight.toFixed(1))
  : "未記録";
 el("weightUnit").hidden=!hasWeight;
}
function updateFootprintEpisodeNumber(){
 const date=el("footprintEpisodeDate").value;
 const output=el("footprintEpisodeNumber");
 const labels=date?pages.flatMap((page,i)=>
   (activeDb||page.localStory)&&BookCsv.episodeDate(page,i,records)===date?[episodeLabel(i)]:[]):[];
 output.textContent=!date?"":labels.length?labels.join("・"):
  activeDb?"この日付の物語はありません。":"CSVを開くか、エピソードを保存すると話数を表示します。";
}
function render(){
 const atEpigraph=index===EPIGRAPH, atIntro=index===INTRO, atFootprint=index===FOOTPRINT, atContents=index===CONTENTS;
 if(atFootprint)updateFootprintEpisodeNumber();
 book.classList.toggle("at-epigraph",atEpigraph);
 epigraphLeaves.forEach(leaf=>{leaf.hidden=!atEpigraph;});
 [introLeaves,footprintLeaves,contentsLeaves,storyLeaves].forEach(pair=>pair.forEach((leaf,i)=>leaf.classList.toggle("phone-away",i!==mobileSide)));
 storyLeaves.forEach(leaf=>{leaf.hidden=index<0;});
 introLeaves.forEach(leaf=>{leaf.hidden=!atIntro;});
 footprintLeaves.forEach(leaf=>{leaf.hidden=!atFootprint;});
 contentsLeaves.forEach(leaf=>{leaf.hidden=!atContents;});
 el("toContents").hidden=index<0;
 el("toFootprint").hidden=index<CONTENTS;
 el("toIntro").hidden=atEpigraph||atIntro;
 el("prev").disabled=atEpigraph;
 el("next").disabled=index===pages.length-1;
 el("next").textContent=atIntro?"今日の足あとへ　›":atFootprint?"目次へ　›":atContents?(pages.length?episodeLabel(0)+"を読む　›":"読める話はありません"):"次の頁　›";
 el("prev").textContent=atIntro?"‹　扉":atFootprint?"‹　はじめに":atContents?"‹　今日の足あと":index===0?"‹　目次":"‹　前の頁";
 el("count").textContent=atEpigraph?"":atIntro?"はじめに":atFootprint?"今日の足あと":atContents?"目次":(index+1)+" / "+pages.length;
 if(compactBook.matches){
   const current=phoneOrdinal(index,mobileSide), total=phoneTotal();
   el("prev").disabled=current===0;
   el("next").disabled=current>=total-1;
   el("prev").textContent="‹　前の頁";
   el("next").textContent="次の頁　›";
   if(!atEpigraph)el("count").textContent += mobileSide===0?"・左頁":"・右頁";
 }
 const page=index<0?null:pages[index];
 illustrations.show(page);
 const isLocalStory=page?.localStory===true;
 const daily=renderLocalFootprint(isLocalStory?page.date:null);
 el("dataCaption").textContent=isLocalStory?"足あとの記録はこのブラウザーに保存されています。":
  activeDb?"開いたファイルの内容は、公開サイトに送信されません。":
  "架空の生活メモを原作にした連載見本。第1〜7話は書き下ろし、第8話はGemini生成見本です。";
 if(!page){pocket.reset();return;}
 el("cameraOpen").hidden=isLocalStory;
 el("localStoryRecord").hidden=!isLocalStory;
 el("dataOrigin").textContent=isLocalStory?"このブラウザーに保存した記録":
  activeDb?"データファイルの記録":"架空のサンプルデータ";
 if(isLocalStory){
  renderRecord(page.date,daily.steps,daily.weightKg);
  const continuity=el("localStoryContinuity");
  continuity.textContent=page.continuity??"";
  continuity.closest("details").hidden=!page.continuity;
 }else{
   const date=BookCsv.episodeDate(page,index,records);
   const weight=records.find(record=>record[0]===date)?.[1];
  renderRecord(date,page.steps,weight);
 }
 el("eyebrow").textContent=storyChapterLabel+"　"+episodeLabel(index);el("story").textContent=page.title;
 const prose=document.createDocumentFragment();
 for(const line of page.text){
   const p=document.createElement("p");p.textContent=line;prose.append(p);
 }
 el("prose").replaceChildren(prose);
 const sampleSource=!activeDb?sampleSeason.episodes[index]?.source:"";
 el("sampleSource").hidden=!sampleSource;
 el("sampleSourceText").textContent=sampleSource||"";
 el("storyOrigin").textContent=isLocalStory?"このブラウザーに追加した話":activeDb?"短編小説・フィクション":(page.aiDemo?page.aiDemoLabel:"連載見本・フィクション");
 el("folioL").textContent=String(2+index*2).padStart(2,"0");el("folioR").textContent=String(3+index*2).padStart(2,"0");
 if(isLocalStory){
  let history=[];
  try {history=FootprintStore.weightHistory(page.date)} catch { /* The current record reports storage errors. */ }
  el("weightLabel").textContent="体重";
  el("weightTiming").textContent="保存した体重";
  el("weightPeriod").textContent="保存した直近"+history.length+"件";
  draw(history,"保存した体重",{fit:true,detail:true});
  drawRoute(page);
  drawMoney();
  return;
 }
 const date=BookCsv.episodeDate(page,index,records);
 const data=records.filter(([day])=>day<=date).slice(-7);
 const weight=data.at(-1)?.[0]===date?data.at(-1)[1]:undefined;
 const personal=page.personalEntry===true;
 const series=personal&&Array.isArray(page.weightSeries)?page.weightSeries.filter(r=>Array.isArray(r)&&typeof r[0]==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(r[0])&&Number.isFinite(r[1])&&r[1]>0).slice(-7):[];
 const plotData=personal?(series.length?series:data.filter(([day])=>day===date)):data;
 el("weightLabel").textContent=personal?"体重":"朝の体重";
 el("weightTiming").textContent=personal?"測定時刻未記録":"朝食前の測定";
 el("weightPeriod").textContent=personal?"記録 "+plotData.length+" 件":"最近7日間";
 draw(plotData,personal?"記録した体重":"朝食前の体重");
 drawRoute(page);
 drawMoney();
}
const stage=el("stage"), cover=el("cover"), book=el("book"), nav=el("pageNav"), binding=el("bindingNav");
const storyLeaves=[...book.querySelectorAll("[data-story]")], contentsLeaves=[...book.querySelectorAll("[data-contents]")];
const introLeaves=[...book.querySelectorAll("[data-intro]")];
const epigraphLeaves=[...book.querySelectorAll("[data-epigraph]")];
const footprintLeaves=[...book.querySelectorAll("[data-footprint]")];
const currentLeaves=()=>index===EPIGRAPH?epigraphLeaves:index===INTRO?introLeaves:index===FOOTPRINT?footprintLeaves:index===CONTENTS?contentsLeaves:storyLeaves;
const pageHeading=()=>el(index===EPIGRAPH?"epigraphText":compactBook.matches&&mobileSide===1
 ? (index===INTRO?"goalTitle":index===FOOTPRINT?"footprintEpisodeTitle":index===CONTENTS?"contentsListTitle":"story")
 : (index===INTRO?"introTitle":index===FOOTPRINT?"footprintTitle":index===CONTENTS?"contentsTitle":"record"));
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
async function openBook(){
 if(!closed||busy)return;
 await restoreLastOpenedFile();
 if(!closed||busy||dbBusy)return;
 if(motion.matches){
   showCover(false);
   pageHeading().focus({preventScroll:true});
   window.scrollTo(0,0);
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
   window.scrollTo(0,0);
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
 index=EPIGRAPH; mobileSide=0;
 render();
 showCover(true);
 syncCoverHeight();
 el("openBook").focus({preventScroll:true});
 window.scrollTo(0,0);
}
// The opening quotation is a single physical leaf; all later spreads have two.
const phoneOrdinal=(spread,side)=>spread===EPIGRAPH?0:1+(spread-INTRO)*2+side;
const phoneTotal=()=>phoneOrdinal(pages.length,0);
function phoneTarget(ordinal){return ordinal===0?[EPIGRAPH,0]:[INTRO+Math.floor((ordinal-1)/2),(ordinal-1)%2];}
function stepBy(direction){
 if(compactBook.matches){
   const ordinal=phoneOrdinal(index,mobileSide)+direction;
   if(ordinal<0||ordinal>=phoneTotal())return;
   const [n,side]=phoneTarget(ordinal);
   turn(n,{side});
 }else turn(index+direction);
}
function turn(n, {side=mobileSide,quick=false,duration=1120,done=()=>{}}={}){
 const phone=compactBook.matches;
 if(n===EPIGRAPH)side=0;
 if(closed||busy||n<EPIGRAPH||n>=pages.length||(index===n&&(!phone||side===mobileSide)))return;
 const forward=phone?phoneOrdinal(n,side)>phoneOrdinal(index,mobileSide):n>index;
 const leavingFrontMatter=index<0, focus=document.activeElement;
 let built=null;
 if(!motion.matches){
   const [left,right]=currentLeaves();
   const from=phone?(index===EPIGRAPH||mobileSide===1?right:left):(forward?right:left);
   const still=forward?left:right;
   const mask=phone?null:decorativeCopy(still);
   if(mask){
     mask.classList.add("hold-leaf");
     setGeometry(mask,geometry(still,book));
   }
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
   if(!quick&&(phone||leavingFrontMatter||index<0)){
     pageHeading().focus({preventScroll:true});
     if(phone)window.scrollTo(0,0);
   }
   done();
 };
 index=n;
 mobileSide=side;
 render();
 if(focus===el("prev") && focus.disabled)el("next").focus({preventScroll:true});
 if(focus===el("next") && focus.disabled)el("prev").focus({preventScroll:true});
 if(built){
   busy=true;
   if(built.mask)book.append(built.mask);
   book.append(built.flip);
   cleanAfter(built.flip,"turn-sheet",duration,()=>{built.mask?.remove();finish();});
 } else finish();
}
function rifflePlan(from,target){
 const distance=Math.abs(target-from);
 const length=Math.min(distance,12);
 return {
   duration:length?Math.round(1120/length):0,
   stops:Array.from({length},(_,i)=>from+Math.round((target-from)*(i+1)/length)),
 };
}
function flipTo(target,{phoneSide=1}={}){
 const phone=compactBook.matches;
 if(closed||busy||target<INTRO||target>=pages.length||(!phone&&target===index))return;
 const finish=()=>{
   book.classList.remove("is-riffling");
   book.style.removeProperty("--riffle-duration");
   pageHeading().focus({preventScroll:true});
   if(phone)window.scrollTo(0,0);
 };
 const from=phone?phoneOrdinal(index,mobileSide):index, to=phone?phoneOrdinal(target,phoneSide):target;
 if(from===to){finish();return;}
 const go=(ordinal,opts)=>{
   if(phone){
     const [n,side]=phoneTarget(ordinal);
     turn(n,{...opts,side});
   }else turn(ordinal,opts);
 };
 if(motion.matches){go(to,{quick:true,done:finish});return;}
 const {duration,stops}=rifflePlan(from,to);
 let i=0;
 book.style.setProperty("--riffle-duration",duration+"ms");
 book.classList.add("is-riffling");
 const step=()=>{
   if(i===stops.length){finish();return;}
   go(stops[i++],{quick:true,duration,done:step});
 };
 step();
}
const contentsPageSize=7;
let contentsPage=0;
function buildContents(){
 el("tocSubtitle").textContent=storyChapterLabel+"　"+(activeDb?"足あとと、小さな物語":sampleSeason.title+"（全"+pages.length+"話）");
 el("tocOrigin").textContent=activeDb?"短編小説・フィクション":"書き下ろし・架空の連載見本";
 el("tocNote").textContent=pages.length?(activeDb?"読みたい話を選ぶと、その頁へ移ります。":"初めて読むときは、"+episodeLabel(0)+"から順に。"):"このファイルには、まだ日記がありません。";
 const count=Math.max(1,Math.ceil(pages.length/contentsPageSize));
 contentsPage=Math.min(contentsPage,count-1);
 const start=contentsPage*contentsPageSize;
 el("contentsPagination").hidden=count===1;
 el("contentsPage").textContent=(contentsPage+1)+" / "+count;
 el("contentsPrev").disabled=contentsPage===0;
 el("contentsNext").disabled=contentsPage===count-1;
 el("contentsList").start=start+1;
 el("contentsList").replaceChildren(...pages.slice(start,start+contentsPageSize).map((page,offset)=>{
   const i=start+offset;
   const li=document.createElement("li"), button=document.createElement("button");
   button.type="button";
   const entry=document.createElement("span"), episode=document.createElement("small"), title=document.createElement("strong");
   entry.className="toc-entry";
   const date=activeDb?BookCsv.episodeDate(page,i,records):page.localStory?page.date:null;
   episode.textContent=episodeLabel(i)+(date?"　"+local(date):"");
   title.textContent=page.title;
   entry.append(episode,title);
   const folio=document.createElement("span");
   folio.className="toc-folio";
   folio.textContent="p. "+String(3+i*2).padStart(2,"0");
   button.append(entry,folio);
   button.addEventListener("click",()=>flipTo(i));
   li.append(button);
   return li;
 }));
}
function turnContents(direction){
 contentsPage+=direction;
 buildContents();
 if(document.activeElement.disabled){
   el(direction>0?"contentsPrev":"contentsNext").focus({preventScroll:true});
 }
}
el("contentsPrev").addEventListener("click",()=>turnContents(-1));
el("contentsNext").addEventListener("click",()=>turnContents(1));
el("toIntro").addEventListener("click",()=>flipTo(INTRO,{phoneSide:0}));
el("footprintEpisodeForm").addEventListener("footprint-date-change",updateFootprintEpisodeNumber);
el("footprintEpisodeForm").addEventListener("footprint-episode-saved",()=>{
 pages=visibleBookPages();
 buildContents();
 render();
});
el("toFootprint").addEventListener("click",()=>flipTo(FOOTPRINT));
el("toContents").addEventListener("click",()=>flipTo(CONTENTS));
function bindCoverKnock(){
 const isControl=target=>target.closest("button,a,input,select,textarea");
 const near=(a,b,radius)=>Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)<=radius;
 let start=null,previous=null;
 cover.addEventListener("dblclick",event=>{
   if(event.button===0&&!isControl(event.target))openBook();
 });
 cover.addEventListener("pointerdown",event=>{
   if(event.pointerType==="mouse"||!event.isPrimary||isControl(event.target)){start=null;return;}
   start={id:event.pointerId,clientX:event.clientX,clientY:event.clientY,at:performance.now()};
 });
 cover.addEventListener("pointercancel",()=>{start=null;previous=null;});
 cover.addEventListener("pointerup",event=>{
   if(!start||start.id!==event.pointerId)return;
   const initial=start;start=null;
   const now=performance.now();
   if(!closed||busy||isControl(event.target)||now-initial.at>300||!near(event,initial,20)){previous=null;return;}
   if(previous&&now-previous.at<=420&&near(event,previous,48)){
     previous=null;
     openBook();
   }else previous={at:now,clientX:event.clientX,clientY:event.clientY};
 });
}
el("openBook").addEventListener("click",openBook);
bindCoverKnock();
el("closeBook").addEventListener("click",closeBook);
el("prev").addEventListener("click",()=>stepBy(-1));
el("next").addEventListener("click",()=>stepBy(1));
document.addEventListener("keydown",e=>{
 if(closed||document.querySelector("dialog[open]")||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.repeat||e.target.closest("input,textarea,select,[contenteditable]"))return;
 if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();stepBy(e.key==="ArrowRight"?1:-1);}
});
const isPageControl=target=>target.closest("button,a,input,select,textarea,label,summary,[contenteditable]");
function tapSide(x,target){
 if(!compactBook.matches){
   const leaf=target.closest(".leaf.left,.leaf.right");
   return leaf?(leaf.classList.contains("right")?1:-1):0;
 }
 const r=book.getBoundingClientRect();
 return x<r.left+r.width/2?-1:1;
}
function tapPageKey(){
 if(contentsListVisible())return "contents:"+contentsPage;
 return compactBook.matches?"single:"+phoneOrdinal(index,mobileSide):"spread:"+index;
}
function contentsListVisible(){return index===CONTENTS&&(!compactBook.matches||mobileSide===1);}
function stepByGesture(direction){
 const target=contentsPage+direction;
 if(contentsListVisible()&&target>=0&&target<Math.ceil(pages.length/contentsPageSize)){
   turnContents(direction);
 }else stepBy(direction);
}
let touchStart=null,lastTap=null,lastTouchTurn=-Infinity;
book.addEventListener("touchstart",event=>{
 const control=isPageControl(event.target);
 const contentsEntry=contentsListVisible()&&event.target.closest("#contentsList button");
 if(event.touches.length!==1||closed||busy||(control&&!contentsEntry)){touchStart=null;lastTap=null;return;}
 const t=event.changedTouches[0];
 touchStart={id:t.identifier,x:t.clientX,y:t.clientY,at:performance.now(),side:tapSide(t.clientX,event.target),page:tapPageKey(),control:Boolean(control)};
},{passive:true});
book.addEventListener("touchend",event=>{
 const start=touchStart;touchStart=null;
 if(!start||closed||busy)return;
 const t=Array.from(event.changedTouches).find(t=>t.identifier===start.id);
 if(!t)return;
 const dx=t.clientX-start.x,dy=t.clientY-start.y;
 if(Math.abs(dx)>68&&Math.abs(dx)>Math.abs(dy)*1.6){
   lastTap=null;
   if(event.cancelable)event.preventDefault();
   stepByGesture(dx<0?1:-1);
   return;
 }
 const now=performance.now(),side=tapSide(t.clientX,document.elementFromPoint(t.clientX,t.clientY)||event.target),page=tapPageKey();
 if(start.control||!side||now-start.at>380||Math.hypot(dx,dy)>28||side!==start.side||page!==start.page||isPageControl(event.target)){lastTap=null;return;}
 if(lastTap&&lastTap.page===page&&lastTap.side===side&&now-lastTap.at<=550&&
    Math.hypot(t.clientX-lastTap.x,t.clientY-lastTap.y)<=90){
   lastTap=null;lastTouchTurn=now;
   if(event.cancelable)event.preventDefault();
   stepByGesture(side);
 }else lastTap={x:t.clientX,y:t.clientY,at:now,side,page};
},{passive:false});
book.addEventListener("touchcancel",()=>{touchStart=null;lastTap=null;},{passive:true});
book.addEventListener("dblclick",event=>{
 if(closed||busy||event.button!==0||event.sourceCapabilities?.firesTouchEvents||performance.now()-lastTouchTurn<=650||isPageControl(event.target))return;
 const side=tapSide(event.clientX,event.target);
 if(side){lastTap=null;stepByGesture(side);}
});
let total=0,last=0,turned=false;
book.addEventListener("wheel",e=>{
 if(e.ctrlKey||Math.abs(e.deltaX)<Math.abs(e.deltaY)*1.5||!e.deltaX)return;
 const now=performance.now();
 if(now-last>230){total=0;turned=false;}
 last=now;
 if(e.cancelable)e.preventDefault();
 if(turned)return;
 total+=e.deltaX*(e.deltaMode===1?16:e.deltaMode===2?book.clientWidth:1);
 if(Math.abs(total)>90){stepByGesture(total>0?1:-1);turned=true;}
},{passive:false});
const compactBook=window.matchMedia("(max-width:740px)");
function makeSizeReference(){
 // Before the contents was added, the cover opened on episode three.
 // Give that spread its original styling and measure it independently.
 index=2;
 render();
 const sample=decorativeCopy(book);
 sample.hidden=false;
 sample.querySelectorAll("[data-contents],[data-intro],[data-footprint],[data-epigraph]").forEach(leaf=>leaf.remove());
 sample.querySelector(".route-panel").remove();
 sample.querySelector(".sample-source").remove();
 sample.querySelector(".record-tools").remove();
 sample.querySelector(".trend").hidden=false;
 sample.querySelector(".trend svg").classList.add("probe-chart");
 sample.querySelectorAll(".phone-away").forEach(leaf=>leaf.classList.remove("phone-away"));
 const well=document.createElement("div");
 well.className="book-size-well";
 well.setAttribute("aria-hidden","true");
 well.inert=true;
 well.append(sample);
 stage.append(well);
 index=EPIGRAPH; mobileSide=0;
 return sample;
}
const illustrations=createIllustrations({el,reveal(plate){
 if(compactBook.matches){mobileSide=1;render()}
 plate.focus({preventScroll:true});
 plate.scrollIntoView({block:"center",behavior:motion.matches?"instant":"smooth"});
}});
const pocket=createPocketMoney({el,locked:()=>locked(),markDirty(){dbDirty=true;updateDbButtons()}});
const reference=makeSizeReference();
// Keep the original third episode as the binding reference. Only the demo uses the longer text.
if(typeof expandedStory!=="undefined"){
 pages=pages.map((page,i)=>({...page,text:expandedStory[sampleSeason.episodes[i]?.date]??page.text}));
}
const samplePages=pages;
function visibleBookPages(){
 let notes=[];
 try{notes=FootprintStore.stories();}catch{/* The book remains readable without browser storage. */}
 if(!activeDb)return [...samplePages,...notes];
 const saved=activeDb.pages;
 const generated=samplePages.filter(page=>page.localStory);
 if(!notes.length&&!generated.length)return saved;
 return [...saved,...generated,...notes].sort((a,b)=>a.date.localeCompare(b.date));
}
pages=visibleBookPages();
const refLeft=reference.querySelector(".leaf.left"),refRight=reference.querySelector(".leaf.right");
function syncCoverHeight(){
 const outer=reference.getBoundingClientRect();
 if(!outer.height)return;
 const left=refLeft.getBoundingClientRect(),right=refRight.getBoundingClientRect();
 const height=compactBook.matches?outer.height-Math.min(left.height,right.height):outer.height;
 if(stage.style.getPropertyValue("--bound-height")===height+"px")return;
 stage.style.setProperty("--bound-height",height+"px");
 cover.style.setProperty("--cover-page-height",height+"px");
}
let fileHandle=null, fileStamp=null, dbDirty=false, dbBusy=false;
const fileTypes=[{description:"あしたの栞 CSV",accept:{"text/csv":[".csv"]}}];
const openTypes=[...fileTypes,{description:"旧形式のJSON",accept:{"application/json":[".json"]}}];
const locked=()=>busy||dbBusy;
const {bindGoals,bindBookDesign,applyBookDesign,normalizeBookDesign,readGoalsSafe,refreshingGoals}=createSettings({
 el,cover,currentDb:()=>activeDb,locked,saveDbSettings
});
const homeCoverKey="ashita-no-shiori.last-file-cover.v1";
function readHomeCover(){
 try{return JSON.parse(localStorage.getItem(homeCoverKey));}
 catch{return null;}
}
function rememberHomeCover(bookDesign){
 const {title,author,cover,spine}=normalizeBookDesign(bookDesign);
 try{localStorage.setItem(homeCoverKey,JSON.stringify({title,author,cover,spine}));}
 catch{/* The CSV is still saved when browser storage is unavailable. */}
}
const bindDrive=createDrive({el,locked,canLeaveDb,dbWork,openDb});
function updateDbButtons(){
 el("dbOpen").disabled=el("dbNew").disabled=el("dbSaveAs").disabled=dbBusy;
 el("dbSave").disabled=dbBusy||!fileHandle;
 if(dbDirty)delete el("dbSave").dataset.saveState;
 const name=activeDb?(dbName||"新しいデータファイル"):"見本を表示中";
 const saved=activeDb?.pages??[];
 const lastDate=saved.length?BookCsv.episodeDate(saved.at(-1),saved.length-1,records):"";
 const recap=activeDb?(lastDate?"｜最新 "+local(lastDate):"｜日記なし"):"";
 const prefix=activeDb&&dbAutoLoaded?"自動読み込み：":"";
 el("dbName").textContent=prefix+name+recap+(dbDirty?"（未保存）":"");
}
let dbName="", dbAutoLoaded=false;
function activateDb(data,name,handle,stamp,openingIndex=INTRO){
 if(data.pages!==(activeDb?.pages??samplePages))illustrations.clear();
 pocket.reset();
 activeDb=data;dbName=name;fileHandle=handle;fileStamp=stamp;dbDirty=false;
 dbAutoLoaded=openingIndex===EPIGRAPH;
 contentsPage=0;
 delete el("dbSave").dataset.saveState;
 data.pages.forEach((page,i)=>{page.date=BookCsv.episodeDate(page,i,data.records);});
 records=data.records;pages=visibleBookPages();index=openingIndex;mobileSide=0;
 refreshingGoals();
 applyBookDesign(data.settings.bookDesign);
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
function canLeaveDb(){return !dbDirty||window.confirm("現在のファイルに未保存の変更があります。保存せずに切り替えますか？");}
const fingerprint=file=>file.lastModified+":"+file.size;
async function recentFileHandle(mode, action){
 let db;
 try{
   db=await new Promise((resolve,reject)=>{
     const request=indexedDB.open("ashita-no-shiori-files",1);
     request.onupgradeneeded=()=>request.result.createObjectStore("files");
     request.onsuccess=()=>resolve(request.result);
     request.onerror=()=>reject(request.error);
   });
   return await new Promise((resolve,reject)=>{
     const transaction=db.transaction("files",mode);
     const request=action(transaction.objectStore("files"));
     transaction.oncomplete=()=>resolve(request.result??null);
     transaction.onabort=()=>reject(transaction.error);
   });
 }catch{
   return null;
 }finally{
   db?.close();
 }
}
const rememberOpenedFile=handle=>recentFileHandle("readwrite",store=>
 handle?store.put(handle,"last-opened"):store.delete("last-opened"));
const rememberSavedFile=handle=>recentFileHandle("readwrite",store=>store.put(handle,"last-saved"));
async function defaultFileHandle(){
 const saved=await recentFileHandle("readonly",store=>store.get("last-saved"));
 return saved??await recentFileHandle("readonly",store=>store.get("last-opened"));
}
let pendingHomeRestore=null, homeFileHandle=null, homeRestoreStarted=false;
async function preloadHomeFile(){
 const handle=homeFileHandle=await defaultFileHandle();
 if(!handle||homeRestoreStarted)return;
 const permission=await handle.queryPermission({mode:"read"}).catch(()=>"prompt");
 if(permission!=="granted"||homeRestoreStarted)return;
 homeRestoreStarted=true;
 await restoreHomeFile(handle);
}
async function restoreLastOpenedFile(){
 if(!pendingHomeRestore||homeRestoreStarted)return pendingHomeRestore;
 homeRestoreStarted=true;
 // When possible, request permission directly within the cover click.
 if(!homeFileHandle)await pendingHomeRestore;
 if(homeFileHandle)await restoreHomeFile(homeFileHandle,{requestAccess:true});
}
async function restoreHomeFile(handle,{requestAccess=false}={}){
 await dbWork(async()=>{
   try{
     if(requestAccess)await reopenFile(handle,{fromCover:true});
     else await openDb(await handle.getFile(),handle,{fromCover:true});
   }catch{
     index=INTRO;mobileSide=0;
     render();
     dbInfo("前回のファイルを開けませんでした。「ファイルを開く」から選び直してください。");
   }
 });
}
async function reopenFile(handle,{beforeOpen,fromCover=false}={}){
 if(await handle.requestPermission({mode:"read"})!=="granted"){
   throw Error("前回のファイルへのアクセスが許可されませんでした。");
 }
 const file=await handle.getFile();
 beforeOpen?.();
 await openDb(file,handle,{fromCover});
}
async function openDb(file,handle=null,{fromCover=false}={}){
 if(!file||file.size>maxDbBytes)throw Error("10 MB以下のデータファイルを選んでください。");
 const text=(await file.text()).replace(/^\uFEFF/,"");
 const legacy=text.trimStart().startsWith("{");
 let parsed;
 if(legacy){
   try{parsed=JSON.parse(text);}catch{throw Error("旧形式のJSONを読み込めませんでした。");}
 }else parsed=decodeBookCsv(text);
 activateDb(validateDb(parsed),file.name||handle?.name,legacy?null:handle,fingerprint(file),fromCover?EPIGRAPH:INTRO);
 if(fromCover)rememberHomeCover(activeDb.settings.bookDesign);
 const lastSaved=activeDb.pages.at(-1);
 dbInfo(legacy?"旧形式のJSONを読み込みました。「保存場所を指定」でCSVに保存できます。":fromCover?"":lastSaved?"CSVを読み込みました。いちばん新しい記録を表示します。":"CSVを読み込みました。このファイルにはまだ日記がありません。");
 if(!fromCover&&lastSaved){
   index=pages.indexOf(lastSaved);
   mobileSide=0;
   render();
   pageHeading().focus({preventScroll:true});
   window.scrollTo(0,0);
 }else if(!fromCover)el("dbName").focus({preventScroll:true});
 await rememberOpenedFile(handle);
}
function downloadDb(data,name){
 const blob=new Blob([encodeBookCsv(data)],{type:"text/csv;charset=utf-8"});
 const url=URL.createObjectURL(blob), link=document.createElement("a");
 link.href=url;link.download=name;document.body.append(link);link.click();link.remove();
 setTimeout(()=>URL.revokeObjectURL(url),30000);
}
async function writeDb(handle,data){
 const writable=await handle.createWritable();
 try{await writable.write(encodeBookCsv(data));await writable.close();}
 catch(error){try{await writable.abort();}catch{}throw error;}
 const stamp=fingerprint(await handle.getFile());
 await rememberSavedFile(handle);
 rememberHomeCover(data.settings.bookDesign);
 return stamp;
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
const csvName=()=>dbName?dbName.replace(/\.(csv|json)$/i,"")+".csv":"ashita-no-shiori.csv";
async function overwriteDb(){
 const button=el("dbSave");
 button.dataset.saveState="pending";
 try{
   if(fileHandle.requestPermission&&await fileHandle.requestPermission({mode:"readwrite"})!=="granted"){
     throw Error("ファイルへの書き込みが許可されませんでした。「保存場所を指定」で別ファイルに保存できます。");
   }
   if(fingerprint(await fileHandle.getFile())!==fileStamp)throw Error("別の場所で更新されたため、上書きしませんでした。「保存場所を指定」で別ファイルに保存できます。");
   fileStamp=await writeDb(fileHandle,activeDb);
   dbDirty=false;
   button.dataset.saveState="accepted";
   dbInfo("ファイルに上書き保存しました。");
 }finally{
   if(button.dataset.saveState==="pending")delete button.dataset.saveState;
 }
}
async function saveDbSettings(settings,status){
 await dbWork(async()=>{
   activeDb.settings=settings;
   dbDirty=true;
   updateDbButtons();
   status.textContent="CSVに保存しています…";
   try{
     if(fileHandle)await overwriteDb();
     else{
       const result=await writeNewFile(activeDb,csvName());
       if(!result.handle){
         status.textContent="設定を含むCSVのダウンロードを開始しました。";
         return;
       }
       dbName=result.name;fileHandle=result.handle;fileStamp=result.stamp;dbDirty=false;
       dbInfo("選んだ場所に保存しました。");
     }
     status.textContent="設定をCSVに保存しました。";
   }catch(error){
     status.textContent=error?.name==="AbortError"?"保存をキャンセルしました。設定はCSVに保存されていません。":
      error?.message||"設定をCSVに保存できませんでした。";
   }
 });
}

// Direct cloud import is opt-in. Only configuration is persisted, never access tokens.
function bindDb(){
 const opener=el("openLocation"), openStatus=el("openLocationStatus");
 const recentSection=el("openRecentSection"), recentButton=el("openRecentFile");
 let recentHandle=null, openSession=0;
 const prepare=bindDrive(opener);
 const device=()=>{if(dbBusy||busy)return;opener.close();el("dbInput").click();};
 const drop=el("openDrop");
 drop.addEventListener("click",device);
 drop.addEventListener("dragover",event=>{event.preventDefault();if(event.dataTransfer)event.dataTransfer.dropEffect="copy";});
 drop.addEventListener("drop",event=>{
   event.preventDefault();
   const files=event.dataTransfer?.files;
   if(dbBusy||busy||!files?.length)return;
   if(files.length!==1){openStatus.textContent="CSVを1つだけ選んでください。";return;}
   opener.close();
   dbWork(()=>openDb(files[0]));
 });
 el("dbOpen").addEventListener("click",async()=>{
   if(dbBusy||busy||!canLeaveDb())return;
   const session=++openSession;
   const native=typeof window.showOpenFilePicker==="function";
   el("openSyncedSection").hidden=!native;
   recentSection.hidden=true;
   recentHandle=null;
   openStatus.textContent="";
   opener.showModal();
   const initialFocus=document.activeElement;
   prepare();
   const handle=await defaultFileHandle();
   if(!handle||!opener.open||session!==openSession)return;
   recentHandle=handle;
   recentButton.textContent=handle.name;
   recentSection.hidden=false;
   if(document.activeElement===initialFocus)recentButton.focus();
 });
 recentButton.addEventListener("click",()=>{
   if(dbBusy||busy||!recentHandle)return;
   const handle=recentHandle;
   dbWork(async()=>{
     try{
       await reopenFile(handle,{beforeOpen:()=>opener.close()});
     }catch(error){
       if(!opener.open)opener.showModal();
       openStatus.textContent=error?.name==="NotFoundError"
         ?"前回のファイルが見つかりません。保存先から選び直してください。"
         :"前回のファイルを開けませんでした。保存先から選び直してください。";
     }
   });
 });
 el("openSyncedFile").addEventListener("click",()=>{
   if(dbBusy||busy)return;
   opener.close();
   dbWork(async()=>{
     let handles;
     try{handles=await window.showOpenFilePicker({id:"ashita-no-shiori-open",multiple:false,types:openTypes});}
     catch(error){
       if(error?.name!=="SecurityError"&&error?.name!=="NotSupportedError")throw error;
       el("openSyncedSection").hidden=true;
       openStatus.textContent="このブラウザーでは「端末のファイルから選ぶ」をお使いください。";
       opener.showModal();
       return;
     }
     if(handles[0])await openDb(await handles[0].getFile(),handles[0]);
   });
 });
 el("openDeviceFile").addEventListener("click",device);
 el("dbInput").addEventListener("change",event=>{
   const file=event.target.files[0];event.target.value="";
   if(file)dbWork(()=>openDb(file));
 });
 el("dbNew").addEventListener("click",()=>{
   if(dbBusy||busy||!canLeaveDb())return;
   dbWork(async()=>{
     const fresh={format:dbFormat,version:1,settings:{},records:[],pages:[]};
     const result=await writeNewFile(fresh,"ashita-no-shiori-new.csv");
     activateDb(fresh,result.name,result.handle,result.stamp);
     dbInfo(result.handle?"空のデータファイルを作成して保存しました。":"空のデータファイルのダウンロードを開始しました。");
   });
 });
 const modal=el("saveLocation");
 const draft=()=>{
  if(activeDb)return activeDb;
  const settings={...readGoalsSafe()};
  delete settings.pocketYen;
  return {format:dbFormat,version:1,settings,records,pages:pages.filter(page=>!page.localStory)};
 };
 el("dbSaveAs").addEventListener("click",()=>{
   if(dbBusy||busy)return;
   const native=typeof window.showSaveFilePicker==="function";
   el("chooseSaveLocation").disabled=!native;
   el("pickerUnavailable").hidden=native;
   el("saveLocationStatus").textContent="";
   modal.showModal();
 });
 el("chooseSaveLocation").addEventListener("click",()=>{
   modal.close();
   dbWork(async()=>{
     const data=draft();
     const result=await writeNewFile(data,csvName());
     activateDb(data,result.name,result.handle,result.stamp);
     dbInfo(result.handle?"選んだ場所に保存しました。同期フォルダの場合は、クラウド側の同期完了を確認してください。":"ダウンロードを開始しました。ブラウザーの保存先をご確認ください。");
   });
 });
 el("downloadBookCopy").addEventListener("click",()=>{
   downloadDb(draft(),csvName());
   el("saveLocationStatus").textContent="CSVのコピーのダウンロードを開始しました。開いているファイルは変更していません。";
 });
 el("dbSave").addEventListener("click",()=>dbWork(async()=>{
   if(!activeDb||!fileHandle)return;
   await overwriteDb();
 }));
 window.addEventListener("beforeunload",event=>{if(dbDirty){event.preventDefault();event.returnValue="";}});
 updateDbButtons();
}
buildContents();
bindGoals();
bindDb();
bindBookDesign();
window.BookshopEditions?.bindEditor(()=>{
 if(busy||dbBusy)return null;
 const design=normalizeBookDesign(readGoalsSafe().bookDesign);
 const editions=pages.filter(page=>!page.localStory);
 return {title:design.title,author:design.author,cover:design.cover,spine:design.spine,count:editions.length,demo:!activeDb,
  readEpisode:i=>Number.isInteger(i)&&i>=0&&i<editions.length?editions[i].text.slice(0,2):[]};
});
const openingPage=new URLSearchParams(location.search);
const openingHome=!openingPage.has("page")&&!openingPage.has("episode");
applyBookDesign((openingHome?readHomeCover():null)??readGoalsSafe().bookDesign);
for(const button of book.querySelectorAll(".record-tools button"))button.addEventListener("click",()=>setRecordView(button));
render();
showCover(true);
if(openingPage.get("episode")==="8"){
 index=7;mobileSide=1;render();showCover(false);
}else if(/^(?:9|[1-9]\d+)$/.test(openingPage.get("episode")??"")&&pages[Number(openingPage.get("episode"))-1]?.localStory){
 index=Number(openingPage.get("episode"))-1;mobileSide=1;render();showCover(false);
}else if(openingPage.get("page")==="footprint"){
 index=FOOTPRINT;mobileSide=1;render();showCover(false);
 pageHeading().focus({preventScroll:true});
}else if(openingHome){
 pendingHomeRestore=preloadHomeFile();
}
syncCoverHeight();
const sizeWatch=new ResizeObserver(syncCoverHeight);
[reference,refLeft,refRight].forEach(node=>sizeWatch.observe(node));
compactBook.addEventListener("change",()=>{render();syncCoverHeight();});

})();
