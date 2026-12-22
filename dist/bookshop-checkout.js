"use strict";
function bindCheckout({get,dialog,buy,refresh,readBasket,checkout,render,itemRows,price,subtotal,storageMessage}){
 const draft=get("ledgerDraft"), receipt=get("ledgerReceipt");
 const title=get("ledgerTitle");
 get("checkoutOpen").addEventListener("click",()=>{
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
  if(!readBasket().length||!dialog.open||draft.hidden)return;
  const checkedOut=readBasket().slice();
  if(!checkout(checkedOut)){get("ledgerMessage").textContent=storageMessage;return}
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
}
