"use strict";
function createPocketMoney({el,locked,markDirty}){
 const demo=[460,880,0,520,350,920,640,280,750,0,480,360,590];
 const yen=n=>n.toLocaleString("ja-JP")+"円";
 const valid=n=>Number.isSafeInteger(n)&&n>=0&&n<=999999999;
 const format=d=>Number(d.slice(5,7))+"/"+Number(d.slice(8));
 const amount=el("moneyAmount"),status=el("moneyStatus");
 let current=null;
 function show(date,db,records,settings){
  current={date,db,records,settings};
  const entries=db?settings.pocketYen:Object.fromEntries(records.map(([d],i)=>[d,demo[i]]));
  const editable=entries===undefined||!!entries&&typeof entries==="object"&&!Array.isArray(entries);
  const value=d=>editable&&valid(entries?.[d])?entries[d]:null;
  const end=Date.parse(date);
  const day=offset=>new Date(end+offset*86400000).toISOString().slice(0,10);
  const week=Array.from({length:7},(_,i)=>day(i-6));
  const max=Math.max(1,...week.map(value));
  const bars=week.map(d=>{
   const n=value(d), item=document.createElement("li");
   item.setAttribute("aria-label",format(d)+" "+(n===null?"未記録":yen(n)));
   const bar=document.createElement("span");
   bar.style.height=n===null?"0":Math.max(2,Math.round(n/max*78))+"px";
   const number=document.createElement("b");
   number.textContent=n===null?"—":n.toLocaleString("ja-JP");
   item.append(number,bar,format(d));
   return item;
  });
  el("moneyBars").replaceChildren(...bars);
  let sum=0,count=0;
  for(let i=1-Number(date.slice(8));i<=0;i++){
   const n=value(day(i));
   if(n!==null){sum+=n;count++}
  }
  const budget=settings.budgets?.[date.slice(0,7)];
  const left=Number(budget)-sum;
  const hasBudget=budget!==""&&budget!=null&&Number.isSafeInteger(Number(budget))&&Number(budget)>=0;
  el("moneyTotal").textContent=count?"月初からの記録額 "+yen(sum)+"（"+count+"日分）"+
   (hasBudget?(left<0?"　予算超過 "+yen(-left):"　予算残額 "+yen(left)):""):"この月の支出はまだ記録されていません。";
  el("moneyForm").hidden=!db||!editable;
  el("moneyHint").textContent=!db?"架空の見本です。日記ファイルを開くと支出を入力できます。":
   !editable?"支出データの形式を確認してください。":"「—」は未記録です。空欄で反映するとこの日の金額を消せます。";
  el("moneyLabel").textContent=format(date)+"の支出（円）";
  amount.value=db?value(date)??"":"";
  status.textContent="";
 }
 el("moneyForm").addEventListener("submit",event=>{
  event.preventDefault();
  if(!current?.db||locked()||el("moneyForm").hidden)return;
  const {date,db,records}=current;
  const next={...db.settings.pocketYen};
  if(amount.value==="")delete next[date];
  else if(valid(Number(amount.value)))next[date]=Number(amount.value);
  else return;
  db.settings.pocketYen=next;
  markDirty();
  show(date,db,records,db.settings);
  status.textContent="反映しました。「はじめに」でCSVを保存してください。";
 });
 return {show,reset(){current=null;amount.value="";el("moneyBars").replaceChildren();el("moneyTotal").textContent=status.textContent=""}};
}
