"use strict";
const records=[
  ['2026-12-08',66.4],['2026-12-09',66.2],['2026-12-10',66.3],['2026-12-11',65.9],['2026-12-12',66.0],['2026-12-13',65.8],['2026-12-14',65.9],['2026-12-15',65.7],['2026-12-16',65.6]];
const pages=[
  {steps:6120,chapter:"第一話",roman:"I",title:"雨上がりの青い糸",text:["雨が上がると、石畳のすき間に青い糸が一本残っていた。ソルはしゃがみ込み、そこから裏通りの古書店を見上げた。窓の向こうで、白い猫が古い地図の上に座っている。","店主いわく、その猫は昨晩から家に帰っていないらしい。青い糸は首輪からほつれたものだった。「さて、先に知っているのはどっちだろうね。猫のほうか、地図のほうか」"]},
  {steps:8100,chapter:"第二話",roman:"II",title:"古書店の小さな鍵",text:["古書店の裏階段を上ると、三段目で猫が振り返った。踏み板の端には、薄い真鍮の鍵が挟まっていた。猫は鍵ではなく、階段の向こうの扉を見ている。","扉の下には、昨日の日付で止まった配達票が一枚。ソルがそれを拾ったとき、通りの時計が五時を打った。扉の向こうで、待ちくたびれたような足音がした。"]},
  {steps:6940,chapter:"第三話",roman:"III",title:"霧のなかの栞",text:["夕暮れの霧が街灯をぼかすころ、古書店の奥で白い猫が小さく鳴いた。真鍮の鍵で開いたのは扉ではなく、その脇に置かれた郵便受けだった。中には、青い糸を挟んだ栞が一枚。","裏には「帰り道は、明かりのある方へ」とあった。顔を上げると、通りの向こうでパン屋がまだ灯りをつけている。猫は先に石畳へ飛び下りて、そこでこちらを待った。"]}];
let index=2;
const el=id=>document.getElementById(id), ns="http://www.w3.org/2000/svg";
const label=iso=>Number(iso.slice(5,7))+"/"+Number(iso.slice(8));
const local=iso=>iso.slice(0,4)+"年"+Number(iso.slice(5,7))+"月"+Number(iso.slice(8))+"日";
function svg(tag,attrs,txt){const s=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>s.setAttribute(k,v));if(txt!==undefined)s.textContent=txt;return s;}
function draw(data){
 const y=v=>116-(v-65.4)/1.2*95, x=i=>48+i*(348/6), g=el("plot");
 const shape=data.map(([date,v],i)=>[x(i),y(v)]);
 g.replaceChildren();
 for(const v of [66.6,66.0,65.4]){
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
 const page=pages[index], data=records.slice(index,index+7), [date,weight]=data[6];
 el("date").dateTime=date;el("date").textContent=local(date);
 el("steps").textContent=page.steps.toLocaleString("ja-JP");el("bar").style.width=(100*page.steps/10000)+"%";
 el("weight").textContent=weight.toFixed(1);el("chapter").textContent=page.chapter;el("eyebrow").textContent="第 "+page.roman+" 章";el("story").textContent=page.title;
 el("prose").replaceChildren(...page.text.map(t=>{const p=document.createElement("p");p.textContent=t;return p;}));
 el("folioL").textContent=String(2+index*2).padStart(2,"0");el("folioR").textContent=String(3+index*2).padStart(2,"0");
 el("prev").disabled=index===0;el("next").disabled=index===pages.length-1;
 el("count").textContent=(index+1)+" / "+pages.length;
 draw(data);
}
function turn(n,button){if(n<0||n>=pages.length||index===n)return;index=n;render();if(button?.disabled)el(button.id==="prev"?"next":"prev").focus();const book=el("book");book.classList.remove("turn");void book.offsetWidth;book.classList.add("turn");}
el("prev").addEventListener("click",e=>turn(index-1,e.currentTarget));el("next").addEventListener("click",e=>turn(index+1,e.currentTarget));
let start;
el("book").addEventListener("touchstart",e=>{if(e.target.closest("button,summary"))return;const t=e.changedTouches[0];start=[t.clientX,t.clientY];},{passive:true});
el("book").addEventListener("touchend",e=>{if(!start)return;const t=e.changedTouches[0],dx=t.clientX-start[0],dy=t.clientY-start[1];start=null;if(Math.abs(dx)>68&&Math.abs(dx)>Math.abs(dy)*1.6)turn(index+(dx<0?1:-1));},{passive:true});
el("book").addEventListener("touchcancel",()=>{start=null;},{passive:true});
let total=0,last=0,turned=false;
el("book").addEventListener("wheel",e=>{if(e.ctrlKey||Math.abs(e.deltaX)<Math.abs(e.deltaY)*1.5)return;const now=performance.now();if(now-last>230){total=0;turned=false;}if(e.cancelable)e.preventDefault();last=now;if(turned)return;total+=e.deltaX*(e.deltaMode===1?16:1);if(Math.abs(total)>90){turn(index+(total>0?1:-1));turned=true;}},{passive:false});
render();
