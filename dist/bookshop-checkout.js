"use strict";
function bindCheckout({get,dialog,buy,refresh,readBasket,persist,render,itemRows,price,subtotal,storageMessage}){
 const draft=get("ledgerDraft"), receipt=get("ledgerReceipt");
 const title=get("ledgerTitle");
 function requireMember(){
  const authState=window.bookshopAuthState;
  if(!authState?.ready){
   get("counterStatus").textContent="ログイン状態を確認しています。少し待ってからお試しください。";
   return false;
  }
  if(!authState.user){
   window.location.assign("./membership.html?from=counter&v=checkout-auth1");
   return false;
  }
  return true;
 }
 get("checkoutOpen").addEventListener("click",()=>{
  if(!requireMember())return;
  refresh();
  if(!readBasket().length)return;
  draft.hidden=false;receipt.hidden=true;
  get("ledgerMessage").textContent="";
  title.textContent="模擬会計（決済なし）";
  dialog.showModal();
  title.focus();
 });
 get("checkoutCancel").addEventListener("click",()=>dialog.close());
 get("checkoutDone").addEventListener("click",()=>dialog.close());
 buy.addEventListener("click",()=>{
  if(!requireMember()){
   if(dialog.open)dialog.close();
   return;
  }
  if(!readBasket().length||!dialog.open||draft.hidden)return;
  const checkedOut=readBasket().slice();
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
 window.addEventListener("bookshop-auth-state",({detail})=>{
  if(!detail?.user&&dialog.open)dialog.close();
 });
}
