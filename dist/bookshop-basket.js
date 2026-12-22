"use strict";
(() => {
 const key="ashita-no-shiori.store-basket.v1";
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
 function load(){
  try {
   const stored=window.sessionStorage.getItem(key);
   try {basket=safeIds(JSON.parse(stored))} catch {basket=[]}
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
 const liveBay=()=>{
  const view=get("shelfScroll");
  if(!view)return 1;
  const left=view.getBoundingClientRect().left;
  const shelves=[...view.querySelectorAll("[data-shelf-index]")];
  return shelves.reduce((best,bay,i)=>Math.abs(bay.getBoundingClientRect().left-left)<Math.abs(shelves[best].getBoundingClientRect().left-left)?i:best,0)+1;
 };
 const initialHash=location.hash.match(/^#shelf-bay-([123])$/);
 let priorBay=initialHash?Number(initialHash[1]):/^[123]$/.test(browseBay??"")?Number(browseBay):liveBay();
 const emptyText="かごは空です。灯りの当たる本を手に取ってみてください。";
 const itemRows=(list,ids,withRemove)=>{
  list.replaceChildren();
  for(const id of ids){
   const {title,amount}=catalog[id];
   const row=node("li");
   row.append(node("span",title,"basket-book-title"),node("span",price(amount),"basket-price"));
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
   preview.disabled=!available||already;
   preview.textContent=already?"かごに入っています":"かごに入れる";
   if(!available)status.textContent=storageMessage;
  }
  if(counter){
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
 refresh();
 for(const region of document.querySelectorAll("[data-cart-ui]"))region.hidden=false;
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
 const draft=get("ledgerDraft"), receipt=get("ledgerReceipt");
 const title=get("ledgerTitle");
 get("checkoutOpen").addEventListener("click",()=>{
  refresh();
  if(!available||!basket.length)return;
  draft.hidden=false;receipt.hidden=true;
  get("ledgerMessage").textContent="";
  title.textContent="お会計";
  dialog.showModal();
  title.focus();
 });
 get("checkoutCancel").addEventListener("click",()=>dialog.close());
 get("checkoutDone").addEventListener("click",()=>dialog.close());
 buy.addEventListener("click",()=>{
  if(!available||!basket.length||!dialog.open||draft.hidden)return;
  const checkedOut=basket.slice();
  if(!persist([])){get("ledgerMessage").textContent=storageMessage;return}
  render();
  itemRows(get("receiptItems"),checkedOut,false);
  get("receiptTotal").textContent=price(subtotal(checkedOut));
  draft.hidden=true;receipt.hidden=false;
  title.textContent="模擬会計が完了しました";
  title.focus();
 });
 dialog.addEventListener("close",()=>{
  (get("checkoutOpen").disabled?get("counterTitle"):get("checkoutOpen")).focus({preventScroll:true});
 });
})();
