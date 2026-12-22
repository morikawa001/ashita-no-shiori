"use strict";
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
const EPIGRAPH=-3, INTRO=-2, CONTENTS=-1;
let index=EPIGRAPH, mobileSide=0;
let activeDb=null;
const el=id=>document.getElementById(id), ns="http://www.w3.org/2000/svg";
const label=iso=>Number(iso.slice(5,7))+"/"+Number(iso.slice(8));
const local=iso=>iso.slice(0,4)+"年"+Number(iso.slice(5,7))+"月"+Number(iso.slice(8))+"日";
function svg(tag,attrs,txt){const s=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>s.setAttribute(k,v));if(txt!==undefined)s.textContent=txt;return s;}
function draw(data,heading="朝食前の体重"){
 const values=data.map(([,v])=>v);
 const base=activeDb?Math.floor(Math.min(...values)-.25):65.4;
 const top=activeDb?Math.max(base+1,Math.ceil(Math.max(...values)+.25)):66.6;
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
   dot.append(svg("title",{},label(date)+" "+v.toFixed(1)+" kg"));g.append(dot);
   if(i%2===0||i===data.length-1)g.append(svg("text",{x:cx,y:140,"text-anchor":"middle",fill:"#65503c","font-size":14},label(date)));
   const item=document.createElement("li");item.textContent=label(date)+"： "+v.toFixed(1)+" kg";list.append(item);
 });
 el("chartDesc").textContent=heading+"。"+data.map(([date,v])=>label(date)+" "+v.toFixed(1)+" kg").join("、")+"。";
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
function setRecordView(mapVisible){
 el("mapPanel").hidden=!mapVisible;
 el("weightPanel").hidden=mapVisible;
 el("showMap").setAttribute("aria-pressed",String(mapVisible));
 el("showWeight").setAttribute("aria-pressed",String(!mapVisible));
}
function render(){
 const atEpigraph=index===EPIGRAPH, atIntro=index===INTRO, atContents=index===CONTENTS;
 book.classList.toggle("at-epigraph",atEpigraph);
 epigraphLeaves.forEach(leaf=>{leaf.hidden=!atEpigraph;});
 [introLeaves,contentsLeaves,storyLeaves].forEach(pair=>pair.forEach((leaf,i)=>leaf.classList.toggle("phone-away",i!==mobileSide)));
 storyLeaves.forEach(leaf=>{leaf.hidden=index<0;});
 introLeaves.forEach(leaf=>{leaf.hidden=!atIntro;});
 contentsLeaves.forEach(leaf=>{leaf.hidden=!atContents;});
 el("toContents").hidden=index<0;
 el("toIntro").hidden=atEpigraph||atIntro;
 el("prev").disabled=atEpigraph;
 el("next").disabled=index===pages.length-1;
 el("next").textContent=atIntro?"目次へ　›":atContents?(pages.length?episodeLabel(0)+"を読む　›":"読める話はありません"):"次の頁　›";
 el("prev").textContent=atIntro?"‹　扉":atContents?"‹　はじめに":index===0?"‹　目次":"‹　前の頁";
 el("count").textContent=atEpigraph?"":atIntro?"はじめに":atContents?"目次":(index+1)+" / "+pages.length;
 if(compactBook.matches){
   const current=phoneOrdinal(index,mobileSide), total=phoneTotal();
   el("prev").disabled=current===0;
   el("next").disabled=current>=total-1;
   el("prev").textContent="‹　前の頁";
   el("next").textContent="次の頁　›";
   if(!atEpigraph)el("count").textContent += mobileSide===0?"・左頁":"・右頁";
 }
 if(index<0)return;
 const page=pages[index], data=records.slice(index,index+7), [date,weight]=data[6];
 el("date").dateTime=date;el("date").textContent=local(date);
 el("steps").textContent=page.steps.toLocaleString("ja-JP");el("bar").style.width=(100*page.steps/10000)+"%";
 el("weight").textContent=weight.toFixed(1);el("eyebrow").textContent=storyChapterLabel+"　"+episodeLabel(index);el("story").textContent=page.title;
 el("prose").replaceChildren(...page.text.map(t=>{const p=document.createElement("p");p.textContent=t;return p;}));
 const sampleSource=!activeDb?sampleSeason.episodes[index]?.source:"";
 el("sampleSource").hidden=!sampleSource;
 el("sampleSourceText").textContent=sampleSource||"";
 el("storyOrigin").textContent=activeDb?"短編小説・フィクション":"連載見本・フィクション";
 el("folioL").textContent=String(2+index*2).padStart(2,"0");el("folioR").textContent=String(3+index*2).padStart(2,"0");
 const personal=page.personalEntry===true;
 const series=personal&&Array.isArray(page.weightSeries)?page.weightSeries.filter(r=>Array.isArray(r)&&typeof r[0]==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(r[0])&&Number.isFinite(r[1])&&r[1]>0).slice(-7):[];
 const plotData=personal?(series.length?series:[[date,weight]]):data;
 el("weightLabel").textContent=personal?"体重":"朝の体重";
 el("weightTiming").textContent=personal?"測定時刻未記録":"朝食前の測定";
 el("weightPeriod").textContent=personal?"記録 "+plotData.length+" 件":"最近7日間";
 draw(plotData,personal?"記録した体重":"朝食前の体重");
 drawRoute(page);
}
const stage=el("stage"), cover=el("cover"), book=el("book"), nav=el("pageNav"), binding=el("bindingNav");
const storyLeaves=[...book.querySelectorAll("[data-story]")], contentsLeaves=[...book.querySelectorAll("[data-contents]")];
const introLeaves=[...book.querySelectorAll("[data-intro]")];
const epigraphLeaves=[...book.querySelectorAll("[data-epigraph]")];
const currentLeaves=()=>index===EPIGRAPH?epigraphLeaves:index===INTRO?introLeaves:index===CONTENTS?contentsLeaves:storyLeaves;
const pageHeading=()=>el(index===EPIGRAPH?"epigraphText":compactBook.matches&&mobileSide===1
 ? (index===INTRO?"goalTitle":index===CONTENTS?"contentsListTitle":"story")
 : (index===INTRO?"introTitle":index===CONTENTS?"contentsTitle":"record"));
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
function buildContents(){
 el("tocSubtitle").textContent=storyChapterLabel+"　"+(activeDb?"足あとと、小さな物語":sampleSeason.title+"（全"+sampleSeason.episodes.length+"話）");
 el("tocOrigin").textContent=activeDb?"短編小説・フィクション":"書き下ろし・架空の連載見本";
 el("tocNote").textContent=pages.length?(activeDb?"読みたい話を選ぶと、その頁へ移ります。":"初めて読むときは、"+episodeLabel(0)+"から順に。"):"このファイルには、まだ日記がありません。";
 el("contentsList").replaceChildren(...pages.map((page,i)=>{
   const li=document.createElement("li"), button=document.createElement("button");
   button.type="button";
   const entry=document.createElement("span"), episode=document.createElement("small"), title=document.createElement("strong");
   entry.className="toc-entry";
   episode.textContent=episodeLabel(i);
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
el("toIntro").addEventListener("click",()=>flipTo(INTRO,{phoneSide:0}));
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
 if(closed||(el("saveLocation").open||el("openLocation").open||el("bookDesignDialog").open)||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.repeat||e.target.closest("input,textarea,select,[contenteditable]"))return;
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
function tapPageKey(){return compactBook.matches?"single:"+phoneOrdinal(index,mobileSide):"spread:"+index;}
let touchStart=null,lastTap=null,lastTouchTurn=-Infinity;
book.addEventListener("touchstart",event=>{
 if(event.touches.length!==1||closed||busy||isPageControl(event.target)){touchStart=null;lastTap=null;return;}
 const t=event.changedTouches[0];
 touchStart={id:t.identifier,x:t.clientX,y:t.clientY,at:performance.now(),side:tapSide(t.clientX,event.target),page:tapPageKey()};
},{passive:true});
book.addEventListener("touchend",event=>{
 const start=touchStart;touchStart=null;
 if(!start||closed||busy)return;
 const t=Array.from(event.changedTouches).find(t=>t.identifier===start.id);
 if(!t)return;
 const dx=t.clientX-start.x,dy=t.clientY-start.y;
 if(Math.abs(dx)>68&&Math.abs(dx)>Math.abs(dy)*1.6){
   lastTap=null;stepBy(dx<0?1:-1);return;
 }
 const now=performance.now(),side=tapSide(t.clientX,document.elementFromPoint(t.clientX,t.clientY)||event.target),page=tapPageKey();
 if(!side||now-start.at>380||Math.hypot(dx,dy)>28||side!==start.side||page!==start.page||isPageControl(event.target)){lastTap=null;return;}
 if(lastTap&&lastTap.page===page&&lastTap.side===side&&now-lastTap.at<=550&&
    Math.hypot(t.clientX-lastTap.x,t.clientY-lastTap.y)<=90){
   lastTap=null;lastTouchTurn=now;
   if(event.cancelable)event.preventDefault();
   stepBy(side);
 }else lastTap={x:t.clientX,y:t.clientY,at:now,side,page};
},{passive:false});
book.addEventListener("touchcancel",()=>{touchStart=null;lastTap=null;},{passive:true});
book.addEventListener("dblclick",event=>{
 if(closed||busy||event.button!==0||event.sourceCapabilities?.firesTouchEvents||performance.now()-lastTouchTurn<=650||isPageControl(event.target))return;
 const side=tapSide(event.clientX,event.target);
 if(side){lastTap=null;stepBy(side);}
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
 if(Math.abs(total)>90){stepBy(total>0?1:-1);turned=true;}
},{passive:false});
const compactBook=window.matchMedia("(max-width:740px)");
function makeSizeReference(){
 // Before the contents was added, the cover opened on episode three.
 // Give that spread its original styling and measure it independently.
 index=2;
 render();
 const sample=decorativeCopy(book);
 sample.querySelectorAll("[data-contents],[data-intro],[data-epigraph]").forEach(leaf=>leaf.remove());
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
const reference=makeSizeReference();
const refLeft=reference.querySelector(".leaf.left"),refRight=reference.querySelector(".leaf.right");
function syncCoverHeight(){
 const outer=reference.getBoundingClientRect();
 if(!outer.height)return;
 const left=refLeft.getBoundingClientRect(),right=refRight.getBoundingClientRect();
 const height=compactBook.matches?outer.height-Math.min(left.height,right.height):outer.height;
 stage.style.setProperty("--bound-height",height+"px");
 cover.style.setProperty("--cover-page-height",height+"px");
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
     const settings={...readGoalsSafe(),weight:weight.value,steps:steps.value,budgets};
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
   if(busy||dbBusy)return;
   populate(normalizeBookDesign(readGoalsSafe().bookDesign));
   el("bookDesignScope").textContent=activeDb?"CSVに残すには、反映したあとデータファイルの「保存場所を指定」または「上書き保存」をお使いください。Driveへの自動保存はしません。":"このブラウザー内に保存します。CSVに含めるには、あとで「保存場所を指定」をお使いください。";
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
     if(activeDb){
       activeDb.settings=settings;
       dbDirty=true;
       status.textContent="設定を反映しました。CSVに残すにはデータファイルを保存してください。";
       updateDbButtons();
     }else{
       localStorage.setItem(settingsKey,JSON.stringify(settings));
       status.textContent="このブラウザーに設定を保存しました。";
     }
     applyBookDesign(d);
     populate(d);
   }catch{
     status.textContent="設定を保存できませんでした。";
   }
 });
}
const dbFormat="ashita-no-shiori";
const fileTypes=[{description:"あしたの栞 CSV",accept:{"text/csv":[".csv"]}}];
const openTypes=[...fileTypes,{description:"旧形式のJSON",accept:{"application/json":[".json"]}}];
const csvHeader=["row_type","version","date","weight_kg","steps","chapter","chapter_roman","title","chapter_no","paragraph_no","diary_text","goal_weight_kg","daily_goal_steps","monthly_budget_yen","extra_json"];
const spreadsheetText=/^['\t\r\n]|^\s*[=+\-@]/;
function cellCsv(value){
 const raw=String(value??"");
 const safe=spreadsheetText.test(raw)?"'"+raw:raw;
 return '"'+safe.replace(/"/g,'""')+'"';
}
function csvExtras(obj, omitted){
 const data=Object.fromEntries(Object.entries(obj).filter(([key])=>!omitted.includes(key)));
 return Object.keys(data).length?JSON.stringify(data):"";
}
function encodeBookCsv(data){
 const rows=[csvHeader.join(",")], add=row=>rows.push(csvHeader.map(key=>cellCsv(row[key])).join(","));
 add({row_type:"ashita-no-shiori",version:data.version,extra_json:csvExtras(data,["format","version","settings","records","pages"])});
 const goals=data.settings??{};
 add({row_type:"goals",goal_weight_kg:goals.weight,daily_goal_steps:goals.steps,extra_json:csvExtras(goals,["weight","steps","budgets"])});
 Object.entries(goals.budgets??{}).sort(([a],[b])=>a.localeCompare(b)).forEach(([date,amount])=>add({row_type:"budget",date,monthly_budget_yen:amount}));
 data.records.forEach(([date,kg])=>add({row_type:"weight",date,weight_kg:kg}));
 data.pages.forEach((p,i)=>{
   const chapter_no=i+1, date=data.records[i+6]?.[0];
   add({row_type:"chapter",date,chapter_no,steps:p.steps,chapter:p.chapter,chapter_roman:p.roman,title:p.title,extra_json:csvExtras(p,["steps","chapter","roman","title","text"])});
   p.text.forEach((line,k)=>add({row_type:"paragraph",date,chapter_no,paragraph_no:k+1,diary_text:line}));
 });
 return "\uFEFF"+rows.join("\r\n")+"\r\n";
}
function readCsvRows(text){
 const rows=[];let row=[],value="",inside=false,ended=false;
 const cell=()=>{row.push(value);value="";ended=false;};
 const line=()=>{cell();if(row.some(Boolean))rows.push(row);row=[];};
 for(let i=0;i<text.length;i++){
   const c=text[i];
   if(inside){
     if(c==='"'&&text[i+1]==='"'){value+='"';i++;}
     else if(c==='"'){inside=false;ended=true;}
     else value+=c;
   }else if(c===",")cell();
   else if(c==="\n"||c==="\r"){line();if(c==="\r"&&text[i+1]==="\n")i++;}
   else if(c==='"'&&!value&&!ended)inside=true;
   else if(c==='"'||ended)throw Error("CSVの引用符の形式を確認してください。");
   else value+=c;
 }
 if(inside)throw Error("CSVの引用符が閉じられていません。");
 if(row.length||value||ended)line();
 return rows;
}
function decodeBookCsv(text){
 const rows=readCsvRows(text.replace(/^\uFEFF/,""));
 const header=rows.shift();
 if(!header||header.join(",")!==csvHeader.join(","))throw Error("あしたの栞で保存したCSVを選んでください。");
 const records=[],chapters=new Map(),paragraphs=new Map(),budgets=Object.create(null);
 let meta=null, goals=null;
 const unquote=text=>text[0]==="'"&&spreadsheetText.test(text.slice(1))?text.slice(1):text;
 const positiveIndex=s=>{const n=Number(s);if(!Number.isSafeInteger(n)||n<1)throw Error("話または段落の番号が正しくありません。");return n;};
 const extra=s=>{if(!s)return {};const value=JSON.parse(s);if(!value||typeof value!=="object"||Array.isArray(value))throw Error("CSVの追加項目の形式が正しくありません。");return value;};
 for(const values of rows){
   if(values.length!==csvHeader.length)throw Error("CSVの列数を確認してください。");
   const r=Object.fromEntries(csvHeader.map((key,i)=>[key,unquote(values[i])]));
   if(r.row_type==="ashita-no-shiori"&&!meta&&r.version==="1")meta=extra(r.extra_json);
   else if(r.row_type==="goals"&&!goals)goals={...extra(r.extra_json),weight:r.goal_weight_kg,steps:r.daily_goal_steps};
   else if(r.row_type==="budget"&&monthKey.test(r.date)&&!(r.date in budgets))budgets[r.date]=r.monthly_budget_yen;
   else if(r.row_type==="weight")records.push([r.date,Number(r.weight_kg)]);
   else if(r.row_type==="chapter"){
     const i=positiveIndex(r.chapter_no);
     if(chapters.has(i))throw Error("CSVに同じ話の番号が複数あります。");
     chapters.set(i,{...extra(r.extra_json),steps:r.steps===""?NaN:Number(r.steps),chapter:r.chapter,roman:r.chapter_roman,title:r.title,text:[]});
   }else if(r.row_type==="paragraph"){
     const i=positiveIndex(r.chapter_no), k=positiveIndex(r.paragraph_no);
     if(!paragraphs.has(i))paragraphs.set(i,new Map());
     const list=paragraphs.get(i);
     if(list.has(k))throw Error("CSVに同じ段落の番号が複数あります。");
     list.set(k,r.diary_text);
   }else throw Error("CSVの行種別またはバージョンが正しくありません。");
 }
 if(!meta||!goals)throw Error("CSVに必要な設定行がありません。");
 const ordered=(map,label)=>Array.from({length:map.size},(_,i)=>{if(!map.has(i+1))throw Error(label+"の番号が連続していません。");return map.get(i+1);});
 for(const [i,list] of paragraphs){
   if(!chapters.has(i))throw Error("段落に対応する話が見つかりません。");
   chapters.get(i).text=ordered(list,"段落");
 }
 return {...meta,format:dbFormat,version:1,settings:{...goals,budgets:{...budgets}},records,pages:ordered(chapters,"話")};
}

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
 const lastDate=pages.length?records[pages.length+5]?.[0]:"";
 const recap=activeDb?(lastDate?"｜最新 "+local(lastDate):"｜日記なし"):"";
 el("dbName").textContent=name+recap+(dbDirty?"（未保存）":"");
}
let dbName="";
function activateDb(data,name,handle,stamp){
 activeDb=data;dbName=name;fileHandle=handle;fileStamp=stamp;dbDirty=false;
 records=data.records;pages=data.pages;index=INTRO;mobileSide=0;
 el("dataOrigin").textContent="データファイルの記録";
 el("dataCaption").textContent="開いたファイルの内容は、公開サイトに送信されません。";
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
function canLeaveDb(){return !dbDirty||window.confirm("現在のファイルに未保存の設定があります。保存せずに切り替えますか？");}
const fingerprint=file=>file.lastModified+":"+file.size;
async function openDb(file,handle=null){
 if(!file||file.size>maxDbBytes)throw Error("10 MB以下のデータファイルを選んでください。");
 const text=(await file.text()).replace(/^\uFEFF/,"");
 const legacy=text.trimStart().startsWith("{");
 let parsed;
 if(legacy){
   try{parsed=JSON.parse(text);}catch{throw Error("旧形式のJSONを読み込めませんでした。");}
 }else parsed=decodeBookCsv(text);
 activateDb(validateDb(parsed),file.name,legacy?null:handle,fingerprint(file));
 dbInfo(legacy?"旧形式のJSONを読み込みました。「保存場所を指定」でCSVに保存できます。":pages.length?"CSVを読み込みました。いちばん新しい記録を表示します。":"CSVを読み込みました。このファイルにはまだ日記がありません。");
 if(pages.length){
   index=pages.length-1;
   mobileSide=0;
   render();
   pageHeading().focus({preventScroll:true});
   window.scrollTo(0,0);
 }else el("dbName").focus({preventScroll:true});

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

// Direct cloud import is opt-in. Only configuration is persisted, never access tokens.
const driveConfigKey="ashita-no-shiori:drive-config";
const maxDbBytes=10*1024*1024;
function isDriveConfig(c){
 return !!c&&/^[\w-]+\.apps\.googleusercontent\.com$/.test(c.client)&&/^[\w-]{25,}$/.test(c.key)&&/^\d+$/.test(c.app);
}
function readDriveConfig(){
 try{const c=JSON.parse(localStorage.getItem(driveConfigKey));return isDriveConfig(c)?c:null;}catch{return null;}
}
let driveSdk,driveIdentity;
function prepareDriveIdentity(){
 if(!driveIdentity)driveIdentity=(window.google?.accounts?.oauth2?Promise.resolve():googleScript("https://accounts.google.com/gsi/client")).catch(error=>{driveIdentity=null;throw error;});
 return driveIdentity;
}
function googleScript(url){
 return new Promise((resolve,reject)=>{
   const script=document.createElement("script");
   const fail=()=>{script.remove();reject(Error("Google Driveの接続に失敗しました。時間をおいて再度お試しください。"));};
   const timer=setTimeout(fail,12000);
   script.src=url;script.async=true;
   script.onload=()=>{clearTimeout(timer);resolve();};
   script.onerror=()=>{clearTimeout(timer);fail();};
   document.head.append(script);
 });
}
function prepareDrive(){
 if(!driveSdk)driveSdk=Promise.all([
   prepareDriveIdentity(),
   window.gapi?Promise.resolve():googleScript("https://apis.google.com/js/api.js")
 ]).then(()=>new Promise((resolve,reject)=>{
   const fail=()=>reject(Error("Google Driveのファイル選択画面を準備できませんでした。"));
   window.gapi.load("picker",{callback:resolve,onerror:fail,ontimeout:fail,timeout:10000});
 })).catch(error=>{driveSdk=null;throw error;});
 return driveSdk;
}
function pickDriveFile(config,token){
 return new Promise((resolve,reject)=>{
   const picker=window.google.picker;
   const view=new picker.DocsView(picker.ViewId.DOCS).setIncludeFolders(true)
     .setSelectFolderEnabled(false).setMimeTypes("text/csv,application/csv,application/vnd.ms-excel,text/plain,application/octet-stream");
   const ui=new picker.PickerBuilder().addView(view).setOAuthToken(token)
     .setDeveloperKey(config.key).setAppId(config.app).setOrigin(window.location.origin)
     .setCallback(event=>{
       const action=event[picker.Response.ACTION];
       if(action===picker.Action.CANCEL){ui.dispose();resolve(null);}
       if(action===picker.Action.PICKED){ui.dispose();resolve(event[picker.Response.DOCUMENTS]?.[0]??null);}
       if(action==="error"){ui.dispose();reject(Error("Google Driveの設定を確認してください。"));}
     }).build();
   ui.setVisible(true);
 });
}
function getDriveLinkDoc(value){
 let url;
 try{url=new URL(value.trim());}catch{}
 if(url?.origin!=="https://drive.google.com"||url.username||url.password)throw Error("drive.google.com のCSVファイルのリンクを貼り付けてください。");
 const id=url.pathname.match(/^\/file\/d\/([\w-]+)(?:\/(?:view|preview|edit))?\/?$/)?.[1]??(url.pathname==="/open"?url.searchParams.get("id"):null);
 if(!id||!/^[\w-]+$/.test(id))throw Error("フォルダのリンクではなく、CSVファイルのリンクを貼り付けてください。");
 return {id,resourceKey:url.searchParams.get("resourcekey"),fromLink:true};
}
async function readDriveCsv(doc,token){
 const id=doc.id;
 if(typeof id!=="string"||!/^[\w-]+$/.test(id))throw Error("Google Driveのファイルを選んでください。");
 const base="https://www.googleapis.com/drive/v3/files/"+encodeURIComponent(id);
 const headers={Authorization:"Bearer "+token};
 const key=doc.resourceKey;
 if(typeof key==="string"&&/^[\w-]+$/.test(key))headers["X-Goog-Drive-Resource-Keys"]=id+"/"+key;
 const options={headers,credentials:"omit",cache:"no-store",redirect:"error",signal:AbortSignal.timeout(25000)};
 const meta=await fetch(base+"?fields=name,size,capabilities(canDownload)&supportsAllDrives=true",options);
 if(!meta.ok)throw Error(doc.fromLink&&[403,404].includes(meta.status)?"このリンクのCSVはまだ栞に許可されていません。利用できるブラウザーの「Google Driveから選ぶ」で一度このCSVを選ぶか、ダウンロードして読み込んでください。":"このCSVへのアクセスを確認できませんでした。同じGoogleアカウントでログインしているかご確認ください。");
 const info=await meta.json();
 const name=info.name??doc.name;
 if(typeof name!=="string"||!/\.csv$/i.test(name))throw Error("Google Driveの .csv ファイルを指定してください。");
 if(info.capabilities?.canDownload===false)throw Error("このCSVはダウンロードが許可されていません。");
 if(!Number.isFinite(Number(info.size))||Number(info.size)>maxDbBytes)throw Error("10 MB以下のCSVを選んでください。");
 const data=await fetch(base+"?alt=media&supportsAllDrives=true",options);
 if(!data.ok)throw Error("CSVを取得できませんでした。もう一度ファイルを選んでください。");
 return new File([await data.blob()],name,{type:"text/csv"});
}
function bindDrive(opener){
 const status=el("driveStatus"), choose=el("driveChoose"), linkOpen=el("driveOpenLink"), details=el("driveSettings"), form=el("driveSetup");
 let config=readDriveConfig(), running=false, prepared=false, identityReady=false;
 const sync=()=>{choose.disabled=!config||!prepared||running;linkOpen.disabled=!config||!identityReady||running;};
 const showFields=()=>{
   el("driveClient").value=config?.client??"";
   el("driveKey").value=config?.key??"";
   el("driveApp").value=config?.app??"";
 };
 const prepare=async()=>{
   if(!config){status.textContent="未設定です。下の方法なら、設定なしで読み込めます。";sync();return;}
   status.textContent="Google Driveの選択画面を準備しています…";
   try{await prepareDriveIdentity();identityReady=true;sync();}
   catch(error){identityReady=false;prepared=false;status.textContent=error.message;sync();return;}
   try{await prepareDrive();prepared=true;status.textContent="読み込むCSVだけを取得します。Drive上のファイルは変更しません。";}
   catch{prepared=false;status.textContent="Driveの選択画面を開けません。許可済みCSVなら「CSVのリンクで開く」を使えます。";}
   sync();
 };
 showFields();sync();
 form.addEventListener("submit",event=>{
   event.preventDefault();
   if(running)return;
   const c={client:el("driveClient").value.trim(),key:el("driveKey").value.trim(),app:el("driveApp").value.trim()};
   if(!isDriveConfig(c)){status.textContent="クライアントID、APIキー、数字のプロジェクト番号をご確認ください。";return;}
   config=c;
   try{localStorage.setItem(driveConfigKey,JSON.stringify(config));}
   catch{details.open=true;status.textContent="設定を保存できないブラウザーです。CSVをダウンロードして読み込んでください。";config=null;sync();return;}
   details.open=false;prepare();
 });
 el("driveClear").addEventListener("click",()=>{
   if(running)return;
   try{localStorage.removeItem(driveConfigKey);}catch{status.textContent="設定を解除できませんでした。";return;}
   config=null;showFields();prepare();
 });
 const start=(linkDoc=null)=>{
   if(!config||(linkDoc?!identityReady:!prepared)||running||dbBusy||busy)return;
   const selectedConfig=config;
   running=true;sync();status.textContent="Googleの認証画面を開いています…";
   const finish=()=>{running=false;sync();};
   const authError=()=>{status.textContent="Googleに接続できませんでした。ログインやポップアップの許可を確認してください。";if(!opener.open)opener.showModal();finish();};
   try{
     const client=window.google.accounts.oauth2.initTokenClient({
       client_id:selectedConfig.client,scope:"https://www.googleapis.com/auth/drive.file",
       include_granted_scopes:false,
       callback:async response=>{
         if(response.error||!response.access_token){authError();return;}
         opener.close(); // Native dialog is above the Google Picker, so hide it first.
         try{
           const doc=linkDoc??await pickDriveFile(selectedConfig,response.access_token);
           if(!doc){status.textContent="ファイルの選択を取り消しました。";if(!opener.open)opener.showModal();return;}
           if(!canLeaveDb())return;
           await dbWork(async()=>{
             try{await openDb(await readDriveCsv(doc,response.access_token));}
             catch(error){
               status.textContent=error?.name==="TimeoutError"?"Google Driveの読み込みがタイムアウトしました。":(error?.message||"読み込めませんでした。");
               if(!opener.open)opener.showModal();
             }
           });
         }catch(error){status.textContent=error?.message||"選択画面を開けませんでした。";if(!opener.open)opener.showModal();}
         finally{finish();}
       },
       error_callback:authError
     });
     client.requestAccessToken();
   }catch{authError();}
 };
 choose.addEventListener("click",()=>start());
 el("driveLinkForm").addEventListener("submit",event=>{
   event.preventDefault();
   try{start(getDriveLinkDoc(el("driveLinkInput").value));}
   catch(error){status.textContent=error.message;}
 });
 return prepare;
}

function bindDb(){
 const opener=el("openLocation"), openStatus=el("openLocationStatus");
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
 el("dbOpen").addEventListener("click",()=>{
   if(dbBusy||busy||!canLeaveDb())return;
   const native=typeof window.showOpenFilePicker==="function";
   el("openSyncedSection").hidden=!native;
   openStatus.textContent="";
   opener.showModal();
   prepare();
 });
 el("openSyncedFile").addEventListener("click",()=>{
   if(dbBusy||busy)return;
   opener.close();
   dbWork(async()=>{
     let handles;
     try{handles=await window.showOpenFilePicker({multiple:false,types:openTypes});}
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
 const draft=()=>activeDb??{format:dbFormat,version:1,settings:readGoalsSafe(),records,pages};
 const csvName=()=>dbName?dbName.replace(/\.(csv|json)$/i,"")+".csv":"ashita-no-shiori.csv";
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
bindBookDesign();
window.BookshopEditions?.bindEditor(()=>{
 if(busy||dbBusy)return null;
 const design=normalizeBookDesign(readGoalsSafe().bookDesign);
 const editions=pages;
 return {title:design.title,author:design.author,cover:design.cover,spine:design.spine,count:editions.length,demo:!activeDb,
  readEpisode:i=>Number.isInteger(i)&&i>=0&&i<editions.length?editions[i].text:[]};
});
applyBookDesign(readGoalsSafe().bookDesign);
el("showMap").addEventListener("click",()=>setRecordView(true));
el("showWeight").addEventListener("click",()=>setRecordView(false));
render();
showCover(true);
syncCoverHeight();
const sizeWatch=new ResizeObserver(syncCoverHeight);
[reference,refLeft,refRight].forEach(node=>sizeWatch.observe(node));
compactBook.addEventListener("change",()=>{render();syncCoverHeight();});
