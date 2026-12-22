"use strict";
(() => {
 const key="ashita-no-shiori.store-basket.v1";
 const libraryKey="ashita-no-shiori.serial-library.v1";
 const catalog=Object.freeze({
  "blue-thread":{title:"青い糸と、白紙の手紙",amount:300,bay:1},
  "white-cat":{title:"白猫と雨の郵便受け",amount:200,bay:2},
  "clockmaker":{title:"時計屋の十三分",amount:250,bay:3}
 });
 const yen=new Intl.NumberFormat("ja-JP");
 const price=amount=>yen.format(amount)+"円";
 const get=id=>document.getElementById(id);
 const safeIds=input=>Array.isArray(input)?Array.from(new Set(input.filter(id=>typeof id==="string"&&Object.hasOwn(catalog,id)))):[];
 const subtotal=ids=>ids.reduce((n,id)=>n+catalog[id].amount,0);
 let basket=[], available=true;
 const storageMessage="このブラウザーでは、かごを利用できません。試し読みはできます。";
 function owned(){
  try{return safeIds(JSON.parse(sessionStorage.getItem(libraryKey)))}
  catch{return []}
 }
 function checkout(ids){
  try{sessionStorage.setItem(libraryKey,JSON.stringify(safeIds([...owned(),...ids])))}
  catch{return false}
  // An interrupted basket cleanup is reconciled by load() on the next visit.
  basket=[];
  try{sessionStorage.removeItem(key)}catch{}
  return true;
 }
 function load(){
  try {
   const stored=window.sessionStorage.getItem(key);
   try {basket=safeIds(JSON.parse(stored)).filter(id=>!owned().includes(id))} catch {basket=[]}
   available=true;
  } catch {available=false;basket=[]}
 }
 function persist(ids){
  try {
   if(ids.length)window.sessionStorage.setItem(key,JSON.stringify(ids));
   else window.sessionStorage.removeItem(key);
   basket=ids;
   available=true;
   return true;
  } catch {
   available=false;
   render();
   return false;
  }
 }
 function node(tag,value,className){
  const element=document.createElement(tag);
  if(value!==undefined)element.textContent=value;
  if(className)element.className=className;
  return element;
 }
 window.ShopLibrary=Object.freeze({has:id=>owned().includes(id)});
 const preview=get("cartAdd");
 const counter=get("checkout-counter");
 const dialog=get("checkoutLedger");
 const buy=get("checkoutConfirm");
 const status=get("cartStatus");
 const counterStatus=get("counterStatus");
 const items=get("cartItems");
 const countLabels=document.querySelectorAll("[data-cart-count]");
 const cartReturn=get("cartReturnToShelf");
 const browseBay=new URLSearchParams(location.search).get("shelf");
 const liveBay=()=>counter?nearestShelfIndex()+1:1;
 const initialHash=location.hash.match(/^#shelf-bay-([123])$/);
 let priorBay=initialHash?Number(initialHash[1]):/^[123]$/.test(browseBay??"")?Number(browseBay):liveBay();
 const emptyText="かごは空です。灯りの当たる本を手に取ってみてください。";
 const itemRows=(list,ids,withRemove)=>{
  list.replaceChildren();
  for(const id of ids){
   const {title,amount}=catalog[id];
   const row=node("li");
   const label=node(withRemove?"span":"a",title,"basket-book-title");
   if(!withRemove){
    label.href="./preview-"+id+".html?v=serial";
    label.textContent+=" を読む";
    label.style.color="inherit";
   }
   row.append(label,node("span",price(amount),"basket-price"));
   if(withRemove){
    const remove=node("button","取り除く","basket-button basket-remove");
    remove.type="button";
    remove.setAttribute("aria-label",title+"をかごから取り除く");
    remove.addEventListener("click",()=>{
     const index=basket.indexOf(id);
     const next=basket.filter(value=>value!==id);
     if(!persist(next)){get("ledgerMessage").textContent=storageMessage;return}
     render();
     get("ledgerMessage").textContent=title+"をかごから取り除きました。";
     (items.querySelectorAll("button")[Math.min(index,next.length-1)]??get("checkoutCancel")).focus();
    });
    row.append(remove);
   }
   list.append(row);
  }
 };
 function render(){
  for(const label of countLabels)label.textContent=String(basket.length)+"冊";
  if(preview){
   const titleId=preview.dataset.product;
   const already=basket.includes(titleId);
   const purchased=owned().includes(titleId);
   preview.closest(".preview-basket").hidden=purchased;
   preview.disabled=purchased||!available||already;
   preview.textContent=already?"かごに入っています":"かごに入れる";
   if(!available)status.textContent=storageMessage;
  }
  if(counter){
   const library=owned(),links=get("readingLinks");
   get("readingShelf").hidden=!library.length;
   links.replaceChildren();
   for(const id of library){
    const read=node("a",catalog[id].title,"basket-button");
    read.href="./preview-"+id+".html?v=serial";
    links.append(read);
    const link=document.querySelector('a.spine[href*="preview-'+id+'.html"]');
    if(link)link.setAttribute("aria-label",catalog[id].title+"（会計済み）を読む");
   }
   const open=get("checkoutOpen");
   open.disabled=!available||!basket.length||typeof dialog?.showModal!=="function";
   counterStatus.textContent=!available?storageMessage:basket.length?(open.disabled?"このブラウザーでは会計画面を開けません。":basket.length+"冊の本をお預かりしています。"):emptyText;
   get("counterTotal").textContent=price(subtotal(basket));
  }
  if(dialog){
   itemRows(items,basket,true);
   get("ledgerEmpty").hidden=basket.length>0;
   buy.disabled=!available||basket.length===0;
   get("ledgerTotal").textContent=price(subtotal(basket));
  }
 }
 function refresh(){load();render()}
 for(const region of document.querySelectorAll("[data-cart-ui]"))region.hidden=false;
 refresh();
 window.addEventListener("pageshow",refresh);
 if(preview){
  const id=preview.dataset.product;
  if(!Object.hasOwn(catalog,id))return;
  get("previewPrice").textContent=price(catalog[id].amount);
  preview.addEventListener("click",()=>{
   if(!available||basket.includes(id))return;
   if(persist([...basket,id])){
    render();
    status.textContent="「"+catalog[id].title+"」をかごに入れました。";
    preview.closest(".preview-basket").querySelector("a").focus({preventScroll:true});
   }
  });
 }
 if(!counter||!dialog)return;
 for(const link of document.querySelectorAll("[data-cart-jump]"))link.addEventListener("click",()=>{priorBay=liveBay()});
 cartReturn.addEventListener("click",()=>{cartReturn.href="#shelf-bay-"+priorBay});
 bindCheckout({get,dialog,buy,refresh,readBasket:()=>available?basket:[],checkout,render,itemRows,price,subtotal,storageMessage});
})();
