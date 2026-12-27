"use strict";
const BookCsv=(()=>{
const monthKey=/^\d{4}-(0[1-9]|1[0-2])$/;
const dbFormat="ashita-no-shiori";
const maxDbBytes=10*1024*1024;
const episodeDate=(page,index,records)=>page.date??records[index+6]?.[0];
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
   const chapter_no=i+1, date=episodeDate(p,i,data.records);
   add({row_type:"chapter",date,chapter_no,steps:p.steps,chapter:p.chapter,chapter_roman:p.roman,title:p.title,extra_json:csvExtras(p,["steps","chapter","roman","title","text","date"])});
   p.text.forEach((line,k)=>add({row_type:"paragraph",date,chapter_no,paragraph_no:k+1,diary_text:line}));
 });
 return "\uFEFF"+rows.join("\r\n")+"\r\n";
}
function readCsvRows(text){
 const rows=[];let row=[],value="",inside=false,ended=false;
 const cell=()=>{if(row.length>=csvHeader.length)throw Error("CSVの列数を確認してください。");row.push(value);value="";ended=false;};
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
 if(!header||header.length!==csvHeader.length||header.some((v,i)=>v!==csvHeader[i]))throw Error("あしたの栞で保存したCSVを選んでください。");
 const records=[],chapters=new Map(),chapterDates=new Map(),paragraphs=new Map(),budgets=Object.create(null);
 let meta=null, goals=null;
 const unquote=text=>text[0]==="'"&&spreadsheetText.test(text.slice(1))?text.slice(1):text;
 const positiveIndex=s=>{const n=Number(s);if(!Number.isSafeInteger(n)||n<1)throw Error("話または段落の番号が正しくありません。");return n;};
 const extra=s=>{if(!s)return {};let value;try{value=JSON.parse(s)}catch{throw Error("CSVの追加項目を読み取れません。元のファイルを確認してください。")}if(!value||typeof value!=="object"||Array.isArray(value))throw Error("CSVの追加項目の形式が正しくありません。");return value;};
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
     chapters.set(i,{...extra(r.extra_json),steps:!r.steps.trim()?NaN:Number(r.steps),chapter:r.chapter,roman:r.chapter_roman,title:r.title,text:[]});
     if(r.date)chapterDates.set(i,r.date);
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
 const pages=ordered(chapters,"話").map((page,i)=>{
   const date=chapterDates.get(i+1);
   if(!date)return page;
   if(date!==records[i+6]?.[0])return {...page,date};
   const {date:olderDate,...rest}=page;
   return rest;
 });
 return {...meta,format:dbFormat,version:1,settings:{...goals,budgets:{...budgets}},records,pages};
}

function validateDb(data){
 const object=x=>x&&typeof x==="object"&&!Array.isArray(x);
 const count=x=>Number.isSafeInteger(x)&&x>=0;
 const word=x=>typeof x==="string"&&x.length>0&&x.length<500;
 const date=x=>typeof x==="string"&&/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(x)&&new Date(x).toISOString().slice(0,10)===x;
 const numeric=(x,integer,allowZero=false)=>(x===""||x===undefined)||((typeof x==="string"||typeof x==="number")&&String(x).trim()!==""&&Number.isFinite(Number(x))&&(allowZero?Number(x)>=0:Number(x)>0)&&(!integer||Number.isSafeInteger(Number(x))));
 if(!object(data)||data.format!==dbFormat||data.version!==1||!Array.isArray(data.records)||!Array.isArray(data.pages))throw Error("この形式のデータファイルは読み込めません。");
 if(!data.records.every((r,i,all)=>Array.isArray(r)&&r.length===2&&date(r[0])&&typeof r[1]==="number"&&Number.isFinite(r[1])&&r[1]>0&&(!i||all[i-1][0]<r[0])))throw Error("体重記録の日付または数値を確認してください。");
 if(!data.pages.every((p,i)=>object(p)&&count(p.steps)&&word(p.chapter)&&word(p.roman)&&word(p.title)&&date(episodeDate(p,i,data.records))&&Array.isArray(p.text)&&p.text.every(x=>typeof x==="string")))throw Error("日記の日付または形式を確認してください。");
 const goals=data.settings??{}, budgets=goals.budgets??{};
 if(!object(goals)||!object(budgets)||!numeric(goals.weight,false)||!numeric(goals.steps,true)||!Object.entries(budgets).every(([m,x])=>monthKey.test(m)&&numeric(x,true,true)))throw Error("目標または予算の形式が正しくありません。");
 const pages=data.pages.map((page,i)=>({page,date:episodeDate(page,i,data.records)}))
   .sort((a,b)=>a.date.localeCompare(b.date))
   .map(({page,date},i)=>episodeDate(page,i,data.records)===date?page:{...page,date});
 return {...data,pages,settings:{...goals,budgets:{...budgets}}};
}
return Object.freeze({monthKey,dbFormat,maxDbBytes,episodeDate,encodeBookCsv,decodeBookCsv,validateDb});
})();
